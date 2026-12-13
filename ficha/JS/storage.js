const STORAGE_KEY = 'talespire_ddb_characters_v1';
const HOMEBREW_ITEMS_KEY = 'talespire_ddb_homebrew_items_v1';
const GLOBAL_APPEARANCE_KEY = 'talespire_ddb_global_appearance_v1';
export const STORAGE_QUOTA_BYTES = 5 * 1024 * 1024; // 5 MB (no Symbiote)

let charactersCache = [];
let homebrewCache = [];
let globalAppearanceCache = null;
let initialized = false;
let remoteHydrated = false;
let remoteSaveTimer = null;
let hasPendingRemoteWrite = false;
let isFlushingDesktop = false;

function isDesktopServer() {
    return Boolean(globalThis.__DM_DESKTOP_SERVER__);
}

function getTsGlobalStorage() {
    const api = window.TS || window.com?.bouncyrock?.talespire;
    return api?.localStorage?.global || null;
}

function readBrowserList(key) {
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error(`Erro ao ler ${key}:`, e);
        return [];
    }
}

function writeBrowserList(key, list) {
    try {
        window.localStorage.setItem(key, JSON.stringify(list));
    } catch (e) {
        if (!isDesktopServer()) {
            console.error(`Erro ao gravar ${key} no navegador:`, e);
        }
    }
}

function readBrowserObject(key) {
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : null;
    } catch (e) {
        console.error(`Erro ao ler ${key}:`, e);
        return null;
    }
}

function writeBrowserObject(key, obj) {
    try {
        if (!obj) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {
        if (!isDesktopServer()) {
            console.error(`Erro ao gravar ${key} no navegador:`, e);
        }
    }
}

function buildBlobPayload() {
    return JSON.stringify({
        schema: 'talespire-ddb-5e-store',
        version: 2,
        updatedAt: new Date().toISOString(),
        characters: charactersCache,
        homebrewItems: homebrewCache,
        globalAppearance: globalAppearanceCache
    });
}

export function getStorageUsageInfo() {
    const payload = buildBlobPayload();
    const usedBytes = new Blob([payload]).size;
    const percent = isDesktopServer() ? 0 : Math.round((usedBytes / STORAGE_QUOTA_BYTES) * 100);
    return {
        usedBytes,
        quotaBytes: STORAGE_QUOTA_BYTES,
        percent
    };
}

function applyParsedStore(parsed) {
    const loadedChars = Array.isArray(parsed?.characters)
        ? parsed.characters
        : (Array.isArray(parsed) ? parsed : null);
    const loadedHb = Array.isArray(parsed?.homebrewItems)
        ? parsed.homebrewItems
        : null;
    const loadedAppearance = (parsed?.globalAppearance && typeof parsed.globalAppearance === 'object' && !Array.isArray(parsed.globalAppearance))
        ? parsed.globalAppearance
        : null;

    if (loadedChars) {
        charactersCache = loadedChars;
        writeBrowserList(STORAGE_KEY, charactersCache);
    }
    if (loadedHb) {
        homebrewCache = loadedHb;
        writeBrowserList(HOMEBREW_ITEMS_KEY, homebrewCache);
    }
    if (loadedAppearance) {
        globalAppearanceCache = loadedAppearance;
        writeBrowserObject(GLOBAL_APPEARANCE_KEY, globalAppearanceCache);
    }
}

async function flushRemoteStorage() {
    hasPendingRemoteWrite = false;

    if (isDesktopServer()) {
        isFlushingDesktop = true;
        try {
            const payload = buildBlobPayload();
            await fetch('/api/store/ficha', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Client-Id': globalThis.__DM_CLIENT_ID__ || ''
                },
                body: payload,
                keepalive: payload.length < 60000
            });
        } catch (err) {
            console.error('Erro ao gravar fichas no disco desktop:', err);
        } finally {
            isFlushingDesktop = false;
        }
        return;
    }

    const tsGlobal = getTsGlobalStorage();
    if (!tsGlobal?.setBlob) return;
    try {
        await tsGlobal.setBlob(buildBlobPayload());
    } catch (err) {
        console.error('Erro ao gravar no TS.localStorage.global:', err);
    }
}

function scheduleRemoteWrite(immediate = false) {
    if (!isDesktopServer() && !getTsGlobalStorage()?.setBlob) return;

    hasPendingRemoteWrite = true;
    if (remoteSaveTimer) {
        clearTimeout(remoteSaveTimer);
        remoteSaveTimer = null;
    }

    if (immediate) {
        flushRemoteStorage();
    } else {
        remoteSaveTimer = setTimeout(() => {
            remoteSaveTimer = null;
            flushRemoteStorage();
        }, 200);
    }
}

async function hydrateFromDesktop() {
    try {
        const res = await fetch('/api/store/ficha', { cache: 'no-store' });
        if (!res.ok) return false;
        const disk = await res.json();

        if (disk?.exists && disk.data) {
            applyParsedStore(disk.data);
            remoteHydrated = true;
            return true;
        }

        // Disco vazio na primeira execução: migra o que já estava no navegador
        if (charactersCache.length > 0 || homebrewCache.length > 0 || globalAppearanceCache) {
            await flushRemoteStorage();
        }
        remoteHydrated = true;
        return true;
    } catch (err) {
        console.warn('Erro ao ler fichas do disco desktop:', err);
        return false;
    }
}

