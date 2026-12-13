const TS_GLOBAL_KEY = 'dm_panel_5e_campaigns_v1';
const FALLBACK_STORAGE_KEY = 'dm_panel_5e_campaigns_fb_v1';
const GZIP_PREFIX = 'GZIP_B64:';
const MAX_BLOB_BYTES = 5 * 1024 * 1024; // 5 MB por blob no TS.localStorage
const WARN_RATIO = 0.8; // Aviso a partir de 80% (4 MB)

let campaignsIndex = null;
let currentState = null;
let saveTimer = null;
let isSaving = false;
let pendingSave = false;
let initialized = false;

let storageStatus = {
    state: 'idle', // 'idle' | 'saving' | 'saved' | 'warn' | 'error'
    bytes: 0,
    maxBytes: MAX_BLOB_BYTES,
    backend: 'fallback', // 'desktop' | 'talespire' | 'localStorage' | 'memory'
    message: '',
    updatedAt: null
};

function isDesktopServer() {
    return Boolean(globalThis.__DM_DESKTOP_SERVER__);
}

function createEmptyCampaignState() {
    return {
        party: [],
        sessions: [],
        calendar: null,
        savedEncounters: [],
        monsterTabs: [],
        activeMonsterTab: 0,
        customMonsters: [],
        initiative: { entries: [], round: 1, turnIndex: 0 },
        npcs: [],
        maps: [],
        shops: [],
        world: null,
        homebrew: [],
        sheetRole: 'player',
        notes: ''
    };
}

function makeId() {
    return 'camp_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
}

function normalizeState(raw) {
    const base = createEmptyCampaignState();
    return {
        ...base,
        ...(raw || {}),
        party: Array.isArray(raw?.party) ? raw.party : [],
        sessions: Array.isArray(raw?.sessions) ? raw.sessions : [],
        calendar: raw?.calendar && typeof raw.calendar === 'object' ? raw.calendar : null,
        savedEncounters: Array.isArray(raw?.savedEncounters) ? raw.savedEncounters : [],
        monsterTabs: Array.isArray(raw?.monsterTabs) ? raw.monsterTabs : [],
        customMonsters: Array.isArray(raw?.customMonsters) ? raw.customMonsters : [],
        npcs: Array.isArray(raw?.npcs) ? raw.npcs : [],
        maps: Array.isArray(raw?.maps) ? raw.maps : [],
        shops: Array.isArray(raw?.shops) ? raw.shops : [],
        world: raw?.world && typeof raw.world === 'object' ? raw.world : null,
        homebrew: Array.isArray(raw?.homebrew) ? raw.homebrew : [],
        sheetRole: ['all', 'player', 'ally', 'enemy'].includes(raw?.sheetRole) ? raw.sheetRole : 'all',
        notes: typeof raw?.notes === 'string' ? raw.notes : '',
        initiative: {
            ...base.initiative,
            ...(raw?.initiative || {}),
            entries: Array.isArray(raw?.initiative?.entries) ? raw.initiative.entries : []
        }
    };
}

function normalizeIndex(rawIndex) {
    if (!rawIndex || typeof rawIndex !== 'object') return null;
    const rawCampaigns = rawIndex.campaigns && typeof rawIndex.campaigns === 'object'
        ? rawIndex.campaigns
        : {};

    let list = Array.isArray(rawIndex.list) && rawIndex.list.length > 0
        ? rawIndex.list.filter(c => c && c.id)
        : Object.keys(rawCampaigns).map((id, idx) => ({
            id,
            name: rawCampaigns[id]?.name || `Campanha ${idx + 1}`,
            createdAt: rawCampaigns[id]?.createdAt || Date.now()
        }));

    if (list.length === 0) return null;

    const campaigns = {};
    list.forEach(item => {
        const stored = rawCampaigns[item.id];
        campaigns[item.id] = normalizeState(stored?.state ?? stored);
    });

    const activeId = list.some(c => c.id === rawIndex.activeId)
        ? rawIndex.activeId
        : list[0].id;

    return { activeId, list, campaigns };
}

