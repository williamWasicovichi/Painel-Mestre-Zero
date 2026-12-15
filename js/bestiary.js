import { SRD_MONSTERS } from '../data/monsters.js';
import { rollDice, showToast } from './talespire.js';
import { getDmState, saveDmState } from './storage.js';
import { CONDITIONS_5E, fmtMod } from './engine.js';

const BESTIARY_PAIRS = [
    { en: 'data/bestiary-mm.json',  pt: 'data/bestiary-mm-pt.json',  code: 'MM' },
    { en: 'data/bestiary-vgm.json', pt: 'data/bestiary-vgm-pt.json', code: 'VGM' },
    { en: 'data/bestiary-mtf.json', pt: 'data/bestiary-mtf-pt.json', code: 'MTF' }
];

let bestiaryLang = 'pt'; // 'pt' ou 'en'

const SIZE_MAP = { T: 'Miúdo', S: 'Pequeno', M: 'Médio', L: 'Grande', H: 'Enorme', G: 'Imenso' };
const ALIGN_MAP = { L: 'Leal', N: 'Neutro', C: 'Caótico', G: 'Bom', E: 'Mau', U: 'Sem alinhamento', A: 'Qualquer', NX: 'Neutro', NY: 'Neutro' };
const STAT_LABEL_PT = { str: 'For', dex: 'Des', con: 'Con', int: 'Int', wis: 'Sab', cha: 'Car' };
const CR_XP = {
    '0': 10, '1/8': 25, '1/4': 50, '1/2': 100,
    '1': 200, '2': 450, '3': 700, '4': 1100, '5': 1800, '6': 2300, '7': 2900, '8': 3900,
    '9': 5000, '10': 5900, '11': 7200, '12': 8400, '13': 10000, '14': 11500, '15': 13000,
    '16': 15000, '17': 18000, '18': 20000, '19': 22000, '20': 25000, '21': 33000, '22': 41000,
    '23': 50000, '24': 62000, '25': 75000, '26': 90000, '27': 105000, '28': 120000, '29': 135000, '30': 155000
};

// Rótulos que vêm em inglês do formato 5etools (usados só no modo PT)
const SKILL_PT = {
    'acrobatics': 'Acrobacia', 'animal handling': 'Lidar com Animais', 'arcana': 'Arcanismo',
    'athletics': 'Atletismo', 'deception': 'Enganação', 'history': 'História', 'insight': 'Intuição',
    'intimidation': 'Intimidação', 'investigation': 'Investigação', 'medicine': 'Medicina',
    'nature': 'Natureza', 'perception': 'Percepção', 'performance': 'Atuação', 'persuasion': 'Persuasão',
    'religion': 'Religião', 'sleight of hand': 'Prestidigitação', 'stealth': 'Furtividade', 'survival': 'Sobrevivência'
};
const TYPE_PT = {
    'aberration': 'aberração', 'beast': 'fera', 'celestial': 'celestial', 'construct': 'constructo',
    'dragon': 'dragão', 'elemental': 'elemental', 'fey': 'fada', 'fiend': 'ínfero', 'giant': 'gigante',
    'humanoid': 'humanoide', 'monstrosity': 'monstruosidade', 'ooze': 'gosma', 'plant': 'planta',
    'undead': 'morto-vivo', 'any race': 'qualquer raça'
};
const SENSE_PT = {
    'darkvision': 'visão no escuro', 'blindsight': 'visão às cegas',
    'tremorsense': 'sentido sísmico', 'truesight': 'visão verdadeira'
};
const LANG_PT = {
    'common': 'Comum', 'dwarvish': 'Anão', 'elvish': 'Élfico', 'giant': 'Gigante', 'gnomish': 'Gnômico',
    'goblin': 'Goblin', 'halfling': 'Halfling', 'orc': 'Orc', 'abyssal': 'Abissal', 'celestial': 'Celestial',
    'draconic': 'Dracônico', 'infernal': 'Infernal', 'primordial': 'Primordial', 'sylvan': 'Silvestre',
    'telepathy': 'telepatia'
};
const NUM_PT = { one: 'um', two: 'dois', three: 'três', four: 'quatro', five: 'cinco', six: 'seis' };

let externalMonsters = [];
let loadedSources = [];
let activeMonsterTab = 0; // índice da aba ou 'creator'
let searchTerm = '';
let sourceFilter = 'ALL';
let showResults = false;   // lista de resultados aberta mesmo com a busca vazia
let loadToken = 0;         // evita corrida entre duas trocas rápidas de idioma

// ---- Busca avançada ----
let advOpen = false;       // painel aberto?
let adv = { type: '', crMin: '', crMax: '', size: '', legendary: false };

const CR_LIST = ['0', '1/8', '1/4', '1/2', ...Array.from({ length: 30 }, (_, i) => String(i + 1))];

function crNum(cr) {
    const s = String(cr ?? '0');
    if (s.includes('/')) {
        const [a, b] = s.split('/');
        return (parseFloat(a) || 0) / (parseFloat(b) || 1);
    }
    return parseFloat(s) || 0;
}

function baseType(m) {
    return String(m.type || '').split(' (')[0].trim().toLowerCase();
}

// Para criar outro critério: acrescente um campo em `adv` e uma linha aqui.
function matchesAdvanced(m, f) {
    if (f.type && baseType(m) !== f.type) return false;
    if (f.crMin !== '' && crNum(m.cr) < crNum(f.crMin)) return false;
    if (f.crMax !== '' && crNum(m.cr) > crNum(f.crMax)) return false;
    if (f.size && m.size !== f.size) return false;
    if (f.legendary && !(m.legendary && m.legendary.length)) return false;
    return true;
}
let onAddToInitiativeCb = null;

