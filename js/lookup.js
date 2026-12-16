import { getDmState, saveDmState } from './storage.js';
import { CONDITIONS_5E } from './engine.js';
import { showToast } from './talespire.js';
import { renderShopsSubtab, setShopUiTarget } from './shops.js';
import { OFFICIAL_SPELLS } from '../data/spells.js';
import { SPELLCASTER_CLASSES, SPELL_CLASS_MAP } from '../data/spellLists.js';
import { OFFICIAL_ITEMS } from '../data/items.js';
import { PHB_TRADE_GOODS } from '../data/trade_goods.js';
import { OFFICIAL_CLASSES } from '../data/classes.js';
import { OFFICIAL_RACES } from '../data/races.js';
import { SRD_MONSTERS } from '../data/monsters.js';
import { OFFICIAL_BACKGROUNDS } from '../data/backgrounds.js';
import { OFFICIAL_FEATS } from '../data/feats.js';
import { QUICKREF_RULES } from '../data/quickref.js';
import { renderTreasureSubtab } from './treasure.js';

const ITEM_CATEGORY_FILTERS = [
    { id: 'weapon',     label: 'Armas' },
    { id: 'armor',      label: 'Armaduras' },
    { id: 'shield',     label: 'Escudos' },
    { id: 'gear',       label: 'Equipamento' },
    { id: 'consumable', label: 'Consumíveis' },
    { id: 'trade_good', label: 'Mercadorias' },
    { id: 'magic',      label: 'Itens Mágicos' }
];

const HB_CATEGORIES = [
    { id: 'spells',      label: 'Magia' },
    { id: 'items',       label: 'Item' },
    { id: 'classes',     label: 'Classe / Subclasse' },
    { id: 'races',       label: 'Raça (Jogável)' },
    { id: 'monsters',    label: 'Criatura / Monstro' },
    { id: 'backgrounds', label: 'Antecedente' },
    { id: 'feats',       label: 'Talento' },
    { id: 'rules',       label: 'Regra / Condição' }
];

const SKILL_PT_LABELS = {
    acrobatics: 'Acrobacia',
    animal: 'Adestrar Animais',
    arcana: 'Arcanismo',
    athletics: 'Atletismo',
    deception: 'Enganação',
    history: 'História',
    insight: 'Intuição',
    intimidation: 'Intimidação',
    investigation: 'Investigação',
    medicine: 'Medicina',
    nature: 'Natureza',
    perception: 'Percepção',
    performance: 'Atuação',
    persuasion: 'Persuasão',
    religion: 'Religião',
    sleight: 'Prestidigitação',
    stealth: 'Furtividade',
    survival: 'Sobrevivência'
};

const ABILITY_PT_LABELS = {
    str: 'Força',
    dex: 'Destreza',
    con: 'Constituição',
    int: 'Inteligência',
    wis: 'Sabedoria',
    cha: 'Carisma'
};

let ui = {
    subtab: 'spells', // 'spells' | 'items' | 'classes' | 'races' | 'backgrounds' | 'feats' | 'rules' | 'notes' | 'shops' | 'treasure' | 'log'
    query: '',
    logQuery: '',
    spellLevel: 'all',
    spellClasses: [],
    itemTypes: [],
    onlyMagic: false,
    classFilter: 'all',
    raceMode: 'playable', // 'playable' | 'monsters'
    monsterType: 'all',
    ruleRole: 'player',   // 'player' | 'dm'
    ruleGroup: 'all'
};

let hbModal = {
    open: false,
    editingId: null,
    category: 'spells',
    draft: {}
};

const expandedKeys = new Set();
let officialCatalogCache = null;
let escKeyBound = false;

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
        .toLowerCase();
}

function extractText(val) {
    if (!val) return '';
    if (typeof val === 'string') return val;
    if (Array.isArray(val)) return val.map(extractText).join(' ');
    if (typeof val === 'object') {
        if (Array.isArray(val.entries)) return val.entries.map(extractText).join(' ');
        if (typeof val.text === 'string') return val.text;
        if (typeof val.desc === 'string') return val.desc;
        if (typeof val.description === 'string') return val.description;
        if (typeof val.summary === 'string') return val.summary;
        if (typeof val.effect === 'string') return val.effect;
    }
    return '';
}

function ensureHomebrewState() {
    const state = getDmState();
    if (!Array.isArray(state.homebrew)) state.homebrew = [];
    return state;
}

const MAX_TABLE_LOG_ENTRIES = 500;

function pad2Log(n) {
    return String(Math.max(0, parseInt(n, 10) || 0)).padStart(2, '0');
}

