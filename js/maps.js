import { getDmState, saveDmState } from './storage.js';
import { showToast } from './talespire.js';

const SETTLEMENT_TYPES = {
    vila:      { label: 'Vila',      cls: 'is-vila' },
    cidade:    { label: 'Cidade',    cls: 'is-cidade' },
    porto:     { label: 'Porto',     cls: 'is-porto' },
    fortaleza: { label: 'Fortaleza', cls: 'is-fortaleza' },
    capital:   { label: 'Capital',   cls: 'is-capital' }
};

const PRESETS = {
    vila:      { type: 'vila',      size: 10, gates: -1, citadel: 0, urban_castle: 0, plaza: 1, temple: 0, walls: 0, shantytown: 0, coast: 0, river: 1, greens: 1 },
    cidade:    { type: 'cidade',    size: 25, gates: -1, citadel: 1, urban_castle: 0, plaza: 1, temple: 1, walls: 1, shantytown: 1, coast: 0, river: 1, greens: 1 },
    porto:     { type: 'porto',     size: 28, gates: -1, citadel: 0, urban_castle: 0, plaza: 1, temple: 1, walls: 1, shantytown: 1, coast: 1, river: 1, greens: 1 },
    fortaleza: { type: 'fortaleza', size: 18, gates: -1, citadel: 1, urban_castle: 1, plaza: 0, temple: 0, walls: 1, shantytown: 0, coast: 0, river: 0, greens: 1 },
    capital:   { type: 'capital',   size: 40, gates: -1, citadel: 1, urban_castle: 1, plaza: 1, temple: 1, walls: 1, shantytown: 1, coast: 0, river: 1, greens: 1 }
};

const TOGGLE_FIELDS = [
    { key: 'citadel',      label: 'Cidadela' },
    { key: 'urban_castle', label: 'Castelo Urbano' },
    { key: 'plaza',        label: 'Praça' },
    { key: 'temple',       label: 'Templo' },
    { key: 'walls',        label: 'Muralhas' },
    { key: 'shantytown',   label: 'Periferia' },
    { key: 'coast',        label: 'Costa' },
    { key: 'river',        label: 'Rio' },
    { key: 'greens',       label: 'Áreas Verdes' }
];

const DIPLO_LABELS = {
    Ally:       { label: 'Aliados',    tone: 'is-ally' },
    Friendly:   { label: 'Amigáveis',  tone: 'is-friendly' },
    Suzerain:   { label: 'Suserano',   tone: 'is-ally' },
    Vassal:     { label: 'Vassalos',   tone: 'is-friendly' },
    Enemy:      { label: 'Inimigos',   tone: 'is-enemy' },
    Rival:      { label: 'Rivais',     tone: 'is-rival' },
    Suspicious: { label: 'Suspeitos',  tone: 'is-rival' },
    Suspicion:  { label: 'Suspeitos',  tone: 'is-rival' }
};

// Limpeza de eventuais mapas visuais antigos salvos no IndexedDB
const MAP_IDB_NAME = 'dm_panel_maps_db';
const MAP_IDB_STORE = 'world_svgs';

function openMapIdb() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(MAP_IDB_NAME, 1);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(MAP_IDB_STORE)) {
                db.createObjectStore(MAP_IDB_STORE);
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function deleteWorldSvgFromIdb(key) {
    if (!key) return;
    try {
        const db = await openMapIdb();
        await new Promise((resolve) => {
            const tx = db.transaction(MAP_IDB_STORE, 'readwrite');
            tx.objectStore(MAP_IDB_STORE).delete(key);
            tx.oncomplete = () => { db.close(); resolve(); };
            tx.onerror = () => { db.close(); resolve(); };
        });
    } catch { /* ignora se não existir */ }
}

let activeSubTab = 'generator'; // 'generator' | 'saved' | 'world'
let searchTerm = '';
let typeFilter = 'all';
let realmFilter = 'all';
let inlineEditId = null;
let genCustomUrl = '';
const collapsedIds = new Set();

// Estado da sub-aba Mundo (Azgaar)
let worldSection = 'states'; // 'states' | 'markers' | 'cultures' | 'religions'
let worldSearch = '';
const collapsedWorldIds = new Set();

// Controle do visualizador flutuante e confirmação de exclusão em lote
let mapOverlayEscBound = false;
let batchDeleteTimer = null;
let azgaarReloadTimer = null;

function esc(str = '') {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function norm(str = '') {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase();
}

function randomSeed() {
    return String(Math.floor(100000000 + Math.random() * 2000000000));
}

function cleanSeed(val) {
    const str = String(val ?? '').trim().replace(/[^\d]/g, '');
    return str || randomSeed();
}

function deterministicSeed(baseSeed, offsetId) {
    const numericBase = String(baseSeed || '').replace(/[^\d]/g, '');
    if (numericBase) {
        return `${numericBase}${String(offsetId || 1).padStart(4, '0')}`;
    }
    const str = `${baseSeed || 'azgaar'}_${offsetId || 1}`;
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return String((Math.abs(h >>> 0) % 2000000000) + 1000);
}

function slugify(name) {
    return norm(name).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'cidades';
}

function formatPop(num) {
    const n = Math.round(Number(num) || 0);
    if (n <= 0) return '—';
    return n.toLocaleString('pt-BR');
}

function formatGatesLabel(val) {
    const n = parseInt(val, 10);
    return Number.isFinite(n) && n >= 0 ? String(n) : 'Auto';
}

function ensureMapsState() {
    const state = getDmState();
    if (!Array.isArray(state.maps)) state.maps = [];
    if (state.world === undefined) state.world = null;
    return state;
}

// ==========================================
// VISUALIZADOR FLUTUANTE 100% (AZGAAR PERSISTENTE + CIDADES)
// ==========================================

function isAzgaarOverlayVisible() {
    const az = document.getElementById('dm-azgaar-overlay');
    return Boolean(az && !az.classList.contains('hidden') && az.style.display !== 'none');
}

function hideAzgaarOverlay() {
    const az = document.getElementById('dm-azgaar-overlay');
    if (!az) return;
    az.classList.add('hidden');
    az.style.display = 'none';
}

function closeTempMapViewer() {
    const existing = document.getElementById('dm-map-overlay');
    if (existing) existing.remove();
}

function closeMapViewer() {
    closeTempMapViewer();
    hideAzgaarOverlay();
}

function bindOverlayEscOnce() {
    if (mapOverlayEscBound) return;
    mapOverlayEscBound = true;
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && (document.getElementById('dm-map-overlay') || isAzgaarOverlayVisible())) {
            closeMapViewer();
        }
    });
}