async function hydrateFromTaleSpire() {
    const tsGlobal = getTsGlobalStorage();
    if (!tsGlobal?.getBlob) return false;

    try {
        const rawBlob = await tsGlobal.getBlob();
        if (rawBlob && typeof rawBlob === 'string' && rawBlob.trim()) {
            applyParsedStore(JSON.parse(rawBlob));
            remoteHydrated = true;
            return true;
        }

        if (charactersCache.length > 0 || homebrewCache.length > 0 || globalAppearanceCache) {
            await flushRemoteStorage();
        }
        remoteHydrated = true;
        return true;
    } catch (err) {
        console.warn('TS.localStorage.global indisponível no momento:', err);
        return false;
    }
}

// Carga inicial síncrona do navegador (fallback imediato)
charactersCache = readBrowserList(STORAGE_KEY);
homebrewCache = readBrowserList(HOMEBREW_ITEMS_KEY);
globalAppearanceCache = readBrowserObject(GLOBAL_APPEARANCE_KEY);

window.handleSymbioteStateChange = async function (event) {
    if (!event || event.kind !== 'hasInitialized') return;
    if (remoteHydrated) return;

    const ok = isDesktopServer() ? await hydrateFromDesktop() : await hydrateFromTaleSpire();
    if (ok) {
        window.dispatchEvent(new CustomEvent('ts:storageHydrated'));
    }
};

window.addEventListener('ts:desktopStoreUpdated', async (e) => {
    if (e.detail?.scope !== 'ficha' || isFlushingDesktop) return;
    const ok = await hydrateFromDesktop();
    if (ok) {
        window.dispatchEvent(new CustomEvent('ts:storageHydrated'));
    }
});

window.addEventListener('pagehide', () => {
    if (hasPendingRemoteWrite) {
        if (remoteSaveTimer) {
            clearTimeout(remoteSaveTimer);
            remoteSaveTimer = null;
        }
        flushRemoteStorage();
    }
});

export async function initStorage() {
    if (initialized && remoteHydrated) return;
    initialized = true;

    charactersCache = readBrowserList(STORAGE_KEY);
    homebrewCache = readBrowserList(HOMEBREW_ITEMS_KEY);
    globalAppearanceCache = readBrowserObject(GLOBAL_APPEARANCE_KEY);

    const ok = isDesktopServer() ? await hydrateFromDesktop() : await hydrateFromTaleSpire();
    if (ok) {
        window.dispatchEvent(new CustomEvent('ts:storageHydrated'));
    }
}

export function getAllCharacters() {
    return charactersCache.slice();
}

export function getCharacterById(id) {
    const found = charactersCache.find(c => c.id === id);
    return found ? structuredClone(found) : null;
}

export function saveCharacter(character) {
    const clone = structuredClone(character);
    const index = charactersCache.findIndex(c => c.id === clone.id);
    if (index >= 0) {
        charactersCache[index] = clone;
    } else {
        charactersCache.push(clone);
    }
    writeBrowserList(STORAGE_KEY, charactersCache);
    scheduleRemoteWrite(false);
}

export function deleteCharacter(id) {
    charactersCache = charactersCache.filter(c => c.id !== id);
    writeBrowserList(STORAGE_KEY, charactersCache);
    scheduleRemoteWrite(true);
}

// APARÊNCIA GLOBAL ("PARA TUDO")
export function getGlobalAppearance() {
    return globalAppearanceCache ? structuredClone(globalAppearanceCache) : null;
}

export function saveGlobalAppearance(appearance) {
    globalAppearanceCache = appearance ? structuredClone(appearance) : null;
    writeBrowserObject(GLOBAL_APPEARANCE_KEY, globalAppearanceCache);
    scheduleRemoteWrite(true);
}

// COMPÊNDIO HOMEBREW E IMPORTADOS
export function getHomebrewItems() {
    return homebrewCache.slice();
}

export function saveHomebrewItem(item) {
    const clone = structuredClone(item);
    const idx = homebrewCache.findIndex(i => i.id === clone.id);
    if (idx >= 0) {
        homebrewCache[idx] = clone;
    } else {
        homebrewCache.push(clone);
    }
    writeBrowserList(HOMEBREW_ITEMS_KEY, homebrewCache);
    scheduleRemoteWrite(true);
}

export function saveHomebrewItemsBatch(newItems) {
    let added = 0;

    newItems.forEach(item => {
        const clone = structuredClone(item);
        const existingIndex = homebrewCache.findIndex(i => i.id === clone.id);
        if (existingIndex >= 0) {
            homebrewCache[existingIndex] = clone;
        } else {
            homebrewCache.push(clone);
            added++;
        }
    });

    writeBrowserList(HOMEBREW_ITEMS_KEY, homebrewCache);
    scheduleRemoteWrite(true);
    return { total: newItems.length, added };
}

export function importCharacterData(rawData) {
    const candidates = Array.isArray(rawData)
        ? rawData
        : Array.isArray(rawData?.characters)
            ? rawData.characters
            : [rawData];

    const imported = [];

    candidates.forEach((item, idx) => {
        if (!item || typeof item !== 'object') return;
        const hasSheetShape = Boolean(item.name || item.scores || item.charClass || item.hpMax !== undefined);
        if (!hasSheetShape) return;

        const clone = structuredClone(item);
        clone.id = `char_${Date.now()}_${idx}_${Math.floor(Math.random() * 1000)}`;
        clone.name = String(clone.name || 'Personagem Importado').trim() || 'Personagem Importado';
        charactersCache.push(clone);
        imported.push(clone);
    });

    if (imported.length > 0) {
        writeBrowserList(STORAGE_KEY, charactersCache);
        scheduleRemoteWrite(true);
    }

    return imported;
}