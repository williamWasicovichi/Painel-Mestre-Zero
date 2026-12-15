import { getDmState, saveDmState } from './storage.js';
import { getTotalLevel } from './engine.js';
import { showToast } from './talespire.js';
import { logEncounterToActiveSession } from './sessions.js';

// Limites de XP por nível de personagem (DMG 2014)
const XP_THRESHOLDS = {
    1:  [25, 50, 75, 100],       2:  [50, 100, 150, 200],
    3:  [75, 150, 225, 400],     4:  [125, 250, 375, 500],
    5:  [250, 500, 750, 1100],   6:  [300, 600, 900, 1400],
    7:  [350, 750, 1100, 1700],  8:  [450, 900, 1400, 2100],
    9:  [550, 1100, 1600, 2400], 10: [600, 1200, 1900, 2800],
    11: [800, 1600, 2400, 3600], 12: [1000, 2000, 3000, 4500],
    13: [1100, 2200, 3400, 5100],14: [1250, 2500, 3800, 5700],
    15: [1400, 2800, 4300, 6400],16: [1600, 3200, 4800, 7200],
    17: [2000, 3900, 5900, 8800],18: [2100, 4200, 6300, 9500],
    19: [2400, 4900, 7300, 10900],20:[2800, 5700, 8500, 12700]
};

const CR_XP = {
    '0': 10, '1/8': 25, '1/4': 50, '1/2': 100,
    '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800,
    '6': 2300, '7': 2900, '8': 3900, '9': 5000, '10': 5900,
    '11': 7200, '12': 8400, '13': 10000, '14': 11500, '15': 13000,
    '16': 15000, '17': 18000, '18': 20000, '19': 22000, '20': 25000,
    '21': 33000, '22': 41000, '23': 50000, '24': 62000, '25': 75000,
    '26': 90000, '27': 105000, '28': 120000, '29': 135000, '30': 155000
};

const DIFF_LABELS = ['Fácil', 'Médio', 'Difícil', 'Mortal'];

// Ajuste os caminhos abaixo se os seus JSONs de monstros estiverem em outra subpasta
const MONSTER_JSON_URLS = [
    'data/monsters/mm-pt.json',
    'data/monsters/vgm-pt.json',
    'data/monsters/mtf-pt.json',
    'data/bestiary-mm-pt.json',
    'data/bestiary-vgm-pt.json',
    'data/bestiary-mtf-pt.json'
];

let catalogCache = null;
let catalogLoading = false;

let encState = {
    useParty: true,
    manualCount: 4,
    manualLevel: 3,
    difficulty: 1, // 0=Fácil, 1=Médio, 2=Difícil, 3=Mortal
    style: 'balanced', // 'solo' | 'boss' | 'balanced' | 'horde'
    typeFilter: 'all',
    searchQuery: '',
    encounterName: '',
    items: [] // [{ name, cr, xp, ac, hp, dexMod, type, qty }]
};