function openPersistentAzgaarViewer(url) {
    closeTempMapViewer();
    bindOverlayEscOnce();

    let overlay = document.getElementById('dm-azgaar-overlay');
    if (overlay) {
        overlay.classList.remove('hidden');
        overlay.style.display = '';
        return;
    }

    overlay = document.createElement('div');
    overlay.id = 'dm-azgaar-overlay';
    overlay.className = 'dm-map-overlay';
    overlay.innerHTML = `
        <iframe class="dm-map-overlay-frame" id="dm-azgaar-ov-frame" src="${esc(url)}" allowfullscreen></iframe>
        <div class="dm-map-overlay-bar">
            <button type="button" class="dm-map-overlay-act" id="btn-azgaar-ov-reload" title="Recarregar Azgaar do zero (clique 2x)">🌍 Recarregar</button>
            <button type="button" class="dm-map-overlay-act" id="btn-azgaar-ov-ext" title="Abrir em nova janela/navegador">↗</button>
            <button type="button" class="dm-map-overlay-close" id="btn-azgaar-ov-close" title="Voltar ao Painel mantendo o mapa aberto (ESC)" aria-label="Minimizar mapa">✕</button>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector('#btn-azgaar-ov-close')?.addEventListener('click', hideAzgaarOverlay);

    const reloadBtn = overlay.querySelector('#btn-azgaar-ov-reload');
    reloadBtn?.addEventListener('click', () => {
        if (reloadBtn.dataset.confirming !== '1') {
            reloadBtn.dataset.confirming = '1';
            reloadBtn.textContent = '↺ Confirmar?';
            clearTimeout(azgaarReloadTimer);
            azgaarReloadTimer = setTimeout(() => {
                reloadBtn.dataset.confirming = '';
                reloadBtn.textContent = '🌍 Recarregar';
            }, 3500);
            return;
        }
        clearTimeout(azgaarReloadTimer);
        reloadBtn.dataset.confirming = '';
        reloadBtn.textContent = '🌍 Recarregar';

        const oldFrame = overlay.querySelector('#dm-azgaar-ov-frame');
        if (!oldFrame) return;
        const fresh = document.createElement('iframe');
        fresh.className = 'dm-map-overlay-frame';
        fresh.id = 'dm-azgaar-ov-frame';
        fresh.allowFullscreen = true;
        fresh.src = url;
        oldFrame.replaceWith(fresh);
    });

    overlay.querySelector('#btn-azgaar-ov-ext')?.addEventListener('click', () => {
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

function openMapViewer(url, { isWorld = false } = {}) {
    if (!url) return;
    if (isWorld) {
        openPersistentAzgaarViewer(url);
        return;
    }
    closeMapViewer();

    const overlay = document.createElement('div');
    overlay.id = 'dm-map-overlay';
    overlay.className = 'dm-map-overlay';
    overlay.innerHTML = `
        <iframe class="dm-map-overlay-frame" id="dm-map-ov-frame" src="${esc(url)}" allowfullscreen></iframe>
        <div class="dm-map-overlay-bar">
            <button type="button" class="dm-map-overlay-act" id="btn-map-ov-home" title="Recarregar mapa original">↺ Início</button>
            <button type="button" class="dm-map-overlay-act" id="btn-map-ov-ext" title="Abrir em nova janela/navegador">↗</button>
            <button type="button" class="dm-map-overlay-close" id="btn-map-ov-close" title="Fechar mapa (ESC)" aria-label="Fechar mapa">✕</button>
        </div>
    `;

    document.body.appendChild(overlay);
    bindOverlayEscOnce();

    overlay.querySelector('#btn-map-ov-close')?.addEventListener('click', closeMapViewer);

    overlay.querySelector('#btn-map-ov-home')?.addEventListener('click', () => {
        const oldFrame = overlay.querySelector('#dm-map-ov-frame');
        if (!oldFrame) return;
        const fresh = document.createElement('iframe');
        fresh.className = 'dm-map-overlay-frame';
        fresh.id = 'dm-map-ov-frame';
        fresh.allowFullscreen = true;
        fresh.src = url;
        oldFrame.replaceWith(fresh);
    });

    overlay.querySelector('#btn-map-ov-ext')?.addEventListener('click', () => {
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

// URL exatamente no padrão do Azgaar v1.161+ -> Watabou MFCG
export function buildWatabouCityUrl(params = {}, meta = {}) {
    const base = 'https://watabou.github.io/city-generator/';
    const qs = new URLSearchParams();

    const cleanName = String(meta.name ?? params.name ?? '').trim();
    const pop = Math.round(Number(meta.population ?? params.population ?? 0) || 0);
    const rawGates = parseInt(params.gates, 10);
    const gatesVal = Number.isFinite(rawGates) ? Math.max(-1, Math.min(100, rawGates)) : -1;

    qs.set('size', String(Math.max(6, Math.min(100, parseInt(params.size, 10) || 25))));
    qs.set('seed', cleanSeed(params.seed));
    if (cleanName) qs.set('name', cleanName);
    if (pop > 0) qs.set('population', String(pop));

    qs.set('citadel', params.citadel ? '1' : '0');
    qs.set('urban_castle', params.urban_castle ? '1' : '0');
    qs.set('plaza', params.plaza ? '1' : '0');
    qs.set('temple', params.temple ? '1' : '0');
    qs.set('walls', params.walls ? '1' : '0');
    qs.set('shantytown', params.shantytown ? '1' : '0');
    qs.set('coast', params.coast ? '1' : '0');
    qs.set('river', params.river ? '1' : '0');
    qs.set('greens', params.greens ? '1' : '0');
    if (params.hub && gatesVal < 0) qs.set('hub', '1');
    else qs.set('gates', String(gatesVal));

    if (params.coast && params.sea !== undefined && params.sea !== null && params.sea !== '') {
        qs.set('sea', String(params.sea));
    }

    return `${base}?${qs.toString().replace(/\+/g, '%20')}`;
}

export function buildAzgaarUrl(world = {}) {
    const base = 'https://azgaar.github.io/Fantasy-Map-Generator/';
    const qs = new URLSearchParams();
    if (world.seed) qs.set('seed', String(world.seed));
    if (world.width) qs.set('width', String(world.width));
    if (world.height) qs.set('height', String(world.height));
    const q = qs.toString();
    return q ? `${base}?${q}` : base;
}

function parseWatabouUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!/^https?:\/\//i.test(trimmed)) return null;
    try {
        const u = new URL(trimmed);
        const q = u.searchParams;
        const parsed = { url: trimmed, isWatabou: /watabou\.github\.io\/city-generator/i.test(trimmed) };
        if (!parsed.isWatabou) return parsed;

        const numOr = (k, def) => {
            const v = parseInt(q.get(k), 10);
            return Number.isFinite(v) ? v : def;
        };
        const flagOr = (k, def) => {
            if (!q.has(k)) return def;
            const v = q.get(k);
            return (v === '1' || v === 'true') ? 1 : 0;
        };

        parsed.name = q.get('name')?.trim() || '';
        parsed.population = numOr('population', 0);
        parsed.params = {
            size: Math.max(6, Math.min(100, numOr('size', 25))),
            seed: q.has('seed') ? cleanSeed(q.get('seed')) : randomSeed(),
            gates: Math.max(-1, Math.min(100, numOr('gates', -1))),
            citadel: flagOr('citadel', 0),
            urban_castle: flagOr('urban_castle', 0),
            plaza: flagOr('plaza', 0),
            temple: flagOr('temple', 0),
            walls: flagOr('walls', 0),
            shantytown: flagOr('shantytown', 0),
            coast: flagOr('coast', 0),
            river: flagOr('river', 0),
            greens: flagOr('greens', 1),
            hub: flagOr('hub', 0),
            sea: q.has('sea') ? q.get('sea') : ''
        };
        return parsed;
    } catch {
        return null;
    }
}

function getEffectiveCityUrl(mapObj) {
    if (mapObj?.customUrl && /^https?:\/\//i.test(mapObj.customUrl)) {
        return mapObj.customUrl;
    }
    return buildWatabouCityUrl(mapObj?.params || {}, {
        name: mapObj?.name || '',
        population: mapObj?.population || 0
    });
}

function normalizeMapEntry(raw, idx = 0) {
    if (!raw || typeof raw !== 'object') return null;
    const rawParams = raw.params && typeof raw.params === 'object' ? raw.params : raw;
    const type = SETTLEMENT_TYPES[raw.type] ? raw.type : 'cidade';
    const rawGates = parseInt(rawParams.gates, 10);

    const params = {
        size: Math.max(6, Math.min(100, parseInt(rawParams.size, 10) || 25)),
        seed: cleanSeed(rawParams.seed),
        gates: Number.isFinite(rawGates) ? Math.max(-1, Math.min(100, rawGates)) : -1,
        citadel: Number(rawParams.citadel) ? 1 : 0,
        urban_castle: Number(rawParams.urban_castle) ? 1 : 0,
        plaza: Number(rawParams.plaza) ? 1 : 0,
        temple: Number(rawParams.temple) ? 1 : 0,
        walls: Number(rawParams.walls) ? 1 : 0,
        shantytown: Number(rawParams.shantytown ?? rawParams.shanty) ? 1 : 0,
        coast: Number(rawParams.coast) ? 1 : 0,
        river: Number(rawParams.river) ? 1 : 0,
        greens: rawParams.greens === undefined ? 1 : (Number(rawParams.greens) ? 1 : 0),
        hub: Number(rawParams.hub) ? 1 : 0,
        sea: rawParams.sea !== undefined && rawParams.sea !== null ? String(rawParams.sea) : ''
    };

    const name = String(raw.name || `Cidade ${idx + 1}`).trim();
    const population = Number(raw.population) || 0;
    const customUrl = typeof raw.customUrl === 'string' && /^https?:\/\//i.test(raw.customUrl.trim())
        ? raw.customUrl.trim()
        : '';

    return {
        id: String(raw.id || `map_${Date.now()}_${idx}`),
        name,
        type,
        realm: String(raw.realm || '').trim(),
        culture: String(raw.culture || '').trim(),
        population,
        x: Number.isFinite(Number(raw.x)) ? Number(raw.x) : null,
        y: Number.isFinite(Number(raw.y)) ? Number(raw.y) : null,
        notes: String(raw.notes || '').trim(),
        source: raw.source || (String(raw.id || '').startsWith('azg_') ? 'azgaar' : 'manual'),
        generator: raw.generator || 'watabou-city',
        params,
        customUrl,
        url: customUrl || buildWatabouCityUrl(params, { name, population }),
        updatedAt: raw.updatedAt || new Date().toISOString()
    };
}

function downloadJsonFile(payload, fileName) {
    try {
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        return true;
    } catch (err) {
        console.error('Erro ao exportar JSON de mapas:', err);
        return false;
    }
}

function exportAllMapsJson() {
    const state = ensureMapsState();
    if (state.maps.length === 0) {
        showToast('Nenhuma cidade salva para exportar.', 2600);
        return;
    }
    const payload = {
        schema: 'talespire-dm-maps',
        version: 1,
        exportedAt: new Date().toISOString(),
        maps: state.maps
    };
    const fileName = `mapas-cidades-5e-${new Date().toISOString().slice(0, 10)}.json`;
    if (downloadJsonFile(payload, fileName)) {
        showToast(`<strong>${state.maps.length}</strong> cidade(s) exportada(s) em JSON.`, 3200);
    } else {
        showToast('<strong>Erro</strong> ao exportar JSON.', 3000);
    }
}

function exportSingleMapJson(mapObj) {
    const payload = {
        schema: 'talespire-dm-maps',
        version: 1,
        exportedAt: new Date().toISOString(),
        maps: [mapObj]
    };
    const fileName = `mapa-${slugify(mapObj.name)}.json`;
    if (downloadJsonFile(payload, fileName)) {
        showToast(`<strong>${esc(mapObj.name)}</strong> exportada (<code>${fileName}</code>).`, 3200);
    } else {
        showToast('<strong>Erro</strong> ao exportar cidade.', 3000);
    }
}

function exportWorldJson() {
    const state = ensureMapsState();
    if (!state.world) {
        showToast('Nenhum mundo carregado para exportar.', 2600);
        return;
    }
    const payload = {
        schema: 'talespire-dm-world',
        version: 1,
        exportedAt: new Date().toISOString(),
        world: state.world
    };
    const fileName = `atlas-${slugify(state.world.name)}.json`;
    if (downloadJsonFile(payload, fileName)) {
        showToast(`Atlas <strong>${esc(state.world.name)}</strong> exportado em JSON leve.`, 3200);
    } else {
        showToast('<strong>Erro</strong> ao exportar Atlas.', 3000);
    }
}

function importMapsFromJsonText(text) {
    const parsed = JSON.parse(String(text || ''));
    let rawList = [];

    if (Array.isArray(parsed)) rawList = parsed;
    else if (Array.isArray(parsed?.maps)) rawList = parsed.maps;
    else if (parsed?.map && typeof parsed.map === 'object') rawList = [parsed.map];
    else if (parsed && typeof parsed === 'object' && (parsed.name || parsed.params || parsed.seed)) rawList = [parsed];

    const normalized = rawList.map((item, idx) => normalizeMapEntry(item, idx)).filter(Boolean);
    if (normalized.length === 0) {
        showToast('<strong>JSON inválido:</strong> nenhuma cidade encontrada.', 3400);
        return;
    }

    const state = ensureMapsState();
    let added = 0;
    let updated = 0;

    normalized.forEach(entry => {
        const existingIdx = state.maps.findIndex(
            m => m.id === entry.id || norm(m.name) === norm(entry.name)
        );
        if (existingIdx >= 0) {
            entry.id = state.maps[existingIdx].id;
            state.maps[existingIdx] = entry;
            updated++;
        } else {
            state.maps.unshift(entry);
            added++;
        }
    });

    saveDmState(true);
    activeSubTab = 'saved';
    renderMapsTab();

    const parts = [];
    if (added > 0) parts.push(`${added} adicionada(s)`);
    if (updated > 0) parts.push(`${updated} atualizada(s)`);
    showToast(`Mapas importados: <strong>${parts.join(' • ')}</strong>.`, 3400);
}

// ==========================================
// IMPORTAÇÃO LEVE DO AZGAAR (FIEL AO WATABOU)
// ==========================================

function mapAzgaarPopToWatabouSize(pop, urbanDensity = 10) {
    const density = Math.max(1, Number(urbanDensity) || 10);
    const p = Math.max(1, Number(pop) || 1);
    return Math.min(100, Math.max(6, Math.ceil(2.13 * Math.pow(p / density, 0.385))));
}

function classifyAzgaarBurg(b, pop) {
    if (b.capital || b.group === 'capital') return 'capital';
    if (Number(b.port) > 0) return 'porto';
    if (b.group === 'fort' || (b.citadel && b.walls && pop < 8000)) return 'fortaleza';
    if (b.group === 'city' || pop >= 3000 || b.walls || b.plaza) return 'cidade';
    return 'vila';
}

function createAzgaarCellAccessor(pack, parsed) {
    const rawCells = pack?.cells || parsed?.cells;
    if (!rawCells) return null;

    const arr = Array.isArray(rawCells)
        ? rawCells
        : (Array.isArray(rawCells.cells) ? rawCells.cells : null);

    if (arr && arr.length > 0) {
        const byId = new Map();
        arr.forEach((c, idx) => {
            if (!c || typeof c !== 'object') return;
            const id = Number.isFinite(Number(c.i)) ? Number(c.i) : idx;
            byId.set(id, c);
        });
        if (byId.size > 0) {
            return {
                hasData: true,
                getRiver: (id) => Number(byId.get(id)?.r) || 0,
                getPoint: (id) => {
                    const c = byId.get(id);
                    if (!c) return null;
                    if (Array.isArray(c.p) && c.p.length >= 2) return c.p;
                    if (Number.isFinite(Number(c.x)) && Number.isFinite(Number(c.y))) return [Number(c.x), Number(c.y)];
                    return null;
                },
                getHaven: (id) => Number(byId.get(id)?.haven) || 0,
                getRouteCount: (id) => { const r = byId.get(id)?.routes; return r && typeof r === 'object' ? Object.keys(r).length : 0; },
                getNeighbors: (id) => byId.get(id)?.c || [],
                getHeight: (id) => Number(byId.get(id)?.h ?? 100)
            };
        }
    }

    if (Array.isArray(rawCells.p) && rawCells.p.length > 0) {
        return {
            hasData: true,
            getRiver: (id) => Number(rawCells.r?.[id]) || 0,
            getPoint: (id) => rawCells.p?.[id] || null,
            getHaven: (id) => Number(rawCells.haven?.[id]) || 0,
            getRouteCount: (id) => { const r = rawCells.routes?.[id]; return r && typeof r === 'object' ? Object.keys(r).length : 0; },
            getNeighbors: (id) => rawCells.c?.[id] || [],
            getHeight: (id) => Number(rawCells.h?.[id] ?? 100)
        };
    }

    return null;
}

function computeAzgaarSeaAngle(b, cellId, cellAcc) {
    if (!cellAcc?.hasData || !Number.isFinite(cellId)) return '';
    const bp = cellAcc.getPoint(cellId);
    const bx = Number.isFinite(Number(bp?.[0])) ? Number(bp[0]) : Number(b.x);
    const by = Number.isFinite(Number(bp?.[1])) ? Number(bp[1]) : Number(b.y);
    if (!Number.isFinite(bx) || !Number.isFinite(by)) return '';

    let wx = null;
    let wy = null;

    const havenId = cellAcc.getHaven(cellId);
    if (havenId > 0) {
        const hp = cellAcc.getPoint(havenId);
        if (Array.isArray(hp) && hp.length >= 2) {
            wx = Number(hp[0]);
            wy = Number(hp[1]);
        }
    }

    if (wx === null || wy === null) {
        const neighbors = cellAcc.getNeighbors(cellId);
        const waterPts = neighbors
            .filter(nid => cellAcc.getHeight(nid) < 20)
            .map(nid => cellAcc.getPoint(nid))
            .filter(pt => Array.isArray(pt) && pt.length >= 2);
        if (waterPts.length > 0) {
            wx = waterPts.reduce((s, pt) => s + Number(pt[0]), 0) / waterPts.length;
            wy = waterPts.reduce((s, pt) => s + Number(pt[1]), 0) / waterPts.length;
        }
    }

    if (wx === null || wy === null) return '';

    let seaVal = Math.atan2(by - wy, wx - bx) / Math.PI;
    if (seaVal < 0) seaVal += 2;
    return String(Math.round(seaVal * 100) / 100);
}

function parseAzgaarJson(parsed, options = {}) {
    if (parsed?.schema === 'talespire-dm-world' && parsed.world) {
        return { world: parsed.world, cities: [], usedFullCells: false };
    }

    const pack = parsed?.pack || parsed;
    const info = parsed?.info || {};
    const settings = parsed?.settings || {};

    if (!pack || (!Array.isArray(pack.states) && !Array.isArray(pack.burgs))) {
        throw new Error('Arquivo não parece ser um JSON exportado do Azgaar (Full ou Minimal).');
    }

    const popRate = Number(settings.populationRate) || 1000;
    const urbanization = Number(settings.urbanization) || 1;
    const urbanDensity = Number(settings.urbanDensity) || 10;
    const rawNotes = Array.isArray(parsed.notes) ? parsed.notes : [];
    const notesById = new Map();
    rawNotes.forEach(n => {
        if (n?.id) notesById.set(String(n.id), { name: String(n.name || '').trim(), legend: String(n.legend || '').trim() });
    });

    const rawStates = Array.isArray(pack.states) ? pack.states : [];
    const rawBurgs = Array.isArray(pack.burgs) ? pack.burgs : [];
    const rawCultures = Array.isArray(pack.cultures) ? pack.cultures : [];
    const rawReligions = Array.isArray(pack.religions) ? pack.religions : [];
    const rawMarkers = Array.isArray(pack.markers) ? pack.markers : [];
    const rawRivers = Array.isArray(pack.rivers) ? pack.rivers : [];
    const cellAcc = createAzgaarCellAccessor(pack, parsed);

    const riverCellSet = new Set();
    const riverPoints = [];
    rawRivers.forEach(r => {
        if (!r) return;
        if (Array.isArray(r.cells)) {
            r.cells.forEach(cId => {
                const n = Number(cId);
                if (Number.isFinite(n)) riverCellSet.add(n);
            });
        }
        if (Array.isArray(r.points)) {
            r.points.forEach(pt => {
                if (Array.isArray(pt) && pt.length >= 2) {
                    riverPoints.push([Number(pt[0]), Number(pt[1])]);
                }
            });
        }
    });

    const stateNameById = new Map();
    const cultureNameById = new Map();
    const burgNameById = new Map();

    rawStates.forEach((s, idx) => {
        if (s && s.name && !s.removed) stateNameById.set(s.i ?? idx, String(s.name).trim());
    });
    rawCultures.forEach((c, idx) => {
        if (c && c.name && !c.removed) cultureNameById.set(c.i ?? idx, String(c.name).trim());
    });
    rawBurgs.forEach((b, idx) => {
        if (b && b.name && !b.removed) burgNameById.set(b.i ?? idx, String(b.name).trim());
    });

    const states = rawStates
        .filter((s, idx) => s && idx > 0 && !s.removed && s.name && s.name !== 'Neutrals')
        .map(s => {
            const diplomacy = {};
            if (Array.isArray(s.diplomacy)) {
                s.diplomacy.forEach((rel, targetId) => {
                    if (!rel || rel === 'x' || rel === 'Neutral' || rel === 'Unknown') return;
                    const targetName = stateNameById.get(targetId);
                    if (!targetName || targetId === s.i) return;
                    if (!diplomacy[rel]) diplomacy[rel] = [];
                    diplomacy[rel].push(targetName);
                });
            }

            const ruralPop = Math.round((Number(s.rural) || 0) * popRate);
            const urbanPop = Math.round((Number(s.urban) || 0) * popRate * urbanization);
            const noteEntry = notesById.get(`state${s.i}`);

            return {
                id: s.i,
                name: String(s.name).trim(),
                fullName: String(s.fullName || s.name).trim(),
                form: String(s.formName || s.form || '').trim(),
                color: String(s.color || '#c93b3b'),
                capital: burgNameById.get(s.capital) || '',
                culture: cultureNameById.get(s.culture) || '',
                burgsCount: Number(s.burgs) || 0,
                population: ruralPop + urbanPop,
                diplomacy,
                note: noteEntry?.legend || ''
            };
        })
        .sort((a, b) => b.population - a.population);

    const cultures = rawCultures
        .filter((c, idx) => c && idx > 0 && !c.removed && c.name)
        .map(c => ({
            id: c.i,
            name: String(c.name).trim(),
            type: String(c.type || '').trim(),
            color: String(c.color || '#94a3b8')
        }));

    const religions = rawReligions
        .filter((r, idx) => r && idx > 0 && !r.removed && r.name)
        .map(r => ({
            id: r.i,
            name: String(r.name).trim(),
            type: String(r.type || '').trim(),
            form: String(r.form || '').trim(),
            deity: String(r.deity || '').trim(),
            color: String(r.color || '#94a3b8')
        }));

    const markers = rawMarkers
        .filter(m => m && !m.removed)
        .map((m, idx) => {
            const noteEntry = notesById.get(`marker${m.i ?? idx}`);
            const name = noteEntry?.name || String(m.name || m.type || `Ponto ${idx + 1}`).trim();
            const legend = noteEntry?.legend || String(m.note || '').trim();
            return {
                id: m.i ?? idx,
                icon: String(m.icon || '📍'),
                type: String(m.type || 'Local').trim(),
                name,
                legend
            };
        });

    const cityMode = options.cityMode || 'all';
    const mapSeed = String(info.seed || info.mapId || 'azgaar').trim();

    let burgs = rawBurgs
        .filter((b, idx) => b && idx > 0 && !b.removed && b.name)
        .map(b => {
            const name = String(b.name).trim();
            const pop = Math.round((Number(b.population) || 0) * popRate * urbanization);
            const type = classifyAzgaarBurg(b, pop);
            const realm = stateNameById.get(b.state) || 'Terras Livres';
            const culture = cultureNameById.get(b.culture) || '';

            const mfcgSeedStr = String(b.MFCG ?? '').replace(/[^\d]/g, '');
            const seed = mfcgSeedStr || deterministicSeed(mapSeed, b.i);

            const cellId = Number(b.cell);
            let hasRiver = Boolean(
                b.river
                || (cellAcc?.hasData && cellId >= 0 && cellAcc.getRiver(cellId) > 0)
                || (Number.isFinite(cellId) && riverCellSet.has(cellId))
            );
            if (!hasRiver && riverPoints.length > 0 && Number.isFinite(Number(b.x)) && Number.isFinite(Number(b.y))) {
                const bx = Number(b.x);
                const by = Number(b.y);
                hasRiver = riverPoints.some(([rx, ry]) => {
                    const dx = rx - bx;
                    const dy = ry - by;
                    return (dx * dx + dy * dy) <= 16;
                });
            }

            const havenId = cellAcc?.hasData && Number.isFinite(cellId) ? cellAcc.getHaven(cellId) : null;
            const isCoast = (Number(b.port) > 0 && (havenId === null || havenId > 0)) ? 1 : 0;
            const sea = isCoast ? computeAzgaarSeaAngle(b, cellId, cellAcc) : '';
            const hub = (cellAcc?.hasData && Number.isFinite(cellId) && cellAcc.getRouteCount(cellId) >= 4) ? 1 : 0;
            const size = mapAzgaarPopToWatabouSize(pop, urbanDensity);

            const params = {
                size,
                seed,
                gates: -1,
                citadel: b.citadel ? 1 : 0,
                urban_castle: (b.citadel && Number(b.i) % 2 === 0) ? 1 : 0,
                plaza: b.plaza ? 1 : 0,
                temple: b.temple ? 1 : 0,
                walls: b.walls ? 1 : 0,
                shantytown: (b.shanty || b.shantytown) ? 1 : 0,
                coast: isCoast,
                river: hasRiver ? 1 : 0,
                greens: b.plaza ? 1 : 0,
                hub,
                sea
            };

            const customUrl = typeof b.link === 'string' && /^https?:\/\//i.test(b.link.trim())
                ? b.link.trim()
                : '';

            const parsedCustom = customUrl ? parseWatabouUrl(customUrl) : null;
            const finalParams = parsedCustom?.params ? { ...params, ...parsedCustom.params } : params;
            const finalUrl = customUrl || buildWatabouCityUrl(finalParams, { name, population: pop });

            const burgNote = notesById.get(`burg${b.i}`)?.legend || '';
            const noteParts = [`Reino: ${realm}`];
            if (culture) noteParts.push(`Cultura: ${culture}`);
            if (pop > 0) noteParts.push(`Pop.: ~${formatPop(pop)}`);
            if (burgNote) noteParts.push(burgNote);

            return {
                id: `azg_${mapSeed}_${b.i}`,
                name,
                type,
                realm,
                culture,
                population: pop,
                x: Number.isFinite(Number(b.x)) ? Number(b.x) : null,
                y: Number.isFinite(Number(b.y)) ? Number(b.y) : null,
                notes: noteParts.join(' • '),
                source: 'azgaar',
                generator: 'watabou-city',
                params: finalParams,
                customUrl,
                url: finalUrl,
                updatedAt: new Date().toISOString()
            };
        })
        .sort((a, b) => (b.type === 'capital') - (a.type === 'capital') || b.population - a.population);

    const totalBurgsInWorld = burgs.length;

    if (cityMode === 'none') {
        burgs = [];
    } else if (cityMode === 'capitals') {
        burgs = burgs.filter(b => b.type === 'capital');
    } else if (cityMode === 'major') {
        burgs = burgs.filter(b => b.type !== 'vila');
    } else if (cityMode === 'top50') {
        burgs = burgs.slice(0, 50);
    }

    const world = {
        name: String(info.mapName || 'Continente Importado').trim(),
        seed: String(info.seed || '').trim(),
        width: Number(info.width) || 0,
        height: Number(info.height) || 0,
        version: String(info.version || '').trim(),
        totalBurgs: totalBurgsInWorld,
        importedAt: new Date().toISOString(),
        states,
        cultures,
        religions,
        markers
    };

    return { world, cities: burgs, usedFullCells: Boolean(cellAcc?.hasData) };
}

function importAzgaarFromJsonText(text, options) {
    const parsed = JSON.parse(String(text || ''));
    const { world, cities, usedFullCells } = parseAzgaarJson(parsed, options);
    const state = ensureMapsState();

    state.world = world;
    collapsedWorldIds.clear();

    let added = 0;
    let updated = 0;
    if (cities.length > 0) {
        cities.forEach(entry => {
            const idx = state.maps.findIndex(m => m.id === entry.id || norm(m.name) === norm(entry.name));
            if (idx >= 0) {
                entry.id = state.maps[idx].id;
                state.maps[idx] = entry;
                updated++;
            } else {
                state.maps.push(entry);
                added++;
            }
        });
    }

    saveDmState(true);
    activeSubTab = 'world';
    realmFilter = 'all';
    renderMapsTab();

    const cityMsg = cities.length > 0 ? ` • <strong>${added + updated}</strong> cidades` : '';
    const modeTag = usedFullCells ? ' (Full: costa/rios exatos)' : ' (Minimal)';
    showToast(`Mundo <strong>${esc(world.name)}</strong> importado${modeTag}${cityMsg}.`, 4200);
}

async function copyUrlToClipboard(url, label = 'Link do mapa') {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(url);
        } else {
            const ta = document.createElement('textarea');
            ta.value = url;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        showToast(`<strong>${esc(label)}</strong> copiado!`, 2400);
    } catch {
        showToast('Não foi possível copiar o link.', 2600);
    }
}

// ==========================================
// FORMULÁRIO DO GERADOR (NOVAS CIDADES)
// ==========================================

function readFormValues(root) {
    const rawGates = parseInt(root.querySelector('#dm-map-gates')?.value, 10);
    const params = {
        size: parseInt(root.querySelector('#dm-map-size')?.value, 10) || 25,
        gates: Number.isFinite(rawGates) ? rawGates : -1,
        seed: cleanSeed(root.querySelector('#dm-map-seed')?.value)
    };
    TOGGLE_FIELDS.forEach(f => {
        params[f.key] = root.querySelector(`#dm-map-opt-${f.key}`)?.checked ? 1 : 0;
    });

    const name = root.querySelector('#dm-map-name')?.value.trim() || '';
    const type = root.querySelector('#dm-map-type')?.value || 'cidade';
    const realm = root.querySelector('#dm-map-realm')?.value.trim() || '';
    const notes = root.querySelector('#dm-map-notes')?.value.trim() || '';

    const generatedUrl = buildWatabouCityUrl(params, { name });
    const url = genCustomUrl || generatedUrl;

    return { name, type, realm, notes, params, customUrl: genCustomUrl, url };
}