function esc(str = '') {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function calcMod(score) {
    return Math.floor(((parseInt(score, 10) || 10) - 10) / 2);
}

function rollLocalFormula(formula) {
    const clean = String(formula || '').replace(/\s+/g, '');
    const m = clean.match(/^(\d+)d(\d+)([+-]\d+)?$/i);
    if (!m) return null;
    const count = parseInt(m[1], 10);
    const sides = parseInt(m[2], 10);
    const bonus = m[3] ? parseInt(m[3], 10) : 0;
    let total = bonus;
    for (let i = 0; i < count; i++) total += Math.floor(Math.random() * sides) + 1;
    return Math.max(1, total);
}

/* ==========================================
   CONVERSOR 5ETOOLS -> FORMATO INTERNO
   ========================================== */

function clean5eTags(text = '') {
    return String(text || '')
        .replace(/\{@atk mw,rw\}/gi, 'Ataque Corpo a Corpo ou à Distância com Arma:')
        .replace(/\{@atk mw\}/gi, 'Ataque Corpo a Corpo com Arma:')
        .replace(/\{@atk rw\}/gi, 'Ataque à Distância com Arma:')
        .replace(/\{@atk ms\}/gi, 'Ataque Corpo a Corpo com Magia:')
        .replace(/\{@atk rs\}/gi, 'Ataque à Distância com Magia:')
        .replace(/\{@h\}/gi, 'Acerto: ')
        .replace(/\{@hit\s+([+-]?\d+)\}/gi, (_, n) => {
            const v = parseInt(n, 10);
            return `${v >= 0 ? '+' : ''}${v} para acertar`;
        })
        .replace(/\{@dc\s+(\d+)\}/gi, 'CD $1')
        .replace(/\{@recharge(?:\s+(\d+))?\}/gi, (_, n) => n ? `(Recarga ${n}–6)` : '(Recarga 6)')
        .replace(/\{@(?:damage|dice)\s+([^|}]+)(?:\|[^}]*)?\}/gi, '$1')
        .replace(/\{@chance\s+(\d+)(?:\|[^}]*)?\}/gi, '$1%')
        .replace(/\{@[a-z]+\s+([^|}]+)(?:\|[^|}]*)*(?:\|([^}]+))?\}/gi, (_, main, alias) => alias || main);
}

function flattenEntries(entries) {
    if (!entries) return '';
    if (typeof entries === 'string') return clean5eTags(entries);
    if (!Array.isArray(entries)) return '';
    return entries.map(item => {
        if (typeof item === 'string') return clean5eTags(item);
        if (item && typeof item === 'object') {
            if (item.type === 'list' && Array.isArray(item.items)) {
                return item.items.map(li => {
                    if (typeof li === 'string') return `• ${clean5eTags(li)}`;
                    const n = li.name ? `${clean5eTags(li.name)}: ` : '';
                    const body = li.entry ? clean5eTags(li.entry) : flattenEntries(li.entries);
                    return `• ${n}${body}`;
                }).join(' ');
            }
            const head = item.name ? `${clean5eTags(item.name)}: ` : '';
            return head + flattenEntries(item.entries || item.entry);
        }
        return '';
    }).filter(Boolean).join(' ');
}

function parseDamageList(arr) {
    if (!Array.isArray(arr)) return '';
    return arr.map(item => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
            if (item.special) return item.special;
            const list = item.resist || item.immune || item.vulnerable || [];
            const joined = Array.isArray(list) ? list.join(', ') : String(list);
            return [item.preNote, joined, item.note].filter(Boolean).join(' ');
        }
        return '';
    }).filter(Boolean).join('; ');
}

function mapWords(text, map) {
    const keys = Object.keys(map)
        .sort((a, b) => b.length - a.length)
        .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const rx = new RegExp(`\\b(${keys.join('|')})\\b`, 'gi');
    return String(text).replace(rx, m => map[m.toLowerCase()] ?? m);
}

// 5 ft = 1,5 m (mesma convenção do texto em PT: "alcance 1,5 m")
function fmtDist(ft, lang) {
    if (lang !== 'pt') return `${ft} ft.`;
    return `${ft} ft.`;
}

function ftToM(text, lang) {
    if (lang !== 'pt') return String(text);
    return String(text).replace(/(\d+)\s*ft\.?/gi, (_, n) => fmtDist(n, lang));
}

function translateLangs(arr, lang) {
    if (!Array.isArray(arr) || !arr.length) return '—';
    const joined = arr.join(', ');
    if (lang !== 'pt') return joined;
    const text = ftToM(joined, lang)
        .replace(/\bany (one|two|three|four|five|six) languages?\b/gi,
            (_, n) => n.toLowerCase() === 'one' ? 'qualquer idioma' : `quaisquer ${NUM_PT[n.toLowerCase()]} idiomas`)
        .replace(/\bany language\b/gi, 'qualquer idioma');
    return mapWords(text, LANG_PT);
}

function formatSpeed(speed, lang = 'en') {
    if (!speed) return '9m';
    if (typeof speed === 'string') return speed;
    const labels = { walk: '', fly: 'voo ', swim: 'natação ', climb: 'escalada ', burrow: 'escavação ' };
    return Object.entries(speed)
        .filter(([k]) => k in labels)
        .map(([k, v]) => {
            if (typeof v === 'number') return `${labels[k]}${fmtDist(v, lang)}`;
            if (v && typeof v === 'object') return `${labels[k]}${fmtDist(v.number, lang)} ${v.condition || ''}`.trim();
            return '';
        })
        .filter(Boolean)
        .join(', ') || '9m';
}

function formatSpellcasting(scArr) {
    if (!Array.isArray(scArr)) return [];
    return scArr.map(sc => {
        const parts = [];
        if (sc.headerEntries) parts.push(flattenEntries(sc.headerEntries));
        if (sc.will?.length) parts.push(`À vontade: ${sc.will.map(clean5eTags).join(', ')}.`);
        if (sc.daily) {
            Object.entries(sc.daily).forEach(([k, list]) => {
                const label = k.replace('e', '/dia cada').replace(/^(\d+)$/, '$1/dia');
                parts.push(`${label}: ${list.map(clean5eTags).join(', ')}.`);
            });
        }
        if (sc.spells) {
            Object.entries(sc.spells).forEach(([lvl, obj]) => {
                const head = lvl === '0' ? 'Truques' : `${lvl}º círculo (${obj.slots || 0})`;
                parts.push(`${head}: ${(obj.spells || []).map(clean5eTags).join(', ')}.`);
            });
        }
        return { name: clean5eTags(sc.name || 'Conjuração'), text: parts.join(' ') };
    });
}