function esc(str = '') {
    return String(str ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function norm(str = '') {
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function parseCr(rawCr) {
    if (rawCr === null || rawCr === undefined) return '0';
    if (typeof rawCr === 'object') return String(rawCr.cr ?? '0');
    return String(rawCr);
}

function parseAc(rawAc) {
    if (typeof rawAc === 'number') return rawAc;
    if (Array.isArray(rawAc) && rawAc.length > 0) {
        const first = rawAc[0];
        return typeof first === 'number' ? first : (parseInt(first?.ac, 10) || 12);
    }
    return parseInt(rawAc, 10) || 12;
}

function parseHp(rawHp) {
    if (typeof rawHp === 'number') return rawHp;
    if (rawHp && typeof rawHp === 'object') return parseInt(rawHp.average, 10) || 15;
    return parseInt(rawHp, 10) || 15;
}

function parseType(rawType) {
    if (!rawType) return 'outro';
    if (typeof rawType === 'string') return rawType.toLowerCase();
    return String(rawType.type || 'outro').toLowerCase();
}

function getMultiplier(count, partySize) {
    const table = [1, 1.5, 2, 2.5, 3, 4];
    let idx = count <= 1 ? 0 : count === 2 ? 1 : count <= 6 ? 2 : count <= 10 ? 3 : count <= 14 ? 4 : 5;
    if (partySize < 3) idx = Math.min(table.length - 1, idx + 1);
    else if (partySize >= 6) idx = Math.max(0, idx - 1);
    return table[idx];
}

function getPartyThresholds(state) {
    const party = state.party || [];
    let levels = [];

    if (encState.useParty && party.length > 0) {
        levels = party.map(pc => Math.max(1, Math.min(20, getTotalLevel(pc))));
    } else {
        const count = Math.max(1, Math.min(12, parseInt(encState.manualCount, 10) || 4));
        const lvl = Math.max(1, Math.min(20, parseInt(encState.manualLevel, 10) || 3));
        levels = Array(count).fill(lvl);
    }

    const totals = [0, 0, 0, 0];
    levels.forEach(lvl => {
        const t = XP_THRESHOLDS[lvl] || XP_THRESHOLDS[1];
        for (let i = 0; i < 4; i++) totals[i] += t[i];
    });

    return { partySize: levels.length, levels, totals };
}

function calcEncounterDifficulty(items, partyInfo) {
    let totalMonsters = 0;
    let rawXp = 0;
    items.forEach(it => {
        const q = Math.max(1, parseInt(it.qty, 10) || 1);
        totalMonsters += q;
        rawXp += (it.xp || 0) * q;
    });

    const mult = getMultiplier(totalMonsters, partyInfo.partySize);
    const adjustedXp = Math.round(rawXp * mult);
    const [easy, med, hard, deadly] = partyInfo.totals;

    let label = 'Trivial';
    let tone = 'is-easy';
    if (adjustedXp >= deadly) { label = 'Mortal'; tone = 'is-deadly'; }
    else if (adjustedXp >= hard) { label = 'Difícil'; tone = 'is-hard'; }
    else if (adjustedXp >= med) { label = 'Médio'; tone = 'is-med'; }
    else if (adjustedXp >= easy) { label = 'Fácil'; tone = 'is-easy'; }

    return { totalMonsters, rawXp, mult, adjustedXp, label, tone };
}

// Carrega o catálogo de monstros dos JSONs disponíveis + monstros customizados da campanha
async function ensureCatalogLoaded() {
    if (catalogCache !== null) return catalogCache;
    if (catalogLoading) return [];
    catalogLoading = true;

    const map = new Map();
    for (const url of MONSTER_JSON_URLS) {
        try {
            const res = await fetch(url);
            if (!res.ok) continue;
            const json = await res.json();
            const arr = Array.isArray(json) ? json : (Array.isArray(json.monster) ? json.monster : []);
            arr.forEach(m => {
                if (!m || !m.name) return;
                const cr = parseCr(m.cr);
                const xp = CR_XP[cr] ?? 10;
                const dex = parseInt(m.dex ?? m.scores?.dex, 10) || 10;
                const key = norm(m.name);
                if (!map.has(key)) {
                    map.set(key, {
                        name: m.name,
                        cr,
                        xp,
                        ac: parseAc(m.ac),
                        hp: parseHp(m.hp),
                        dexMod: Math.floor((dex - 10) / 2),
                        type: parseType(m.type)
                    });
                }
            });
        } catch {
            // ignora arquivos ausentes
        }
    }

    catalogCache = Array.from(map.values()).sort((a, b) => a.xp - b.xp || a.name.localeCompare(b.name));
    catalogLoading = false;
    return catalogCache;
}

function getFullCatalog(state) {
    const base = catalogCache || [];
    const custom = (state.customMonsters || []).map(m => {
        const cr = parseCr(m.cr);
        const dex = parseInt(m.scores?.dex ?? m.dex, 10) || 10;
        return {
            name: m.name,
            cr,
            xp: CR_XP[cr] ?? 100,
            ac: parseInt(m.ac, 10) || 12,
            hp: parseInt(m.hpMax ?? m.hp, 10) || 20,
            dexMod: Math.floor((dex - 10) / 2),
            type: parseType(m.type)
        };
    });
    return [...custom, ...base];
}

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateEncounter(state) {
    const catalog = getFullCatalog(state);
    if (catalog.length === 0) {
        showToast('Catálogo de monstros ainda carregando ou vazio.', 2600);
        return;
    }

    const pool = encState.typeFilter === 'all'
        ? catalog
        : catalog.filter(m => m.type.includes(encState.typeFilter));

    if (pool.length === 0) {
        showToast('Nenhum monstro encontrado para esse tipo.', 2400);
        return;
    }

    const partyInfo = getPartyThresholds(state);
    const targetXp = partyInfo.totals[encState.difficulty] || 200;
    const result = [];

    if (encState.style === 'solo') {
        const cands = pool.filter(m => m.xp >= targetXp * 0.65 && m.xp <= targetXp * 1.35);
        const chosen = pickRandom(cands.length ? cands : pool);
        result.push({ ...chosen, qty: 1 });
    } else if (encState.style === 'boss') {
        const bossBudget = targetXp * 0.5;
        const bossCands = pool.filter(m => m.xp >= bossBudget * 0.5 && m.xp <= bossBudget * 1.25);
        const boss = pickRandom(bossCands.length ? bossCands : pool);
        result.push({ ...boss, qty: 1 });

        const minionQty = Math.floor(Math.random() * 3) + 2; // 2 a 4 lacaios
        const mult = getMultiplier(1 + minionQty, partyInfo.partySize);
        const minionXpTarget = Math.max(10, ((targetXp / mult) - boss.xp) / minionQty);
        const minCands = pool.filter(m => m.name !== boss.name && m.xp >= minionXpTarget * 0.4 && m.xp <= minionXpTarget * 1.4);
        if (minCands.length > 0) {
            result.push({ ...pickRandom(minCands), qty: minionQty });
        }
    } else if (encState.style === 'horde') {
        const qty = Math.floor(Math.random() * 4) + 5; // 5 a 8 criaturas
        const mult = getMultiplier(qty, partyInfo.partySize);
        const unitTarget = Math.max(10, (targetXp / mult) / qty);
        const cands = pool.filter(m => m.xp >= unitTarget * 0.4 && m.xp <= unitTarget * 1.5);
        result.push({ ...pickRandom(cands.length ? cands : pool), qty });
    } else {
        // Grupo equilibrado (2 a 4 criaturas)
        const qty = Math.floor(Math.random() * 3) + 2;
        const mult = getMultiplier(qty, partyInfo.partySize);
        const unitTarget = Math.max(10, (targetXp / mult) / qty);
        const cands = pool.filter(m => m.xp >= unitTarget * 0.5 && m.xp <= unitTarget * 1.4);
        result.push({ ...pickRandom(cands.length ? cands : pool), qty });
    }

    encState.items = result;
    encState.encounterName = result.map(r => `${r.qty}× ${r.name}`).join(' + ');
}

// ==========================================
// RENDERIZAÇÃO DA SUB-ABA DE ENCONTROS
// ==========================================

export function renderEncountersSubtab(container, { onSendToCombat } = {}) {
    const state = getDmState();
    if (!Array.isArray(state.savedEncounters)) state.savedEncounters = [];

    if (catalogCache === null && !catalogLoading) {
        ensureCatalogLoaded().then(() => renderEncountersSubtab(container, { onSendToCombat }));
    }

    const partyInfo = getPartyThresholds(state);
    const diff = calcEncounterDifficulty(encState.items, partyInfo);
    const catalog = getFullCatalog(state);
    const types = Array.from(new Set(catalog.map(m => m.type).filter(Boolean))).sort();

    const searchMatches = encState.searchQuery.trim().length >= 2
        ? catalog.filter(m => norm(m.name).includes(norm(encState.searchQuery))).slice(0, 8)
        : [];

    container.innerHTML = `
        <div class="ddb-box dm-enc-panel">
            <div class="dm-enc-row">
                <label class="dm-part-chip">
                    <input type="checkbox" id="enc-use-party" ${encState.useParty && (state.party || []).length > 0 ? 'checked' : ''} ${(state.party || []).length === 0 ? 'disabled' : ''}>
                    <span>Usar Grupo Atual (${(state.party || []).length} PCs)</span>
                </label>
                ${!encState.useParty || (state.party || []).length === 0 ? `
                    <div class="dm-enc-manual-party">
                        <input type="number" id="enc-man-count" class="dm-campaign-input dm-mini-num" min="1" max="12" value="${encState.manualCount}" title="Jogadores">
                        <span class="label-xs">PCs Nv.</span>
                        <input type="number" id="enc-man-lvl" class="dm-campaign-input dm-mini-num" min="1" max="20" value="${encState.manualLevel}" title="Nível">
                    </div>
                ` : ''}
            </div>

            <div class="dm-enc-grid">
                <select id="enc-diff" class="dm-campaign-select" title="Dificuldade alvo">
                    ${DIFF_LABELS.map((l, i) => `<option value="${i}" ${encState.difficulty === i ? 'selected' : ''}>Dificuldade: ${l} (${partyInfo.totals[i]} XP)</option>`).join('')}
                </select>
                <select id="enc-style" class="dm-campaign-select" title="Estilo do encontro">
                    <option value="balanced" ${encState.style === 'balanced' ? 'selected' : ''}>Grupo Equilibrado (2–4)</option>
                    <option value="solo" ${encState.style === 'solo' ? 'selected' : ''}>Monstro Solo (1)</option>
                    <option value="boss" ${encState.style === 'boss' ? 'selected' : ''}>Chefe + Lacaios</option>
                    <option value="horde" ${encState.style === 'horde' ? 'selected' : ''}>Horda (5–8)</option>
                </select>
                <select id="enc-type" class="dm-campaign-select" title="Tipo de criatura">
                    <option value="all">Todos os Tipos</option>
                    ${types.map(t => `<option value="${esc(t)}" ${encState.typeFilter === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
                </select>
                <button type="button" class="btn-small" id="btn-enc-generate">🎲 GERAR ENCONTRO</button>
            </div>

            <!-- BUSCA MANUAL PARA ADICIONAR MONSTROS -->
            <div class="dm-enc-search-wrap">
                <input type="text" id="enc-search-mon" class="dm-campaign-input"
                    placeholder="Adicionar monstro manualmente (ex.: Goblin, Dragão)..."
                    value="${esc(encState.searchQuery)}">
                ${searchMatches.length > 0 ? `
                    <div class="dm-enc-search-results">
                        ${searchMatches.map((m, idx) => `
                            <button type="button" class="dm-enc-pick-btn" data-pick-mon="${idx}">
                                <span><strong>${esc(m.name)}</strong> <span class="label-xs">(ND ${esc(m.cr)} • ${m.xp} XP)</span></span>
                                <span>+ ADD</span>
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        </div>

        <!-- ENCONTRO ATUAL -->
        <div class="ddb-box dm-enc-current">
            <div class="dm-enc-summary-bar ${diff.tone}">
                <div>
                    <strong>${diff.label.toUpperCase()}</strong>
                    <span class="label-xs"> • ${diff.totalMonsters} criatura(s)</span>
                </div>
                <div class="dm-enc-xp-nums">
                    <span>Real: <strong>${diff.rawXp.toLocaleString('pt-BR')} XP</strong></span>
                    <span class="label-xs">Ajust.: ${diff.adjustedXp.toLocaleString('pt-BR')} (×${diff.mult})</span>
                </div>
            </div>

            ${encState.items.length === 0
                ? '<p class="empty-msg">Clique em <strong>🎲 GERAR ENCONTRO</strong> ou adicione monstros pela busca acima.</p>'
                : `
                    <input type="text" id="enc-name-input" class="dm-campaign-input"
                        value="${esc(encState.encounterName)}" placeholder="Nome do encontro (ex.: Emboscada na Estrada)">

                    <div class="dm-enc-items">
                        ${encState.items.map((it, idx) => `
                            <div class="dm-enc-item-row">
                                <div>
                                    <strong>${esc(it.name)}</strong>
                                    <div class="label-xs">ND ${esc(it.cr)} • CA ${it.ac} • PV ${it.hp} • ${it.xp} XP</div>
                                </div>
                                <div class="dm-enc-qty-ctrl">
                                    <button type="button" class="btn-outline" data-enc-dec="${idx}">-</button>
                                    <strong>${it.qty}</strong>
                                    <button type="button" class="btn-outline" data-enc-inc="${idx}">+</button>
                                    <button type="button" class="btn-del" data-enc-del="${idx}">×</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="dm-enc-actions">
                        <button type="button" class="btn-small" id="btn-enc-to-combat">⚔️ MANDAR P/ COMBATE</button>
                        <button type="button" class="btn-outline" id="btn-enc-to-session">📜 REGISTRAR NA SESSÃO</button>
                        <button type="button" class="btn-outline" id="btn-enc-save">💾 SALVAR</button>
                    </div>
                `
            }
        </div>

        <!-- ENCONTROS SALVOS NA CAMPANHA -->
        ${state.savedEncounters.length > 0 ? `
            <div class="ddb-box dm-enc-saved">
                <span class="section-title">📁 ENCONTROS SALVOS (${state.savedEncounters.length})</span>
                <div class="dm-enc-saved-list">
                    ${state.savedEncounters.map(s => `
                        <div class="dm-enc-saved-row">
                            <div>
                                <strong>${esc(s.name)}</strong>
                                <div class="label-xs">${s.items.map(i => `${i.qty}× ${esc(i.name)}`).join(', ')} • ${s.rawXp} XP</div>
                            </div>
                            <div class="dm-enc-qty-ctrl">
                                <button type="button" class="btn-outline" data-load-enc="${s.id}">CARREGAR</button>
                                <button type="button" class="btn-del" data-del-saved-enc="${s.id}">🗑</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}
    `;

    // Eventos
    container.querySelector('#enc-use-party')?.addEventListener('change', (e) => {
        encState.useParty = e.target.checked;
        renderEncountersSubtab(container, { onSendToCombat });
    });

    container.querySelector('#enc-man-count')?.addEventListener('change', (e) => {
        encState.manualCount = Math.max(1, parseInt(e.target.value, 10) || 4);
        renderEncountersSubtab(container, { onSendToCombat });
    });

    container.querySelector('#enc-man-lvl')?.addEventListener('change', (e) => {
        encState.manualLevel = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1));
        renderEncountersSubtab(container, { onSendToCombat });
    });

    container.querySelector('#enc-diff')?.addEventListener('change', (e) => {
        encState.difficulty = parseInt(e.target.value, 10) || 0;
        renderEncountersSubtab(container, { onSendToCombat });
    });

    container.querySelector('#enc-style')?.addEventListener('change', (e) => {
        encState.style = e.target.value;
    });

    container.querySelector('#enc-type')?.addEventListener('change', (e) => {
        encState.typeFilter = e.target.value;
    });

    container.querySelector('#btn-enc-generate')?.addEventListener('click', () => {
        generateEncounter(state);
        renderEncountersSubtab(container, { onSendToCombat });
    });

    const searchInp = container.querySelector('#enc-search-mon');
    searchInp?.addEventListener('input', (e) => {
        encState.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderEncountersSubtab(container, { onSendToCombat });
        const next = container.querySelector('#enc-search-mon');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    });

    container.querySelectorAll('[data-pick-mon]').forEach(btn => {
        btn.addEventListener('click', () => {
            const mon = searchMatches[parseInt(btn.dataset.pickMon, 10)];
            if (!mon) return;
            const existing = encState.items.find(i => i.name === mon.name);
            if (existing) existing.qty++;
            else encState.items.push({ ...mon, qty: 1 });
            if (!encState.encounterName) encState.encounterName = mon.name;
            encState.searchQuery = '';
            renderEncountersSubtab(container, { onSendToCombat });
        });
    });

    container.querySelector('#enc-name-input')?.addEventListener('input', (e) => {
        encState.encounterName = e.target.value;
    });

    container.querySelectorAll('[data-enc-inc]').forEach(btn => {
        btn.addEventListener('click', () => {
            encState.items[parseInt(btn.dataset.encInc, 10)].qty++;
            renderEncountersSubtab(container, { onSendToCombat });
        });
    });

    container.querySelectorAll('[data-enc-dec]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.encDec, 10);
            if (encState.items[idx].qty > 1) encState.items[idx].qty--;
            else encState.items.splice(idx, 1);
            renderEncountersSubtab(container, { onSendToCombat });
        });
    });

    container.querySelectorAll('[data-enc-del]').forEach(btn => {
        btn.addEventListener('click', () => {
            encState.items.splice(parseInt(btn.dataset.encDel, 10), 1);
            renderEncountersSubtab(container, { onSendToCombat });
        });
    });

    // Mandar para a fila de iniciativa
    container.querySelector('#btn-enc-to-combat')?.addEventListener('click', () => {
        const init = state.initiative;
        let added = 0;
        encState.items.forEach(it => {
            for (let i = 1; i <= it.qty; i++) {
                const label = it.qty > 1 ? `${it.name} ${i}` : it.name;
                init.entries.push({
                    id: `init_enc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                    kind: 'monster',
                    refId: null,
                    name: label,
                    init: null,
                    dexMod: it.dexMod || 0,
                    ac: it.ac || 12,
                    hpCurrent: it.hp || 15,
                    hpMax: it.hp || 15,
                    monsterData: { ...it }
                });
                added++;
            }
        });
        saveDmState();
        showToast(`⚔️ <strong>${added}</strong> criatura(s) enviada(s) para o Combate!`, 2600);
        if (onSendToCombat) onSendToCombat();
    });

    // Registrar direto na Sessão & XP
    container.querySelector('#btn-enc-to-session')?.addEventListener('click', () => {
        const title = encState.encounterName.trim() || 'Encontro';
        const notes = encState.items.map(i => `${i.qty}× ${i.name} (ND ${i.cr})`).join(', ');
        logEncounterToActiveSession({ title, notes, totalXp: diff.rawXp });
    });

    // Salvar encontro na campanha
    container.querySelector('#btn-enc-save')?.addEventListener('click', () => {
        const name = encState.encounterName.trim() || 'Encontro Preparado';
        state.savedEncounters.unshift({
            id: `enc_${Date.now()}`,
            name,
            rawXp: diff.rawXp,
            items: encState.items.map(i => ({ ...i }))
        });
        saveDmState();
        renderEncountersSubtab(container, { onSendToCombat });
        showToast(`💾 Encontro <strong>${esc(name)}</strong> salvo na campanha!`, 2400);
    });

    // Carregar encontro salvo
    container.querySelectorAll('[data-load-enc]').forEach(btn => {
        btn.addEventListener('click', () => {
            const found = state.savedEncounters.find(s => s.id === btn.dataset.loadEnc);
            if (!found) return;
            encState.encounterName = found.name;
            encState.items = found.items.map(i => ({ ...i }));
            renderEncountersSubtab(container, { onSendToCombat });
        });
    });

    // Excluir encontro salvo (confirmação em 2 cliques)
    container.querySelectorAll('[data-del-saved-enc]').forEach(btn => {
        let timer = null;
        btn.addEventListener('click', () => {
            if (btn.dataset.confirming !== '1') {
                btn.dataset.confirming = '1';
                btn.textContent = 'CONFIRMAR?';
                clearTimeout(timer);
                timer = setTimeout(() => { btn.dataset.confirming = ''; btn.textContent = '🗑'; }, 3500);
                return;
            }
            clearTimeout(timer);
            state.savedEncounters = state.savedEncounters.filter(s => s.id !== btn.dataset.delSavedEnc);
            saveDmState();
            renderEncountersSubtab(container, { onSendToCombat });
            showToast('🗑 Encontro salvo excluído.', 2200);
        });
    });
}