function emitStatus(partial = {}) {
    storageStatus = {
        ...storageStatus,
        ...partial,
        updatedAt: Date.now()
    };
    window.dispatchEvent(new CustomEvent('ts:dmStorageStatus', { detail: { ...storageStatus } }));
}

// ==========================================
// COMPRESSÃO GZIP + BASE64 (USADO NO SYMBIOTE)
// ==========================================

function bytesToBase64(uint8) {
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < uint8.length; i += chunkSize) {
        binary += String.fromCharCode.apply(null, uint8.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

function base64ToBytes(b64) {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}

async function encodePayload(obj) {
    const jsonStr = JSON.stringify(obj);
    if (typeof CompressionStream !== 'undefined') {
        try {
            const inputBytes = new TextEncoder().encode(jsonStr);
            const stream = new Blob([inputBytes]).stream().pipeThrough(new CompressionStream('gzip'));
            const compressedBuf = await new Response(stream).arrayBuffer();
            const compressedStr = GZIP_PREFIX + bytesToBase64(new Uint8Array(compressedBuf));
            if (compressedStr.length < jsonStr.length) {
                return compressedStr;
            }
        } catch {
            // fallback JSON puro
        }
    }
    return jsonStr;
}

async function decodePayload(rawStr) {
    if (!rawStr || typeof rawStr !== 'string') return null;

    if (rawStr.startsWith(GZIP_PREFIX)) {
        const b64 = rawStr.slice(GZIP_PREFIX.length);
        const bytes = base64ToBytes(b64);
        if (typeof DecompressionStream === 'undefined') {
            throw new Error('DecompressionStream indisponível neste ambiente.');
        }
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
        const text = await new Response(stream).text();
        return JSON.parse(text);
    }

    return JSON.parse(rawStr);
}

// ==========================================
// CAMADA DESKTOP (DISCO) + TS.LOCALSTORAGE + FALLBACK
// ==========================================

async function readDesktopStore() {
    const res = await fetch('/api/store/dm', { cache: 'no-store' });
    if (!res.ok) throw new Error('Falha ao ler armazenamento local do PC.');
    return await res.json();
}

async function writeDesktopStore(payloadObj) {
    const raw = JSON.stringify(payloadObj, null, 2);
    const res = await fetch('/api/store/dm', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-Client-Id': globalThis.__DM_CLIENT_ID__ || ''
        },
        body: raw,
        keepalive: raw.length < 60000
    });
    const out = await res.json();
    if (!res.ok || !out.ok) throw new Error(out.error || 'Falha ao salvar no disco.');
    storageStatus.backend = 'desktop';
    emitStatus({
        state: 'saved',
        bytes: out.bytes || new Blob([raw]).size,
        message: 'Salvo em disco (sem limite de 5 MB).'
    });
}

function getTsGlobalStorage() {
    const tsObj = globalThis?.TS;
    const ls = tsObj?.localStorage;
    if (!ls || !ls.global) return null;
    if (typeof ls.global.getBlob === 'function' && typeof ls.global.setBlob === 'function') {
        return ls.global;
    }
    return null;
}

async function waitForTsReady(timeoutMs = 2500) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        const tsGlobal = getTsGlobalStorage();
        const tsInit = globalThis?.TS?.hasInitialized;
        if (tsGlobal && (tsInit === undefined || tsInit === true)) {
            return tsGlobal;
        }
        await new Promise(r => setTimeout(r, 80));
    }
    return getTsGlobalStorage();
}