function convert5eMonster(raw, fallbackSource, lang = 'en') {
    if (!raw || !raw.name || raw._copy) return null;
    try {
        const src = raw.source || fallbackSource || '5E';

    const sizeCode = Array.isArray(raw.size) ? raw.size[0] : raw.size;
    const size = SIZE_MAP[sizeCode] || sizeCode || 'Médio';

    let type = '';
    if (typeof raw.type === 'string') {
        type = raw.type;
    } else if (raw.type && typeof raw.type === 'object') {
        const tags = Array.isArray(raw.type.tags)
            ? raw.type.tags.map(t => (typeof t === 'string' ? t : t.tag)).filter(Boolean)
            : [];
        type = tags.length ? `${raw.type.type} (${tags.join(', ')})` : (raw.type.type || '');
    }

    if (lang === 'pt') type = mapWords(type, TYPE_PT);

    const align = Array.isArray(raw.alignment)
        ? raw.alignment.map(a => (typeof a === 'string' ? (ALIGN_MAP[a] || a) : '')).filter(Boolean).join(' ')
        : (raw.alignment || '');

    let ac = 10;
    let acNote = '';
    if (Array.isArray(raw.ac) && raw.ac.length > 0) {
        const first = raw.ac[0];
        if (typeof first === 'number') {
            ac = first;
        } else if (first && typeof first === 'object') {
            ac = parseInt(first.ac, 10) || 10;
            if (Array.isArray(first.from)) acNote = first.from.map(clean5eTags).join(', ');
            else if (first.condition) acNote = clean5eTags(first.condition);
        }
    }

    const hp = parseInt(raw.hp?.average ?? raw.hp?.special ?? raw.hp, 10) || 10;
    const hitDice = raw.hp?.formula || '2d8';
    const crVal = typeof raw.cr === 'object' ? (raw.cr.cr || '0') : String(raw.cr ?? '0');

    const saves = raw.save
        ? Object.entries(raw.save).map(([k, v]) => `${STAT_LABEL_PT[k] || k} ${v}`).join(', ')
        : '';

    const skills = raw.skill
        ? Object.entries(raw.skill)
            .filter(([k, v]) => k !== 'other' && typeof v === 'string')
            .map(([k, v]) => `${(lang === 'pt' && SKILL_PT[k.toLowerCase()]) || (k.charAt(0).toUpperCase() + k.slice(1))} ${v}`)
            .join(', ')
        : '';

    const sensesList = (Array.isArray(raw.senses) ? [...raw.senses] : [])
        .map(sn => lang === 'pt' ? ftToM(mapWords(sn, SENSE_PT), lang) : sn);
    if (raw.passive !== undefined) sensesList.push(`Percepção Passiva ${raw.passive}`);

    const mapBlocks = (arr) => Array.isArray(arr)
        ? arr.map(b => ({ name: clean5eTags(b.name || 'Habilidade'), text: flattenEntries(b.entries) }))
        : [];

    return {
        id: `ext_${lang}_${src.toLowerCase()}_${raw.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
        baseKey: `${src.toLowerCase()}::${raw.name.toLowerCase()}`, // igual em PT e EN: liga a aba aberta à versão do outro idioma
        source: src,
        name: raw.name,
        size,
        type,
        align,
        cr: crVal,
        xp: CR_XP[crVal] || 0,
        ac,
        acNote,
        hp,
        hitDice,
        speed: formatSpeed(raw.speed),
        scores: {
            str: raw.str ?? 10, dex: raw.dex ?? 10, con: raw.con ?? 10,
            int: raw.int ?? 10, wis: raw.wis ?? 10, cha: raw.cha ?? 10
        },
        saves,
        skills,
        resist: parseDamageList(raw.resist),
        immune: parseDamageList(raw.immune),
        vuln: parseDamageList(raw.vulnerable),
        condImmune: Array.isArray(raw.conditionImmune) ? raw.conditionImmune.join(', ') : '',
        senses: sensesList.join(', '),
        langs: translateLangs(raw.languages, lang),
        traits: [...formatSpellcasting(raw.spellcasting), ...mapBlocks(raw.trait)],
        actions: mapBlocks(raw.action),
        reactions: mapBlocks(raw.reaction),
        legendary: mapBlocks(raw.legendary)
        };
         } catch (err) {
        console.error('Erro ao converter monstro:', raw?.name, err);
        return null;
    }
}


// Troca as abas de monstro já abertas para a versão do idioma atual,
// mantendo PV, condições e o nome que o mestre deu.
function relocalizeOpenTabs() {
    const state = getDmState();
    if (!Array.isArray(state.monsterTabs)) return;
    const byKey = new Map(externalMonsters.map(m => [m.baseKey, m]));
    let changed = false;

    state.monsterTabs.forEach((inst, i) => {
        if (!inst) return;
        const key = inst.baseKey || `${String(inst.source || '').toLowerCase()}::${String(inst.name || '').toLowerCase()}`;
        const tpl = byKey.get(key);
        if (!tpl || tpl.id === inst.id) return; // sem versão nova, ou já está no idioma certo
        const fresh = structuredClone(tpl);
        state.monsterTabs[i] = {
            ...fresh,
            instanceId: inst.instanceId,
            customName: inst.customName === inst.name ? fresh.name : inst.customName,
            hpMax: inst.hpMax,
            hpCurrent: inst.hpCurrent,
            conditions: inst.conditions || []
        };
        changed = true;
    });
    if (changed) saveDmState();
}

async function loadExternalBestiaries() {
    const token = ++loadToken;
    const requested = bestiaryLang;
    const fallbackKey = requested === 'pt' ? 'en' : 'pt';

    const results = await Promise.all(BESTIARY_PAIRS.map(async (pair) => {
        const attempts = [
            { path: pair[requested], lang: requested },
            { path: pair[fallbackKey], lang: fallbackKey }
        ];
        for (const attempt of attempts) {
            if (!attempt.path) continue;
            try {
                const res = await fetch(attempt.path);
                if (!res.ok) continue;
                const json = await res.json();
                const list = Array.isArray(json?.monster) ? json.monster : [];
                const monsters = list.map(raw => convert5eMonster(raw, pair.code, attempt.lang)).filter(Boolean);
                if (monsters.length) return { code: pair.code, lang: attempt.lang, monsters };
            } catch (err) {
                console.warn(`Bestiário ${pair.code} (${attempt.lang}) falhou:`, err);
            }
        }
        return null;
    }));

    if (token !== loadToken) return; // uma carga mais recente já assumiu

    const ok = results.filter(Boolean); // mantém a ordem de BESTIARY_PAIRS
    externalMonsters = ok.flatMap(r => r.monsters);
    loadedSources = ok.map(r => r.code);

    relocalizeOpenTabs();

    // Avisa quando o arquivo do idioma pedido não carregou e caiu no outro
    const fellBack = ok.filter(r => r.lang !== requested).map(r => r.code);
    if (fellBack.length) {
        showToast(`⚠️ Sem arquivo ${requested.toUpperCase()} para <strong>${fellBack.join(', ')}</strong> — usando ${fallbackKey.toUpperCase()}.`, 3500);
    }
    renderMonstersTab();
}

/* ==========================================
   ROLAGENS CLICÁVEIS E ABAS DINÂMICAS
   ========================================== */

export function linkifyRolls(text, monsterName, actionName) {
    const chips = [];
    const addChip = (formula, label, displayText, extraClass = '') => {
        const idx = chips.length;
        chips.push(
            `<button type="button" class="dm-dice-chip ${extraClass}" data-roll-formula="${esc(formula)}" data-roll-label="${esc(label)}">${esc(displayText)}</button>`
        );
        return `@@ROLL_${idx}@@`;
    };

    let working = String(text || '');

    // Normaliza duplicação caso o JSON traduzido já tenha "para acertar"
    working = working.replace(/\bpara acertar\s+para acertar\b/gi, 'para acertar');

    // 1) Ataques em PT ("+6 para acertar") ou EN ("+6 to hit")
    working = working.replace(/([+-]\d+)\s*(?:para acertar|to hit)/gi, (match, bonus) => {
        const cleanBonus = bonus.startsWith('+') || bonus.startsWith('-') ? bonus : `+${bonus}`;
        const labelText = match.trim();
        return addChip(`1d20${cleanBonus}`, `${monsterName} • ${actionName} (Ataque)`, labelText, 'is-atk');
    });

    // 2) Dados ("1d6 + 2", "2d8", "1d10")
    working = working.replace(/(\d+d\d+(?:\s*[+-]\s*\d+)?)/gi, (match) => {
        const compact = match.replace(/\s+/g, '');
        return addChip(compact, `${monsterName} • ${actionName}`, match.trim(), '');
    });

    // 3) Escapa o texto restante e reinserta os botões intactos
    let html = esc(working);
    chips.forEach((chipHtml, idx) => {
        html = html.replace(`@@ROLL_${idx}@@`, chipHtml);
    });
    return html;
}

function getAllMonsters() {
    const state = getDmState();
    const hb = (Array.isArray(state.homebrewMonsters) ? state.homebrewMonsters : []).map(m => ({ ...m, source: 'HB' }));
    const pt = SRD_MONSTERS.map(m => ({ ...m, source: m.source || 'PT' }));
    return [...hb,...externalMonsters];
}

function makeMonsterInstance(template) {
    const clone = structuredClone(template);
    clone.instanceId = `mon_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    clone.customName = clone.name;
    clone.hpMax = parseInt(clone.hp, 10) || 10;
    clone.hpCurrent = clone.hpMax;
    clone.conditions = [];
    return clone;
}

export function parseBonusChips(str, monsterName, prefix) {
    if (!str || !str.trim()) return '';
    return str.split(',').map(part => {
        const trimmed = part.trim();
        const m = trimmed.match(/^(.+?)\s+([+-]\d+)$/);
        if (!m) return `<span class="dm-stat-plain">${esc(trimmed)}</span>`;
        return `<button type="button" class="dm-dice-chip" data-roll-formula="1d20${m[2]}" data-roll-label="${esc(monsterName)} • ${esc(prefix)}: ${esc(m[1])}">${esc(m[1])} ${m[2]}</button>`;
    }).join(' ');
}

function ensureMonsterTabs(state) {
    if (!Array.isArray(state.monsterTabs) || state.monsterTabs.length === 0) {
        state.monsterTabs = [null];
    }
    if (activeMonsterTab !== 'creator' && activeMonsterTab >= state.monsterTabs.length) {
        activeMonsterTab = state.monsterTabs.length - 1;
    }
}

export function initMonstersModule({ onAddToInitiative } = {}) {
    onAddToInitiativeCb = onAddToInitiative || null;
    renderMonstersTab();
    loadExternalBestiaries();
}

export function renderMonstersTab() {
    const container = document.getElementById('dm-tab-monsters');
    if (!container) return;
    showResults = false;
    advOpen = false;

    const state = getDmState();
    ensureMonsterTabs(state);

    const tabButtonsHtml = state.monsterTabs.map((inst, idx) => {
        const isActive = activeMonsterTab === idx;
        const label = inst ? (inst.customName || inst.name) : `Nova Aba`;
        return `
            <div class="dm-mtab-pill ${isActive ? 'active' : ''}">
                <button type="button" class="dm-mtab-select" data-mtab="${idx}" title="${esc(label)}">${esc(label)}</button>
                <button type="button" class="dm-mtab-close" data-mtab-close="${idx}" title="Fechar aba">×</button>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="dm-monster-bar">
            <div class="dm-monster-subtabs">
                ${tabButtonsHtml}
                <button type="button" class="dm-subtab-btn is-add" id="btn-add-mtab" title="Abrir nova aba de monstro">+ ABA</button>
            </div>
            <div class="dm-monster-bar-actions">
                <button type="button" class="dm-subtab-btn is-lang" id="btn-toggle-blang" title="Alternar entre versões em Português e Inglês">
                    🌐 ${bestiaryLang.toUpperCase()}
                </button>
                <button type="button" class="dm-subtab-btn is-creator ${activeMonsterTab === 'creator' ? 'active' : ''}" data-mtab="creator">🧬 HOMEBREW</button>
            </div>
        </div>
        <div id="dm-monster-body"></div>
    `;

    // Selecionar aba ou abrir Criador Homebrew
    container.querySelectorAll('[data-mtab]').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.dataset.mtab;
            activeMonsterTab = val === 'creator' ? 'creator' : parseInt(val, 10);
            renderMonstersTab();
        });
    });

    // Criar nova aba
    container.querySelector('#btn-add-mtab')?.addEventListener('click', () => {
        state.monsterTabs.push(null);
        activeMonsterTab = state.monsterTabs.length - 1;
        searchTerm = '';
        saveDmState();
        renderMonstersTab();
        container.querySelector('#dm-monster-search')?.focus();
    });

    // Fechar aba
    container.querySelectorAll('[data-mtab-close]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.dataset.mtabClose, 10);
            if (state.monsterTabs.length === 1) {
                state.monsterTabs[0] = null;
                activeMonsterTab = 0;
            } else {
                state.monsterTabs.splice(idx, 1);
                if (activeMonsterTab !== 'creator') {
                    if (activeMonsterTab >= state.monsterTabs.length) {
                        activeMonsterTab = state.monsterTabs.length - 1;
                    } else if (activeMonsterTab > idx) {
                        activeMonsterTab--;
                    }
                }
            }
            saveDmState();
            renderMonstersTab();
        });
    });

    container.querySelector('#btn-toggle-blang')?.addEventListener('click', async () => {
        bestiaryLang = bestiaryLang === 'pt' ? 'en' : 'pt';
        showToast(`🌐 Bestiário em <strong>${bestiaryLang.toUpperCase()}</strong>...`, 1800);
        await loadExternalBestiaries();
    });

    const bodyEl = container.querySelector('#dm-monster-body');
    if (activeMonsterTab === 'creator') {
        renderCreatorView(bodyEl);
    } else {
        renderMonsterSlotView(bodyEl, activeMonsterTab);
    }
}