function migrateLegacySessionLogs(state) {
    if (!Array.isArray(state.sessions)) return false;
    let changed = false;

    state.sessions.forEach(sess => {
        if (!Array.isArray(sess?.entries)) return;
        const legacy = sess.entries.filter(e => e && e.type === 'table_log');
        if (legacy.length === 0) return;

        legacy.forEach(e => {
            const d = e.createdAt ? new Date(e.createdAt) : new Date();
            const date = `${pad2Log(d.getDate())}/${pad2Log(d.getMonth() + 1)}/${d.getFullYear()}`;
            let time = `${pad2Log(d.getHours())}:${pad2Log(d.getMinutes())}`;
            let text = String(e.title || '').trim();
            const hm = text.match(/^\[(\d{2}:\d{2})\]\s*(.+)$/);
            if (hm) {
                time = hm[1];
                text = hm[2].trim();
            }
            if (text) {
                state.tableLog.push({
                    id: e.id || `tlog_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
                    date,
                    time,
                    text,
                    ts: e.createdAt || Date.now()
                });
            }
        });

        sess.entries = sess.entries.filter(e => !e || e.type !== 'table_log');
        changed = true;
    });

    if (changed) {
        state.tableLog.sort((a, b) => (b.ts || 0) - (a.ts || 0));
        if (state.tableLog.length > MAX_TABLE_LOG_ENTRIES) {
            state.tableLog.length = MAX_TABLE_LOG_ENTRIES;
        }
    }
    return changed;
}

function ensureTableLogState() {
    const state = getDmState();
    if (!Array.isArray(state.tableLog)) state.tableLog = [];
    if (migrateLegacySessionLogs(state)) {
        saveDmState();
    }
    return state;
}

export function appendTableLog(text) {
    const clean = String(text || '').trim();
    if (!clean) return;

    const state = ensureTableLogState();
    const now = new Date();
    const date = `${pad2Log(now.getDate())}/${pad2Log(now.getMonth() + 1)}/${now.getFullYear()}`;
    const time = `${pad2Log(now.getHours())}:${pad2Log(now.getMinutes())}`;

    state.tableLog.unshift({
        id: `tlog_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        date,
        time,
        text: clean,
        ts: now.getTime()
    });

    if (state.tableLog.length > MAX_TABLE_LOG_ENTRIES) {
        state.tableLog.length = MAX_TABLE_LOG_ENTRIES;
    }

    saveDmState();
    if (ui.subtab === 'log') {
        renderLookupTab();
    }
}


function normalizeItemType(rawType = '') {
    const t = norm(rawType);
    if (t.includes('weapon') || t.includes('arma')) return 'weapon';
    if (t.includes('shield') || t.includes('escudo')) return 'shield';
    if (t.includes('armor') || t.includes('armadura')) return 'armor';
    if (t.includes('consumable') || t.includes('pocao')) return 'consumable';
    if (t.includes('trade')) return 'trade_good';
    return 'gear';
}

function detectMagicItem(item) {
    if (!item) return false;
    if (Number(item.magicBonus) > 0 || item.attunement || item.rarity) return true;
    const src = String(item.source || '').toUpperCase();
    if (src === 'XGE' || src === 'TCE' || src === 'DMG') return true;
    const summaryNorm = norm(item.summary || '');
    if (/^(comum|incomum|raro|rara|muito raro|muito rara|lendario|lendaria|artefato)\b/.test(summaryNorm)) {
        return true;
    }
    if (norm(item.name || '').includes('pocao de cura')) return true;
    return false;
}

function buildOfficialCatalog() {
    if (officialCatalogCache) return officialCatalogCache;

    const classLabelById = new Map(SPELLCASTER_CLASSES.map(c => [c.id, c.label]));

    const spells = (OFFICIAL_SPELLS || [])
        .filter(s => s && s.name)
        .map((s, idx) => {
            const level = parseInt(s.level ?? s.circle ?? 0, 10) || 0;
            const classIds = Array.isArray(SPELL_CLASS_MAP?.[s.id]) ? SPELL_CLASS_MAP[s.id] : [];
            const classNames = classIds.map(id => classLabelById.get(id) || id);
            return {
                uid: `sp_${s.id || idx}`,
                name: s.name,
                level,
                school: s.school || '',
                classes: classIds,
                classNames,
                time: extractText(s.time || s.castingTime),
                range: extractText(s.range),
                duration: extractText(s.duration),
                desc: extractText(s.entries || s.desc || s.description || s.effect),
                isHomebrew: false
            };
        });

    const combinedItems = [...(OFFICIAL_ITEMS || []), ...(PHB_TRADE_GOODS || [])];
    const seenItemIds = new Set();
    const items = combinedItems
        .filter(i => {
            if (!i || !i.name) return false;
            if (i.id && seenItemIds.has(i.id)) return false;
            if (i.id) seenItemIds.add(i.id);
            return true;
        })
        .map((i, idx) => {
            const cat = normalizeItemType(i.type || i.category);
            const isMagic = detectMagicItem(i);
            const catLabel = ITEM_CATEGORY_FILTERS.find(x => x.id === cat)?.label || 'Equipamento';
            const metaParts = [catLabel];
            if (isMagic) metaParts.push('Mágico');
            if (i.source) metaParts.push(i.source);
            if (i.ac || i.baseAC) metaParts.push(`CA ${i.ac || i.baseAC}`);
            if (i.acBonus) metaParts.push(`+${i.acBonus} CA`);
            if (i.damage || i.dmg1) {
                metaParts.push(`Dano ${i.damage || i.dmg1}${i.damageType ? ` ${i.damageType}` : ''}`);
            }
            const desc = extractText(i.summary || i.entries || i.desc || i.description || i.effect);
            return {
                uid: `it_${i.id || idx}`,
                name: i.name,
                category: cat,
                isMagic,
                meta: metaParts.join(' • '),
                desc,
                isHomebrew: false
            };
        });

    const classes = (OFFICIAL_CLASSES || []).map((cls, idx) => {
        const saves = (cls.savingThrows || []).map(k => ABILITY_PT_LABELS[k] || k).join(', ');
        const armorTxt = (cls.proficiencies?.armor || []).join(', ');
        const weaponTxt = (cls.proficiencies?.weapons || []).join(', ');
        const toolsTxt = cls.proficiencies?.tools || '';

        const levelBlocks = Object.entries(cls.featuresByLevel || {})
            .sort((a, b) => Number(a[0]) - Number(b[0]))
            .map(([lvl, feats]) => {
                const list = (feats || []).map(f => `• ${f.name}: ${f.desc}`).join('\n');
                return `Nível ${lvl}:\n${list}`;
            });

        const subclasses = (cls.subclasses || []).map(sub => {
            const subFeats = Object.entries(sub.featuresByLevel || {})
                .sort((a, b) => Number(a[0]) - Number(b[0]))
                .map(([lvl, feats]) => {
                    const txt = (feats || []).map(f => `${f.name} — ${f.desc}`).join(' | ');
                    return `Nv. ${lvl}: ${txt}`;
                })
                .join('\n');
            return `${sub.name} (${sub.source || 'PHB'}): ${sub.desc || ''}${subFeats ? `\n${subFeats}` : ''}`;
        });

        const detailLines = [
            `Dado de Vida: d${cls.hitDie} • Salvaguardas: ${saves || '—'}`,
            `Proficiências: Armaduras [${armorTxt || 'nenhuma'}] • Armas [${weaponTxt || 'nenhuma'}]${toolsTxt ? ` • Ferramentas: ${toolsTxt}` : ''}`,
            ...levelBlocks,
            subclasses.length > 0 ? `Subclasses (${cls.subclassLabel || 'Subclasses'}):\n${subclasses.join('\n\n')}` : ''
        ].filter(Boolean);

        return {
            uid: `cls_${cls.id || idx}`,
            id: cls.id || String(idx),
            name: cls.name,
            meta: `d${cls.hitDie} • ${cls.source || 'PHB'} • ${subclasses.length} subclasses`,
            desc: detailLines.join('\n\n'),
            isHomebrew: false
        };
    });

    const playableRaces = (OFFICIAL_RACES || []).map((r, idx) => {
        const bonuses = Object.entries(r.abilityBonuses || {})
            .map(([k, v]) => `${ABILITY_PT_LABELS[k] || k} +${v}`)
            .join(', ');
        const langs = (r.languages || []).join(', ');
        const traits = (r.traits || []).map(t => `• ${t.name}: ${t.desc}`).join('\n');
        const subraces = (r.subraces || []).map(sr => {
            const srBonuses = Object.entries(sr.abilityBonuses || {})
                .map(([k, v]) => `${ABILITY_PT_LABELS[k] || k} +${v}`)
                .join(', ');
            const srTraits = (sr.traits || []).map(t => `${t.name}: ${t.desc}`).join(' ; ');
            return `Sub-raça ${sr.name}: ${sr.desc || ''}${srBonuses ? ` [${srBonuses}]` : ''}${srTraits ? ` — ${srTraits}` : ''}`;
        });

        const desc = [
            `Tamanho: ${r.size || 'Médio'} • Deslocamento: ${r.speed || 30} ft.${r.darkvision ? ` • Visão no Escuro: ${r.darkvision} ft.` : ''}`,
            bonuses ? `Bônus de Atributo: ${bonuses}` : '',
            langs ? `Idiomas: ${langs}` : '',
            traits ? `Traços Raciais:\n${traits}` : '',
            subraces.length > 0 ? `\n${subraces.join('\n')}` : ''
        ].filter(Boolean).join('\n');

        return {
            uid: `race_${r.id || idx}`,
            name: r.name,
            categoryLabel: 'Jogável',
            meta: `${r.size || 'Médio'} • ${r.speed || 30} ft. • ${r.source || 'PHB'}`,
            desc,
            isHomebrew: false
        };
    });

    const nonPlayableMonsters = (SRD_MONSTERS || []).map((m, idx) => {
        const sc = m.scores || {};
        const statsLine = `FOR ${sc.str ?? 10} | DES ${sc.dex ?? 10} | CON ${sc.con ?? 10} | INT ${sc.int ?? 10} | SAB ${sc.wis ?? 10} | CAR ${sc.cha ?? 10}`;
        const traitsTxt = (m.traits || []).map(t => `• ${t.name}: ${t.text}`).join('\n');
        const actionsTxt = (m.actions || []).map(a => `• ${a.name}: ${a.text}`).join('\n');

        const desc = [
            `${m.size || ''} ${m.type || ''} (${m.align || ''}) • ND ${m.cr || '—'} (${m.xp || 0} XP)`,
            `CA ${m.ac ?? '—'}${m.acNote ? ` (${m.acNote})` : ''} • PV ${m.hp ?? '—'}${m.hitDice ? ` (${m.hitDice})` : ''} • Desloc. ${m.speed || '—'}`,
            statsLine,
            m.saves ? `Salvaguardas: ${m.saves}` : '',
            m.skills ? `Perícias: ${m.skills}` : '',
            m.resist ? `Resistências: ${m.resist}` : '',
            m.immune ? `Imunidades a Dano: ${m.immune}` : '',
            m.condImmune ? `Imunidades a Condições: ${m.condImmune}` : '',
            m.senses ? `Sentidos: ${m.senses}` : '',
            m.langs ? `Idiomas: ${m.langs}` : '',
            traitsTxt ? `Traços:\n${traitsTxt}` : '',
            actionsTxt ? `Ações:\n${actionsTxt}` : ''
        ].filter(Boolean).join('\n');

        return {
            uid: `mon_${m.id || idx}`,
            name: m.name,
            categoryLabel: m.type || 'Criatura',
            meta: `ND ${m.cr || '—'} • ${m.type || 'Criatura'}`,
            desc,
            isHomebrew: false
        };
    });

    const backgrounds = (OFFICIAL_BACKGROUNDS || []).map((bg, idx) => {
        const sks = (bg.skills || []).map(s => SKILL_PT_LABELS[s] || s).join(', ');
        const langs = (bg.languages || []).join(', ');
        const desc = [
            sks ? `Perícias: ${sks}` : '',
            bg.tools ? `Ferramentas: ${bg.tools}` : '',
            langs ? `Idiomas: ${langs}` : '',
            bg.feature ? `Característica — ${bg.feature.name}: ${bg.feature.desc}` : '',
            bg.equipmentNotes ? `Equipamento: ${bg.equipmentNotes}` : ''
        ].filter(Boolean).join('\n');

        return {
            uid: `bg_${bg.id || idx}`,
            name: bg.name,
            meta: `${bg.source || 'PHB'}${sks ? ` • ${sks}` : ''}`,
            desc,
            isHomebrew: false
        };
    });

    const feats = (OFFICIAL_FEATS || []).map((ft, idx) => {
        const inc = ft.abilityIncrease?.options?.length
            ? `+${ft.abilityIncrease.amount || 1} em ${ft.abilityIncrease.options.map(k => ABILITY_PT_LABELS[k] || k).join(' ou ')}`
            : '';
        return {
            uid: `ft_${ft.id || idx}`,
            name: ft.name,
            meta: `${ft.source || 'PHB'}${inc ? ` • ${inc}` : ''}`,
            desc: ft.desc || '',
            isHomebrew: false
        };
    });

    const condRules = (CONDITIONS_5E || []).map((c, idx) => ({
        uid: `cond_${c.id || idx}`,
        role: 'player',
        group: 'Condições',
        name: c.name,
        meta: 'Condição',
        desc: c.desc || c.summary || '',
        isHomebrew: false
    }));

    const quickRules = (QUICKREF_RULES || []).map(r => ({
        uid: r.id,
        role: r.role || 'player',
        group: r.category,
        name: r.name,
        meta: r.category,
        desc: r.desc,
        isHomebrew: false
    }));

    officialCatalogCache = {
        spells,
        items,
        classes,
        playableRaces,
        nonPlayableMonsters,
        backgrounds,
        feats,
        rules: [...condRules, ...quickRules]
    };

    return officialCatalogCache;
}

function mapHomebrewToCatalogEntry(hb) {
    const d = hb.data || {};
    const classLabelById = new Map(SPELLCASTER_CLASSES.map(c => [c.id, c.label]));
    const base = { uid: hb.id, hbId: hb.id, isHomebrew: true, name: hb.name };

    if (hb.category === 'spells') {
        const level = parseInt(d.level ?? 0, 10) || 0;
        const classIds = Array.isArray(d.classes) ? d.classes : [];
        return {
            ...base,
            level,
            school: d.school || '',
            classes: classIds,
            classNames: classIds.map(id => classLabelById.get(id) || id),
            time: d.time || '',
            range: d.range || '',
            duration: d.duration || '',
            desc: d.desc || ''
        };
    }

    if (hb.category === 'items') {
        const cat = normalizeItemType(d.itemType || 'gear');
        const isMagic = Boolean(d.isMagic);
        const catLabel = ITEM_CATEGORY_FILTERS.find(x => x.id === cat)?.label || 'Equipamento';
        const metaParts = [catLabel];
        if (isMagic) metaParts.push('Mágico');
        if (d.rarity) metaParts.push(d.rarity);
        if (d.ac) metaParts.push(`CA ${d.ac}`);
        if (d.damage) metaParts.push(`Dano ${d.damage}${d.damageType ? ` ${d.damageType}` : ''}`);
        return {
            ...base,
            category: cat,
            isMagic,
            meta: metaParts.join(' • '),
            desc: d.desc || ''
        };
    }

    if (hb.category === 'classes') {
        const detailLines = [
            `Dado de Vida: d${d.hitDie || 8}${d.savingThrows ? ` • Salvaguardas: ${d.savingThrows}` : ''}`,
            d.proficiencies ? `Proficiências: ${d.proficiencies}` : '',
            d.desc || ''
        ].filter(Boolean);
        return {
            ...base,
            id: hb.id,
            meta: `d${d.hitDie || 8} • HB${d.parentClass ? ` • ${d.parentClass}` : ''}`,
            desc: detailLines.join('\n\n')
        };
    }

    if (hb.category === 'races') {
        const desc = [
            `Tamanho: ${d.size || 'Médio'} • Deslocamento: ${d.speed || '30 ft.'}${d.darkvision ? ` • Visão no Escuro: ${d.darkvision}` : ''}`,
            d.bonuses ? `Bônus de Atributo: ${d.bonuses}` : '',
            d.languages ? `Idiomas: ${d.languages}` : '',
            d.desc || ''
        ].filter(Boolean).join('\n');
        return {
            ...base,
            categoryLabel: 'Jogável',
            meta: `${d.size || 'Médio'} • ${d.speed || '30 ft.'} • HB`,
            desc
        };
    }

    if (hb.category === 'monsters') {
        const sc = d.scores || {};
        const statsLine = `FOR ${sc.str ?? 10} | DES ${sc.dex ?? 10} | CON ${sc.con ?? 10} | INT ${sc.int ?? 10} | SAB ${sc.wis ?? 10} | CAR ${sc.cha ?? 10}`;
        const desc = [
            `${d.size || 'Médio'} ${d.creatureType || 'Criatura'}${d.align ? ` (${d.align})` : ''} • ND ${d.cr || '1'}${d.xp ? ` (${d.xp} XP)` : ''}`,
            `CA ${d.ac || '12'} • PV ${d.hp || '20'} • Desloc. ${d.speed || '9m'}`,
            statsLine,
            d.senses ? `Sentidos: ${d.senses}` : '',
            d.langs ? `Idiomas: ${d.langs}` : '',
            d.traits ? `Traços:\n${d.traits}` : '',
            d.actions ? `Ações:\n${d.actions}` : ''
        ].filter(Boolean).join('\n');
        return {
            ...base,
            categoryLabel: d.creatureType || 'Criatura',
            meta: `ND ${d.cr || '1'} • ${d.creatureType || 'Criatura'}`,
            desc
        };
    }

    if (hb.category === 'backgrounds') {
        const desc = [
            d.skills ? `Perícias: ${d.skills}` : '',
            d.tools ? `Ferramentas: ${d.tools}` : '',
            d.languages ? `Idiomas: ${d.languages}` : '',
            d.featureName ? `Característica — ${d.featureName}: ${d.featureDesc || ''}` : (d.featureDesc || ''),
            d.equipment ? `Equipamento: ${d.equipment}` : ''
        ].filter(Boolean).join('\n');
        return {
            ...base,
            meta: `HB${d.skills ? ` • ${d.skills}` : ''}`,
            desc
        };
    }

    if (hb.category === 'feats') {
        const desc = [
            d.prereq ? `Pré-requisito: ${d.prereq}` : '',
            d.desc || ''
        ].filter(Boolean).join('\n');
        return {
            ...base,
            meta: `HB${d.abilityIncrease ? ` • ${d.abilityIncrease}` : ''}`,
            desc
        };
    }

    // rules
    const role = d.role === 'dm' ? 'dm' : 'player';
    const group = String(d.group || 'Regra da Casa').trim();
    return {
        ...base,
        role,
        group,
        meta: group,
        desc: d.desc || ''
    };
}

function getMergedCatalog() {
    const base = buildOfficialCatalog();
    const state = ensureHomebrewState();

    const merged = {
        spells: [...base.spells],
        items: [...base.items],
        classes: [...base.classes],
        playableRaces: [...base.playableRaces],
        nonPlayableMonsters: [...base.nonPlayableMonsters],
        backgrounds: [...base.backgrounds],
        feats: [...base.feats],
        rules: [...base.rules]
    };

    state.homebrew.forEach(hb => {
        if (!hb || !hb.id || !hb.name || !hb.category) return;
        const entry = mapHomebrewToCatalogEntry(hb);
        if (hb.category === 'spells') merged.spells.push(entry);
        else if (hb.category === 'items') merged.items.push(entry);
        else if (hb.category === 'classes') merged.classes.push(entry);
        else if (hb.category === 'races') merged.playableRaces.push(entry);
        else if (hb.category === 'monsters') merged.nonPlayableMonsters.push(entry);
        else if (hb.category === 'backgrounds') merged.backgrounds.push(entry);
        else if (hb.category === 'feats') merged.feats.push(entry);
        else if (hb.category === 'rules') merged.rules.push(entry);
    });

    merged.spells.sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'pt-BR'));
    merged.items.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    merged.classes.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    merged.playableRaces.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    merged.nonPlayableMonsters.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    merged.backgrounds.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    merged.feats.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    return merged;
}

function getFilteredList(cat, q) {
    if (ui.subtab === 'spells') {
        return cat.spells.filter(s => {
            if (ui.spellLevel !== 'all' && String(s.level) !== String(ui.spellLevel)) return false;
            if (ui.spellClasses.length > 0 && !ui.spellClasses.some(cId => s.classes.includes(cId))) return false;
            if (!q) return true;
            return norm(s.name).includes(q)
                || norm(s.school).includes(q)
                || norm(s.classNames.join(' ')).includes(q)
                || norm(s.desc).includes(q);
        }).map(s => ({
            uid: s.uid,
            hbId: s.hbId,
            isHomebrew: s.isHomebrew,
            name: s.name,
            meta: `${s.level === 0 ? 'Truque' : `${s.level}º Círculo`}${s.school ? ` • ${s.school}` : ''}`,
            submeta: [
                s.classNames.length ? `Classes: ${s.classNames.join(', ')}` : '',
                [s.time, s.range, s.duration].filter(Boolean).join(' • ')
            ].filter(Boolean).join(' | '),
            desc: s.desc
        }));
    }

    if (ui.subtab === 'items') {
        return cat.items.filter(i => {
            if (ui.onlyMagic && !i.isMagic) return false;
            if (ui.itemTypes.length > 0 && !ui.itemTypes.includes(i.category)) return false;
            if (!q) return true;
            return norm(i.name).includes(q) || norm(i.meta).includes(q) || norm(i.desc).includes(q);
        });
    }

    if (ui.subtab === 'classes') {
        return cat.classes.filter(c => {
            if (ui.classFilter !== 'all' && c.id !== ui.classFilter) return false;
            if (!q) return true;
            return norm(c.name).includes(q) || norm(c.desc).includes(q);
        });
    }

    if (ui.subtab === 'races') {
        const src = ui.raceMode === 'playable' ? cat.playableRaces : cat.nonPlayableMonsters;
        return src.filter(r => {
            if (ui.raceMode === 'monsters' && ui.monsterType !== 'all' && r.categoryLabel !== ui.monsterType) {
                return false;
            }
            if (!q) return true;
            return norm(r.name).includes(q) || norm(r.meta).includes(q) || norm(r.desc).includes(q);
        });
    }

    if (ui.subtab === 'backgrounds') {
        return cat.backgrounds.filter(b => !q || norm(b.name).includes(q) || norm(b.meta).includes(q) || norm(b.desc).includes(q));
    }

    if (ui.subtab === 'feats') {
        return cat.feats.filter(f => !q || norm(f.name).includes(q) || norm(f.meta).includes(q) || norm(f.desc).includes(q));
    }

    if (ui.subtab === 'rules') {
        return cat.rules.filter(r => {
            if (r.role !== ui.ruleRole) return false;
            if (ui.ruleGroup !== 'all' && r.group !== ui.ruleGroup) return false;
            if (!q) return true;
            return norm(r.name).includes(q) || norm(r.group).includes(q) || norm(r.desc).includes(q);
        });
    }

    return [];
}

function defaultCategoryFromCurrentTab() {
    if (ui.subtab === 'races') return ui.raceMode === 'monsters' ? 'monsters' : 'races';
    if (HB_CATEGORIES.some(c => c.id === ui.subtab)) return ui.subtab;
    return 'spells';
}

function getDefaultDraft(category) {
    if (category === 'spells') {
        return { name: '', level: 1, school: 'Evocação', classes: [], time: '1 ação', range: '18m', duration: 'Instantânea', desc: '' };
    }
    if (category === 'items') {
        return { name: '', itemType: 'gear', isMagic: false, rarity: '', ac: '', damage: '', damageType: '', desc: '' };
    }
    if (category === 'classes') {
        return { name: '', hitDie: 8, parentClass: '', savingThrows: '', proficiencies: '', desc: '' };
    }
    if (category === 'races') {
        return { name: '', size: 'Médio', speed: '30 ft.', darkvision: '', bonuses: '', languages: 'Comum', desc: '' };
    }
    if (category === 'monsters') {
        return {
            name: '', cr: '1', xp: '200', size: 'Médio', creatureType: 'Humanoide', align: 'Neutro',
            ac: '13', hp: '22', speed: '9m',
            scores: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
            senses: '', langs: 'Comum', traits: '', actions: ''
        };
    }
    if (category === 'backgrounds') {
        return { name: '', skills: '', tools: '', languages: '', featureName: '', featureDesc: '', equipment: '' };
    }
    if (category === 'feats') {
        return { name: '', prereq: '', abilityIncrease: '', desc: '' };
    }
    return { name: '', role: ui.ruleRole || 'dm', group: 'Regra da Casa', desc: '' };
}

function openHomebrewModal(category = null, existingItem = null) {
    hbModal.open = true;
    if (existingItem) {
        hbModal.editingId = existingItem.id;
        hbModal.category = existingItem.category;
        hbModal.draft = {
            ...getDefaultDraft(existingItem.category),
            ...(existingItem.data || {}),
            name: existingItem.name
        };
    } else {
        const targetCat = category || defaultCategoryFromCurrentTab();
        hbModal.editingId = null;
        hbModal.category = targetCat;
        hbModal.draft = getDefaultDraft(targetCat);
    }
    renderLookupTab();
}

function closeHomebrewModal() {
    if (!hbModal.open) return;
    hbModal.open = false;
    hbModal.editingId = null;
    renderLookupTab();
}

function exportHomebrewJson() {
    const state = ensureHomebrewState();
    if (state.homebrew.length === 0) {
        showToast('Nenhum item homebrew cadastrado para exportar.', 2600);
        return;
    }
    try {
        const payload = {
            schema: 'talespire-dm-homebrew',
            version: 1,
            exportedAt: new Date().toISOString(),
            items: state.homebrew
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `homebrew-compendio-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast(`${state.homebrew.length} item(ns) homebrew exportado(s) em JSON.`, 3000);
    } catch {
        showToast('Erro ao exportar JSON de homebrew.', 3000);
    }
}

function importHomebrewFromJsonText(text) {
    const parsed = JSON.parse(String(text || ''));
    let rawList = [];

    if (Array.isArray(parsed)) rawList = parsed;
    else if (Array.isArray(parsed?.items)) rawList = parsed.items;
    else if (Array.isArray(parsed?.homebrew)) rawList = parsed.homebrew;
    else if (parsed && typeof parsed === 'object' && parsed.name && parsed.category) rawList = [parsed];

    const validCats = new Set(HB_CATEGORIES.map(c => c.id));
    const normalized = rawList
        .filter(item => item && typeof item === 'object' && item.name && validCats.has(item.category))
        .map((item, idx) => ({
            id: String(item.id || `hb_${Date.now()}_${idx}`),
            category: item.category,
            name: String(item.name).trim(),
            data: item.data && typeof item.data === 'object' ? item.data : {},
            updatedAt: item.updatedAt || new Date().toISOString()
        }));

    if (normalized.length === 0) {
        showToast('JSON inválido: nenhuma entrada homebrew compatível encontrada.', 3400);
        return;
    }

    const state = ensureHomebrewState();
    let added = 0;
    let updated = 0;

    normalized.forEach(entry => {
        const idx = state.homebrew.findIndex(
            h => h.id === entry.id || (h.category === entry.category && norm(h.name) === norm(entry.name))
        );
        if (idx >= 0) {
            entry.id = state.homebrew[idx].id;
            state.homebrew[idx] = entry;
            updated++;
        } else {
            state.homebrew.unshift(entry);
            added++;
        }
    });

    saveDmState(true);
    closeHomebrewModal();

    const parts = [];
    if (added > 0) parts.push(`${added} adicionado(s)`);
    if (updated > 0) parts.push(`${updated} atualizado(s)`);
    showToast(`Homebrew importado: ${parts.join(' • ')}.`, 3400);
}

function renderHomebrewDynamicFields(category, d) {
    if (category === 'spells') {
        const selectedCls = Array.isArray(d.classes) ? d.classes : [];
        return `
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>CÍRCULO</span>
                    <select id="hb-f-level" class="dm-campaign-select">
                        <option value="0" ${String(d.level) === '0' ? 'selected' : ''}>Truque (0º)</option>
                        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(l => `
                            <option value="${l}" ${String(d.level) === String(l) ? 'selected' : ''}>${l}º Círculo</option>
                        `).join('')}
                    </select>
                </label>
                <label class="dm-hb-field">
                    <span>ESCOLA</span>
                    <input type="text" id="hb-f-school" class="dm-campaign-input" value="${esc(d.school || '')}" placeholder="Ex.: Evocação">
                </label>
            </div>
            <div class="dm-hb-form-grid-3">
                <label class="dm-hb-field">
                    <span>CONJURAÇÃO</span>
                    <input type="text" id="hb-f-time" class="dm-campaign-input" value="${esc(d.time || '')}" placeholder="1 ação">
                </label>
                <label class="dm-hb-field">
                    <span>ALCANCE</span>
                    <input type="text" id="hb-f-range" class="dm-campaign-input" value="${esc(d.range || '')}" placeholder="18m">
                </label>
                <label class="dm-hb-field">
                    <span>DURAÇÃO</span>
                    <input type="text" id="hb-f-duration" class="dm-campaign-input" value="${esc(d.duration || '')}" placeholder="Instantânea">
                </label>
            </div>
            <div class="dm-hb-field">
                <span>CLASSES QUE CONJURAM</span>
                ${renderCheckboxGrid(SPELLCASTER_CLASSES, selectedCls, 'hb_sp_cls', 'data-hb-sp-cls')}
            </div>
            <label class="dm-hb-field">
                <span>DESCRIÇÃO / EFEITO</span>
                <textarea id="hb-f-desc" class="dm-lookup-notes-area" rows="5" placeholder="Descreva o efeito da magia e melhorias em círculos superiores...">${esc(d.desc || '')}</textarea>
            </label>
        `;
    }

    if (category === 'items') {
        const baseTypes = ITEM_CATEGORY_FILTERS.filter(t => t.id !== 'magic');
        return `
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>TIPO DE ITEM</span>
                    <select id="hb-f-itemType" class="dm-campaign-select">
                        ${baseTypes.map(t => `
                            <option value="${t.id}" ${d.itemType === t.id ? 'selected' : ''}>${esc(t.label)}</option>
                        `).join('')}
                    </select>
                </label>
                <label class="dm-hb-field">
                    <span>RARIDADE (OPCIONAL)</span>
                    <input type="text" id="hb-f-rarity" class="dm-campaign-input" value="${esc(d.rarity || '')}" placeholder="Ex.: Incomum, Raro, Lendário">
                </label>
            </div>
            <div class="dm-hb-form-grid-3">
                <label class="dm-hb-field">
                    <span>CA / BÔNUS CA</span>
                    <input type="text" id="hb-f-ac" class="dm-campaign-input" value="${esc(d.ac || '')}" placeholder="Ex.: 15 ou +2">
                </label>
                <label class="dm-hb-field">
                    <span>DANO</span>
                    <input type="text" id="hb-f-damage" class="dm-campaign-input" value="${esc(d.damage || '')}" placeholder="Ex.: 1d8">
                </label>
                <label class="dm-hb-field">
                    <span>TIPO DE DANO</span>
                    <input type="text" id="hb-f-damageType" class="dm-campaign-input" value="${esc(d.damageType || '')}" placeholder="Ex.: Cortante">
                </label>
            </div>
            <label class="dm-lookup-check-item">
                <input type="checkbox" id="hb-f-isMagic" ${d.isMagic ? 'checked' : ''}>
                <span>Marcar como Item Mágico (aparece no filtro Itens Mágicos)</span>
            </label>
            <label class="dm-hb-field">
                <span>PROPRIEDADES / DESCRIÇÃO</span>
                <textarea id="hb-f-desc" class="dm-lookup-notes-area" rows="5" placeholder="Propriedades, sintonização, cargas e efeitos...">${esc(d.desc || '')}</textarea>
            </label>
        `;
    }

    if (category === 'classes') {
        return `
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>DADO DE VIDA</span>
                    <select id="hb-f-hitDie" class="dm-campaign-select">
                        ${[6, 8, 10, 12].map(die => `
                            <option value="${die}" ${String(d.hitDie) === String(die) ? 'selected' : ''}>d${die}</option>
                        `).join('')}
                    </select>
                </label>
                <label class="dm-hb-field">
                    <span>CLASSE BASE (SE SUBCLASSE)</span>
                    <input type="text" id="hb-f-parentClass" class="dm-campaign-input" value="${esc(d.parentClass || '')}" placeholder="Opcional (ex.: Guerreiro)">
                </label>
            </div>
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>SALVAGUARDAS</span>
                    <input type="text" id="hb-f-savingThrows" class="dm-campaign-input" value="${esc(d.savingThrows || '')}" placeholder="Ex.: Força, Constituição">
                </label>
                <label class="dm-hb-field">
                    <span>PROFICIÊNCIAS</span>
                    <input type="text" id="hb-f-proficiencies" class="dm-campaign-input" value="${esc(d.proficiencies || '')}" placeholder="Armaduras, armas e ferramentas">
                </label>
            </div>
            <label class="dm-hb-field">
                <span>HABILIDADES POR NÍVEL</span>
                <textarea id="hb-f-desc" class="dm-lookup-notes-area" rows="6" placeholder="Nível 1: ...&#10;Nível 3: ...">${esc(d.desc || '')}</textarea>
            </label>
        `;
    }

    if (category === 'races') {
        return `
            <div class="dm-hb-form-grid-3">
                <label class="dm-hb-field">
                    <span>TAMANHO</span>
                    <input type="text" id="hb-f-size" class="dm-campaign-input" value="${esc(d.size || 'Médio')}" placeholder="Médio">
                </label>
                <label class="dm-hb-field">
                    <span>DESLOCAMENTO</span>
                    <input type="text" id="hb-f-speed" class="dm-campaign-input" value="${esc(d.speed || '30 ft.')}" placeholder="30 ft.">
                </label>
                <label class="dm-hb-field">
                    <span>VISÃO NO ESCURO</span>
                    <input type="text" id="hb-f-darkvision" class="dm-campaign-input" value="${esc(d.darkvision || '')}" placeholder="Ex.: 60 ft.">
                </label>
            </div>
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>BÔNUS DE ATRIBUTO</span>
                    <input type="text" id="hb-f-bonuses" class="dm-campaign-input" value="${esc(d.bonuses || '')}" placeholder="Ex.: Destreza +2, Sabedoria +1">
                </label>
                <label class="dm-hb-field">
                    <span>IDIOMAS</span>
                    <input type="text" id="hb-f-languages" class="dm-campaign-input" value="${esc(d.languages || '')}" placeholder="Comum, ...">
                </label>
            </div>
            <label class="dm-hb-field">
                <span>TRAÇOS RACIAIS E SUB-RAÇAS</span>
                <textarea id="hb-f-desc" class="dm-lookup-notes-area" rows="5" placeholder="Descreva os traços raciais...">${esc(d.desc || '')}</textarea>
            </label>
        `;
    }

    if (category === 'monsters') {
        const sc = d.scores || {};
        return `
            <div class="dm-hb-form-grid-3">
                <label class="dm-hb-field">
                    <span>TIPO</span>
                    <input type="text" id="hb-f-creatureType" class="dm-campaign-input" value="${esc(d.creatureType || '')}" placeholder="Ex.: Morto-vivo">
                </label>
                <label class="dm-hb-field">
                    <span>TAMANHO</span>
                    <input type="text" id="hb-f-size" class="dm-campaign-input" value="${esc(d.size || 'Médio')}" placeholder="Médio">
                </label>
                <label class="dm-hb-field">
                    <span>ND (CR)</span>
                    <input type="text" id="hb-f-cr" class="dm-campaign-input" value="${esc(d.cr || '1')}" placeholder="1/2, 1, 5...">
                </label>
            </div>
            <div class="dm-hb-form-grid-3">
                <label class="dm-hb-field">
                    <span>CA</span>
                    <input type="text" id="hb-f-ac" class="dm-campaign-input" value="${esc(d.ac || '13')}" placeholder="13">
                </label>
                <label class="dm-hb-field">
                    <span>PV</span>
                    <input type="text" id="hb-f-hp" class="dm-campaign-input" value="${esc(d.hp || '22')}" placeholder="22 (4d8+4)">
                </label>
                <label class="dm-hb-field">
                    <span>DESLOCAMENTO</span>
                    <input type="text" id="hb-f-speed" class="dm-campaign-input" value="${esc(d.speed || '9m')}" placeholder="9m, voo 18m">
                </label>
            </div>
            <div class="dm-hb-scores">
                ${['str', 'dex', 'con', 'int', 'wis', 'cha'].map(ab => `
                    <label>
                        <span>${ab.toUpperCase()}</span>
                        <input type="number" id="hb-f-sc-${ab}" value="${esc(sc[ab] ?? 10)}">
                    </label>
                `).join('')}
            </div>
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>SENTIDOS</span>
                    <input type="text" id="hb-f-senses" class="dm-campaign-input" value="${esc(d.senses || '')}" placeholder="Visão no Escuro 18m">
                </label>
                <label class="dm-hb-field">
                    <span>IDIOMAS</span>
                    <input type="text" id="hb-f-langs" class="dm-campaign-input" value="${esc(d.langs || '')}" placeholder="Comum">
                </label>
            </div>
            <label class="dm-hb-field">
                <span>TRAÇOS ESPECIAIS</span>
                <textarea id="hb-f-traits" class="dm-lookup-notes-area" rows="3" placeholder="Resistências, imunidades, sentidos especiais...">${esc(d.traits || '')}</textarea>
            </label>
            <label class="dm-hb-field">
                <span>AÇÕES E ATAQUES</span>
                <textarea id="hb-f-actions" class="dm-lookup-notes-area" rows="4" placeholder="Ataques, bônus de acerto, dano e habilidades...">${esc(d.actions || '')}</textarea>
            </label>
        `;
    }

    if (category === 'backgrounds') {
        return `
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>PERÍCIAS</span>
                    <input type="text" id="hb-f-skills" class="dm-campaign-input" value="${esc(d.skills || '')}" placeholder="Ex.: Intuição, Religião">
                </label>
                <label class="dm-hb-field">
                    <span>FERRAMENTAS</span>
                    <input type="text" id="hb-f-tools" class="dm-campaign-input" value="${esc(d.tools || '')}" placeholder="Ex.: Kit de herbalismo">
                </label>
            </div>
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>IDIOMAS</span>
                    <input type="text" id="hb-f-languages" class="dm-campaign-input" value="${esc(d.languages || '')}" placeholder="Ex.: 1 idioma à escolha">
                </label>
                <label class="dm-hb-field">
                    <span>NOME DA CARACTERÍSTICA</span>
                    <input type="text" id="hb-f-featureName" class="dm-campaign-input" value="${esc(d.featureName || '')}" placeholder="Ex.: Abrigo dos Fiéis">
                </label>
            </div>
            <label class="dm-hb-field">
                <span>DESCRIÇÃO DA CARACTERÍSTICA</span>
                <textarea id="hb-f-featureDesc" class="dm-lookup-notes-area" rows="4" placeholder="Efeito narrativo ou mecânico da característica...">${esc(d.featureDesc || '')}</textarea>
            </label>
            <label class="dm-hb-field">
                <span>EQUIPAMENTO INICIAL</span>
                <input type="text" id="hb-f-equipment" class="dm-campaign-input" value="${esc(d.equipment || '')}" placeholder="Roupas, ferramentas e moedas iniciais">
            </label>
        `;
    }

    if (category === 'feats') {
        return `
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>PRÉ-REQUISITO (OPCIONAL)</span>
                    <input type="text" id="hb-f-prereq" class="dm-campaign-input" value="${esc(d.prereq || '')}" placeholder="Ex.: Destreza 13+">
                </label>
                <label class="dm-hb-field">
                    <span>AUMENTO DE ATRIBUTO (OPCIONAL)</span>
                    <input type="text" id="hb-f-abilityIncrease" class="dm-campaign-input" value="${esc(d.abilityIncrease || '')}" placeholder="Ex.: +1 em Força ou Constituição">
                </label>
            </div>
            <label class="dm-hb-field">
                <span>BENEFÍCIOS / DESCRIÇÃO</span>
                <textarea id="hb-f-desc" class="dm-lookup-notes-area" rows="5" placeholder="Descreva os benefícios do talento...">${esc(d.desc || '')}</textarea>
            </label>
        `;
    }

    // rules
    return `
        <div class="dm-hb-form-grid-2">
            <label class="dm-hb-field">
                <span>SEÇÃO DE REGRAS</span>
                <select id="hb-f-role" class="dm-campaign-select">
                    <option value="player" ${d.role !== 'dm' ? 'selected' : ''}>Jogador</option>
                    <option value="dm" ${d.role === 'dm' ? 'selected' : ''}>Mestre</option>
                </select>
            </label>
            <label class="dm-hb-field">
                <span>CATEGORIA / GRUPO</span>
                <input type="text" id="hb-f-group" class="dm-campaign-input" value="${esc(d.group || 'Regra da Casa')}" placeholder="Ex.: Regra da Casa, Combate, Armadilhas">
            </label>
        </div>
        <label class="dm-hb-field">
            <span>TEXTO DA REGRA</span>
            <textarea id="hb-f-desc" class="dm-lookup-notes-area" rows="6" placeholder="Descreva a regra, CDs, tabelas ou condições...">${esc(d.desc || '')}</textarea>
        </label>
    `;
}

function readHomebrewFormFromDom(container) {
    const val = (sel) => container.querySelector(sel)?.value?.trim() || '';
    const category = hbModal.category;
    const name = val('#hb-f-name');
    let data = {};

    if (category === 'spells') {
        const classes = [...container.querySelectorAll('[data-hb-sp-cls]:checked')].map(cb => cb.dataset.hbSpCls);
        data = {
            level: parseInt(val('#hb-f-level') || '0', 10) || 0,
            school: val('#hb-f-school'),
            time: val('#hb-f-time'),
            range: val('#hb-f-range'),
            duration: val('#hb-f-duration'),
            classes,
            desc: val('#hb-f-desc')
        };
    } else if (category === 'items') {
        data = {
            itemType: val('#hb-f-itemType') || 'gear',
            rarity: val('#hb-f-rarity'),
            ac: val('#hb-f-ac'),
            damage: val('#hb-f-damage'),
            damageType: val('#hb-f-damageType'),
            isMagic: Boolean(container.querySelector('#hb-f-isMagic')?.checked),
            desc: val('#hb-f-desc')
        };
    } else if (category === 'classes') {
        data = {
            hitDie: parseInt(val('#hb-f-hitDie') || '8', 10) || 8,
            parentClass: val('#hb-f-parentClass'),
            savingThrows: val('#hb-f-savingThrows'),
            proficiencies: val('#hb-f-proficiencies'),
            desc: val('#hb-f-desc')
        };
    } else if (category === 'races') {
        data = {
            size: val('#hb-f-size') || 'Médio',
            speed: val('#hb-f-speed') || '30 ft.',
            darkvision: val('#hb-f-darkvision'),
            bonuses: val('#hb-f-bonuses'),
            languages: val('#hb-f-languages'),
            desc: val('#hb-f-desc')
        };
    } else if (category === 'monsters') {
        const scores = {};
        ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(ab => {
            scores[ab] = parseInt(val(`#hb-f-sc-${ab}`) || '10', 10) || 10;
        });
        data = {
            creatureType: val('#hb-f-creatureType') || 'Criatura',
            size: val('#hb-f-size') || 'Médio',
            cr: val('#hb-f-cr') || '1',
            ac: val('#hb-f-ac') || '13',
            hp: val('#hb-f-hp') || '22',
            speed: val('#hb-f-speed') || '9m',
            scores,
            senses: val('#hb-f-senses'),
            langs: val('#hb-f-langs'),
            traits: val('#hb-f-traits'),
            actions: val('#hb-f-actions')
        };
    } else if (category === 'backgrounds') {
        data = {
            skills: val('#hb-f-skills'),
            tools: val('#hb-f-tools'),
            languages: val('#hb-f-languages'),
            featureName: val('#hb-f-featureName'),
            featureDesc: val('#hb-f-featureDesc'),
            equipment: val('#hb-f-equipment')
        };
    } else if (category === 'feats') {
        data = {
            prereq: val('#hb-f-prereq'),
            abilityIncrease: val('#hb-f-abilityIncrease'),
            desc: val('#hb-f-desc')
        };
    } else {
        data = {
            role: val('#hb-f-role') === 'dm' ? 'dm' : 'player',
            group: val('#hb-f-group') || 'Regra da Casa',
            desc: val('#hb-f-desc')
        };
    }

    return { name, category, data };
}

function renderHomebrewModal() {
    if (!hbModal.open) return '';
    const state = ensureHomebrewState();
    const isEdit = Boolean(hbModal.editingId);

    return `
        <div class="dm-hb-modal-backdrop" id="dm-hb-modal-backdrop">
            <div class="dm-hb-modal" role="dialog" aria-modal="true" aria-label="Gerenciar Homebrew">
                <div class="dm-hb-modal-head">
                    <h3>${isEdit ? 'EDITAR HOMEBREW' : 'ADICIONAR HOMEBREW'}</h3>
                    <button type="button" class="dm-drawer-close" id="btn-hb-close" title="Fechar (ESC)">X</button>
                </div>

                <div class="dm-hb-modal-body">
                    <div class="dm-hb-io-bar">
                        <input type="file" id="dm-hb-import-input" accept=".json,application/json" class="hidden">
                        <button type="button" class="btn-outline" id="btn-hb-import">IMPORTAR JSON</button>
                        <button type="button" class="btn-outline" id="btn-hb-export" ${state.homebrew.length === 0 ? 'disabled' : ''}>
                            EXPORTAR JSON (${state.homebrew.length})
                        </button>
                    </div>

                    <div class="dm-hb-form-grid-2">
                        <label class="dm-hb-field">
                            <span>CATEGORIA</span>
                            <select id="hb-f-category" class="dm-campaign-select" ${isEdit ? 'disabled' : ''}>
                                ${HB_CATEGORIES.map(c => `
                                    <option value="${c.id}" ${hbModal.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>
                                `).join('')}
                            </select>
                        </label>
                        <label class="dm-hb-field">
                            <span>NOME</span>
                            <input type="text" id="hb-f-name" class="dm-campaign-input" value="${esc(hbModal.draft.name || '')}" placeholder="Nome da entrada...">
                        </label>
                    </div>

                    <div id="dm-hb-dynamic-fields" class="dm-hb-dynamic-fields">
                        ${renderHomebrewDynamicFields(hbModal.category, hbModal.draft)}
                    </div>
                </div>

                <div class="dm-hb-modal-foot">
                    <button type="button" class="btn-outline" id="btn-hb-cancel">CANCELAR</button>
                    <button type="button" class="btn-small" id="btn-hb-save">${isEdit ? 'SALVAR ALTERAÇÕES' : 'SALVAR HOMEBREW'}</button>
                </div>
            </div>
        </div>
    `;
}

function toggleExpanded(uid) {
    if (expandedKeys.has(uid)) expandedKeys.delete(uid);
    else expandedKeys.add(uid);
}

function renderCollapsibleItem(entry) {
    const isOpen = expandedKeys.has(entry.uid);
    return `
        <article class="dm-lookup-result ${isOpen ? 'is-open' : ''}">
            <button type="button" class="dm-lookup-res-toggle" data-lk-toggle="${esc(entry.uid)}" aria-expanded="${isOpen ? 'true' : 'false'}">
                <span class="dm-lookup-res-title">
                    ${entry.isHomebrew ? '<span class="dm-hb-badge">HB</span>' : ''}${esc(entry.name)}
                </span>
                <span class="dm-lookup-res-right">
                    ${entry.meta ? `<span class="dm-mini-pill">${esc(entry.meta)}</span>` : ''}
                    <span class="dm-lookup-chevron">${isOpen ? '▲' : '▼'}</span>
                </span>
            </button>
            ${isOpen ? `
                <div class="dm-lookup-res-body">
                    ${entry.submeta ? `<div class="label-xs dm-lookup-submeta">${esc(entry.submeta)}</div>` : ''}
                    ${entry.desc ? `<p class="dm-lookup-desc">${esc(entry.desc)}</p>` : ''}
                    ${entry.isHomebrew ? `
                        <div class="dm-hb-card-actions">
                            <button type="button" class="btn-outline" data-hb-edit="${esc(entry.hbId)}">EDITAR</button>
                            <button type="button" class="btn-outline dm-hb-del-btn" data-hb-del="${esc(entry.hbId)}">EXCLUIR</button>
                        </div>
                    ` : ''}
                </div>
            ` : ''}
        </article>
    `;
}

function renderCheckboxGrid(items, selectedList, prefix, onChangeAttr) {
    return `
        <div class="dm-lookup-check-grid">
            ${items.map(opt => {
                const checked = selectedList.includes(opt.id);
                return `
                    <label class="dm-lookup-check-item">
                        <input type="checkbox" ${onChangeAttr}="${esc(opt.id)}" id="${prefix}_${esc(opt.id)}" ${checked ? 'checked' : ''}>
                        <span>${esc(opt.label)}</span>
                    </label>
                `;
            }).join('')}
        </div>
    `;
}

export function initLookupModule() {
    buildOfficialCatalog();
    ensureTableLogState();
    if (!escKeyBound) {
        escKeyBound = true;
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && hbModal.open) {
                closeHomebrewModal();
            }
        });
    }
    window.addEventListener('ts:openShopTab', (e) => {
        setShopUiTarget(e.detail || {});
        ui.subtab = 'shops';
        document.querySelector('[data-tab="lookup"]')?.click();
        renderLookupTab();
    });
    renderLookupTab();
}