function fillFormValues(root, data) {
    const setVal = (sel, val) => { const el = root.querySelector(sel); if (el) el.value = val; };
    setVal('#dm-map-name', data.name || '');
    setVal('#dm-map-type', SETTLEMENT_TYPES[data.type] ? data.type : 'cidade');
    setVal('#dm-map-realm', data.realm || '');
    setVal('#dm-map-notes', data.notes || '');
    setVal('#dm-map-size', data.params.size ?? 25);
    setVal('#dm-map-gates', data.params.gates ?? -1);
    setVal('#dm-map-seed', cleanSeed(data.params.seed));

    TOGGLE_FIELDS.forEach(f => {
        const cb = root.querySelector(`#dm-map-opt-${f.key}`);
        if (cb) cb.checked = Boolean(data.params[f.key]);
    });

    genCustomUrl = data.customUrl || '';
    syncFormLiveReadouts(root);
}

function syncFormLiveReadouts(root, { skipUrlInput = false } = {}) {
    const sizeVal = root.querySelector('#dm-map-size')?.value || '25';
    const gatesVal = root.querySelector('#dm-map-gates')?.value ?? '-1';
    const sizeOut = root.querySelector('#dm-map-size-val');
    const gatesOut = root.querySelector('#dm-map-gates-val');
    if (sizeOut) sizeOut.textContent = sizeVal;
    if (gatesOut) gatesOut.textContent = formatGatesLabel(gatesVal);

    if (!skipUrlInput) {
        const urlInput = root.querySelector('#dm-map-url-input');
        if (urlInput) urlInput.value = readFormValues(root).url;
    }

    const customHint = root.querySelector('#dm-map-custom-url-hint');
    if (customHint) customHint.classList.toggle('hidden', !genCustomUrl);

    root.querySelectorAll('input[type="range"]').forEach(el => {
        const min = Number(el.min) || 0;
        const max = Number(el.max) || 100;
        const pct = ((Number(el.value) - min) / (max - min)) * 100;
        el.style.setProperty('--fill', `${pct}%`);
    });
}