async function readRawBlob() {
    const tsGlobal = await waitForTsReady();
    if (tsGlobal) {
        storageStatus.backend = 'talespire';
        try {
            const val = await tsGlobal.getBlob(TS_GLOBAL_KEY);
            if (typeof val === 'string' && val.length > 0) return val;
            if (val && typeof val === 'object' && typeof val.blob === 'string') return val.blob;
            return null;
        } catch (err) {
            console.warn('Falha ao ler TS.localStorage.global.getBlob:', err);
        }
    }

    try {
        const lsVal = localStorage.getItem(FALLBACK_STORAGE_KEY);
        if (lsVal) {
            storageStatus.backend = 'localStorage';
            return lsVal;
        }
    } catch {
        // localStorage bloqueado ou indisponível
    }

    storageStatus.backend = 'memory';
    return null;
}

async function writeRawBlob(serialized) {
    const byteSize = new Blob([serialized]).size;

    if (byteSize > MAX_BLOB_BYTES) {
        const err = new Error('Limite de 5 MB excedido mesmo com compressão.');
        emitStatus({
            state: 'error',
            bytes: byteSize,
            message: 'Limite de 5 MB atingido! Exporte um backup JSON para não perder dados.'
        });
        throw err;
    }

    const tsGlobal = getTsGlobalStorage();
    if (tsGlobal) {
        storageStatus.backend = 'talespire';
        await tsGlobal.setBlob(TS_GLOBAL_KEY, serialized);
    } else {
        try {
            localStorage.setItem(FALLBACK_STORAGE_KEY, serialized);
            storageStatus.backend = 'localStorage';
        } catch (err) {
            storageStatus.backend = 'memory';
            throw err;
        }
    }

    const isNearLimit = byteSize >= MAX_BLOB_BYTES * WARN_RATIO;
    emitStatus({
        state: isNearLimit ? 'warn' : 'saved',
        bytes: byteSize,
        message: isNearLimit
            ? `Espaço acima de 80% (${(byteSize / (1024 * 1024)).toFixed(2)} / 5 MB). Considere exportar backup JSON.`
            : ''
    });
}

async function persistNow() {
    if (!campaignsIndex) return;
    if (isSaving) {
        pendingSave = true;
        return;
    }

    isSaving = true;
    emitStatus({ state: 'saving' });

    try {
        if (currentState && campaignsIndex.activeId) {
            campaignsIndex.campaigns[campaignsIndex.activeId] = currentState;
        }

        const payload = {
            format: 'dm-panel-5e-store',
            version: 2,
            activeId: campaignsIndex.activeId,
            list: campaignsIndex.list,
            campaigns: campaignsIndex.campaigns
        };

        if (isDesktopServer()) {
            await writeDesktopStore(payload);
        } else {
            const serialized = await encodePayload(payload);
            await writeRawBlob(serialized);
        }
    } catch (err) {
        console.error('Erro ao salvar estado:', err);
        const approxBytes = storageStatus.bytes || 0;
        emitStatus({
            state: 'error',
            bytes: approxBytes,
            message: err?.message || 'Falha ao salvar no armazenamento. Exporte um backup JSON!'
        });
    } finally {
        isSaving = false;
        if (pendingSave) {
            pendingSave = false;
            persistNow();
        }
    }
}

// ==========================================
// INICIALIZAÇÃO & EVENTO DO SYMBIOTE / DESKTOP
// ==========================================