function renderMonsterSlotView(bodyEl, tabIdx) {
    const state = getDmState();
    const inst = state.monsterTabs[tabIdx];
    const allMonsters = getAllMonsters();
    const availableFilters = ['ALL',...loadedSources, 'HB'];

    // ---- busca avançada: opções e painel ----
    const typeOptions = [...new Set(allMonsters.map(baseType).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt'));
    const sizeOptions = Object.values(SIZE_MAP).filter(sz => allMonsters.some(m => m.size === sz));
    // se o tipo escolhido não existe no idioma atual (trocou PT/EN), é ignorado
    const advF = { ...adv, type: typeOptions.includes(adv.type) ? adv.type : '' };
    const advCount = [advF.type, advF.crMin, advF.crMax, advF.size].filter(v => v !== '').length + (advF.legendary ? 1 : 0);
    const crOpts = (sel) => '<option value="">—</option>' + CR_LIST.map(c => `<option value="${c}" ${sel === c ? 'selected' : ''}>${c}</option>`).join('');
    const labelStyle = 'display:flex; flex-direction:column; gap:2px;';
    const advBlock = `
        <div style="margin:6px 0;">
            <button type="button" class="dm-filter-pill ${advOpen || advCount ? 'active' : ''}" id="btn-adv-toggle">⚙ BUSCA AVANÇADA${advCount ? ` (${advCount})` : ''}</button>
        </div>
        ${advOpen ? `
        <div class="ddb-box dm-adv-panel">
            <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px;">
                <label class="label-xs" style="${labelStyle}">TIPO
                    <select class="dm-cond-select" data-adv="type">
                        <option value="">Todos</option>
                        ${typeOptions.map(t => `<option value="${esc(t)}" ${advF.type === t ? 'selected' : ''}>${esc(t.charAt(0).toUpperCase() + t.slice(1))}</option>`).join('')}
                    </select>
                </label>
                <label class="label-xs" style="${labelStyle}">TAMANHO
                    <select class="dm-cond-select" data-adv="size">
                        <option value="">Todos</option>
                        ${sizeOptions.map(sz => `<option value="${esc(sz)}" ${advF.size === sz ? 'selected' : ''}>${esc(sz)}</option>`).join('')}
                    </select>
                </label>
                <label class="label-xs" style="${labelStyle}">ND MÍNIMO
                    <select class="dm-cond-select" data-adv="crMin">${crOpts(advF.crMin)}</select>
                </label>
                <label class="label-xs" style="${labelStyle}">ND MÁXIMO
                    <select class="dm-cond-select" data-adv="crMax">${crOpts(advF.crMax)}</select>
                </label>
            </div>
            <label class="label-xs" style="display:flex; gap:6px; align-items:center; margin-top:8px;">
                <input type="checkbox" data-adv="legendary" ${advF.legendary ? 'checked' : ''}> Só com ações lendárias
            </label>
            <button type="button" class="btn-small" id="btn-adv-clear" style="margin-top:8px;">LIMPAR FILTROS</button>
        </div>` : ''}
    `;

    const q = searchTerm.trim().toLowerCase();
    const filtered = allMonsters.filter(m => {
        if (sourceFilter !== 'ALL' && m.source !== sourceFilter) return false;
        if (!matchesAdvanced(m, advF)) return false;
        if (!q) return true;
        return m.name.toLowerCase().includes(q)
            || String(m.cr).toLowerCase() === q
            || `nd ${String(m.cr).toLowerCase()}` === q
            || (m.type || '').toLowerCase().includes(q);
    });
    filtered.sort((a, b) => a.name.localeCompare(b.name, 'pt'));

    // a lista aparece com texto na busca OU depois de focar a busca / clicar num filtro
    const listOpen = Boolean(q) || showResults;

    bodyEl.innerHTML = `
        <div class="dm-source-filters">
            ${availableFilters.map(f => `
                <button type="button" class="dm-filter-pill ${sourceFilter === f ? 'active' : ''}" data-src-filter="${f}">
                    ${f === 'ALL' ? `TODOS (${allMonsters.length})` : f}
                </button>
            `).join('')}
        </div>

        ${advBlock}

        <div class="dm-monster-search-wrap">
            <input type="text" id="dm-monster-search" class="dm-search-input" placeholder="🔍 Buscar monstro por nome, tipo ou ND..." value="${esc(searchTerm)}">
            <div id="dm-monster-results" class="dm-monster-results ${listOpen ? '' : 'hidden'}">
                <div class="label-xs" style="padding:4px 8px;">${filtered.length} ${filtered.length === 1 ? 'resultado' : 'resultados'}${filtered.length > 30 ? ' — mostrando os 30 primeiros, refine a busca' : ''}</div>
                ${filtered.slice(0, 30).map(m => `
                    <button type="button" class="dm-monster-pick" data-pick-monster="${esc(m.id)}">
                        <span><strong>${esc(m.name)}</strong> <em class="dm-src-tag">${esc(m.source)}</em></span>
                        <span class="label-xs">ND ${esc(m.cr)} • CA ${m.ac} • ${m.hp} PV</span>
                    </button>
                `).join('') || '<div class="empty-msg">Nenhum monstro encontrado.</div>'}
            </div>
        </div>
        <div id="dm-monster-sheet-wrap"></div>
    `;

    bodyEl.querySelectorAll('[data-src-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            sourceFilter = btn.dataset.srcFilter;
            showResults = true;
            renderMonsterSlotView(bodyEl, tabIdx);
        });
    });

    bodyEl.querySelector('#btn-adv-toggle')?.addEventListener('click', () => {
        advOpen = !advOpen;
        renderMonsterSlotView(bodyEl, tabIdx);
    });
    bodyEl.querySelectorAll('[data-adv]').forEach(el => {
        el.addEventListener('change', () => {
            adv[el.dataset.adv] = el.type === 'checkbox' ? el.checked : el.value;
            showResults = true;
            renderMonsterSlotView(bodyEl, tabIdx);
        });
    });
    bodyEl.querySelector('#btn-adv-clear')?.addEventListener('click', () => {
        adv = { type: '', crMin: '', crMax: '', size: '', legendary: false };
        showResults = true;
        renderMonsterSlotView(bodyEl, tabIdx);
    });

    const searchInput = bodyEl.querySelector('#dm-monster-search');
    const resultsBox = bodyEl.querySelector('#dm-monster-results');

    searchInput.addEventListener('focus', () => { showResults = true; resultsBox.classList.remove('hidden'); });
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { showResults = false; searchTerm = ''; renderMonsterSlotView(bodyEl, tabIdx); }
    });
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        renderMonsterSlotView(bodyEl, tabIdx);
        const newInput = bodyEl.querySelector('#dm-monster-search');
        if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(newInput.value.length, newInput.value.length);
        }
    });

    bodyEl.querySelectorAll('[data-pick-monster]').forEach(btn => {
        btn.addEventListener('click', () => {
            const tpl = allMonsters.find(m => m.id === btn.dataset.pickMonster);
            if (!tpl) return;
            state.monsterTabs[tabIdx] = makeMonsterInstance(tpl);
            searchTerm = '';
            saveDmState();
            renderMonstersTab();
        });
    });

    const sheetWrap = bodyEl.querySelector('#dm-monster-sheet-wrap');
    if (!inst) {
        sheetWrap.innerHTML = `
            <div class="ddb-box dm-placeholder-box">
                <span class="section-title">ABA VAZIA</span>
                <p class="wiz-hint">Clique na busca acima para carregar um monstro (${allMonsters.length} disponíveis). A aba assumirá o nome dele automaticamente.</p>
            </div>
        `;
        return;
    }

    const dexMod = calcMod(inst.scores?.dex);
    const hpPct = inst.hpMax > 0 ? Math.min(100, Math.round((inst.hpCurrent / inst.hpMax) * 100)) : 0;
    const hpTone = hpPct <= 25 ? 'is-low' : (hpPct <= 55 ? 'is-mid' : '');
    const statKeys = [
        { k: 'str', l: 'FOR' }, { k: 'dex', l: 'DES' }, { k: 'con', l: 'CON' },
        { k: 'int', l: 'INT' }, { k: 'wis', l: 'SAB' }, { k: 'cha', l: 'CAR' }
    ];

    const renderBlockSection = (title, items) => {
        if (!items?.length) return '';
        return `
            <div class="dm-monster-section">
                <div class="section-title">${title}</div>
                ${items.map(it => `<p class="dm-monster-entry"><strong>${esc(it.name)}.</strong> ${linkifyRolls(it.text, inst.customName, it.name)}</p>`).join('')}
            </div>
        `;
    };

    sheetWrap.innerHTML = `
        <article class="ddb-box dm-monster-card">
            <div class="dm-monster-head">
                <div style="flex:1; min-width:0;">
                    <input type="text" class="dm-monster-name-input" value="${esc(inst.customName)}" title="Renomear monstro (também atualiza o nome da aba)">
                    <div class="dm-pc-sub">${esc(inst.size)} ${esc(inst.type)} • ${esc(inst.align)} • <strong>ND ${esc(inst.cr)}</strong> (${inst.xp || 0} XP)</div>
                </div>
                <div class="dm-pc-top-btns">
                    <button type="button" class="btn-small" id="btn-mon-to-init" title="Enviar para o Rastreador de Iniciativa">⚔️ INIC.</button>
                    <button type="button" class="btn-del" id="btn-mon-clear" title="Limpar monstro desta aba">×</button>
                </div>
            </div>

            <div class="dm-pc-combat">
                <div class="dm-ac-badge" title="${esc(inst.acNote || '')}">
                    <span class="label-xs">CA</span>
                    <strong>${inst.ac}</strong>
                </div>
                <div class="dm-hp-panel">
                    <div class="dm-hp-head">
                        <span>PV: <strong>${inst.hpCurrent} / ${inst.hpMax}</strong></span>
                        <button type="button" class="dm-dice-chip" id="btn-roll-mon-hp" title="Rolar PV aleatório (${esc(inst.hitDice)})">🎲 ${esc(inst.hitDice || '1d8')}</button>
                    </div>
                    <div class="dm-hp-bar-track">
                        <div class="dm-hp-bar-fill ${hpTone}" style="width:${hpPct}%"></div>
                    </div>
                    <div class="dm-hp-controls">
                        <button type="button" class="btn-damage" data-mhp="dmg">DANO</button>
                        <input type="number" class="dm-hp-delta" id="dm-mon-delta" min="1" placeholder="0">
                        <button type="button" class="btn-heal" data-mhp="heal">CURAR</button>
                    </div>
                </div>
            </div>

            <div class="dm-monster-quick-bar">
                <button type="button" class="dm-dice-chip is-atk" data-roll-formula="1d20${fmtMod(dexMod)}" data-roll-label="${esc(inst.customName)} • Iniciativa">⚡ Iniciativa ${fmtMod(dexMod)}</button>
                <span class="label-xs">Desl.: <strong>${esc(inst.speed)}</strong></span>
            </div>

            <div class="dm-monster-stats">
                ${statKeys.map(s => {
                    const val = inst.scores?.[s.k] ?? 10;
                    const m = calcMod(val);
                    return `
                        <button type="button" class="dm-stat-btn" data-roll-formula="1d20${fmtMod(m)}" data-roll-label="${esc(inst.customName)} • Teste de ${s.l}">
                            <span class="label-xs">${s.l}</span>
                            <strong>${val}</strong>
                            <span class="dm-stat-mod">${fmtMod(m)}</span>
                        </button>
                    `;
                }).join('')}
            </div>

            <div class="dm-monster-meta">
                ${inst.saves ? `<div><strong>TRs:</strong> ${parseBonusChips(inst.saves, inst.customName, 'TR')}</div>` : ''}
                ${inst.skills ? `<div><strong>Perícias:</strong> ${parseBonusChips(inst.skills, inst.customName, 'Perícia')}</div>` : ''}
                ${inst.vuln ? `<div><strong>Vulnerabilidades:</strong> ${esc(inst.vuln)}</div>` : ''}
                ${inst.resist ? `<div><strong>Resistências:</strong> ${esc(inst.resist)}</div>` : ''}
                ${inst.immune ? `<div><strong>Imunidades (Dano):</strong> ${esc(inst.immune)}</div>` : ''}
                ${inst.condImmune ? `<div><strong>Imunidades (Condição):</strong> ${esc(inst.condImmune)}</div>` : ''}
                ${inst.senses ? `<div><strong>Sentidos:</strong> ${esc(inst.senses)}</div>` : ''}
                ${inst.langs ? `<div><strong>Idiomas:</strong> ${esc(inst.langs)}</div>` : ''}
            </div>

            <div class="dm-pc-status-row">
                ${(inst.conditions || []).map(cId => {
                    const def = CONDITIONS_5E.find(x => x.id === cId);
                    if (!def) return '';
                    return `<span class="cond-pill-tag clickable" data-mcond-rem="${cId}">${def.name} ×</span>`;
                }).join('')}
                <select class="dm-cond-select" id="dm-mon-cond-add">
                    <option value="">+ Condição...</option>
                    ${CONDITIONS_5E.filter(c => !(inst.conditions || []).includes(c.id)).map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                </select>
            </div>

            ${renderBlockSection('TRAÇOS & MAGIAS', inst.traits)}
            ${renderBlockSection('AÇÕES', inst.actions)}
            ${renderBlockSection('REAÇÕES', inst.reactions)}
            ${renderBlockSection('AÇÕES LENDÁRIAS', inst.legendary)}
        </article>
    `;

    sheetWrap.querySelector('.dm-monster-name-input').addEventListener('change', (e) => {
        inst.customName = e.target.value.trim() || inst.name;
        saveDmState();
        renderMonstersTab();
    });

    sheetWrap.querySelector('#btn-mon-clear').addEventListener('click', () => {
        state.monsterTabs[tabIdx] = null;
        saveDmState();
        renderMonstersTab();
    });

    sheetWrap.querySelector('#btn-mon-to-init').addEventListener('click', () => {
        if (onAddToInitiativeCb) onAddToInitiativeCb(inst, tabIdx);
    });

    sheetWrap.querySelector('#btn-roll-mon-hp').addEventListener('click', () => {
        const rolled = rollLocalFormula(inst.hitDice);
        if (rolled !== null) {
            inst.hpMax = rolled;
            inst.hpCurrent = rolled;
            saveDmState();
            renderMonstersTab();
            showToast(`🎲 PV de <strong>${esc(inst.customName)}</strong> rolado (${esc(inst.hitDice)}): <strong>${rolled} PV</strong>`, 2800);
        }
    });

    const deltaInput = sheetWrap.querySelector('#dm-mon-delta');
    sheetWrap.querySelector('[data-mhp="dmg"]').addEventListener('click', () => {
        const v = parseInt(deltaInput.value, 10) || 0;
        if (v <= 0) return;
        inst.hpCurrent = Math.max(0, inst.hpCurrent - v);
        saveDmState();
        renderMonstersTab();
    });
    sheetWrap.querySelector('[data-mhp="heal"]').addEventListener('click', () => {
        const v = parseInt(deltaInput.value, 10) || 0;
        if (v <= 0) return;
        inst.hpCurrent = Math.min(inst.hpMax, inst.hpCurrent + v);
        saveDmState();
        renderMonstersTab();
    });

    sheetWrap.querySelector('#dm-mon-cond-add').addEventListener('change', (e) => {
        const cId = e.target.value;
        if (!cId) return;
        if (!inst.conditions) inst.conditions = [];
        if (!inst.conditions.includes(cId)) inst.conditions.push(cId);
        saveDmState();
        renderMonstersTab();
    });

    sheetWrap.querySelectorAll('[data-mcond-rem]').forEach(el => {
        el.addEventListener('click', () => {
            inst.conditions = (inst.conditions || []).filter(c => c !== el.dataset.mcondRem);
            saveDmState();
            renderMonstersTab();
        });
    });

    sheetWrap.querySelectorAll('[data-roll-formula]').forEach(btn => {
        btn.addEventListener('click', () => {
            rollDice(btn.dataset.rollLabel, btn.dataset.rollFormula);
        });
    });
}