function buildFeatureSummary(params = {}) {
    const active = TOGGLE_FIELDS.filter(f => params[f.key]).map(f => f.label);
    return `Tam. ${params.size} • Portões ${formatGatesLabel(params.gates)}${active.length ? ` • ${active.join(', ')}` : ''}`;
}

function getFilteredMaps(state) {
    const term = norm(searchTerm);
    return state.maps.filter(m => {
        if (typeFilter !== 'all' && m.type !== typeFilter) return false;
        if (realmFilter !== 'all' && m.realm !== realmFilter) return false;
        if (!term) return true;
        const typeLabel = SETTLEMENT_TYPES[m.type]?.label || m.type;
        const featText = buildFeatureSummary(m.params);
        return norm(`${m.name} ${typeLabel} ${m.realm || ''} ${m.culture || ''} ${m.notes} ${m.params?.seed} ${featText}`).includes(term);
    });
}

function getActiveFilterLabel() {
    const parts = [];
    if (typeFilter !== 'all') parts.push(SETTLEMENT_TYPES[typeFilter]?.label || typeFilter);
    if (realmFilter !== 'all') parts.push(realmFilter);
    if (searchTerm.trim()) parts.push(`"${searchTerm.trim()}"`);
    return parts.length > 0 ? parts.join(' • ') : 'Todas';
}

function resetBatchDeleteConfirm(root) {
    clearTimeout(batchDeleteTimer);
    const btn = root?.querySelector('#dm-map-btn-del-filtered');
    if (btn) btn.dataset.confirming = '';
}