export function renderLookupTab() {
    const container = document.getElementById('dm-tab-lookup');
    if (!container) return;

    const state = ensureHomebrewState();
    ensureTableLogState();
    if (typeof state.notes !== 'string') state.notes = '';

    const cat = getMergedCatalog();
    const q = norm(ui.query.trim());

    const tabs = [
        { id: 'spells',      label: 'MAGIAS' },
        { id: 'items',       label: 'ITENS' },
        { id: 'classes',     label: 'CLASSES' },
        { id: 'races',       label: 'RAÇAS / CRIATURAS' },
        { id: 'backgrounds', label: 'ANTECEDENTES' },
        { id: 'feats',       label: 'TALENTOS' },
        { id: 'rules',       label: 'REGRAS / CONDIÇÕES' },
        { id: 'notes',       label: 'NOTAS' },
        { id: 'shops',       label: 'LOJAS' },
        { id: 'treasure',    label: 'TESOURO' },
        { id: 'log',         label: 'LOG' }
    ];

    container.innerHTML = `
        <div class="dm-drawer-seg-tabs dm-lookup-tabs">
            ${tabs.map(t => `
                <button type="button" class="dm-seg-btn ${ui.subtab === t.id ? 'active' : ''}" data-lk-tab="${t.id}">${t.label}</button>
            `).join('')}
        </div>

        ${ui.subtab === 'notes'
            ? renderNotesPane(state)
            : (ui.subtab === 'shops'
                ? '<div id="dm-shops-root"></div>'
                : (ui.subtab === 'treasure'
                    ? '<div id="dm-treasure-root"></div>'
                    : (ui.subtab === 'log'
                        ? renderLogPane(state)
                        : renderCompendiumPane(cat, q))))
        }

        ${renderHomebrewModal()}
    `;

    bindLookupEvents(container, state);
    if (ui.subtab === 'shops') {
        renderShopsSubtab(container.querySelector('#dm-shops-root'));
    }
    if (ui.subtab === 'treasure') {
        renderTreasureSubtab(container.querySelector('#dm-treasure-root'));
    }
}