function renderCreatorView(bodyEl) {
    const state = getDmState();
    const hbList = state.homebrewMonsters || [];

    bodyEl.innerHTML = `
        <form id="dm-hb-form" class="ddb-box dm-hb-form">
            <span class="section-title">🧬 CRIAR MONSTRO HOMEBREW</span>
            <div class="dm-hb-grid">
                <label class="dm-hb-field"><span>Nome *</span><input type="text" name="name" placeholder="Ex: Dragão das Cinzas" required></label>
                <label class="dm-hb-field"><span>ND</span><input type="text" name="cr" placeholder="Ex: 3" value="1"></label>
                <label class="dm-hb-field"><span>CA</span><input type="number" name="ac" value="13"></label>
                <label class="dm-hb-field"><span>PV</span><input type="number" name="hp" value="25"></label>
                <label class="dm-hb-field"><span>Dados de Vida</span><input type="text" name="hitDice" value="4d8+8"></label>
                <label class="dm-hb-field"><span>Deslocamento</span><input type="text" name="speed" value="9m"></label>
            </div>
            <div class="dm-hb-scores">
                <label>FOR <input type="number" name="str" value="12"></label>
                <label>DES <input type="number" name="dex" value="12"></label>
                <label>CON <input type="number" name="con" value="12"></label>
                <label>INT <input type="number" name="int" value="10"></label>
                <label>SAB <input type="number" name="wis" value="10"></label>
                <label>CAR <input type="number" name="cha" value="10"></label>
            </div>
            <textarea name="traits" rows="2" placeholder="Traços (um por linha — Formato: Nome: Descrição)"></textarea>
            <textarea name="actions" rows="3" placeholder="Ações (uma por linha — Ex: Espada: +5 para acertar, acerto 8 (1d8 + 3) cortante.)"></textarea>
            <button type="submit" class="btn-small">SALVAR NO BESTIÁRIO</button>
        </form>

        <div class="ddb-box dm-hb-list-box">
            <span class="section-title">MONSTROS HOMEBREW SALVOS (${hbList.length})</span>
            ${hbList.length === 0
                ? '<p class="empty-msg">Nenhum monstro homebrew criado ainda.</p>'
                : hbList.map(m => `
                    <div class="dm-hb-row">
                        <span><strong>${esc(m.name)}</strong> <span class="label-xs">ND ${esc(m.cr)} • CA ${m.ac} • ${m.hp} PV</span></span>
                        <button type="button" class="btn-del" data-del-hb="${esc(m.id)}">×</button>
                    </div>
                `).join('')
            }
        </div>
    `;

    bodyEl.querySelector('#dm-hb-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const parseLines = (txt) => String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).map(line => {
            const idx = line.indexOf(':');
            if (idx > 0) return { name: line.slice(0, idx).trim(), text: line.slice(idx + 1).trim() };
            return { name: 'Habilidade', text: line };
        });

        const monster = {
            id: `hb_${Date.now()}`,
            isHomebrew: true,
            source: 'HB',
            name: String(fd.get('name') || 'Monstro').trim(),
            size: 'Médio',
            type: 'Homebrew',
            align: 'Neutro',
            cr: String(fd.get('cr') || '1').trim(),
            xp: 0,
            ac: parseInt(fd.get('ac'), 10) || 12,
            acNote: '',
            hp: parseInt(fd.get('hp'), 10) || 20,
            hitDice: String(fd.get('hitDice') || '3d8').trim(),
            speed: String(fd.get('speed') || '9m').trim(),
            scores: {
                str: parseInt(fd.get('str'), 10) || 10,
                dex: parseInt(fd.get('dex'), 10) || 10,
                con: parseInt(fd.get('con'), 10) || 10,
                int: parseInt(fd.get('int'), 10) || 10,
                wis: parseInt(fd.get('wis'), 10) || 10,
                cha: parseInt(fd.get('cha'), 10) || 10
            },
            saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
            senses: '', langs: '',
            traits: parseLines(fd.get('traits')),
            actions: parseLines(fd.get('actions')),
            reactions: [],
            legendary: []
        };

        if (!Array.isArray(state.homebrewMonsters)) state.homebrewMonsters = [];
        state.homebrewMonsters.unshift(monster);
        saveDmState(true);
        showToast(`🧬 <strong>${esc(monster.name)}</strong> salvo no Bestiário!`, 2800);
        renderMonstersTab();
    });

    bodyEl.querySelectorAll('[data-del-hb]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.homebrewMonsters = state.homebrewMonsters.filter(m => m.id !== btn.dataset.delHb);
            saveDmState(true);
            renderMonstersTab();
        });
    });
}