function syncRealmFilterDropdown(root, maps) {
    const wrap = root.querySelector('#dm-map-realm-wrap');
    const sel = root.querySelector('#dm-map-realm-filter');
    if (!wrap || !sel) return;

    const realms = [...new Set(maps.map(m => m.realm).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    if (realms.length === 0) {
        wrap.classList.add('hidden');
        realmFilter = 'all';
        return;
    }

    wrap.classList.remove('hidden');
    if (realmFilter !== 'all' && !realms.includes(realmFilter)) realmFilter = 'all';

    sel.innerHTML = `<option value="all">Todos os Reinos (${realms.length})</option>` +
        realms.map(r => `<option value="${esc(r)}" ${r === realmFilter ? 'selected' : ''}>${esc(r)}</option>`).join('');
}

// ==========================================
// EDITOR INLINE NO CARD DA CIDADE SALVA
// ==========================================

function renderInlineCityEditor(m) {
    const p = m.params || {};
    const effectiveUrl = getEffectiveCityUrl(m);
    const rawGates = Number.isFinite(parseInt(p.gates, 10)) ? parseInt(p.gates, 10) : -1;

    return `
        <div class="dm-map-inline-edit" data-inline-form="${esc(m.id)}">
            <div class="dm-map-row-2">
                <label class="dm-map-field">
                    <span>NOME</span>
                    <input type="text" class="ed-name" value="${esc(m.name)}" placeholder="Nome da cidade">
                </label>
                <label class="dm-map-field">
                    <span>TIPO</span>
                    <select class="ed-type">
                        ${Object.entries(SETTLEMENT_TYPES).map(([k, v]) =>
                            `<option value="${k}" ${m.type === k ? 'selected' : ''}>${v.label}</option>`
                        ).join('')}
                    </select>
                </label>
            </div>

            <label class="dm-map-field">
                <span>REINO / REGIÃO</span>
                <input type="text" class="ed-realm" value="${esc(m.realm || '')}" placeholder="Ex.: Costa da Espada">
            </label>

            <label class="dm-map-field">
                <span>LINK DO MAPA (COLE A URL DO WATABOU E CLIQUE EM ATUALIZAR)</span>
                <div class="dm-map-url-row">
                    <input type="url" class="ed-url" value="${esc(effectiveUrl)}" placeholder="https://watabou.github.io/city-generator/?...">
                </div>
                <span class="dm-map-url-hint ed-url-status hidden"></span>
            </label>

            <label class="dm-map-field">
                <span>NOTAS</span>
                <textarea class="ed-notes" rows="2" placeholder="Governante, taverna, ganchos...">${esc(m.notes || '')}</textarea>
            </label>

            <details class="dm-map-adv-details">
                <summary>Parâmetros do Watabou (Seed, Tamanho e Opções)</summary>
                <div class="dm-map-adv-body">
                    <div class="dm-map-row-2">
                        <label class="dm-map-field">
                            <span>TAMANHO: <strong class="ed-size-val">${p.size || 25}</strong></span>
                            <input type="range" class="ed-size" min="6" max="100" value="${p.size || 25}">
                        </label>
                        <label class="dm-map-field">
                            <span>PORTÕES: <strong class="ed-gates-val">${formatGatesLabel(rawGates)}</strong></span>
                            <input type="range" class="ed-gates" min="-1" max="100" value="${rawGates}">
                        </label>
                    </div>
                    <div class="dm-map-seed-row">
                        <label class="dm-map-field" style="flex:1;">
                            <span>SEED</span>
                            <input type="text" inputmode="numeric" class="ed-seed" value="${esc(cleanSeed(p.seed))}">
                        </label>
                        <button type="button" class="dm-map-btn ed-btn-seed" title="Sortear nova seed">🎲</button>
                    </div>
                    <div class="dm-map-toggles">
                        ${TOGGLE_FIELDS.map(f => `
                            <label class="dm-map-toggle">
                                <input type="checkbox" class="ed-opt" data-opt-key="${f.key}" ${p[f.key] ? 'checked' : ''}>
                                <span>${f.label}</span>
                            </label>
                        `).join('')}
                    </div>
                    <button type="button" class="dm-map-btn ed-btn-rebuild" style="align-self:flex-start;">↺ Regerar link pelos parâmetros acima</button>
                </div>
            </details>

            <div class="dm-map-card-actions">
                <button type="button" class="dm-map-btn-accent ed-btn-save">💾 ATUALIZAR CIDADE</button>
                <button type="button" class="dm-map-btn ed-btn-test">🗺️ Testar Link</button>
                <button type="button" class="dm-map-btn ed-btn-cancel">Cancelar</button>
            </div>
        </div>
    `;
}

function bindInlineCityEditorEvents(card, m, root) {
    const box = card.querySelector('.dm-map-inline-edit');
    if (!box) return;

    let urlManuallyEdited = Boolean(m.customUrl);
    let keptSea = m.params?.sea || '';
    let keptHub = m.params?.hub ? 1 : 0;

    const setStatus = (msg = '') => {
        const el = box.querySelector('.ed-url-status');
        if (!el) return;
        el.textContent = msg;
        el.classList.toggle('hidden', !msg);
    };

    const readInlineParams = () => {
        const rawGates = parseInt(box.querySelector('.ed-gates')?.value, 10);
        const params = {
            size: parseInt(box.querySelector('.ed-size')?.value, 10) || 25,
            gates: Number.isFinite(rawGates) ? rawGates : -1,
            seed: cleanSeed(box.querySelector('.ed-seed')?.value),
            hub: keptHub,
            sea: keptSea
        };
        box.querySelectorAll('.ed-opt').forEach(cb => {
            params[cb.dataset.optKey] = cb.checked ? 1 : 0;
        });
        return params;
    };

    const rebuildUrlFromControls = () => {
        const name = box.querySelector('.ed-name')?.value.trim() || m.name;
        const params = readInlineParams();
        const urlInp = box.querySelector('.ed-url');
        if (urlInp) urlInp.value = buildWatabouCityUrl(params, { name, population: m.population || 0 });
        urlManuallyEdited = false;
        setStatus('');
    };

    const syncInlineSliders = () => {
        const sVal = box.querySelector('.ed-size')?.value || '25';
        const gVal = box.querySelector('.ed-gates')?.value ?? '-1';
        const sOut = box.querySelector('.ed-size-val');
        const gOut = box.querySelector('.ed-gates-val');
        if (sOut) sOut.textContent = sVal;
        if (gOut) gOut.textContent = formatGatesLabel(gVal);
    };

    box.querySelectorAll('.ed-size, .ed-gates, .ed-seed, .ed-opt').forEach(el => {
        el.addEventListener('input', () => { syncInlineSliders(); rebuildUrlFromControls(); });
        el.addEventListener('change', () => { syncInlineSliders(); rebuildUrlFromControls(); });
    });

    box.querySelector('.ed-name')?.addEventListener('input', () => {
        if (!urlManuallyEdited) rebuildUrlFromControls();
    });

    box.querySelector('.ed-btn-seed')?.addEventListener('click', () => {
        const seedInp = box.querySelector('.ed-seed');
        if (seedInp) seedInp.value = randomSeed();
        rebuildUrlFromControls();
    });

    box.querySelector('.ed-btn-rebuild')?.addEventListener('click', () => {
        rebuildUrlFromControls();
        showToast('Link regerado a partir dos parâmetros.', 2000);
    });

    box.querySelector('.ed-url')?.addEventListener('input', (e) => {
        const raw = e.target.value.trim();
        urlManuallyEdited = Boolean(raw);
        const parsed = parseWatabouUrl(raw);
        if (parsed?.isWatabou && parsed.params) {
            keptSea = parsed.params.sea || '';
            keptHub = parsed.params.hub ? 1 : 0;
            const setVal = (sel, val) => { const el = box.querySelector(sel); if (el) el.value = val; };
            setVal('.ed-size', parsed.params.size);
            setVal('.ed-gates', parsed.params.gates);
            setVal('.ed-seed', parsed.params.seed);
            box.querySelectorAll('.ed-opt').forEach(cb => {
                cb.checked = Boolean(parsed.params[cb.dataset.optKey]);
            });
            syncInlineSliders();
            setStatus('✓ Link do Watabou detectado — clique em ATUALIZAR CIDADE para salvar.');
        } else if (/^https?:\/\//i.test(raw)) {
            setStatus('✓ Link personalizado pronto — clique em ATUALIZAR CIDADE para salvar.');
        } else {
            setStatus('');
        }
    });

    box.querySelector('.ed-btn-test')?.addEventListener('click', () => {
        const u = box.querySelector('.ed-url')?.value.trim();
        if (u) openMapViewer(u);
    });

    box.querySelector('.ed-btn-cancel')?.addEventListener('click', () => {
        inlineEditId = null;
        renderSavedList(root);
    });

    box.querySelector('.ed-btn-save')?.addEventListener('click', () => {
        const name = box.querySelector('.ed-name')?.value.trim();
        if (!name) {
            showToast('<strong>Informe o nome</strong> da cidade.', 2400);
            box.querySelector('.ed-name')?.focus();
            return;
        }

        const params = readInlineParams();
        const urlField = box.querySelector('.ed-url')?.value.trim() || '';
        const customUrl = urlManuallyEdited && /^https?:\/\//i.test(urlField) ? urlField : '';
        const finalUrl = customUrl || buildWatabouCityUrl(params, { name, population: m.population || 0 });

        const state = ensureMapsState();
        const idx = state.maps.findIndex(item => item.id === m.id);
        if (idx >= 0) {
            state.maps[idx] = {
                ...state.maps[idx],
                name,
                type: box.querySelector('.ed-type')?.value || m.type,
                realm: box.querySelector('.ed-realm')?.value.trim() || '',
                notes: box.querySelector('.ed-notes')?.value.trim() || '',
                params,
                customUrl,
                url: finalUrl,
                updatedAt: new Date().toISOString()
            };
        }

        inlineEditId = null;
        saveDmState(true);
        renderSavedList(root);
        showToast(`<strong>${esc(name)}</strong> atualizada!`, 2400);
    });
}

// ==========================================
// LISTA DE CIDADES SALVAS
// ==========================================

function renderSavedList(root) {
    const state = ensureMapsState();
    const countEl = root.querySelector('#dm-map-saved-count');
    if (countEl) countEl.textContent = String(state.maps.length);

    syncRealmFilterDropdown(root, state.maps);

    const listEl = root.querySelector('#dm-map-saved-list');
    if (!listEl) return;

    const filtered = getFilteredMaps(state);

    const toggleAllBtn = root.querySelector('#dm-map-btn-toggle-all');
    if (toggleAllBtn) {
        const allCollapsed = filtered.length > 0 && filtered.every(m => collapsedIds.has(m.id));
        toggleAllBtn.textContent = allCollapsed ? '▼ EXPANDIR' : '▲ MINIMIZAR';
        toggleAllBtn.disabled = filtered.length === 0;
    }

    const delFilteredBtn = root.querySelector('#dm-map-btn-del-filtered');
    if (delFilteredBtn) {
        delFilteredBtn.disabled = filtered.length === 0;
        if (delFilteredBtn.dataset.confirming !== '1') {
            const label = getActiveFilterLabel();
            delFilteredBtn.textContent = filtered.length > 0
                ? `EXCLUIR ${label.toUpperCase()} (${filtered.length})`
                : 'EXCLUIR FILTRADAS (0)';
        }
    }

    listEl.innerHTML = '';

    if (filtered.length === 0) {
        listEl.innerHTML = `<p class="dm-map-empty">${state.maps.length === 0
            ? 'Nenhuma cidade salva nesta campanha.<br>Crie uma no Gerador ou importe um JSON do Watabou/Azgaar.'
            : 'Nenhuma cidade encontrada para esse filtro.'}</p>`;
        return;
    }

    filtered.forEach(m => {
        const meta = SETTLEMENT_TYPES[m.type] || SETTLEMENT_TYPES.cidade;
        const isEditing = inlineEditId === m.id;
        const isCollapsed = !isEditing && collapsedIds.has(m.id);
        const cityShops = (state.shops || []).filter(s => s.cityId === m.id);
        const shopsHtml = cityShops.length > 0
            ? `<div class="dm-map-shops-row">
                <span class="label-xs">LOJAS (${cityShops.length}):</span>
                ${cityShops.map(s => `<button type="button" class="dm-map-shop-pill" data-open-city-shop="${esc(s.id)}">${esc(s.name)}</button>`).join('')}
               </div>`
            : '';

        const card = document.createElement('div');
        card.className = `dm-map-card ${isCollapsed ? 'is-collapsed' : ''} ${isEditing ? 'is-editing' : ''}`;

        card.innerHTML = `
            <div class="dm-map-card-head">
                <div class="dm-map-card-title-wrap">
                    <strong class="dm-map-card-name">${esc(m.name)}</strong>
                    <span class="dm-map-type-badge ${meta.cls}">${meta.label}</span>
                    ${m.realm ? `<span class="dm-map-realm-tag">${esc(m.realm)}</span>` : ''}
                    ${m.customUrl ? '<span class="dm-map-custom-tag" title="Link personalizado salvo">LINK</span>' : ''}
                </div>
                <button type="button" class="dm-map-min-btn" title="${isCollapsed ? 'Expandir' : 'Minimizar'}">${isCollapsed ? '▼' : '▲'}</button>
            </div>
            ${isEditing ? renderInlineCityEditor(m) : (isCollapsed ? '' : `
                <div class="dm-map-card-body">
                    <div class="dm-map-card-meta">${esc(buildFeatureSummary(m.params))} • Seed: <code>${esc(m.params?.seed)}</code></div>
                    ${m.notes ? `<div class="dm-map-card-notes">${esc(m.notes)}</div>` : ''}
                    ${shopsHtml}
                    <div class="dm-map-card-actions">
                        <button type="button" class="dm-map-btn-primary" data-act="open">🗺️ Abrir</button>
                        <button type="button" class="dm-map-btn" data-act="add-shop" title="Gerar loja nesta cidade">+ Loja</button>
                        <button type="button" class="dm-map-btn" data-act="copy">📋 Copiar</button>
                        <button type="button" class="dm-map-btn" data-act="edit">✎ Editar</button>
                        <button type="button" class="dm-map-btn" data-act="export" title="Exportar esta cidade em JSON">💾 JSON</button>
                        <button type="button" class="dm-map-btn is-danger" data-act="delete" title="Excluir">×</button>
                    </div>
                </div>
            `)}
        `;

        card.querySelector('.dm-map-min-btn').addEventListener('click', () => {
            if (isEditing) {
                inlineEditId = null;
                collapsedIds.add(m.id);
            } else if (collapsedIds.has(m.id)) {
                collapsedIds.delete(m.id);
            } else {
                collapsedIds.add(m.id);
            }
            renderSavedList(root);
        });

        if (isEditing) {
            bindInlineCityEditorEvents(card, m, root);
        } else {
            card.querySelector('[data-act="open"]')?.addEventListener('click', () => {
                openMapViewer(getEffectiveCityUrl(m));
            });

            card.querySelector('[data-act="add-shop"]')?.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('ts:openShopTab', { detail: { cityId: m.id } }));
            });

            card.querySelectorAll('[data-open-city-shop]').forEach(btn => {
                btn.addEventListener('click', () => {
                    window.dispatchEvent(new CustomEvent('ts:openShopTab', { detail: { shopId: btn.dataset.openCityShop } }));
                });
            });

            card.querySelector('[data-act="copy"]')?.addEventListener('click', () => {
                copyUrlToClipboard(getEffectiveCityUrl(m), m.name);
            });

            card.querySelector('[data-act="edit"]')?.addEventListener('click', () => {
                inlineEditId = m.id;
                collapsedIds.delete(m.id);
                renderSavedList(root);
            });

            card.querySelector('[data-act="export"]')?.addEventListener('click', () => {
                exportSingleMapJson(m);
            });

            card.querySelector('[data-act="delete"]')?.addEventListener('click', () => {
                const st = ensureMapsState();
                st.maps = st.maps.filter(item => item.id !== m.id);
                collapsedIds.delete(m.id);
                if (inlineEditId === m.id) inlineEditId = null;
                saveDmState(true);
                renderMapsTab();
                showToast(`Cidade <strong>${esc(m.name)}</strong> removida.`, 2400);
            });
        }

        listEl.appendChild(card);
    });
}