function renderNotesPane(state) {
    return `
        <div class="ddb-box dm-lookup-card">
            <div class="dm-lookup-head">
                <span class="section-title">ANOTAÇÕES DA CAMPANHA</span>
                <span class="label-xs">Salvo automaticamente</span>
            </div>
            <textarea id="dm-campaign-notes-ta" class="dm-lookup-notes-area" rows="12"
                placeholder="Ganchos de aventura, pistas, locais, tesouros pendentes, lembretes da sessão...">${esc(state.notes)}</textarea>
            <div class="dm-lookup-actions">
                <button type="button" class="btn-small" id="btn-save-notes">SALVAR NOTAS</button>
            </div>
        </div>
    `;
}

function renderLogPane(state) {
    const allLogs = Array.isArray(state.tableLog) ? state.tableLog : [];
    const q = norm(ui.logQuery.trim());
    const filtered = q
        ? allLogs.filter(item => norm(`${item.date} ${item.time} ${item.text}`).includes(q))
        : allLogs;

    // Agrupa por dia real (DD/MM/AAAA) mantendo a ordem mais recente primeiro
    const groups = new Map();
    filtered.forEach(item => {
        const day = item.date || 'Sem data';
        if (!groups.has(day)) groups.set(day, []);
        groups.get(day).push(item);
    });

    const daysHtml = groups.size === 0
        ? `<p class="empty-msg" style="padding:24px 0;">${allLogs.length === 0
            ? 'Nenhum registro no log ainda.<br>Alterações de PV, Condições, Magia, XP e rolagens da Ficha 5e aparecerão aqui.'
            : 'Nenhum registro encontrado para esta busca.'}</p>`
        : Array.from(groups.entries()).map(([day, items]) => `
            <div style="border:1px solid var(--border-subtle); border-radius:6px; background:#12151b; overflow:hidden;">
                <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:rgba(255,255,255,0.04); border-bottom:1px solid var(--border-subtle);">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <strong style="font-size:12px; color:#f8fafc;">${esc(day)}</strong>
                        <span class="label-xs">${items.length} ${items.length === 1 ? 'registro' : 'registros'}</span>
                    </div>
                    <button type="button" class="btn-del" data-log-del-day="${esc(day)}" title="Apagar todos os registros deste dia">🗑</button>
                </div>
                <div style="display:flex; flex-direction:column;">
                    ${items.map((it, idx) => `
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:5px 10px; ${idx > 0 ? 'border-top:1px solid rgba(255,255,255,0.05);' : ''} font-family:ui-monospace, SFMono-Regular, Consolas, monospace; font-size:12px; line-height:1.4;">
                            <span style="min-width:0; word-break:break-word; color:#e2e8f0;">
                                <span style="color:var(--text-muted); margin-right:6px;">[${esc(it.time || '--:--')}]</span>${esc(it.text)}
                            </span>
                            <button type="button" class="btn-del" data-log-del="${esc(it.id)}" title="Apagar linha" style="flex-shrink:0;">×</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');

    return `
        <div class="ddb-box dm-lookup-card">
            <div class="dm-lookup-head">
                <div>
                    <span class="section-title">LOG DA MESA</span>
                    <span class="label-xs" style="margin-left:8px;">${allLogs.length} ${allLogs.length === 1 ? 'linha' : 'linhas'}</span>
                </div>
                <button type="button" class="btn-outline dm-hb-del-btn" id="btn-log-clear-all" ${allLogs.length === 0 ? 'disabled' : ''}>LIMPAR TUDO</button>
            </div>

            <div class="dm-npc-search-row" style="margin-bottom:0;">
                <input type="text" id="dm-log-search" class="dm-campaign-input"
                    placeholder="Filtrar log (jogador, XP, PV, magia, data)..." value="${esc(ui.logQuery)}">
                ${ui.logQuery ? '<button type="button" class="btn-outline" id="btn-log-clear-search">LIMPAR</button>' : ''}
            </div>

            <div class="dm-lookup-results" style="gap:10px;">
                ${daysHtml}
            </div>
        </div>
    `;
}

function renderCompendiumPane(cat, q) {
    let filtersHtml = '';
    const listEntries = getFilteredList(cat, q);

    if (ui.subtab === 'spells') {
        filtersHtml = `
            <div class="dm-lookup-filter-row">
                <select id="dm-spell-lvl" class="dm-campaign-select">
                    <option value="all" ${ui.spellLevel === 'all' ? 'selected' : ''}>Todos os Círculos</option>
                    <option value="0" ${ui.spellLevel === '0' ? 'selected' : ''}>Truques (0º)</option>
                    ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(l => `
                        <option value="${l}" ${String(ui.spellLevel) === String(l) ? 'selected' : ''}>${l}º Círculo</option>
                    `).join('')}
                </select>
                <span class="label-xs">${listEntries.length} magia(s)</span>
            </div>
            ${renderCheckboxGrid(SPELLCASTER_CLASSES, ui.spellClasses, 'lk_sp_cls', 'data-sp-cls')}
        `;
    } else if (ui.subtab === 'items') {
        const selectedItemChecks = ui.onlyMagic ? [...ui.itemTypes, 'magic'] : [...ui.itemTypes];
        filtersHtml = `
            <div class="dm-lookup-filter-row">
                <span class="label-xs">FILTRAR POR TIPO</span>
                <span class="label-xs">${listEntries.length} item(ns)</span>
            </div>
            ${renderCheckboxGrid(ITEM_CATEGORY_FILTERS, selectedItemChecks, 'lk_it_cat', 'data-it-cat')}
        `;
    } else if (ui.subtab === 'classes') {
        filtersHtml = `
            <div class="dm-lookup-filter-row">
                <select id="dm-class-filter" class="dm-campaign-select">
                    <option value="all" ${ui.classFilter === 'all' ? 'selected' : ''}>Todas as Classes (${cat.classes.length})</option>
                    ${cat.classes.map(c => `
                        <option value="${esc(c.id)}" ${ui.classFilter === c.id ? 'selected' : ''}>${esc(c.name)}</option>
                    `).join('')}
                </select>
                <span class="label-xs">${listEntries.length} classe(s)</span>
            </div>
        `;
    } else if (ui.subtab === 'races') {
        const monsterTypes = [...new Set(cat.nonPlayableMonsters.map(m => m.categoryLabel).filter(Boolean))];
        filtersHtml = `
            <div class="dm-lookup-filter-row">
                <div class="dm-lookup-mode-btns">
                    <button type="button" class="dm-seg-btn ${ui.raceMode === 'playable' ? 'active' : ''}" data-race-mode="playable">JOGÁVEIS (${cat.playableRaces.length})</button>
                    <button type="button" class="dm-seg-btn ${ui.raceMode === 'monsters' ? 'active' : ''}" data-race-mode="monsters">NÃO JOGÁVEIS / CRIATURAS (${cat.nonPlayableMonsters.length})</button>
                </div>
                <span class="label-xs">${listEntries.length} resultado(s)</span>
            </div>
            ${ui.raceMode === 'monsters' ? `
                <div class="dm-lookup-filter-row">
                    <select id="dm-monster-type-filter" class="dm-campaign-select">
                        <option value="all" ${ui.monsterType === 'all' ? 'selected' : ''}>Todos os Tipos de Criatura</option>
                        ${monsterTypes.map(tp => `
                            <option value="${esc(tp)}" ${ui.monsterType === tp ? 'selected' : ''}>${esc(tp)}</option>
                        `).join('')}
                    </select>
                </div>
            ` : ''}
        `;
    } else if (ui.subtab === 'backgrounds') {
        filtersHtml = `
            <div class="dm-lookup-filter-row">
                <span class="label-xs">ANTECEDENTES OFICIAIS E HOMEBREW</span>
                <span class="label-xs">${listEntries.length} antecedente(s)</span>
            </div>
        `;
    } else if (ui.subtab === 'feats') {
        filtersHtml = `
            <div class="dm-lookup-filter-row">
                <span class="label-xs">TALENTOS (PHB / XGE / TCE / HB)</span>
                <span class="label-xs">${listEntries.length} talento(s)</span>
            </div>
        `;
    } else if (ui.subtab === 'rules') {
        const playerCount = cat.rules.filter(r => r.role === 'player').length;
        const dmCount = cat.rules.filter(r => r.role === 'dm').length;
        const groups = [...new Set(cat.rules.filter(r => r.role === ui.ruleRole).map(r => r.group).filter(Boolean))];

        filtersHtml = `
            <div class="dm-lookup-filter-row">
                <div class="dm-lookup-mode-btns">
                    <button type="button" class="dm-seg-btn ${ui.ruleRole === 'player' ? 'active' : ''}" data-rule-role="player">JOGADOR (${playerCount})</button>
                    <button type="button" class="dm-seg-btn ${ui.ruleRole === 'dm' ? 'active' : ''}" data-rule-role="dm">MESTRE (${dmCount})</button>
                </div>
                <span class="label-xs">${listEntries.length} entrada(s)</span>
            </div>
            <div class="dm-lookup-filter-row">
                <select id="dm-rule-group-filter" class="dm-campaign-select">
                    <option value="all" ${ui.ruleGroup === 'all' ? 'selected' : ''}>Todas as Categorias</option>
                    ${groups.map(g => `
                        <option value="${esc(g)}" ${ui.ruleGroup === g ? 'selected' : ''}>${esc(g)}</option>
                    `).join('')}
                </select>
            </div>
        `;
    }

    const allOpen = listEntries.length > 0 && listEntries.every(e => expandedKeys.has(e.uid));
    const listHtml = listEntries.length === 0
        ? '<p class="empty-msg">Nenhum resultado encontrado para os filtros atuais.</p>'
        : listEntries.map(renderCollapsibleItem).join('');

    return `
        <div class="ddb-box dm-lookup-card">
            <div class="dm-npc-search-row">
                <input type="text" id="dm-lookup-search" class="dm-campaign-input"
                    placeholder="Pesquisar..." value="${esc(ui.query)}">
                ${ui.query ? '<button type="button" class="btn-outline" id="btn-lk-clear">LIMPAR</button>' : ''}
                <button type="button" class="btn-small" id="btn-open-homebrew">+ HOMEBREW</button>
                <button type="button" class="btn-outline" id="btn-lk-toggle-all" ${listEntries.length === 0 ? 'disabled' : ''}>
                    ${allOpen ? 'RECOLHER TODOS' : 'EXPANDIR TODOS'}
                </button>
            </div>
            ${filtersHtml}
            <div class="dm-lookup-results">
                ${listHtml}
            </div>
        </div>
    `;
}

function bindLookupEvents(container, state) {
    container.querySelectorAll('[data-lk-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            ui.subtab = btn.dataset.lkTab;
            ui.query = '';
            renderLookupTab();
        });
    });

    const searchInp = container.querySelector('#dm-lookup-search');
    searchInp?.addEventListener('input', (e) => {
        ui.query = e.target.value;
        const pos = e.target.selectionStart;
        renderLookupTab();
        const next = container.querySelector('#dm-lookup-search');
        if (next) {
            next.focus();
            next.setSelectionRange(pos, pos);
        }
    });

    container.querySelector('#btn-lk-clear')?.addEventListener('click', () => {
        ui.query = '';
        renderLookupTab();
    });

    container.querySelector('#btn-open-homebrew')?.addEventListener('click', () => {
        openHomebrewModal();
    });

    container.querySelector('#btn-lk-toggle-all')?.addEventListener('click', () => {
        const cat = getMergedCatalog();
        const currentList = getFilteredList(cat, norm(ui.query.trim()));
        const allOpen = currentList.length > 0 && currentList.every(x => expandedKeys.has(x.uid));
        if (allOpen) {
            currentList.forEach(x => expandedKeys.delete(x.uid));
        } else {
            currentList.forEach(x => expandedKeys.add(x.uid));
        }
        renderLookupTab();
    });

    container.querySelectorAll('[data-lk-toggle]').forEach(btn => {
        btn.addEventListener('click', () => {
            toggleExpanded(btn.dataset.lkToggle);
            renderLookupTab();
        });
    });

    container.querySelectorAll('[data-hb-edit]').forEach(btn => {
        btn.addEventListener('click', () => {
            const found = state.homebrew.find(h => h.id === btn.dataset.hbEdit);
            if (found) openHomebrewModal(found.category, found);
        });
    });

    container.querySelectorAll('[data-hb-del]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.hbDel;
            const target = state.homebrew.find(h => h.id === id);
            if (!target) return;
            state.homebrew = state.homebrew.filter(h => h.id !== id);
            expandedKeys.delete(id);
            saveDmState(true);
            renderLookupTab();
            showToast(`Homebrew "${esc(target.name)}" removido.`, 2400);
        });
    });

    container.querySelector('#dm-spell-lvl')?.addEventListener('change', (e) => {
        ui.spellLevel = e.target.value;
        renderLookupTab();
    });

    container.querySelectorAll('[data-sp-cls]').forEach(cb => {
        cb.addEventListener('change', () => {
            const id = cb.dataset.spCls;
            if (cb.checked) {
                if (!ui.spellClasses.includes(id)) ui.spellClasses.push(id);
            } else {
                ui.spellClasses = ui.spellClasses.filter(x => x !== id);
            }
            renderLookupTab();
        });
    });

    container.querySelectorAll('[data-it-cat]').forEach(cb => {
        cb.addEventListener('change', () => {
            const id = cb.dataset.itCat;
            if (id === 'magic') {
                ui.onlyMagic = cb.checked;
            } else if (cb.checked) {
                if (!ui.itemTypes.includes(id)) ui.itemTypes.push(id);
            } else {
                ui.itemTypes = ui.itemTypes.filter(x => x !== id);
            }
            renderLookupTab();
        });
    });

    container.querySelector('#dm-class-filter')?.addEventListener('change', (e) => {
        ui.classFilter = e.target.value;
        renderLookupTab();
    });

    container.querySelectorAll('[data-race-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
            ui.raceMode = btn.dataset.raceMode;
            ui.monsterType = 'all';
            renderLookupTab();
        });
    });

    container.querySelector('#dm-monster-type-filter')?.addEventListener('change', (e) => {
        ui.monsterType = e.target.value;
        renderLookupTab();
    });

    container.querySelectorAll('[data-rule-role]').forEach(btn => {
        btn.addEventListener('click', () => {
            ui.ruleRole = btn.dataset.ruleRole;
            ui.ruleGroup = 'all';
            renderLookupTab();
        });
    });

    container.querySelector('#dm-rule-group-filter')?.addEventListener('change', (e) => {
        ui.ruleGroup = e.target.value;
        renderLookupTab();
    });

    const notesArea = container.querySelector('#dm-campaign-notes-ta');
    notesArea?.addEventListener('change', () => {
        state.notes = notesArea.value;
        saveDmState();
    });

    container.querySelector('#btn-save-notes')?.addEventListener('click', () => {
        state.notes = notesArea?.value ?? state.notes;
        saveDmState(true);
        showToast('Notas da campanha salvas.', 2200);
    });

    // Eventos da aba LOG
    const logSearchInp = container.querySelector('#dm-log-search');
    logSearchInp?.addEventListener('input', (e) => {
        ui.logQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderLookupTab();
        const next = container.querySelector('#dm-log-search');
        if (next) {
            next.focus();
            next.setSelectionRange(pos, pos);
        }
    });

    container.querySelector('#btn-log-clear-search')?.addEventListener('click', () => {
        ui.logQuery = '';
        renderLookupTab();
    });

    container.querySelectorAll('[data-log-del]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.logDel;
            state.tableLog = (state.tableLog || []).filter(item => item.id !== id);
            saveDmState();
            renderLookupTab();
        });
    });

    container.querySelectorAll('[data-log-del-day]').forEach(btn => {
        let timer = null;
        btn.addEventListener('click', () => {
            if (btn.dataset.confirming !== '1') {
                btn.dataset.confirming = '1';
                btn.textContent = 'CONFIRMAR?';
                clearTimeout(timer);
                timer = setTimeout(() => {
                    btn.dataset.confirming = '';
                    btn.textContent = '🗑';
                }, 3500);
                return;
            }
            clearTimeout(timer);
            const day = btn.dataset.logDelDay;
            state.tableLog = (state.tableLog || []).filter(item => item.date !== day);
            saveDmState(true);
            renderLookupTab();
            showToast(`Registros de <strong>${esc(day)}</strong> apagados.`, 2400);
        });
    });

    const clearAllBtn = container.querySelector('#btn-log-clear-all');
    if (clearAllBtn) {
        let clearTimer = null;
        clearAllBtn.addEventListener('click', () => {
            if (clearAllBtn.dataset.confirming !== '1') {
                clearAllBtn.dataset.confirming = '1';
                clearAllBtn.textContent = 'CONFIRMAR LIMPEZA?';
                clearTimeout(clearTimer);
                clearTimer = setTimeout(() => {
                    clearAllBtn.dataset.confirming = '';
                    clearAllBtn.textContent = 'LIMPAR TUDO';
                }, 3500);
                return;
            }
            clearTimeout(clearTimer);
            state.tableLog = [];
            ui.logQuery = '';
            saveDmState(true);
            renderLookupTab();
            showToast('Log da mesa limpo.', 2400);
        });
    }

    // Eventos da janela suspensa de Homebrew
    if (hbModal.open) {
        const backdrop = container.querySelector('#dm-hb-modal-backdrop');
        backdrop?.addEventListener('click', (e) => {
            if (e.target === backdrop) closeHomebrewModal();
        });

        container.querySelector('#btn-hb-close')?.addEventListener('click', closeHomebrewModal);
        container.querySelector('#btn-hb-cancel')?.addEventListener('click', closeHomebrewModal);

        container.querySelector('#hb-f-category')?.addEventListener('change', (e) => {
            const currentName = container.querySelector('#hb-f-name')?.value || '';
            hbModal.category = e.target.value;
            hbModal.draft = { ...getDefaultDraft(hbModal.category), name: currentName };
            renderLookupTab();
        });

        container.querySelector('#btn-hb-save')?.addEventListener('click', () => {
            const payload = readHomebrewFormFromDom(container);
            if (!payload.name) {
                showToast('Informe o nome antes de salvar o homebrew.', 2600);
                container.querySelector('#hb-f-name')?.focus();
                return;
            }

            if (hbModal.editingId) {
                const idx = state.homebrew.findIndex(h => h.id === hbModal.editingId);
                if (idx >= 0) {
                    state.homebrew[idx] = {
                        ...state.homebrew[idx],
                        name: payload.name,
                        data: payload.data,
                        updatedAt: new Date().toISOString()
                    };
                }
                showToast(`Homebrew "${esc(payload.name)}" atualizado.`, 2600);
            } else {
                const newEntry = {
                    id: `hb_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                    category: payload.category,
                    name: payload.name,
                    data: payload.data,
                    updatedAt: new Date().toISOString()
                };
                state.homebrew.unshift(newEntry);
                expandedKeys.add(newEntry.id);

                // Direciona para a aba correspondente para visualizar na hora
                if (payload.category === 'monsters') {
                    ui.subtab = 'races';
                    ui.raceMode = 'monsters';
                } else if (payload.category === 'races') {
                    ui.subtab = 'races';
                    ui.raceMode = 'playable';
                } else if (payload.category === 'rules') {
                    ui.subtab = 'rules';
                    ui.ruleRole = payload.data.role === 'dm' ? 'dm' : 'player';
                } else {
                    ui.subtab = payload.category;
                }

                showToast(`Homebrew "${esc(payload.name)}" adicionado ao compêndio.`, 2800);
            }

            saveDmState(true);
            closeHomebrewModal();
        });

        const importInput = container.querySelector('#dm-hb-import-input');
        container.querySelector('#btn-hb-import')?.addEventListener('click', () => {
            if (importInput) importInput.value = '';
            importInput?.click();
        });

        importInput?.addEventListener('change', (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    importHomebrewFromJsonText(ev.target?.result || '');
                } catch {
                    showToast('Erro ao ler o arquivo JSON de homebrew.', 3200);
                }
            };
            reader.readAsText(file);
        });

        container.querySelector('#btn-hb-export')?.addEventListener('click', exportHomebrewJson);
    }
}