export async function initStorage() {
    let parsed = null;
    let shouldMigrateToDisk = false;

    if (isDesktopServer()) {
        try {
            const disk = await readDesktopStore();
            storageStatus.backend = 'desktop';
            if (disk?.exists && disk.data) {
                parsed = disk.data;
                storageStatus.bytes = disk.bytes || 0;
            } else {
                // Primeira vez no modo Desktop: tenta migrar dados do localStorage
                const lsRaw = localStorage.getItem(FALLBACK_STORAGE_KEY);
                if (lsRaw) {
                    parsed = await decodePayload(lsRaw);
                    shouldMigrateToDisk = Boolean(parsed);
                }
            }
        } catch (err) {
            console.warn('Erro ao ler disco desktop:', err);
        }
    } else {
        try {
            const raw = await readRawBlob();
            if (raw) {
                parsed = await decodePayload(raw);
                storageStatus.bytes = new Blob([raw]).size;
            }
        } catch (err) {
            console.warn('Erro ao decodificar blob salvo:', err);
        }
    }

    campaignsIndex = normalizeIndex(parsed);

    if (!campaignsIndex) {
        const firstId = makeId();
        const fresh = createEmptyCampaignState();
        campaignsIndex = {
            activeId: firstId,
            list: [{ id: firstId, name: 'Campanha Principal', createdAt: Date.now() }],
            campaigns: { [firstId]: fresh }
        };
        currentState = fresh;
        await persistNow();
    } else {
        currentState = normalizeState(campaignsIndex.campaigns[campaignsIndex.activeId]);
        campaignsIndex.campaigns[campaignsIndex.activeId] = currentState;

        if (shouldMigrateToDisk) {
            await persistNow();
        } else if (isDesktopServer()) {
            emitStatus({ state: 'saved', message: 'Salvo em disco (sem limite de 5 MB).' });
        } else {
            const isNearLimit = storageStatus.bytes >= MAX_BLOB_BYTES * WARN_RATIO;
            emitStatus({
                state: isNearLimit ? 'warn' : 'saved',
                message: isNearLimit
                    ? `Espaço acima de 80% (${(storageStatus.bytes / (1024 * 1024)).toFixed(2)} / 5 MB). Exporte backup JSON.`
                    : ''
            });
        }
    }

    if (!initialized) {
        initialized = true;
        window.addEventListener('hasInitialized', async () => {
            await initStorage();
            window.dispatchEvent(new CustomEvent('ts:dmStorageHydrated'));
        });
        window.addEventListener('ts:desktopStoreUpdated', async (e) => {
            if (e.detail?.scope !== 'dm' || isSaving) return;
            await initStorage();
        });
    }

    window.dispatchEvent(new CustomEvent('ts:dmStorageHydrated'));
}

export { initStorage as initDmStorage };

export function handleSymbioteStateChange(stateChange) {
    window.dispatchEvent(new CustomEvent('ts:symbioteStateChange', { detail: stateChange }));
}

if (typeof globalThis !== 'undefined') {
    globalThis.handleSymbioteStateChange = handleSymbioteStateChange;
}

// ==========================================
// API SÍNCRONA + STATUS DE ARMAZENAMENTO
// ==========================================

export function getDmState() {
    if (!currentState) currentState = createEmptyCampaignState();
    return currentState;
}

export function saveDmState(immediate = false) {
    if (!campaignsIndex || !currentState) return;
    campaignsIndex.campaigns[campaignsIndex.activeId] = currentState;

    if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
    }

    if (immediate) {
        persistNow();
    } else {
        saveTimer = setTimeout(() => {
            saveTimer = null;
            persistNow();
        }, 250);
    }
}

export function getStorageStatus() {
    return { ...storageStatus };
}

// ==========================================
// GRUPO (IMPORTAR / REMOVER FICHAS JSON)
// ==========================================

function extractCharactersFromJson(parsed) {
    if (!parsed || typeof parsed !== 'object') return [];
    if (Array.isArray(parsed)) return parsed;
    if (Array.isArray(parsed.characters)) return parsed.characters;
    if (Array.isArray(parsed.party)) return parsed.party;
    if (Array.isArray(parsed.list)) return parsed.list;
    if (parsed.character && typeof parsed.character === 'object') return [parsed.character];
    if (parsed.data && typeof parsed.data === 'object') {
        return Array.isArray(parsed.data) ? parsed.data : [parsed.data];
    }
    if (parsed.sheet && typeof parsed.sheet === 'object') return [parsed.sheet];
    if (parsed.state && Array.isArray(parsed.state.party)) return parsed.state.party;
    return [parsed];
}