// ==========================================
// RENDERIZAÇÃO DA SUB-ABA MUNDO (ATLAS AZGAAR)
// ==========================================

function renderWorldTab(root) {
    const state = ensureMapsState();
    const world = state.world;
    const contentEl = root.querySelector('#dm-world-content');
    const exportBtn = root.querySelector('#dm-world-btn-export');
    const clearBtn = root.querySelector('#dm-world-btn-clear');

    if (exportBtn) exportBtn.disabled = !world;
    if (clearBtn) clearBtn.disabled = !world;
    if (!contentEl) return;

    if (!world) {
        contentEl.innerHTML = `
            <div class="dm-world-empty-box">
                <strong>Nenhum mundo do Azgaar importado</strong>
                <p>Importe o <strong>JSON (Full)</strong> para carregar reinos, cidades, vilas, culturas, religiões e pontos de interesse.</p>
                <p class="dm-world-hint">Você também pode abrir o <button type="button" class="dm-world-inline-link" id="dm-world-open-empty-azgaar">Azgaar FMG online</button> direto aqui no Painel.</p>
            </div>
        `;
        contentEl.querySelector('#dm-world-open-empty-azgaar')?.addEventListener('click', () => {
            openMapViewer('https://azgaar.github.io/Fantasy-Map-Generator/', { isWorld: true });
        });
        return;
    }

    const azUrl = buildAzgaarUrl(world);
    const statesCount = world.states?.length || 0;
    const markersCount = world.markers?.length || 0;
    const culturesCount = world.cultures?.length || 0;
    const religionsCount = world.religions?.length || 0;

    contentEl.innerHTML = `
        <div class="dm-world-summary">
            <div class="dm-world-summary-head">
                <div>
                    <strong class="dm-world-title">${esc(world.name)}</strong>
                    <div class="dm-world-sub">
                        ${world.seed ? `Seed: <code>${esc(world.seed)}</code>` : 'Sem seed'}
                        ${world.width && world.height ? ` • ${world.width}×${world.height}` : ''}
                    </div>
                </div>
                <div class="dm-world-head-btns">
                    <button type="button" class="dm-map-btn-primary" id="dm-world-open-azgaar" title="Abrir no site do Azgaar">🌍 Azgaar</button>
                    <button type="button" class="dm-map-btn" id="dm-world-copy-azgaar" title="Copiar link do Azgaar">📋</button>
                </div>
            </div>
            <div class="dm-world-stats">
                <span><strong>${statesCount}</strong> Reinos</span>
                <span><strong>${markersCount}</strong> Locais</span>
                <span><strong>${culturesCount}</strong> Culturas</span>
                <span><strong>${religionsCount}</strong> Religiões</span>
                <span><strong>${world.totalBurgs || 0}</strong> Cidades</span>
            </div>
        </div>

        <input type="search" id="dm-world-search" class="dm-map-search" value="${esc(worldSearch)}" placeholder="Pesquisar reino, capital, local, divindade...">

        <div class="dm-map-filter-pills">
            <button type="button" class="dm-map-pill ${worldSection === 'states' ? 'active' : ''}" data-world-sec="states">Reinos (${statesCount})</button>
            <button type="button" class="dm-map-pill ${worldSection === 'markers' ? 'active' : ''}" data-world-sec="markers">Locais (${markersCount})</button>
            <button type="button" class="dm-map-pill ${worldSection === 'cultures' ? 'active' : ''}" data-world-sec="cultures">Culturas (${culturesCount})</button>
            <button type="button" class="dm-map-pill ${worldSection === 'religions' ? 'active' : ''}" data-world-sec="religions">Religiões (${religionsCount})</button>
        </div>

        <div id="dm-world-list" class="dm-map-saved-list"></div>
    `;

    contentEl.querySelector('#dm-world-open-azgaar')?.addEventListener('click', () => {
        openMapViewer(azUrl, { isWorld: true });
    });
    contentEl.querySelector('#dm-world-copy-azgaar')?.addEventListener('click', () => {
        copyUrlToClipboard(azUrl, `Azgaar (${world.name})`);
    });

    const searchInput = contentEl.querySelector('#dm-world-search');
    searchInput?.addEventListener('input', (e) => {
        worldSearch = e.target.value || '';
        renderWorldItems(root, world);
    });

    contentEl.querySelectorAll('[data-world-sec]').forEach(btn => {
        btn.addEventListener('click', () => {
            worldSection = btn.dataset.worldSec || 'states';
            contentEl.querySelectorAll('[data-world-sec]').forEach(b => b.classList.toggle('active', b === btn));
            renderWorldItems(root, world);
        });
    });

    renderWorldItems(root, world);
}

function renderWorldItems(root, world) {
    const listEl = root.querySelector('#dm-world-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    const term = norm(worldSearch);

    if (worldSection === 'states') {
        const items = (world.states || []).filter(s => {
            if (!term) return true;
            const diploTxt = Object.values(s.diplomacy || {}).flat().join(' ');
            return norm(`${s.name} ${s.fullName} ${s.form} ${s.capital} ${s.culture} ${diploTxt} ${s.note}`).includes(term);
        });

        if (items.length === 0) {
            listEl.innerHTML = `<p class="dm-map-empty">Nenhum reino encontrado.</p>`;
            return;
        }

        const state = ensureMapsState();
        items.forEach(s => {
            const key = `st_${s.id}`;
            const isCollapsed = collapsedWorldIds.has(key);
            const savedInRealm = state.maps.filter(m => m.realm === s.name).length;

            const diploHtml = Object.entries(s.diplomacy || {})
                .filter(([rel, arr]) => DIPLO_LABELS[rel] && arr.length > 0)
                .map(([rel, arr]) => {
                    const meta = DIPLO_LABELS[rel];
                    return `<div class="dm-world-diplo-row"><span class="dm-world-diplo-tag ${meta.tone}">${meta.label}</span> <span>${esc(arr.join(', '))}</span></div>`;
                }).join('');

            const card = document.createElement('div');
            card.className = `dm-map-card ${isCollapsed ? 'is-collapsed' : ''}`;
            card.innerHTML = `
                <div class="dm-map-card-head">
                    <div class="dm-map-card-title-wrap">
                        <span class="dm-world-dot" style="background:${esc(s.color)}"></span>
                        <strong class="dm-map-card-name">${esc(s.name)}</strong>
                        ${s.form ? `<span class="dm-map-realm-tag">${esc(s.form)}</span>` : ''}
                    </div>
                    <button type="button" class="dm-map-min-btn" title="${isCollapsed ? 'Expandir' : 'Minimizar'}">${isCollapsed ? '▼' : '▲'}</button>
                </div>
                ${isCollapsed ? '' : `
                    <div class="dm-map-card-body">
                        <div class="dm-map-card-meta">
                            ${s.fullName && s.fullName !== s.name ? `<strong>${esc(s.fullName)}</strong><br>` : ''}
                            Capital: <strong>${esc(s.capital || '—')}</strong> • Pop.: <strong>${formatPop(s.population)}</strong>
                            ${s.culture ? ` • Cultura: ${esc(s.culture)}` : ''}
                        </div>
                        ${diploHtml ? `<div class="dm-world-diplo">${diploHtml}</div>` : ''}
                        ${s.note ? `<div class="dm-map-card-notes">${esc(s.note)}</div>` : ''}
                        ${savedInRealm > 0 ? `
                            <div class="dm-map-card-actions">
                                <button type="button" class="dm-map-btn" data-jump-realm="${esc(s.name)}">🏙️ Ver Cidades (${savedInRealm})</button>
                            </div>
                        ` : ''}
                    </div>
                `}
            `;

            card.querySelector('.dm-map-min-btn')?.addEventListener('click', () => {
                if (collapsedWorldIds.has(key)) collapsedWorldIds.delete(key);
                else collapsedWorldIds.add(key);
                renderWorldItems(root, world);
            });

            card.querySelector('[data-jump-realm]')?.addEventListener('click', () => {
                realmFilter = s.name;
                typeFilter = 'all';
                searchTerm = '';
                resetBatchDeleteConfirm(root);
                const searchEl = root.querySelector('#dm-map-search');
                if (searchEl) searchEl.value = '';
                root.querySelectorAll('[data-type-filter]').forEach(b => {
                    b.classList.toggle('active', b.dataset.typeFilter === 'all');
                });
                activeSubTab = 'saved';
                syncSubTabVisibility(root);
                renderSavedList(root);
            });

            listEl.appendChild(card);
        });
        return;
    }

    if (worldSection === 'markers') {
        const items = (world.markers || []).filter(m =>
            !term || norm(`${m.name} ${m.type} ${m.legend}`).includes(term)
        );
        if (items.length === 0) {
            listEl.innerHTML = `<p class="dm-map-empty">Nenhum ponto de interesse encontrado.</p>`;
            return;
        }
        items.forEach(m => {
            const key = `mk_${m.id}`;
            const isCollapsed = collapsedWorldIds.has(key);
            const card = document.createElement('div');
            card.className = `dm-map-card ${isCollapsed ? 'is-collapsed' : ''}`;
            card.innerHTML = `
                <div class="dm-map-card-head">
                    <div class="dm-map-card-title-wrap">
                        <span>${esc(m.icon)}</span>
                        <strong class="dm-map-card-name">${esc(m.name)}</strong>
                        <span class="dm-map-realm-tag">${esc(m.type)}</span>
                    </div>
                    ${m.legend ? `<button type="button" class="dm-map-min-btn">${isCollapsed ? '▼' : '▲'}</button>` : ''}
                </div>
                ${(!isCollapsed && m.legend) ? `<div class="dm-map-card-notes">${esc(m.legend)}</div>` : ''}
            `;
            card.querySelector('.dm-map-min-btn')?.addEventListener('click', () => {
                if (collapsedWorldIds.has(key)) collapsedWorldIds.delete(key);
                else collapsedWorldIds.add(key);
                renderWorldItems(root, world);
            });
            listEl.appendChild(card);
        });
        return;
    }

    if (worldSection === 'cultures') {
        const items = (world.cultures || []).filter(c => !term || norm(`${c.name} ${c.type}`).includes(term));
        if (items.length === 0) {
            listEl.innerHTML = `<p class="dm-map-empty">Nenhuma cultura encontrada.</p>`;
            return;
        }
        items.forEach(c => {
            const card = document.createElement('div');
            card.className = 'dm-map-card is-collapsed';
            card.innerHTML = `
                <div class="dm-map-card-head">
                    <div class="dm-map-card-title-wrap">
                        <span class="dm-world-dot" style="background:${esc(c.color)}"></span>
                        <strong class="dm-map-card-name">${esc(c.name)}</strong>
                        ${c.type ? `<span class="dm-map-realm-tag">${esc(c.type)}</span>` : ''}
                    </div>
                </div>
            `;
            listEl.appendChild(card);
        });
        return;
    }

    if (worldSection === 'religions') {
        const items = (world.religions || []).filter(r =>
            !term || norm(`${r.name} ${r.type} ${r.form} ${r.deity}`).includes(term)
        );
        if (items.length === 0) {
            listEl.innerHTML = `<p class="dm-map-empty">Nenhuma religião encontrada.</p>`;
            return;
        }
        items.forEach(r => {
            const card = document.createElement('div');
            card.className = 'dm-map-card';
            card.innerHTML = `
                <div class="dm-map-card-head">
                    <div class="dm-map-card-title-wrap">
                        <span class="dm-world-dot" style="background:${esc(r.color)}"></span>
                        <strong class="dm-map-card-name">${esc(r.name)}</strong>
                        ${r.form ? `<span class="dm-map-realm-tag">${esc(r.form)}</span>` : ''}
                    </div>
                </div>
                <div class="dm-map-card-meta">
                    ${r.type ? `Tipo: ${esc(r.type)}` : ''}
                    ${r.deity ? `${r.type ? ' • ' : ''}Divindade: <strong>${esc(r.deity)}</strong>` : ''}
                </div>
            `;
            listEl.appendChild(card);
        });
    }
}

function syncSubTabVisibility(root) {
    root.querySelectorAll('[data-map-subtab]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mapSubtab === activeSubTab);
    });
    root.querySelector('#dm-map-pane-generator')?.classList.toggle('hidden', activeSubTab !== 'generator');
    root.querySelector('#dm-map-pane-saved')?.classList.toggle('hidden', activeSubTab !== 'saved');
    root.querySelector('#dm-map-pane-world')?.classList.toggle('hidden', activeSubTab !== 'world');
}

function buildMapsShell(root) {
    root.innerHTML = `
        <div class="dm-map-wrap">
            <div class="dm-map-subtabs">
                <button type="button" class="dm-map-subtab active" data-map-subtab="generator">🛠️ GERADOR</button>
                <button type="button" class="dm-map-subtab" data-map-subtab="saved">
                    🔍 CIDADES <span id="dm-map-saved-count" class="dm-map-count">0</span>
                </button>
                <button type="button" class="dm-map-subtab" data-map-subtab="world">🌍 MUNDO</button>
            </div>

            <!-- SUB-ABA 1: GERADOR WATABOU / COLAR LINK -->
            <div id="dm-map-pane-generator" class="dm-map-pane">
                <div class="dm-map-presets">
                    ${Object.entries(SETTLEMENT_TYPES).map(([k, v]) =>
                        `<button type="button" class="dm-map-preset-btn" data-preset="${k}">${v.label}</button>`
                    ).join('')}
                </div>

                <div class="dm-map-row-2">
                    <label class="dm-map-field">
                        <span>NOME</span>
                        <input type="text" id="dm-map-name" placeholder="Ex.: Valdoria">
                    </label>
                    <label class="dm-map-field">
                        <span>TIPO</span>
                        <select id="dm-map-type">
                            ${Object.entries(SETTLEMENT_TYPES).map(([k, v]) =>
                                `<option value="${k}">${v.label}</option>`
                            ).join('')}
                        </select>
                    </label>
                </div>

                <label class="dm-map-field">
                    <span>REINO / REGIÃO (OPCIONAL)</span>
                    <input type="text" id="dm-map-realm" placeholder="Ex.: Costa da Espada">
                </label>

                <label class="dm-map-field">
                    <span>NOTAS RÁPIDAS</span>
                    <textarea id="dm-map-notes" rows="2" placeholder="Governante, taverna, ganchos de aventura..."></textarea>
                </label>

                <div class="dm-map-row-2">
                    <label class="dm-map-field">
                        <span>TAMANHO: <strong id="dm-map-size-val">25</strong></span>
                        <input type="range" id="dm-map-size" min="6" max="100" value="25">
                    </label>
                    <label class="dm-map-field">
                        <span>PORTÕES: <strong id="dm-map-gates-val">Auto</strong></span>
                        <input type="range" id="dm-map-gates" min="-1" max="100" value="-1">
                    </label>
                </div>

                <div class="dm-map-seed-row">
                    <label class="dm-map-field" style="flex:1;">
                        <span>SEED</span>
                        <input type="text" inputmode="numeric" id="dm-map-seed" value="1445927790">
                    </label>
                    <button type="button" id="dm-map-btn-seed" class="dm-map-btn" title="Sortear nova seed">🎲 Sortear</button>
                </div>

                <div class="dm-map-toggles">
                    ${TOGGLE_FIELDS.map(f => `
                        <label class="dm-map-toggle">
                            <input type="checkbox" id="dm-map-opt-${f.key}">
                            <span>${f.label}</span>
                        </label>
                    `).join('')}
                </div>

                <label class="dm-map-field">
                    <span>LINK DO MAPA (EDITÁVEL — COLE UMA URL DO WATABOU AQUI)</span>
                    <div class="dm-map-url-row">
                        <input type="url" id="dm-map-url-input" placeholder="https://watabou.github.io/city-generator/?...">
                    </div>
                    <span id="dm-map-custom-url-hint" class="dm-map-url-hint hidden">✓ Link personalizado ativo (mexer nos controles acima volta a gerar automaticamente).</span>
                </label>

                <div class="dm-map-actions">
                    <button type="button" id="dm-map-btn-open" class="dm-map-btn-primary">🗺️ ABRIR MAPA</button>
                    <button type="button" id="dm-map-btn-copy" class="dm-map-btn">📋 COPIAR LINK</button>
                </div>
                <div class="dm-map-actions">
                    <button type="button" id="dm-map-btn-save" class="dm-map-btn-accent">💾 SALVAR NOVA CIDADE</button>
                </div>
            </div>

            <!-- SUB-ABA 2: CIDADES SALVAS -->
            <div id="dm-map-pane-saved" class="dm-map-pane hidden">
                <div class="dm-map-io-bar">
                    <input type="file" id="dm-maps-import-input" accept=".json,application/json" class="hidden">
                    <button type="button" id="dm-map-btn-import" class="dm-map-btn">📥 IMPORTAR JSON</button>
                    <button type="button" id="dm-map-btn-export" class="dm-map-btn">💾 EXPORTAR JSON</button>
                    <button type="button" id="dm-map-btn-toggle-all" class="dm-map-btn">▲ MINIMIZAR</button>
                </div>

                <input type="search" id="dm-map-search" class="dm-map-search" placeholder="Pesquisar por nome, reino, nota ou seed...">

                <div id="dm-map-realm-wrap" class="dm-map-field hidden">
                    <span>FILTRAR POR REINO</span>
                    <select id="dm-map-realm-filter"></select>
                </div>

                <div class="dm-map-filter-row">
                    <div class="dm-map-filter-pills">
                        <button type="button" class="dm-map-pill active" data-type-filter="all">Todos</button>
                        ${Object.entries(SETTLEMENT_TYPES).map(([k, v]) =>
                            `<button type="button" class="dm-map-pill" data-type-filter="${k}">${v.label}</button>`
                        ).join('')}
                    </div>
                    <button type="button" id="dm-map-btn-del-filtered" class="dm-map-btn is-danger dm-map-batch-del">EXCLUIR TODAS (0)</button>
                </div>

                <div id="dm-map-saved-list" class="dm-map-saved-list"></div>
            </div>

            <!-- SUB-ABA 3: MUNDO (ATLAS AZGAAR) -->
            <div id="dm-map-pane-world" class="dm-map-pane hidden">
                <div class="dm-world-import-box">
                    <div class="dm-map-io-bar">
                        <input type="file" id="dm-world-import-input" accept=".json,application/json" class="hidden">
                        <button type="button" id="dm-world-btn-import" class="dm-map-btn-primary">🌍 AZGAAR (.JSON)</button>
                        <button type="button" id="dm-world-btn-export" class="dm-map-btn" title="Exportar Atlas filtrado">💾 ATLAS</button>
                        <button type="button" id="dm-world-btn-clear" class="dm-map-btn is-danger" title="Remover mundo e cidades importadas">🗑</button>
                    </div>
                    <label class="dm-map-field">
                        <span>CIDADES DO AZGAAR → WATABOU</span>
                        <select id="dm-world-city-mode">
                            <option value="all" selected>Todas (inclui vilas pequenas)</option>
                            <option value="major">Capitais, Portos, Fortalezas e Cidades</option>
                            <option value="top50">Top 50 cidades mais populosas</option>
                            <option value="capitals">Apenas Capitais</option>
                            <option value="none">Não importar cidades (apenas Atlas)</option>
                        </select>
                    </label>
                </div>

                <div id="dm-world-content" class="dm-world-content"></div>
            </div>
        </div>
    `;
}