export function importPartyMembers(parsed) {
    const state = getDmState();
    const list = extractCharactersFromJson(parsed);
    const imported = [];

    list.forEach(raw => {
        if (!raw || typeof raw !== 'object') return;
        const name = raw.name || raw.charName || raw.nome;
        if (!name) return;

        const pc = {
            ...raw,
            name,
            id: raw.id || `pc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
        };
        const idx = state.party.findIndex(p => p.id === pc.id);
        if (idx >= 0) state.party[idx] = pc;
        else state.party.push(pc);
        imported.push(pc);
    });

    if (imported.length > 0) saveDmState(true);
    return imported;
}

export function removePartyMember(pcId) {
    const state = getDmState();
    state.party = (state.party || []).filter(p => p.id !== pcId);
    saveDmState(true);
}

// ==========================================
// GERENCIAMENTO DE CAMPANHAS + BACKUP JSON
// ==========================================

export function getCampaignsInfo() {
    return {
        activeId: campaignsIndex?.activeId || null,
        list: [...(campaignsIndex?.list || [])]
    };
}

export function getActiveCampaign() {
    return campaignsIndex?.list?.find(c => c.id === campaignsIndex.activeId) || null;
}

export async function switchCampaign(id) {
    if (!campaignsIndex?.list?.some(c => c.id === id)) return false;
    if (campaignsIndex.activeId && currentState) {
        campaignsIndex.campaigns[campaignsIndex.activeId] = currentState;
    }
    campaignsIndex.activeId = id;
    currentState = normalizeState(campaignsIndex.campaigns[id]);
    campaignsIndex.campaigns[id] = currentState;
    await persistNow();
    return true;
}

export async function createCampaign(name) {
    if (!campaignsIndex) await initStorage();
    const cleanName = String(name || '').trim() || `Campanha ${campaignsIndex.list.length + 1}`;
    const id = makeId();
    const fresh = createEmptyCampaignState();

    if (campaignsIndex.activeId && currentState) {
        campaignsIndex.campaigns[campaignsIndex.activeId] = currentState;
    }

    campaignsIndex.list.push({ id, name: cleanName, createdAt: Date.now() });
    campaignsIndex.campaigns[id] = fresh;
    campaignsIndex.activeId = id;
    currentState = fresh;
    await persistNow();
    return id;
}

export async function renameCampaign(id, newName) {
    const cleanName = String(newName || '').trim();
    if (!cleanName || !campaignsIndex) return false;
    const item = campaignsIndex.list.find(c => c.id === id);
    if (!item) return false;
    item.name = cleanName;
    await persistNow();
    return true;
}

export async function deleteCampaign(id) {
    if (!campaignsIndex || campaignsIndex.list.length <= 1) return false;
    const idx = campaignsIndex.list.findIndex(c => c.id === id);
    if (idx === -1) return false;

    campaignsIndex.list.splice(idx, 1);
    delete campaignsIndex.campaigns[id];

    if (campaignsIndex.activeId === id) {
        campaignsIndex.activeId = campaignsIndex.list[0].id;
        currentState = normalizeState(campaignsIndex.campaigns[campaignsIndex.activeId]);
        campaignsIndex.campaigns[campaignsIndex.activeId] = currentState;
    }

    await persistNow();
    return true;
}

export function exportActiveCampaignData() {
    const meta = getActiveCampaign();
    return {
        format: 'dm-panel-5e-campaign',
        version: 1,
        exportedAt: new Date().toISOString(),
        name: meta?.name || 'Campanha',
        state: currentState
    };
}

export async function importCampaignData(payload) {
    if (!payload || !payload.state) throw new Error('Arquivo de campanha inválido.');
    if (!campaignsIndex) await initStorage();

    if (campaignsIndex.activeId && currentState) {
        campaignsIndex.campaigns[campaignsIndex.activeId] = currentState;
    }

    const id = makeId();
    const name = String(payload.name || 'Campanha Importada').trim();
    const normalized = normalizeState(payload.state);

    campaignsIndex.list.push({ id, name, createdAt: Date.now() });
    campaignsIndex.campaigns[id] = normalized;
    campaignsIndex.activeId = id;
    currentState = normalized;
    await persistNow();
    return name;
}