export function initMapsModule() {
    const root = document.getElementById('dm-tab-maps');
    if (!root) return;

    buildMapsShell(root);
    fillFormValues(root, { name: '', type: 'cidade', realm: '', notes: '', params: { ...PRESETS.cidade, seed: '1445927790' } });

    root.querySelectorAll('[data-map-subtab]').forEach(btn => {
        btn.addEventListener('click', () => {
            activeSubTab = btn.dataset.mapSubtab;
            resetBatchDeleteConfirm(root);
            syncSubTabVisibility(root);
            if (activeSubTab === 'saved') renderSavedList(root);
            if (activeSubTab === 'world') renderWorldTab(root);
        });
    });

    root.querySelectorAll('[data-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
            const p = PRESETS[btn.dataset.preset];
            if (!p) return;
            const current = readFormValues(root);
            genCustomUrl = '';
            fillFormValues(root, {
                name: current.name,
                type: p.type,
                realm: current.realm,
                notes: current.notes,
                params: { ...p, seed: current.params.seed }
            });
        });
    });

    root.querySelectorAll('#dm-map-name, #dm-map-size, #dm-map-gates, #dm-map-seed, .dm-map-toggle input').forEach(el => {
        const onCtrlChange = () => {
            if (el.id !== 'dm-map-name') genCustomUrl = '';
            syncFormLiveReadouts(root);
        };
        el.addEventListener('input', onCtrlChange);
        el.addEventListener('change', onCtrlChange);
    });

    root.querySelector('#dm-map-url-input')?.addEventListener('input', (e) => {
        const raw = e.target.value.trim();
        if (!/^https?:\/\//i.test(raw)) {
            genCustomUrl = '';
            syncFormLiveReadouts(root, { skipUrlInput: true });
            return;
        }
        genCustomUrl = raw;
        const parsed = parseWatabouUrl(raw);
        if (parsed?.isWatabou && parsed.params) {
            const nameInp = root.querySelector('#dm-map-name');
            if (parsed.name && nameInp && !nameInp.value.trim()) nameInp.value = parsed.name;
            const setVal = (sel, val) => { const el = root.querySelector(sel); if (el) el.value = val; };
            setVal('#dm-map-size', parsed.params.size);
            setVal('#dm-map-gates', parsed.params.gates);
            setVal('#dm-map-seed', parsed.params.seed);
            TOGGLE_FIELDS.forEach(f => {
                const cb = root.querySelector(`#dm-map-opt-${f.key}`);
                if (cb) cb.checked = Boolean(parsed.params[f.key]);
            });
        }
        syncFormLiveReadouts(root, { skipUrlInput: true });
    });

    root.querySelector('#dm-map-btn-seed')?.addEventListener('click', () => {
        const seedInput = root.querySelector('#dm-map-seed');
        if (seedInput) seedInput.value = randomSeed();
        genCustomUrl = '';
        syncFormLiveReadouts(root);
    });

    root.querySelector('#dm-map-btn-open')?.addEventListener('click', () => {
        openMapViewer(readFormValues(root).url);
    });
    root.querySelector('#dm-map-btn-copy')?.addEventListener('click', () => {
        copyUrlToClipboard(readFormValues(root).url);
    });

    root.querySelector('#dm-map-btn-save')?.addEventListener('click', () => {
        const data = readFormValues(root);
        if (!data.name) {
            showToast('<strong>Informe o nome</strong> da cidade antes de salvar.', 2600);
            root.querySelector('#dm-map-name')?.focus();
            return;
        }

        const state = ensureMapsState();
        state.maps.unshift({
            id: `map_${Date.now()}`,
            ...data,
            population: 0,
            culture: '',
            x: null,
            y: null,
            source: 'manual',
            generator: 'watabou-city',
            updatedAt: new Date().toISOString()
        });

        saveDmState(true);
        genCustomUrl = '';
        fillFormValues(root, { name: '', type: data.type, realm: data.realm, notes: '', params: { ...data.params, seed: randomSeed() } });
        renderSavedList(root);
        showToast(`<strong>${esc(data.name)}</strong> salva na aba Cidades!`, 2600);
    });

    root.querySelector('#dm-map-search')?.addEventListener('input', (e) => {
        searchTerm = e.target.value || '';
        resetBatchDeleteConfirm(root);
        renderSavedList(root);
    });

    root.querySelector('#dm-map-realm-filter')?.addEventListener('change', (e) => {
        realmFilter = e.target.value || 'all';
        resetBatchDeleteConfirm(root);
        renderSavedList(root);
    });

    root.querySelectorAll('[data-type-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            typeFilter = btn.dataset.typeFilter || 'all';
            resetBatchDeleteConfirm(root);
            root.querySelectorAll('[data-type-filter]').forEach(b => b.classList.toggle('active', b === btn));
            renderSavedList(root);
        });
    });

    root.querySelector('#dm-map-btn-toggle-all')?.addEventListener('click', () => {
        const state = ensureMapsState();
        const filtered = getFilteredMaps(state);
        const allCollapsed = filtered.length > 0 && filtered.every(m => collapsedIds.has(m.id));
        inlineEditId = null;
        if (allCollapsed) {
            filtered.forEach(m => collapsedIds.delete(m.id));
        } else {
            filtered.forEach(m => collapsedIds.add(m.id));
        }
        renderSavedList(root);
    });

    const delFilteredBtn = root.querySelector('#dm-map-btn-del-filtered');
    delFilteredBtn?.addEventListener('click', () => {
        const state = ensureMapsState();
        const filtered = getFilteredMaps(state);
        if (filtered.length === 0) return;

        if (delFilteredBtn.dataset.confirming !== '1') {
            delFilteredBtn.dataset.confirming = '1';
            delFilteredBtn.textContent = `CONFIRMAR EXCLUSÃO? (${filtered.length})`;
            clearTimeout(batchDeleteTimer);
            batchDeleteTimer = setTimeout(() => {
                delFilteredBtn.dataset.confirming = '';
                renderSavedList(root);
            }, 3500);
            return;
        }

        clearTimeout(batchDeleteTimer);
        delFilteredBtn.dataset.confirming = '';

        const removeIds = new Set(filtered.map(m => m.id));
        state.maps = state.maps.filter(m => !removeIds.has(m.id));
        removeIds.forEach(id => collapsedIds.delete(id));
        if (inlineEditId && removeIds.has(inlineEditId)) inlineEditId = null;

        saveDmState(true);
        renderMapsTab();
        showToast(`<strong>${removeIds.size}</strong> cidade(s) removida(s) (${esc(getActiveFilterLabel())}).`, 3000);
    });

    const importInput = root.querySelector('#dm-maps-import-input');
    root.querySelector('#dm-map-btn-import')?.addEventListener('click', () => {
        if (importInput) importInput.value = '';
        importInput?.click();
    });

    importInput?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                importMapsFromJsonText(ev.target?.result || '');
            } catch {
                showToast('<strong>Erro ao ler JSON</strong> de mapas.', 3200);
            }
        };
        reader.readAsText(file);
    });

    root.querySelector('#dm-map-btn-export')?.addEventListener('click', exportAllMapsJson);

    const worldImportInput = root.querySelector('#dm-world-import-input');
    root.querySelector('#dm-world-btn-import')?.addEventListener('click', () => {
        if (worldImportInput) worldImportInput.value = '';
        worldImportInput?.click();
    });

    worldImportInput?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const cityMode = root.querySelector('#dm-world-city-mode')?.value || 'all';
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                importAzgaarFromJsonText(ev.target?.result || '', { cityMode });
            } catch (err) {
                showToast(`<strong>Erro no Azgaar JSON:</strong> ${esc(err.message)}`, 3800);
            }
        };
        reader.readAsText(file);
    });

    root.querySelector('#dm-world-btn-export')?.addEventListener('click', exportWorldJson);

    let clearWorldTimer = null;
    const clearWorldBtn = root.querySelector('#dm-world-btn-clear');
    clearWorldBtn?.addEventListener('click', async () => {
        const state = ensureMapsState();
        if (!state.world) return;

        const linkedCitiesCount = state.maps.filter(
            m => m.source === 'azgaar' || String(m.id || '').startsWith('azg_')
        ).length;

        if (clearWorldBtn.dataset.confirming !== '1') {
            clearWorldBtn.dataset.confirming = '1';
            clearWorldBtn.textContent = linkedCitiesCount > 0
                ? `CONFIRMAR? (+${linkedCitiesCount} cid.)`
                : 'CONFIRMAR?';
            clearTimeout(clearWorldTimer);
            clearWorldTimer = setTimeout(() => {
                clearWorldBtn.dataset.confirming = '';
                clearWorldBtn.textContent = '🗑';
            }, 3500);
            return;
        }

        clearTimeout(clearWorldTimer);
        clearWorldBtn.dataset.confirming = '';
        clearWorldBtn.textContent = '🗑';

        if (state.world.svgKey) {
            await deleteWorldSvgFromIdb(state.world.svgKey);
        }

        const removedIds = new Set();
        state.maps = state.maps.filter(m => {
            const isFromAzgaar = m.source === 'azgaar' || String(m.id || '').startsWith('azg_');
            if (isFromAzgaar) removedIds.add(m.id);
            return !isFromAzgaar;
        });
        removedIds.forEach(id => collapsedIds.delete(id));
        if (inlineEditId && removedIds.has(inlineEditId)) inlineEditId = null;

        state.world = null;
        realmFilter = 'all';
        saveDmState(true);
        renderMapsTab();

        const extra = removedIds.size > 0 ? ` e <strong>${removedIds.size}</strong> cidade(s) importada(s)` : '';
        showToast(`Atlas do mundo${extra} removido(s) desta campanha.`, 3000);
    });

    window.addEventListener('ts:shopsChanged', () => renderSavedList(root));

    renderMapsTab();
}

export function renderMapsTab() {
    const root = document.getElementById('dm-tab-maps');
    if (!root) return;
    syncSubTabVisibility(root);
    syncFormLiveReadouts(root);
    renderSavedList(root);
    renderWorldTab(root);
}