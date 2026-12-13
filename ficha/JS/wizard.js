import { OFFICIAL_RACES } from '../data/races.js';
import { OFFICIAL_CLASSES } from '../data/classes.js';
import { OFFICIAL_BACKGROUNDS } from '../data/backgrounds.js';
import { OFFICIAL_ITEMS } from '../data/items.js';
import { OFFICIAL_SPELLS } from '../data/spells.js';
import { OFFICIAL_FEATS } from '../data/feats.js';
import { SPELLCASTER_CLASSES, SPELL_CLASS_MAP } from '../data/spellLists.js';
import {
    ABILITIES,
    STAT_SHORT_PT,
    SKILLS,
    STANDARD_ARRAY,
    POINT_BUY_BUDGET,
    POINT_BUY_COSTS,
    calcPointBuySpent,
    FIGHTING_STYLES,
    SUBCHOICE_CATALOGS,
    calcMod,
    fmtMod,
    getClassSpellListId,
    getCantripsLimit,
    getFightingStyleGrant,
    applyFightingStyleToCharacter,
    buildCharacterFromWizard
} from './engine.js';
import { saveCharacter } from './storage.js';
import { rollDice, showToast } from './talespire.js';

const ABILITY_IDS = ABILITIES.map(ab => (typeof ab === 'string' ? ab : ab.id));

const PROF_LABELS_PT = {
    all: 'Todas',
    light: 'Armaduras Leves',
    medium: 'Armaduras Médias',
    heavy: 'Armaduras Pesadas',
    shield: 'Escudos',
    simple: 'Armas Simples',
    martial: 'Armas Marciais'
};

function formatProfTag(val) {
    const clean = String(val || '').trim();
    if (!clean) return '';
    const lower = clean.toLowerCase();
    if (PROF_LABELS_PT[lower]) return PROF_LABELS_PT[lower];
    return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function buildSubclassProgressionHtml(sub, unlockLevel = 1) {
    if (!sub) return '';

    const spellMap = new Map(OFFICIAL_SPELLS.map(sp => [sp.id, sp.name]));
    const levelSet = new Set([
        ...Object.keys(sub.featuresByLevel || {}).map(Number),
        ...Object.keys(sub.spellsByLevel || {}).map(Number)
    ]);
    const sortedLevels = Array.from(levelSet)
        .filter(n => !Number.isNaN(n) && n > 0)
        .sort((a, b) => a - b);

    const extraTags = [];
    (sub.proficiencies?.armor || []).forEach(a => extraTags.push(`🛡️ ${formatProfTag(a)}`));
    (sub.proficiencies?.weapons || []).forEach(w => extraTags.push(`⚔️ ${formatProfTag(w)}`));
    if (sub.hpPerLevelBonus) extraTags.push(`❤️ +${sub.hpPerLevelBonus} PV/Nível`);
    if (sub.unarmoredAcBase) extraTags.push(`✨ CA Base ${sub.unarmoredAcBase} + DES`);

    const tagsHtml = extraTags.length > 0
        ? `<div class="sub-prog-tags">${extraTags.map(t => `<span class="wiz-tag">${t}</span>`).join('')}</div>`
        : '';

    const rowsHtml = sortedLevels.map(lvl => {
        const feats = sub.featuresByLevel?.[lvl] || [];
        const spells = (sub.spellsByLevel?.[lvl] || [])
            .map(id => spellMap.get(id) || id)
            .filter(Boolean);

        const featsHtml = feats.map(f =>
            `<div class="sub-prog-feat"><strong>${f.name}:</strong> ${f.desc || ''}</div>`
        ).join('');

        const spellsHtml = spells.length > 0
            ? `<div class="sub-prog-spells">✨ <strong>Magias (Sempre Prep.):</strong> ${spells.join(', ')}</div>`
            : '';

        const isNow = lvl <= unlockLevel;
        return `
            <tr class="${isNow ? 'is-unlock-now' : ''}">
                <td class="sub-prog-lvl"><span class="sub-prog-lvl-badge">Nvl ${lvl}</span></td>
                <td>${featsHtml}${spellsHtml}</td>
            </tr>
        `;
    }).join('');

    if (!rowsHtml && !tagsHtml) return '';

    return `
        <div class="sub-prog-box">
            <div class="sub-prog-head">
                <span>PROGRESSÃO COMPLETA DA SUBCLASSE</span>
                <span>${sortedLevels.length} marco(s)</span>
            </div>
            ${tagsHtml}
            ${rowsHtml ? `
                <div class="sub-prog-scroll">
                    <table class="sub-prog-table">
                        <thead>
                            <tr>
                                <th style="text-align:center;">NVL</th>
                                <th>CARACTERÍSTICAS &amp; MAGIAS</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            ` : ''}
        </div>
    `;
}

let callbacks = {
    onFinish: null,
    onCancel: null
};

function createEmptyRollGroups(count = 3) {
    return Array.from({ length: count }, (_, idx) => ({
        index: idx + 1,
        slots: Array.from({ length: 6 }, () => ({ die: null, dice: null, dropped: null, total: null, ability: '' }))
    }));
}

function createEmptyScores() {
    return { str: null, dex: null, con: null, int: null, wis: null, cha: null };
}

function createDefaultPointBuyScores() {
    return { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 };
}

const state = {
    step: 1,
    name: '',
    tashaMode: false,
    raceId: '',
    subraceId: '',
    size: 'Médio',
    bonusSlots: [],
    selectedRacialSpells: [],
    selectedFeat: { featId: '__custom__', ability: '', extraChoice: '', customName: '', customDesc: '' },
    classId: '',
    subclassId: '',
    selectedClassCantrips: [],
    selectedFightingStyle: '',
    bgId: '',
    selectedSkills: [],
    scoreMode: 'roll', // 'roll' | '4d6' | 'standard' | 'pointbuy' | 'manual'
    rollGroups: createEmptyRollGroups(3),
    appliedGroupIdx: null,
    appliedScores: createEmptyScores(),
    rollGroups4d6: createEmptyRollGroups(3),
    appliedGroupIdx4d6: null,
    applied4d6Scores: createEmptyScores(),
    standardScores: createEmptyScores(),
    pointBuyScores: createDefaultPointBuyScores(),
    manualScores: createEmptyScores(),
    equipChoices: {}
};

function applyRolledResultToSlot(gIdx, sIdx, detail) {
    const is4d6 = detail?.rollStyle === '4d6kh3';
    const groups = is4d6 ? state.rollGroups4d6 : state.rollGroups;
    const group = groups[gIdx];
    if (!group || !group.slots[sIdx]) return;

    if (is4d6) {
        const dice = Array.isArray(detail.dice) ? detail.dice : [3, 3, 3, 3];
        const dropped = detail.dropped ?? Math.min(...dice);
        const total = detail.total ?? (dice.reduce((a, b) => a + b, 0) - dropped);
        group.slots[sIdx] = { die: null, dice, dropped, total, ability: '' };
        if (state.appliedGroupIdx4d6 === gIdx) {
            state.appliedGroupIdx4d6 = null;
            state.applied4d6Scores = createEmptyScores();
        }
    } else {
        const die = Math.max(1, Math.min(6, parseInt(detail?.die, 10) || 1));
        group.slots[sIdx] = { die, dice: null, dropped: null, total: die + 10, ability: '' };
        if (state.appliedGroupIdx === gIdx) {
            state.appliedGroupIdx = null;
            state.appliedScores = createEmptyScores();
        }
    }
}

window.addEventListener('ts:abilityRollResult', (e) => {
    const detail = e.detail || {};
    const slot = detail.abilitySlot;
    if (slot && typeof slot.gIdx === 'number' && typeof slot.sIdx === 'number') {
        applyRolledResultToSlot(slot.gIdx, slot.sIdx, detail);
        if (state.step === 4 && (state.scoreMode === 'roll' || state.scoreMode === '4d6')) {
            renderScoresStep();
        }
    }
});

window.addEventListener('ts:abilityGroupRollResult', (e) => {
    const { items, rollStyle } = e.detail || {};
    if (!Array.isArray(items)) return;
    items.forEach(item => {
        if (item?.abilitySlot) {
            applyRolledResultToSlot(item.abilitySlot.gIdx, item.abilitySlot.sIdx, { ...item, rollStyle: item.rollStyle || rollStyle });
        }
    });
    if (state.step === 4 && (state.scoreMode === 'roll' || state.scoreMode === '4d6')) {
        renderScoresStep();
    }
});

function getRace() {
    return OFFICIAL_RACES.find(r => r.id === state.raceId) || OFFICIAL_RACES[0];
}

function getSubrace() {
    const race = getRace();
    if (!race?.subraces?.length) return null;
    return race.subraces.find(s => s.id === state.subraceId) || race.subraces[0];
}

function getClass() {
    return OFFICIAL_CLASSES.find(c => c.id === state.classId) || OFFICIAL_CLASSES[0];
}

function getSubclass() {
    const cls = getClass();
    if (!cls || cls.subclassLevel !== 1 || !Array.isArray(cls.subclasses) || cls.subclasses.length === 0) {
        return null;
    }
    return cls.subclasses.find(s => s.id === state.subclassId) || cls.subclasses[0];
}

function getBackground() {
    return OFFICIAL_BACKGROUNDS.find(b => b.id === state.bgId) || OFFICIAL_BACKGROUNDS[0];
}

function getRacialSpellConfig() {
    const race = getRace();
    const subrace = getSubrace();
    const fixedCantrips = [
        ...(race?.racialSpellcasting?.fixedCantrips || []),
        ...(subrace?.racialSpellcasting?.fixedCantrips || [])
    ];
    const fixedSpells = [
        ...(race?.racialSpellcasting?.fixedSpells || []),
        ...(subrace?.racialSpellcasting?.fixedSpells || [])
    ];
    const choiceCfg = subrace?.racialSpellcasting?.cantripChoices || race?.racialSpellcasting?.cantripChoices || null;
    const ability = subrace?.racialSpellcasting?.ability || race?.racialSpellcasting?.ability || null;
    return { fixedCantrips, fixedSpells, choiceCfg, ability };
}

function getClassCantripConfig() {
    const cls = getClass();
    const sub = getSubclass();
    if (!cls) return { count: 0, classList: '', ability: null, fixedCantrips: [], isNatureCleric: false };

    const classList = cls.spellcasting?.list || getClassSpellListId(cls.name || cls.id, sub?.name || '') || '';
    const ability = cls.spellcasting?.ability || null;
    const count = getCantripsLimit({
        charClass: cls.name,
        subclass: sub?.name || '',
        subclassId: sub?.id || ''
    }, 1);

    const spellMap = new Map(OFFICIAL_SPELLS.map(sp => [sp.id, sp]));
    const subLvl1Cantrips = (sub?.spellsByLevel?.[1] || []).filter(id => {
        const sp = spellMap.get(id);
        return sp && (parseInt(sp.level, 10) || 0) === 0;
    });

    const fixedCantrips = Array.from(new Set([
        ...(cls.fixedCantrips || []),
        ...(sub?.fixedCantrips || []),
        ...subLvl1Cantrips
    ]));

    const isNatureCleric = cls.id === 'cleric' && sub?.id === 'nature';
    return { count, classList, ability, fixedCantrips, isNatureCleric };
}

function getAllChosenCantripNames() {
    const spellMap = new Map(OFFICIAL_SPELLS.map(sp => [sp.id, sp.name]));
    const racialCfg = getRacialSpellConfig();
    const classCfg = getClassCantripConfig();
    const ids = [
        ...racialCfg.fixedCantrips,
        ...state.selectedRacialSpells,
        ...classCfg.fixedCantrips,
        ...state.selectedClassCantrips
    ];
    return Array.from(new Set(ids))
        .map(id => spellMap.get(id))
        .filter(Boolean);
}

function getFeatExtraConfig(feat) {
    if (!feat) return null;
    if (feat.id === 'feat_fighting_initiate') {
        return {
            type: 'fighting_style',
            label: 'ESTILO DE LUTA (INICIADO EM LUTA)',
            options: FIGHTING_STYLES.map(fs => ({ id: fs.id, label: `${fs.name} (${fs.source})` }))
        };
    }
    if (feat.id === 'feat_elemental_adept') {
        return {
            type: 'element',
            label: 'ELEMENTO (ADEPTO ELEMENTAL)',
            options: SUBCHOICE_CATALOGS.elements.map(el => ({ id: el.id, label: el.name }))
        };
    }
    return null;
}

function getSelectedFeatData() {
    const race = getRace();
    const subrace = getSubrace();
    if (!race?.grantsFeat && !subrace?.grantsFeat) return null;

    const { featId, ability, extraChoice, customName, customDesc } = state.selectedFeat;
    if (featId && featId !== '__custom__') {
        const found = OFFICIAL_FEATS.find(f => f.id === featId);
        if (found) {
            const opts = found.abilityIncrease?.options || [];
            const chosenAbility = opts.length > 0
                ? (opts.includes(ability) ? ability : opts[0])
                : null;
            const extraCfg = getFeatExtraConfig(found);
            const chosenExtra = extraCfg
                ? (extraCfg.options.some(o => o.id === extraChoice) ? extraChoice : extraCfg.options[0]?.id || '')
                : '';
            const extraLabel = extraCfg
                ? (extraCfg.options.find(o => o.id === chosenExtra)?.label || chosenExtra)
                : '';
            return {
                ...found,
                category: 'feat',
                chosenAbility,
                extraChoice: chosenExtra,
                detail: extraLabel || found.detail || ''
            };
        }
    }
    if (customName && customName.trim()) {
        return {
            name: customName.trim(),
            category: 'feat',
            source: 'Talento',
            actionType: 'passive',
            desc: (customDesc || '').trim()
        };
    }
    return null;
}

function applyOriginFeatExtras(char, featData) {
    if (!char || !featData || !featData.extraChoice) return;
    if (featData.id === 'feat_fighting_initiate') {
        applyFightingStyleToCharacter(char, featData.extraChoice, 'Talento: Iniciado em Luta');
    } else if (featData.id === 'feat_elemental_adept') {
        if (!char.choices) char.choices = { invocations: [], metamagic: [], maneuvers: [], infusions: [], elementalAdept: [] };
        if (!Array.isArray(char.choices.elementalAdept)) char.choices.elementalAdept = [];
        if (!char.choices.elementalAdept.includes(featData.extraChoice)) {
            char.choices.elementalAdept.push(featData.extraChoice);
        }
    }
}

function getFeatAbilityBonuses() {
    const result = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
    const feat = getSelectedFeatData();
    if (feat?.abilityIncrease && feat.chosenAbility && feat.chosenAbility in result) {
        result[feat.chosenAbility] += parseInt(feat.abilityIncrease.amount, 10) || 1;
    }
    return result;
}

// ==========================================
// CÁLCULO DE BÔNUS RACIAIS (2014 vs TASHA'S)
// ==========================================

function rebuildBonusSlots() {
    const race = getRace();
    const subrace = getSubrace();
    const slots = [];

    const fixedMap = subrace?.overrideAbilityBonuses
        ? { ...subrace.overrideAbilityBonuses }
        : { ...(race?.abilityBonuses || {}), ...(subrace?.abilityBonuses || {}) };

    const choiceCfg = subrace?.bonusChoices || race?.bonusChoices || null;

    if (state.tashaMode && race?.tashaFlexible) {
        const used = new Set();
        Object.entries(fixedMap).forEach(([ab, val]) => {
            if (val > 0) {
                slots.push({ amount: val, ability: ab, exclude: [] });
                used.add(ab);
            }
        });
        if (choiceCfg) {
            for (let i = 0; i < choiceCfg.count; i++) {
                const pick = ABILITY_IDS.find(a => !used.has(a)) || 'str';
                slots.push({ amount: choiceCfg.amount, ability: pick, exclude: [] });
                used.add(pick);
            }
        }
    } else if (choiceCfg) {
        const excluded = new Set([
            ...(choiceCfg.exclude || []),
            ...Object.keys(fixedMap).filter(k => fixedMap[k] > 0)
        ]);
        const used = new Set(excluded);
        for (let i = 0; i < choiceCfg.count; i++) {
            const pick = ABILITY_IDS.find(a => !used.has(a)) || 'str';
            slots.push({ amount: choiceCfg.amount, ability: pick, exclude: Array.from(excluded) });
            used.add(pick);
        }
    }

    state.bonusSlots = slots;
}

function getEffectiveAbilityBonuses() {
    const race = getRace();
    const subrace = getSubrace();
    const result = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };

    if (state.tashaMode && race?.tashaFlexible) {
        state.bonusSlots.forEach(slot => {
            if (slot.ability in result) result[slot.ability] += slot.amount;
        });
        return result;
    }

    const fixedMap = subrace?.overrideAbilityBonuses
        ? { ...subrace.overrideAbilityBonuses }
        : { ...(race?.abilityBonuses || {}), ...(subrace?.abilityBonuses || {}) };

    Object.entries(fixedMap).forEach(([ab, val]) => {
        if (ab in result) result[ab] += val;
    });

    state.bonusSlots.forEach(slot => {
        if (slot.ability in result) result[slot.ability] += slot.amount;
    });

    return result;
}

function getCurrentScoreSource() {
    if (state.scoreMode === '4d6') return state.applied4d6Scores;
    if (state.scoreMode === 'standard') return state.standardScores;
    if (state.scoreMode === 'pointbuy') return state.pointBuyScores;
    if (state.scoreMode === 'manual') return state.manualScores;
    return state.appliedScores;
}

function getBaseScores(fallback = 10) {
    const source = getCurrentScoreSource();
    const out = {};
    ABILITY_IDS.forEach(ab => {
        out[ab] = source[ab] !== null && source[ab] !== undefined ? source[ab] : fallback;
    });
    return out;
}

// ==========================================
// RENDERIZAÇÃO DOS PASSOS
// ==========================================

function setStep(stepNum) {
    state.step = Math.max(1, Math.min(5, stepNum));

    document.querySelectorAll('.wiz-step-tab').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.step, 10) === state.step);
    });

    for (let i = 1; i <= 5; i++) {
        const pane = document.getElementById(`wiz-step-${i}`);
        if (pane) {
            pane.classList.toggle('hidden', i !== state.step);
            pane.classList.toggle('active', i === state.step);
        }
    }

    document.getElementById('btn-wiz-prev').style.visibility = state.step === 1 ? 'hidden' : 'visible';
    document.getElementById('btn-wiz-next').classList.toggle('hidden', state.step === 5);
    document.getElementById('btn-wiz-finish').classList.toggle('hidden', state.step !== 5);

    if (state.step === 3) renderClassStep();
    if (state.step === 4) renderScoresStep();
    if (state.step === 5) renderEquipmentAndSummary();
}

function renderRaceStep() {
    const race = getRace();
    const subWrap = document.getElementById('wiz-subrace-wrap');
    const subSel = document.getElementById('wiz-subrace-select');
    const sizeWrap = document.getElementById('wiz-size-wrap');
    const sizeSel = document.getElementById('wiz-size-select');

    if (race.subraces && race.subraces.length > 0) {
        subWrap.classList.remove('hidden');
        subSel.innerHTML = race.subraces
            .map(s => `<option value="${s.id}" ${s.id === state.subraceId ? 'selected' : ''}>${s.name}</option>`)
            .join('');
    } else {
        subWrap.classList.add('hidden');
        subSel.innerHTML = '';
    }

    if (race.sizeChoices && race.sizeChoices.length > 0) {
        sizeWrap.classList.remove('hidden');
        sizeSel.value = state.size;
    } else {
        sizeWrap.classList.add('hidden');
        state.size = race.size || 'Médio';
    }

    const bonusBox = document.getElementById('wiz-racial-bonuses-container');
    if (state.bonusSlots.length > 0) {
        bonusBox.classList.remove('hidden');
        const title = state.tashaMode && race.tashaFlexible
            ? 'REALOCAÇÃO DE ATRIBUTOS (TASHA\'S)'
            : 'ESCOLHA OS BÔNUS DE ATRIBUTO DA RAÇA';

        bonusBox.innerHTML = `
            <div class="section-bar"><span class="section-title">${title}</span></div>
            <div class="wiz-bonus-rows">
                ${state.bonusSlots.map((slot, idx) => `
                    <div class="wiz-bonus-slot">
                        <span class="wiz-bonus-badge">+${slot.amount}</span>
                        <select class="wiz-select wiz-bonus-select" data-slot-idx="${idx}">
                            ${ABILITY_IDS.filter(ab => !slot.exclude.includes(ab)).map(ab => `
                                <option value="${ab}" ${slot.ability === ab ? 'selected' : ''}>${STAT_SHORT_PT[ab]}</option>
                            `).join('')}
                        </select>
                    </div>
                `).join('')}
            </div>
        `;

        bonusBox.querySelectorAll('.wiz-bonus-select').forEach(sel => {
            sel.addEventListener('change', (e) => {
                const idx = parseInt(e.target.dataset.slotIdx, 10);
                const chosen = e.target.value;
                const conflictIdx = state.bonusSlots.findIndex((s, i) => i !== idx && s.ability === chosen);
                if (conflictIdx !== -1) {
                    state.bonusSlots[conflictIdx].ability = state.bonusSlots[idx].ability;
                }
                state.bonusSlots[idx].ability = chosen;
                renderRaceStep();
            });
        });
    } else {
        bonusBox.classList.add('hidden');
        bonusBox.innerHTML = '';
    }

    let spellsBox = document.getElementById('wiz-racial-spells-container');
    if (!spellsBox && bonusBox?.parentElement) {
        spellsBox = document.createElement('div');
        spellsBox.id = 'wiz-racial-spells-container';
        spellsBox.className = 'wiz-subpanel hidden';
        bonusBox.insertAdjacentElement('afterend', spellsBox);
    }

    const racialSpellsCfg = getRacialSpellConfig();
    const hasRacialMagic = racialSpellsCfg.fixedCantrips.length > 0
        || racialSpellsCfg.fixedSpells.length > 0
        || Boolean(racialSpellsCfg.choiceCfg);

    if (spellsBox && hasRacialMagic) {
        spellsBox.classList.remove('hidden');
        const spellMap = new Map(OFFICIAL_SPELLS.map(s => [s.id, s]));
        const abLabel = racialSpellsCfg.ability ? STAT_SHORT_PT[racialSpellsCfg.ability] : '';

        const fixedList = [...racialSpellsCfg.fixedCantrips, ...racialSpellsCfg.fixedSpells]
            .map(id => spellMap.get(id))
            .filter(Boolean);

        let choiceHtml = '';
        if (racialSpellsCfg.choiceCfg) {
            const { count = 1, classList = 'mago', label = 'Truque Racial à Escolha' } = racialSpellsCfg.choiceCfg;
            const classObj = SPELLCASTER_CLASSES.find(c => c.id === classList);
            const eligibleCantrips = OFFICIAL_SPELLS.filter(sp => {
                if (sp.level !== 0) return false;
                if (racialSpellsCfg.fixedCantrips.includes(sp.id)) return false;
                const classes = SPELL_CLASS_MAP[sp.id] || [];
                return classes.includes(classList);
            });

            while (state.selectedRacialSpells.length < count) {
                const nextPick = eligibleCantrips.find(sp => !state.selectedRacialSpells.includes(sp.id));
                if (!nextPick) break;
                state.selectedRacialSpells.push(nextPick.id);
            }
            state.selectedRacialSpells = state.selectedRacialSpells.slice(0, count);

            choiceHtml = Array.from({ length: count }, (_, idx) => {
                const selectedId = state.selectedRacialSpells[idx] || '';
                const selectedSpell = spellMap.get(selectedId);
                return `
                    <div class="wiz-field" style="margin-top:6px;">
                        <label class="label-xs">${label.toUpperCase()} (${classObj?.label || classList}${abLabel ? ` • ${abLabel}` : ''})</label>
                        <select class="wiz-select wiz-racial-cantrip-select" data-cantrip-idx="${idx}">
                            ${eligibleCantrips.map(sp => `
                                <option value="${sp.id}" ${sp.id === selectedId ? 'selected' : ''}>
                                    ${sp.name}${sp.effect ? ` (${sp.effect})` : ''}
                                </option>
                            `).join('')}
                        </select>
                        ${selectedSpell ? `<span class="wiz-hint" style="margin-top:4px;display:block;white-space:pre-line;"><strong>${selectedSpell.castingTime || '1A'} • ${selectedSpell.range || '30 ft.'}:</strong> ${selectedSpell.desc || ''}</span>` : ''}
                    </div>
                `;
            }).join('');
        } else {
            state.selectedRacialSpells = [];
        }

        const fixedHtml = fixedList.length > 0
            ? `<div class="wiz-preview-meta" style="margin-top:4px;">
                ${fixedList.map(sp => `<span class="wiz-tag">✨ ${sp.name} (${sp.level === 0 ? 'Truque' : `${sp.level}º Círculo`}${abLabel ? ` • ${abLabel}` : ''})</span>`).join('')}
               </div>`
            : '';

        spellsBox.innerHTML = `
            <div class="section-bar"><span class="section-title">MAGIA RACIAL (NÍVEL 1)</span></div>
            ${fixedHtml}
            ${choiceHtml}
        `;

        spellsBox.querySelectorAll('.wiz-racial-cantrip-select').forEach(sel => {
            sel.addEventListener('change', (e) => {
                const idx = parseInt(e.target.dataset.cantripIdx, 10);
                const chosenId = e.target.value;
                const conflictIdx = state.selectedRacialSpells.findIndex((id, i) => i !== idx && id === chosenId);
                if (conflictIdx !== -1) {
                    state.selectedRacialSpells[conflictIdx] = state.selectedRacialSpells[idx];
                }
                state.selectedRacialSpells[idx] = chosenId;
                renderRaceStep();
            });
        });
    } else if (spellsBox) {
        spellsBox.classList.add('hidden');
        spellsBox.innerHTML = '';
        state.selectedRacialSpells = [];
    }

    const subrace = getSubrace();
    const bonuses = getEffectiveAbilityBonuses();
    let featBox = document.getElementById('wiz-racial-feats-container');
    const anchorBox = spellsBox || bonusBox;
    if (!featBox && anchorBox?.parentElement) {
        featBox = document.createElement('div');
        featBox.id = 'wiz-racial-feats-container';
        featBox.className = 'wiz-subpanel hidden';
        anchorBox.insertAdjacentElement('afterend', featBox);
    }

    const grantsFeat = Boolean(race?.grantsFeat || subrace?.grantsFeat);
    if (featBox && grantsFeat) {
        featBox.classList.remove('hidden');
        if (OFFICIAL_FEATS.length > 0 && !state.selectedFeat.featId) {
            state.selectedFeat.featId = OFFICIAL_FEATS[0].id;
        }
        const isCustom = OFFICIAL_FEATS.length === 0 || state.selectedFeat.featId === '__custom__';
        const chosenCompFeat = !isCustom
            ? OFFICIAL_FEATS.find(f => f.id === state.selectedFeat.featId)
            : null;

        const featAbOpts = chosenCompFeat?.abilityIncrease?.options || [];
        if (featAbOpts.length > 0 && !featAbOpts.includes(state.selectedFeat.ability)) {
            state.selectedFeat.ability = featAbOpts[0];
        }
        const featAmt = chosenCompFeat?.abilityIncrease?.amount || 1;
        const saveTag = chosenCompFeat?.abilityIncrease?.grantSaveProf ? ' + Prof. TR' : '';

        const featAbilityHtml = featAbOpts.length > 0
            ? `
                <div class="wiz-field" style="margin-top:6px;">
                    <label class="label-xs">BÔNUS DE ATRIBUTO DO TALENTO (+${featAmt}${saveTag})</label>
                    <select class="wiz-select" id="wiz-feat-ability-select">
                        ${featAbOpts.map(abId => `
                            <option value="${abId}" ${abId === state.selectedFeat.ability ? 'selected' : ''}>
                                +${featAmt} ${STAT_SHORT_PT[abId] || abId.toUpperCase()}${saveTag}
                            </option>
                        `).join('')}
                    </select>
                </div>
            `
            : '';

        const extraCfg = getFeatExtraConfig(chosenCompFeat);
        if (extraCfg && !extraCfg.options.some(o => o.id === state.selectedFeat.extraChoice)) {
            state.selectedFeat.extraChoice = extraCfg.options[0]?.id || '';
        }
        const featExtraHtml = extraCfg
            ? `
                <div class="wiz-field" style="margin-top:6px;">
                    <label class="label-xs">${extraCfg.label}</label>
                    <select class="wiz-select" id="wiz-feat-extra-select">
                        ${extraCfg.options.map(opt => `
                            <option value="${opt.id}" ${opt.id === state.selectedFeat.extraChoice ? 'selected' : ''}>${opt.label}</option>
                        `).join('')}
                    </select>
                </div>
            `
            : '';

        featBox.innerHTML = `
            <div class="section-bar"><span class="section-title">TALENTO DE ORIGEM (NÍVEL 1)</span></div>
            <div class="wiz-field" style="margin-top:6px;">
                <label class="label-xs">SELECIONE UM TALENTO</label>
                <select class="wiz-select" id="wiz-feat-select">
                    ${OFFICIAL_FEATS.map(f => `
                        <option value="${f.id}" ${f.id === state.selectedFeat.featId ? 'selected' : ''}>
                            ${f.name} (${f.source || 'PHB'})${f.abilityIncrease ? ' • +1' : ''}
                        </option>
                    `).join('')}
                    <option value="__custom__" ${isCustom ? 'selected' : ''}>✏️ Digitar talento manualmente...</option>
                </select>
            </div>
            ${featAbilityHtml}
            ${featExtraHtml}
            ${isCustom ? `
                <div class="wiz-grid-2" style="margin-top:6px;">
                    <div class="wiz-field">
                        <label class="label-xs">NOME DO TALENTO</label>
                        <input type="text" class="wiz-input" id="wiz-feat-custom-name" placeholder="Ex.: Sentinela, Sortudo, M.A.G..." value="${state.selectedFeat.customName || ''}">
                    </div>
                    <div class="wiz-field">
                        <label class="label-xs">DESCRIÇÃO / EFEITO</label>
                        <input type="text" class="wiz-input" id="wiz-feat-custom-desc" placeholder="Resumo do benefício do talento..." value="${state.selectedFeat.customDesc || ''}">
                    </div>
                </div>
            ` : `
                <span class="wiz-hint" style="margin-top:6px;display:block;">${chosenCompFeat?.desc || ''}</span>
            `}
        `;

        featBox.querySelector('#wiz-feat-select')?.addEventListener('change', (e) => {
            state.selectedFeat.featId = e.target.value;
            const nextFeat = OFFICIAL_FEATS.find(f => f.id === e.target.value);
            state.selectedFeat.ability = nextFeat?.abilityIncrease?.options?.[0] || '';
            const nextExtra = getFeatExtraConfig(nextFeat);
            state.selectedFeat.extraChoice = nextExtra?.options?.[0]?.id || '';
            renderRaceStep();
        });
        featBox.querySelector('#wiz-feat-ability-select')?.addEventListener('change', (e) => {
            state.selectedFeat.ability = e.target.value;
            renderRaceStep();
        });
        featBox.querySelector('#wiz-feat-extra-select')?.addEventListener('change', (e) => {
            state.selectedFeat.extraChoice = e.target.value;
            renderRaceStep();
        });
        featBox.querySelector('#wiz-feat-custom-name')?.addEventListener('input', (e) => {
            state.selectedFeat.customName = e.target.value;
        });
        featBox.querySelector('#wiz-feat-custom-desc')?.addEventListener('input', (e) => {
            state.selectedFeat.customDesc = e.target.value;
        });
    } else if (featBox) {
        featBox.classList.add('hidden');
        featBox.innerHTML = '';
    }

    const bonusText = ABILITY_IDS.filter(a => bonuses[a] > 0)
        .map(a => `${STAT_SHORT_PT[a]} +${bonuses[a]}`)
        .join(', ') || 'Nenhum';
    const speed = subrace?.speed ?? race.speed ?? 30;
    const dv = subrace?.darkvision ?? race.darkvision ?? 0;
    const traits = [...(race.traits || []), ...(subrace?.traits || [])];

    document.getElementById('wiz-race-preview').innerHTML = `
        <h3>${race.name}${subrace ? ` — ${subrace.name}` : ''} <span class="wiz-tag">${race.source}</span></h3>
        <div class="wiz-preview-meta">
            <span class="wiz-tag">Tamanho: ${state.size}</span>
            <span class="wiz-tag">Desloc.: ${speed} ft.</span>
            <span class="wiz-tag">Atributos: ${bonusText}</span>
            ${dv ? `<span class="wiz-tag">Visão no Escuro: ${dv} ft.</span>` : ''}
        </div>
        <ul class="wiz-trait-list">
            ${traits.map(t => `<li><strong>${t.name}:</strong> ${t.desc}</li>`).join('')}
        </ul>
    `;
}

function getEligibleCantripsForList(listId, excludedFixedIds = []) {
    return OFFICIAL_SPELLS.filter(sp => {
        if (sp.level !== 0) return false;
        if (excludedFixedIds.includes(sp.id)) return false;
        const classes = SPELL_CLASS_MAP[sp.id] || [];
        return classes.includes(listId);
    });
}

function renderClassCantripsSection() {
    const cls = getClass();
    const previewEl = document.getElementById('wiz-class-preview');
    if (!previewEl?.parentElement) return;

    let cantripsBox = document.getElementById('wiz-class-cantrips-container');
    if (!cantripsBox) {
        cantripsBox = document.createElement('div');
        cantripsBox.id = 'wiz-class-cantrips-container';
        cantripsBox.className = 'wiz-subpanel hidden';
        previewEl.insertAdjacentElement('afterend', cantripsBox);
    }

    const cfg = getClassCantripConfig();
    if (cfg.count <= 0 && cfg.fixedCantrips.length === 0) {
        cantripsBox.classList.add('hidden');
        cantripsBox.innerHTML = '';
        state.selectedClassCantrips = [];
        return;
    }

    cantripsBox.classList.remove('hidden');
    const spellMap = new Map(OFFICIAL_SPELLS.map(sp => [sp.id, sp]));
    const racialCfg = getRacialSpellConfig();
    const alreadyOwnedSet = new Set([
        ...racialCfg.fixedCantrips,
        ...state.selectedRacialSpells,
        ...cfg.fixedCantrips
    ]);

    const slotConfigs = Array.from({ length: cfg.count }, (_, idx) => {
        const isNatureDruidSlot = cfg.isNatureCleric && idx === cfg.count - 1;
        const listId = isNatureDruidSlot ? 'druida' : cfg.classList;
        const eligible = getEligibleCantripsForList(listId, cfg.fixedCantrips);
        const classObj = SPELLCASTER_CLASSES.find(c => c.id === listId);
        return {
            idx,
            listId,
            eligible,
            listLabel: isNatureDruidSlot ? 'Druida — Domínio da Natureza' : (classObj?.label || cls.name)
        };
    });

    const nextSelected = [];
    slotConfigs.forEach(({ idx, eligible }) => {
        const validSet = new Set(eligible.map(sp => sp.id));
        const current = state.selectedClassCantrips[idx];
        if (current && validSet.has(current) && !nextSelected.includes(current)) {
            nextSelected.push(current);
        } else {
            const pick = eligible.find(sp => !nextSelected.includes(sp.id) && !alreadyOwnedSet.has(sp.id))
                || eligible.find(sp => !nextSelected.includes(sp.id));
            if (pick) nextSelected.push(pick.id);
        }
    });
    state.selectedClassCantrips = nextSelected;

    const abLabel = cfg.ability ? STAT_SHORT_PT[cfg.ability] : '';

    const fixedHtml = cfg.fixedCantrips.length > 0
        ? `<div class="wiz-preview-meta" style="margin-top:4px;">
            ${cfg.fixedCantrips.map(id => spellMap.get(id)).filter(Boolean).map(sp => `
                <span class="wiz-tag">✨ ${sp.name} (Fixo da Subclasse${abLabel ? ` • ${abLabel}` : ''})</span>
            `).join('')}
           </div>`
        : '';

    const selectsHtml = slotConfigs.map(({ idx, eligible, listLabel }) => {
        const selectedId = state.selectedClassCantrips[idx] || '';
        const selectedSpell = spellMap.get(selectedId);
        const isDuplicateRacial = alreadyOwnedSet.has(selectedId);

        return `
            <div class="wiz-field" style="margin-top:6px;">
                <label class="label-xs">TRUQUE #${idx + 1} (${listLabel}${abLabel ? ` • ${abLabel}` : ''})</label>
                <select class="wiz-select wiz-class-cantrip-select" data-cantrip-idx="${idx}">
                    ${eligible.map(sp => `
                        <option value="${sp.id}" ${sp.id === selectedId ? 'selected' : ''}>
                            ${sp.name}${sp.effect ? ` (${sp.effect})` : ''}${alreadyOwnedSet.has(sp.id) ? ' [Já obtido na Raça/Subclasse]' : ''}
                        </option>
                    `).join('')}
                </select>
                ${isDuplicateRacial ? `<span class="wiz-hint" style="color:#f59e0b;margin-top:3px;display:block;">⚠ Este truque já foi obtido pela sua raça/subclasse. Escolha outro para não desperdiçar o espaço.</span>` : ''}
                ${selectedSpell ? `<span class="wiz-hint" style="margin-top:4px;display:block;white-space:pre-line;"><strong>${selectedSpell.castingTime || '1A'} • ${selectedSpell.range || '30 ft.'}:</strong> ${selectedSpell.desc || ''}</span>` : ''}
            </div>
        `;
    }).join('');

    cantripsBox.innerHTML = `
        <div class="section-bar" style="justify-content:space-between;">
            <span class="section-title">TRUQUES DA CLASSE (NÍVEL 1)</span>
            <span class="wiz-tag">${state.selectedClassCantrips.length} / ${cfg.count} escolhidos</span>
        </div>
        <span class="wiz-hint" style="display:block;margin-top:4px;">
            No 1º nível, ${cls.name} conhece exatamente <strong>${cfg.count} truque(s)</strong> (0º círculo). Truques não gastam espaços de magia nem exigem preparação diária.
        </span>
        ${fixedHtml}
        ${selectsHtml}
    `;

    cantripsBox.querySelectorAll('.wiz-class-cantrip-select').forEach(sel => {
        sel.addEventListener('change', (e) => {
            const idx = parseInt(e.target.dataset.cantripIdx, 10);
            const chosenId = e.target.value;
            const conflictIdx = state.selectedClassCantrips.findIndex((id, i) => i !== idx && id === chosenId);
            if (conflictIdx !== -1) {
                state.selectedClassCantrips[conflictIdx] = state.selectedClassCantrips[idx];
            }
            state.selectedClassCantrips[idx] = chosenId;
            renderClassCantripsSection();
        });
    });
}

function renderClassFightingStyleSection() {
    const cls = getClass();
    const sub = getSubclass();
    const anchorEl = document.getElementById('wiz-class-cantrips-container') || document.getElementById('wiz-class-preview');
    if (!anchorEl?.parentElement) return;

    let fsBox = document.getElementById('wiz-class-fighting-style-container');
    if (!fsBox) {
        fsBox = document.createElement('div');
        fsBox.id = 'wiz-class-fighting-style-container';
        fsBox.className = 'wiz-subpanel hidden';
        anchorEl.insertAdjacentElement('afterend', fsBox);
    }

    const grant = getFightingStyleGrant(cls?.name, 1, sub?.name || '');
    if (!grant || grant.options.length === 0) {
        fsBox.classList.add('hidden');
        fsBox.innerHTML = '';
        state.selectedFightingStyle = '';
        return;
    }

    if (!grant.options.some(opt => opt.id === state.selectedFightingStyle)) {
        state.selectedFightingStyle = grant.options[0].id;
    }
    const chosen = grant.options.find(opt => opt.id === state.selectedFightingStyle) || grant.options[0];

    fsBox.classList.remove('hidden');
    fsBox.innerHTML = `
        <div class="section-bar" style="justify-content:space-between;">
            <span class="section-title">${grant.label.toUpperCase()}</span>
            <span class="wiz-tag">NÍVEL 1</span>
        </div>
        <div class="wiz-field" style="margin-top:6px;">
            <label class="label-xs">ESCOLHA SEU ESTILO DE LUTA</label>
            <select class="wiz-select" id="wiz-fighting-style-select">
                ${grant.options.map(opt => `
                    <option value="${opt.id}" ${opt.id === state.selectedFightingStyle ? 'selected' : ''}>
                        ${opt.name} (${opt.source})
                    </option>
                `).join('')}
            </select>
            ${chosen ? `<span class="wiz-hint" style="margin-top:5px;display:block;">${chosen.desc}</span>` : ''}
        </div>
    `;

    fsBox.querySelector('#wiz-fighting-style-select')?.addEventListener('change', (e) => {
        state.selectedFightingStyle = e.target.value;
        renderClassFightingStyleSection();
    });
}

function renderClassStep() {
    const cls = getClass();
    const saves = (cls.savingThrows || []).map(s => STAT_SHORT_PT[s]).join(', ');
    const feats = cls.featuresByLevel?.[1] || [];

    const subWrap = document.getElementById('wiz-subclass-wrap');
    const subLabel = document.getElementById('wiz-subclass-label');
    const subSel = document.getElementById('wiz-subclass-select');
    const subPrev = document.getElementById('wiz-subclass-preview');

    const hasLvl1Subclass = cls.subclassLevel === 1 && Array.isArray(cls.subclasses) && cls.subclasses.length > 0;

    if (hasLvl1Subclass) {
        if (!cls.subclasses.some(s => s.id === state.subclassId)) {
            state.subclassId = cls.subclasses[0].id;
        }
        const sub = getSubclass();
        if (subWrap) subWrap.classList.remove('hidden');
        if (subLabel) subLabel.textContent = (cls.subclassLabel || 'SUBCLASSE').toUpperCase();
        if (subSel) {
            subSel.innerHTML = cls.subclasses
                .map(s => `<option value="${s.id}" ${s.id === state.subclassId ? 'selected' : ''}>${s.name} (${s.source || cls.source})</option>`)
                .join('');
        }
        if (subPrev && sub) {
            subPrev.classList.remove('hidden');
            subPrev.innerHTML = `
                <h3>${sub.name} <span class="wiz-tag">${sub.source || cls.source}</span></h3>
                ${sub.desc ? `<p style="margin:4px 0 8px;">${sub.desc}</p>` : ''}
                ${buildSubclassProgressionHtml(sub, 1)}
            `;
        }
    } else {
        state.subclassId = '';
        subWrap?.classList.add('hidden');
        subPrev?.classList.add('hidden');
        if (subSel) subSel.innerHTML = '';
        if (subPrev) subPrev.innerHTML = '';
    }

    const cantripCfg = getClassCantripConfig();
    const subUnlockTag = cls.subclassLevel > 1
        ? `<span class="wiz-tag">${cls.subclassLabel || 'Subclasse'}: Nvl ${cls.subclassLevel}</span>`
        : '';
    const cantripTag = cantripCfg.count > 0
        ? `<span class="wiz-tag">Truques Nvl 1: ${cantripCfg.count}</span>`
        : '';

    document.getElementById('wiz-class-preview').innerHTML = `
        <h3>${cls.name} <span class="wiz-tag">${cls.source}</span></h3>
        <div class="wiz-preview-meta">
            <span class="wiz-tag">Dado de Vida: d${cls.hitDie}</span>
            <span class="wiz-tag">TRs: ${saves}</span>
            <span class="wiz-tag">Perícias da Classe: ${cls.skillChoices.count}</span>
            ${cantripTag}
            ${subUnlockTag}
        </div>
        <ul class="wiz-trait-list">
            ${feats.map(f => `<li><strong>${f.name}:</strong> ${f.desc}</li>`).join('')}
        </ul>
    `;

    renderClassCantripsSection();
    renderClassFightingStyleSection();
    renderSkillsGrid();
}

function renderSkillsGrid() {
    const race = getRace();
    const subrace = getSubrace();
    const cls = getClass();
    const bg = getBackground();

    const lockedMap = new Map();
    (race?.proficiencies?.skills || []).forEach(sk => lockedMap.set(sk, 'Raça'));
    (subrace?.proficiencies?.skills || []).forEach(sk => lockedMap.set(sk, 'Raça'));
    (bg?.skills || []).forEach(sk => lockedMap.set(sk, 'Antec.'));

    const extraRacial = (race?.extraSkillChoices || 0) + (subrace?.extraSkillChoices || 0);
    const maxPicks = (cls?.skillChoices?.count || 0) + extraRacial;
    const allowAny = cls?.skillChoices?.options === 'all' || extraRacial > 0;
    const classAllowed = new Set(Array.isArray(cls?.skillChoices?.options) ? cls.skillChoices.options : []);

    state.selectedSkills = state.selectedSkills
        .filter(sk => !lockedMap.has(sk) && (allowAny || classAllowed.has(sk)))
        .slice(0, maxPicks);

    document.getElementById('wiz-skills-counter').textContent = `${state.selectedSkills.length} / ${maxPicks} escolhidas`;
    document.getElementById('wiz-skills-hint').textContent = extraRacial > 0
        ? `Você tem ${cls.skillChoices.count} perícia(s) da classe + ${extraRacial} extra(s) da raça. Perícias de Raça e Antecedente já estão marcadas.`
        : `Escolha ${maxPicks} perícia(s) da lista da classe. Perícias de Raça e Antecedente já vêm marcadas.`;

    const grid = document.getElementById('wiz-skills-grid');
    grid.innerHTML = SKILLS.map(sk => {
        const lockedSource = lockedMap.get(sk.id);
        const isSelected = state.selectedSkills.includes(sk.id);
        const isEligible = allowAny || classAllowed.has(sk.id);
        const isDisabled = !lockedSource && (!isEligible || (!isSelected && state.selectedSkills.length >= maxPicks));

        let clsName = 'wiz-skill-item';
        if (lockedSource) clsName += ' is-locked';
        else if (isSelected) clsName += ' is-selected';
        else if (isDisabled) clsName += ' is-disabled';

        return `
            <div class="${clsName}" data-skill-id="${sk.id}">
                <span>${sk.name} <small style="opacity:.6">(${STAT_SHORT_PT[sk.stat]})</small></span>
                ${lockedSource ? `<span class="wiz-skill-source">${lockedSource}</span>` : (isSelected ? '<span>✓</span>' : '')}
            </div>
        `;
    }).join('');

    grid.querySelectorAll('.wiz-skill-item').forEach(el => {
        el.addEventListener('click', () => {
            const skId = el.dataset.skillId;
            if (lockedMap.has(skId)) return;
            if (!allowAny && !classAllowed.has(skId)) return;

            const idx = state.selectedSkills.indexOf(skId);
            if (idx !== -1) {
                state.selectedSkills.splice(idx, 1);
            } else if (state.selectedSkills.length < maxPicks) {
                state.selectedSkills.push(skId);
            }
            renderSkillsGrid();
        });
    });
}

function renderBackgroundStep() {
    const bg = getBackground();
    const skillNames = (bg.skills || [])
        .map(id => SKILLS.find(s => s.id === id)?.name || id)
        .join(', ');

    document.getElementById('wiz-bg-preview').innerHTML = `
        <h3>${bg.name} <span class="wiz-tag">${bg.source}</span></h3>
        <div class="wiz-preview-meta">
            <span class="wiz-tag">Perícias: ${skillNames}</span>
            ${bg.languages?.length ? `<span class="wiz-tag">Idiomas: ${bg.languages.join(', ')}</span>` : ''}
            ${bg.tools ? `<span class="wiz-tag">Ferramentas: ${bg.tools}</span>` : ''}
        </div>
        <p style="margin:6px 0;"><strong>${bg.feature.name}:</strong> ${bg.feature.desc}</p>
        <p class="wiz-hint"><strong>Equipamento:</strong> ${bg.equipmentNotes}</p>
    `;
}

// ==========================================
// PASSO 4: 5 SISTEMAS DE ATRIBUTOS
// ==========================================

function format4d6DiceHtml(dice = [], dropped = null) {
    let markedDrop = false;
    return `<span class="wiz-4d6-dice">[${dice.map(d => {
        if (!markedDrop && d === dropped) {
            markedDrop = true;
            return `<span class="wiz-4d6-dropped">${d}</span>`;
        }
        return `<span>${d}</span>`;
    }).join(', ')}]</span>`;
}

function renderScoresStep() {
    const mode = state.scoreMode;
    const isRollMode = mode === 'roll' || mode === '4d6';
    const is4d6 = mode === '4d6';

    document.querySelectorAll('[data-wiz-score-mode]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.wizScoreMode === mode);
    });

    const rollPanel = document.getElementById('wiz-roll-panel');
    const infoPanel = document.getElementById('wiz-score-info-panel');
    if (rollPanel) rollPanel.classList.toggle('hidden', !isRollMode);

    // Painel auxiliar para Matriz Padrão e Compra de Pontos
    if (infoPanel) {
        if (mode === 'standard') {
            infoPanel.classList.remove('hidden');
            const usedVals = Object.values(state.standardScores).filter(v => v !== null && v !== undefined);
            infoPanel.innerHTML = `
                <div class="wiz-pb-bar">
                    <div>
                        <span class="section-title">MATRIZ PADRÃO (STANDARD ARRAY)</span>
                        <div class="wiz-std-chips" style="margin-top:6px;">
                            ${STANDARD_ARRAY.map(val => `<span class="wiz-std-chip ${usedVals.includes(val) ? 'is-used' : ''}">${val}</span>`).join('')}
                        </div>
                    </div>
                    <button type="button" class="btn-outline" id="btn-wiz-std-reset">LIMPAR DISTRIBUIÇÃO</button>
                </div>
                <p class="wiz-hint" style="margin-top:6px;">Distribua os seis valores oficiais (15, 14, 13, 12, 10, 8) nos atributos abaixo sem repetir.</p>
            `;
            infoPanel.querySelector('#btn-wiz-std-reset')?.addEventListener('click', () => {
                state.standardScores = createEmptyScores();
                renderScoresStep();
            });
        } else if (mode === 'pointbuy') {
            infoPanel.classList.remove('hidden');
            const spent = calcPointBuySpent(state.pointBuyScores);
            const remaining = POINT_BUY_BUDGET - spent;
            infoPanel.innerHTML = `
                <div class="wiz-pb-bar">
                    <div>
                        <span class="section-title">COMPRA DE PONTOS (POINT BUY • 27 PONTOS)</span>
                        <div class="wiz-pb-budget ${remaining === 0 ? 'is-exact' : ''}" style="margin-top:3px;">
                            PONTOS RESTANTES: ${remaining} / ${POINT_BUY_BUDGET}
                        </div>
                    </div>
                    <button type="button" class="btn-outline" id="btn-wiz-pb-reset">RESETAR (TODOS EM 8)</button>
                </div>
                <p class="wiz-hint" style="margin-top:5px;">Custos oficiais: 8 (0) • 9 (1) • 10 (2) • 11 (3) • 12 (4) • 13 (5) • 14 (7) • 15 (9). Bônus raciais somam por cima.</p>
            `;
            infoPanel.querySelector('#btn-wiz-pb-reset')?.addEventListener('click', () => {
                state.pointBuyScores = createDefaultPointBuyScores();
                renderScoresStep();
            });
        } else {
            infoPanel.classList.add('hidden');
            infoPanel.innerHTML = '';
        }
    }

    const bonuses = getEffectiveAbilityBonuses();
    const featBonuses = getFeatAbilityBonuses();
    const sourceScores = getCurrentScoreSource();
    const pbRemaining = mode === 'pointbuy' ? (POINT_BUY_BUDGET - calcPointBuySpent(state.pointBuyScores)) : 0;
    const grid = document.getElementById('wiz-scores-grid');

    grid.innerHTML = ABILITY_IDS.map(ab => {
        const base = sourceScores[ab];
        const raceB = bonuses[ab] || 0;
        const featB = featBonuses[ab] || 0;
        const totalBonus = raceB + featB;
        const hasVal = base !== null && base !== undefined;
        const total = hasVal ? Math.min(20, Math.max(1, base + totalBonus)) : '--';
        const mod = hasVal ? fmtMod(calcMod(total)) : '--';

        const bonusParts = [];
        if (raceB > 0) bonusParts.push(`+${raceB} raça`);
        if (featB > 0) bonusParts.push(`+${featB} tal.`);
        const bonusLabel = bonusParts.length ? bonusParts.join(' ') : '&nbsp;';

        let controlHtml = '';
        if (isRollMode) {
            controlHtml = `<div class="wiz-score-base-pill">${hasVal ? base : '--'}</div>`;
        } else if (mode === 'standard') {
            controlHtml = `
                <select class="wiz-select wiz-std-select" data-ab="${ab}">
                    <option value="">—</option>
                    ${STANDARD_ARRAY.map(v => `<option value="${v}" ${base === v ? 'selected' : ''}>${v}</option>`).join('')}
                </select>
            `;
        } else if (mode === 'pointbuy') {
            const curVal = Math.max(8, Math.min(15, parseInt(base, 10) || 8));
            const curCost = POINT_BUY_COSTS[curVal] ?? 0;
            const nextCost = curVal < 15 ? ((POINT_BUY_COSTS[curVal + 1] ?? 9) - curCost) : 99;
            const canInc = curVal < 15 && pbRemaining >= nextCost;
            const canDec = curVal > 8;
            controlHtml = `
                <div class="wiz-pb-ctrl">
                    <button type="button" class="wiz-pb-btn" data-pb-ab="${ab}" data-pb-step="-1" ${canDec ? '' : 'disabled'}>−</button>
                    <span class="wiz-pb-val">${curVal}</span>
                    <button type="button" class="wiz-pb-btn" data-pb-ab="${ab}" data-pb-step="1" ${canInc ? '' : 'disabled'}>+</button>
                </div>
                <span class="wiz-pb-cost">${curCost} pts${curVal < 15 ? ` (+1 = ${nextCost})` : ' (máx)'}</span>
            `;
        } else {
            controlHtml = `<input type="number" class="wiz-input wiz-manual-score" data-ab="${ab}" min="3" max="20" placeholder="--" value="${hasVal ? base : ''}">`;
        }

        return `
            <div class="wiz-score-card">
                <span class="wiz-score-ab">${STAT_SHORT_PT[ab]}</span>
                ${controlHtml}
                <span class="wiz-score-bonus">${bonusLabel}</span>
                <span class="wiz-score-total">${total}</span>
                <span class="wiz-score-mod">${mod}</span>
            </div>
        `;
    }).join('');

    if (mode === 'manual') {
        grid.querySelectorAll('.wiz-manual-score').forEach(inp => {
            inp.addEventListener('change', (e) => {
                const ab = e.target.dataset.ab;
                const raw = e.target.value.trim();
                state.manualScores[ab] = raw ? Math.min(20, Math.max(3, parseInt(raw, 10) || 10)) : null;
                renderScoresStep();
            });
        });
    } else if (mode === 'standard') {
        grid.querySelectorAll('.wiz-std-select').forEach(sel => {
            sel.addEventListener('change', (e) => {
                const ab = e.target.dataset.ab;
                const val = e.target.value ? parseInt(e.target.value, 10) : null;
                if (val !== null) {
                    const prevVal = state.standardScores[ab];
                    const conflictAb = ABILITY_IDS.find(other => other !== ab && state.standardScores[other] === val);
                    if (conflictAb) {
                        state.standardScores[conflictAb] = prevVal ?? null;
                    }
                }
                state.standardScores[ab] = val;
                renderScoresStep();
            });
        });
    } else if (mode === 'pointbuy') {
        grid.querySelectorAll('.wiz-pb-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const ab = btn.dataset.pbAb;
                const step = parseInt(btn.dataset.pbStep, 10);
                const cur = Math.max(8, Math.min(15, parseInt(state.pointBuyScores[ab], 10) || 8));
                const next = cur + step;
                if (next < 8 || next > 15) return;
                const candidate = { ...state.pointBuyScores, [ab]: next };
                if (calcPointBuySpent(candidate) <= POINT_BUY_BUDGET) {
                    state.pointBuyScores[ab] = next;
                    renderScoresStep();
                }
            });
        });
    }

    if (isRollMode) {
        const titleEl = document.getElementById('wiz-roll-panel-title');
        const hintEl = document.getElementById('wiz-roll-panel-hint');
        if (titleEl) {
            titleEl.textContent = is4d6
                ? 'ROLAGEM OFICIAL (4d6 — DESCARTA O MENOR DADO)'
                : 'CONJUNTOS ROLADOS (CADA DADO = 1d6 + 10)';
        }
        if (hintEl) {
            hintEl.textContent = is4d6
                ? 'Role 4d6 seis vezes (o menor d6 é descartado automaticamente), atribua cada total a um atributo e clique em APLICAR ATRIBUTOS.'
                : 'Role 3 conjuntos de 6 valores, escolha o conjunto que preferir e distribua os números nos atributos abaixo.';
        }

        const groups = is4d6 ? state.rollGroups4d6 : state.rollGroups;
        const appliedIdx = is4d6 ? state.appliedGroupIdx4d6 : state.appliedGroupIdx;
        const rollStyle = is4d6 ? '4d6kh3' : '1d6+10';
        const singleFormula = is4d6 ? '4d6' : '1d6';
        const setsBox = document.getElementById('wiz-roll-sets-container');

        setsBox.innerHTML = groups.map((group, gIdx) => {
            const rolledCount = group.slots.filter(s => s.total !== null).length;
            const assignedCount = group.slots.filter(s => s.total !== null && s.ability).length;
            const sum = group.slots.reduce((acc, s) => acc + (s.total || 0), 0);
            const canApply = rolledCount === 6 && assignedCount === 6;
            const isApplied = appliedIdx === gIdx;

            return `
                <div class="wiz-ddb-group ${isApplied ? 'is-applied' : ''}">
                    <div class="wiz-ddb-group-head">
                        <div>
                            <strong>CONJUNTO ${group.index}</strong>
                            <span class="wiz-hint" style="margin-left:8px;">${rolledCount === 6 ? `Total: ${sum}` : `${rolledCount}/6 rolados`}</span>
                        </div>
                        <button type="button" class="btn-outline btn-ddb-roll-group" data-gidx="${gIdx}">🎲 ROLAR GRUPO</button>
                    </div>

                    <div class="wiz-ddb-slots">
                        ${group.slots.map((slot, sIdx) => {
                            if (slot.total === null) {
                                return `
                                    <div class="wiz-ddb-slot">
                                        <span class="wiz-ddb-val">--</span>
                                        <span class="wiz-ddb-die">${is4d6 ? '4d6 (-menor)' : '1d6 + 10'}</span>
                                        <button type="button" class="btn-ddb-roll" data-gidx="${gIdx}" data-sidx="${sIdx}">ROLAR</button>
                                    </div>
                                `;
                            }
                            const subDetail = is4d6
                                ? format4d6DiceHtml(slot.dice, slot.dropped)
                                : `<span class="wiz-ddb-die">(${slot.die} + 10)</span>`;
                            return `
                                <div class="wiz-ddb-slot">
                                    <span class="wiz-ddb-val">${slot.total}</span>
                                    ${subDetail}
                                    <select class="wiz-select wiz-ddb-assign" data-gidx="${gIdx}" data-sidx="${sIdx}">
                                        <option value="">—</option>
                                        ${ABILITY_IDS.map(ab => `
                                            <option value="${ab}" ${slot.ability === ab ? 'selected' : ''}>${STAT_SHORT_PT[ab]}</option>
                                        `).join('')}
                                    </select>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <div class="wiz-ddb-group-foot">
                        <button type="button" class="btn-outline btn-ddb-reset" data-gidx="${gIdx}">RESETAR GRUPO</button>
                        <button type="button" class="btn-small btn-ddb-apply" data-gidx="${gIdx}" ${canApply ? '' : 'disabled'}>
                            ${isApplied ? '✓ APLICADO' : 'APLICAR ATRIBUTOS'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        setsBox.querySelectorAll('.btn-ddb-roll').forEach(btn => {
            btn.addEventListener('click', () => {
                const gIdx = parseInt(btn.dataset.gidx, 10);
                const sIdx = parseInt(btn.dataset.sidx, 10);
                rollDice(
                    `Conjunto ${gIdx + 1} • Atributo ${sIdx + 1} (${is4d6 ? '4d6' : '1d6+10'})`,
                    singleFormula,
                    'normal',
                    { isAbilityRoll: true, rollStyle, abilitySlot: { gIdx, sIdx } }
                );
            });
        });

        setsBox.querySelectorAll('.btn-ddb-roll-group').forEach(btn => {
            btn.addEventListener('click', () => {
                const gIdx = parseInt(btn.dataset.gidx, 10);
                groups[gIdx].slots = Array.from({ length: 6 }, () => ({ die: null, dice: null, dropped: null, total: null, ability: '' }));
                if (is4d6 && state.appliedGroupIdx4d6 === gIdx) {
                    state.appliedGroupIdx4d6 = null;
                    state.applied4d6Scores = createEmptyScores();
                } else if (!is4d6 && state.appliedGroupIdx === gIdx) {
                    state.appliedGroupIdx = null;
                    state.appliedScores = createEmptyScores();
                }
                renderScoresStep();

                const groupSlots = Array.from({ length: 6 }, (_, sIdx) => ({ gIdx, sIdx }));
                rollDice(
                    `Conjunto ${gIdx + 1} (6× ${is4d6 ? '4d6' : '1d6+10'})`,
                    singleFormula,
                    'normal',
                    { isAbilityRoll: true, rollStyle, gIdx, groupSlots }
                );
            });
        });

        setsBox.querySelectorAll('.wiz-ddb-assign').forEach(sel => {
            sel.addEventListener('change', (e) => {
                const gIdx = parseInt(e.target.dataset.gidx, 10);
                const sIdx = parseInt(e.target.dataset.sidx, 10);
                const chosenAb = e.target.value;
                const slots = groups[gIdx].slots;

                if (chosenAb) {
                    slots.forEach((s, idx) => {
                        if (idx !== sIdx && s.ability === chosenAb) s.ability = '';
                    });
                }
                slots[sIdx].ability = chosenAb;
                if (is4d6 && state.appliedGroupIdx4d6 === gIdx) state.appliedGroupIdx4d6 = null;
                if (!is4d6 && state.appliedGroupIdx === gIdx) state.appliedGroupIdx = null;
                renderScoresStep();
            });
        });

        setsBox.querySelectorAll('.btn-ddb-reset').forEach(btn => {
            btn.addEventListener('click', () => {
                const gIdx = parseInt(btn.dataset.gidx, 10);
                groups[gIdx].slots = Array.from({ length: 6 }, () => ({ die: null, dice: null, dropped: null, total: null, ability: '' }));
                if (is4d6 && state.appliedGroupIdx4d6 === gIdx) {
                    state.appliedGroupIdx4d6 = null;
                    state.applied4d6Scores = createEmptyScores();
                } else if (!is4d6 && state.appliedGroupIdx === gIdx) {
                    state.appliedGroupIdx = null;
                    state.appliedScores = createEmptyScores();
                }
                renderScoresStep();
            });
        });

        setsBox.querySelectorAll('.btn-ddb-apply').forEach(btn => {
            btn.addEventListener('click', () => {
                const gIdx = parseInt(btn.dataset.gidx, 10);
                const slots = groups[gIdx].slots;
                const nextScores = createEmptyScores();
                slots.forEach(s => {
                    if (s.ability && s.total !== null) nextScores[s.ability] = s.total;
                });
                if (is4d6) {
                    state.applied4d6Scores = nextScores;
                    state.appliedGroupIdx4d6 = gIdx;
                } else {
                    state.appliedScores = nextScores;
                    state.appliedGroupIdx = gIdx;
                }
                renderScoresStep();
                showToast(`✓ Conjunto ${gIdx + 1} aplicado aos atributos!`, 2200);
            });
        });
    }
}

function getSelectedEquipmentIds() {
    const cls = getClass();
    const ids = [...(cls.fixedEquipment || [])];
    (cls.equipmentChoices || []).forEach((group, gIdx) => {
        const optIdx = state.equipChoices[gIdx] ?? 0;
        const opt = group.options[optIdx] || group.options[0];
        if (opt?.items) ids.push(...opt.items);
    });
    return ids;
}

function getScoreValidationError() {
    const src = getCurrentScoreSource();
    const missing = ABILITY_IDS.some(ab => src[ab] === null || src[ab] === undefined);
    if (state.scoreMode === 'roll' || state.scoreMode === '4d6') {
        return missing
            ? 'Você ainda não clicou em <strong>APLICAR ATRIBUTOS</strong> no Passo 4. Volte ao Passo 4 e aplique um conjunto antes de criar a ficha.'
            : '';
    }
    if (state.scoreMode === 'standard') {
        return missing
            ? 'Distribua todos os 6 valores da <strong>Matriz Padrão</strong> no Passo 4 antes de finalizar.'
            : '';
    }
    if (state.scoreMode === 'manual') {
        return missing
            ? 'Há atributos sem valor no Passo 4. Preencha os 6 atributos antes de finalizar.'
            : '';
    }
    return '';
}

function renderEquipmentAndSummary() {
    const cls = getClass();
    const eqBox = document.getElementById('wiz-equipment-choices');

    if (cls.equipmentChoices && cls.equipmentChoices.length > 0) {
        eqBox.innerHTML = cls.equipmentChoices.map((group, gIdx) => {
            const chosenIdx = state.equipChoices[gIdx] ?? 0;
            return `
                <div class="wiz-equip-group">
                    <span class="label-xs">${group.label}</span>
                    ${group.options.map((opt, oIdx) => `
                        <label class="wiz-equip-opt">
                            <input type="radio" name="wiz-eq-${gIdx}" value="${oIdx}" ${oIdx === chosenIdx ? 'checked' : ''}>
                            <span>${opt.label}</span>
                        </label>
                    `).join('')}
                </div>
            `;
        }).join('');

        eqBox.querySelectorAll('input[type="radio"]').forEach(rad => {
            rad.addEventListener('change', (e) => {
                const gIdx = parseInt(e.target.name.replace('wiz-eq-', ''), 10);
                state.equipChoices[gIdx] = parseInt(e.target.value, 10);
                renderEquipmentAndSummary();
            });
        });
    } else {
        eqBox.innerHTML = '<p class="wiz-hint">Esta classe recebe equipamento fixo automaticamente.</p>';
    }

    const originFeat = getSelectedFeatData();
    const previewChar = buildCharacterFromWizard({
        name: state.name || 'Novo Personagem',
        race: getRace(),
        subrace: getSubrace(),
        size: state.size,
        abilityBonuses: getEffectiveAbilityBonuses(),
        cls,
        subclass: getSubclass(),
        background: getBackground(),
        baseScores: getBaseScores(10),
        selectedSkills: state.selectedSkills,
        selectedEquipmentIds: getSelectedEquipmentIds(),
        selectedRacialSpells: state.selectedRacialSpells,
        selectedClassCantrips: state.selectedClassCantrips,
        selectedFightingStyle: state.selectedFightingStyle,
        selectedFeat: originFeat
    }, OFFICIAL_ITEMS, OFFICIAL_SPELLS);
    applyOriginFeatExtras(previewChar, originFeat);

    const scoresSummary = ABILITY_IDS
        .map(ab => `<strong>${STAT_SHORT_PT[ab]}</strong> ${previewChar.scores[ab]} (${fmtMod(calcMod(previewChar.scores[ab]))})`)
        .join(' • ');

    const invNames = previewChar.inventory.map(it => it.name).join(', ') || 'Nenhum';
    const cantripNames = getAllChosenCantripNames().join(', ');
    const classDisplay = previewChar.subclass
        ? `${previewChar.charClass} (${previewChar.subclass})`
        : previewChar.charClass;

    const scoreErr = getScoreValidationError();
    const pbUnspent = state.scoreMode === 'pointbuy' ? (POINT_BUY_BUDGET - calcPointBuySpent(state.pointBuyScores)) : 0;
    const scoreWarnHtml = scoreErr
        ? `<div class="wiz-score-warn">⚠️ ${scoreErr}</div>`
        : (pbUnspent > 0
            ? `<div class="wiz-score-warn">ℹ️ Você ainda tem <strong>${pbUnspent} ponto(s)</strong> sobrando na Compra de Pontos (Passo 4).</div>`
            : '');
    const startGold = previewChar.currency?.po || 0;

    document.getElementById('wiz-summary-card').innerHTML = `
        ${scoreWarnHtml}
        <div class="wiz-summary-grid">
            <div class="wiz-summary-stat"><span class="label-xs">PERSONAGEM</span><strong>${previewChar.name}</strong></div>
            <div class="wiz-summary-stat"><span class="label-xs">PV MÁX (NVL 1)</span><strong>${previewChar.hpMax}</strong></div>
            <div class="wiz-summary-stat"><span class="label-xs">DESLOCAMENTO</span><strong>${previewChar.speed} ft.</strong></div>
            <div class="wiz-summary-stat"><span class="label-xs">OURO INICIAL</span><strong>${startGold} PO</strong></div>
        </div>
        <div class="wiz-summary-details">
            <div><strong>Origem:</strong> ${previewChar.race} • <strong>Classe:</strong> ${classDisplay} • <strong>Antecedente:</strong> ${getBackground().name}</div>
            <div style="margin-top:4px;">${scoresSummary}</div>
            ${cantripNames ? `<div style="margin-top:4px;"><strong>Truques conhecidos:</strong> ${cantripNames}</div>` : ''}
            <div style="margin-top:4px;"><strong>Itens iniciais na mochila:</strong> ${invNames}</div>
        </div>
    `;
}

// ==========================================
// INICIALIZAÇÃO E ABERTURA
// ==========================================

export function openWizard() {
    state.step = 1;
    state.name = '';
    state.tashaMode = false;
    state.raceId = OFFICIAL_RACES[0].id;
    state.subraceId = OFFICIAL_RACES[0].subraces?.[0]?.id || '';
    state.size = OFFICIAL_RACES[0].size || 'Médio';
    state.selectedRacialSpells = [];
    const firstFeat = OFFICIAL_FEATS[0] || null;
    const firstExtra = getFeatExtraConfig(firstFeat);
    state.selectedFeat = {
        featId: firstFeat?.id || '__custom__',
        ability: firstFeat?.abilityIncrease?.options?.[0] || '',
        extraChoice: firstExtra?.options?.[0]?.id || '',
        customName: '',
        customDesc: ''
    };
    state.classId = OFFICIAL_CLASSES[0].id;
    state.subclassId = OFFICIAL_CLASSES[0].subclassLevel === 1
        ? (OFFICIAL_CLASSES[0].subclasses?.[0]?.id || '')
        : '';
    state.selectedClassCantrips = [];
    state.selectedFightingStyle = '';
    state.bgId = OFFICIAL_BACKGROUNDS[0].id;
    state.selectedSkills = [];
    state.scoreMode = 'roll';
    state.rollGroups = createEmptyRollGroups(3);
    state.appliedGroupIdx = null;
    state.appliedScores = createEmptyScores();
    state.rollGroups4d6 = createEmptyRollGroups(3);
    state.appliedGroupIdx4d6 = null;
    state.applied4d6Scores = createEmptyScores();
    state.standardScores = createEmptyScores();
    state.pointBuyScores = createDefaultPointBuyScores();
    state.manualScores = createEmptyScores();
    state.equipChoices = {};

    document.getElementById('wiz-name').value = '';
    document.getElementById('wiz-tasha-toggle').checked = false;
    document.getElementById('wiz-race-select').value = state.raceId;
    document.getElementById('wiz-class-select').value = state.classId;
    document.getElementById('wiz-bg-select').value = state.bgId;

    rebuildBonusSlots();
    renderRaceStep();
    renderClassStep();
    renderBackgroundStep();
    renderScoresStep();
    setStep(1);

    document.getElementById('view-lobby').classList.add('hidden');
    document.getElementById('view-sheet').classList.add('hidden');
    document.getElementById('view-wizard').classList.remove('hidden');
}

export function initWizard(opts = {}) {
    callbacks = { ...callbacks, ...opts };

    const raceSel = document.getElementById('wiz-race-select');
    raceSel.innerHTML = OFFICIAL_RACES.map(r => `<option value="${r.id}">${r.name} (${r.source})</option>`).join('');

    const classSel = document.getElementById('wiz-class-select');
    classSel.innerHTML = OFFICIAL_CLASSES.map(c => `<option value="${c.id}">${c.name} (${c.source})</option>`).join('');

    const bgSel = document.getElementById('wiz-bg-select');
    bgSel.innerHTML = OFFICIAL_BACKGROUNDS.map(b => `<option value="${b.id}">${b.name}</option>`).join('');

    document.getElementById('btn-wizard-cancel')?.addEventListener('click', () => {
        document.getElementById('view-wizard').classList.add('hidden');
        if (callbacks.onCancel) callbacks.onCancel();
    });

    document.querySelectorAll('.wiz-step-tab').forEach(btn => {
        btn.addEventListener('click', () => setStep(parseInt(btn.dataset.step, 10)));
    });

    document.getElementById('btn-wiz-prev')?.addEventListener('click', () => setStep(state.step - 1));
    document.getElementById('btn-wiz-next')?.addEventListener('click', () => setStep(state.step + 1));

    document.getElementById('wiz-name')?.addEventListener('input', (e) => {
        state.name = e.target.value;
    });

    document.getElementById('wiz-tasha-toggle')?.addEventListener('change', (e) => {
        state.tashaMode = e.target.checked;
        rebuildBonusSlots();
        renderRaceStep();
    });

    raceSel.addEventListener('change', (e) => {
        state.raceId = e.target.value;
        const race = getRace();
        state.subraceId = race.subraces?.[0]?.id || '';
        state.size = race.size || 'Médio';
        state.selectedRacialSpells = [];
        rebuildBonusSlots();
        renderRaceStep();
    });

    document.getElementById('wiz-subrace-select')?.addEventListener('change', (e) => {
        state.subraceId = e.target.value;
        state.selectedRacialSpells = [];
        rebuildBonusSlots();
        renderRaceStep();
    });

    document.getElementById('wiz-size-select')?.addEventListener('change', (e) => {
        state.size = e.target.value;
        renderRaceStep();
    });

    classSel.addEventListener('change', (e) => {
        state.classId = e.target.value;
        const cls = getClass();
        state.subclassId = cls.subclassLevel === 1 ? (cls.subclasses?.[0]?.id || '') : '';
        state.selectedClassCantrips = [];
        state.selectedSkills = [];
        state.equipChoices = {};
        state.selectedFightingStyle = '';
        renderClassStep();
    });

    document.getElementById('wiz-subclass-select')?.addEventListener('change', (e) => {
        state.subclassId = e.target.value;
        state.selectedClassCantrips = [];
        renderClassStep();
    });

    bgSel.addEventListener('change', (e) => {
        state.bgId = e.target.value;
        renderBackgroundStep();
    });

    document.querySelectorAll('[data-wiz-score-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
            state.scoreMode = btn.dataset.wizScoreMode;
            renderScoresStep();
        });
    });

    document.getElementById('btn-wiz-roll-sets')?.addEventListener('click', () => {
        const is4d6 = state.scoreMode === '4d6';
        const rollStyle = is4d6 ? '4d6kh3' : '1d6+10';
        const formula = is4d6 ? '4d6' : '1d6';

        if (is4d6) {
            state.rollGroups4d6 = createEmptyRollGroups(3);
            state.appliedGroupIdx4d6 = null;
            state.applied4d6Scores = createEmptyScores();
        } else {
            state.rollGroups = createEmptyRollGroups(3);
            state.appliedGroupIdx = null;
            state.appliedScores = createEmptyScores();
        }
        renderScoresStep();

        for (let gIdx = 0; gIdx < 3; gIdx++) {
            const groupSlots = Array.from({ length: 6 }, (_, sIdx) => ({ gIdx, sIdx }));
            rollDice(
                `Conjunto ${gIdx + 1} (6× ${is4d6 ? '4d6' : '1d6+10'})`,
                formula,
                'normal',
                { isAbilityRoll: true, rollStyle, gIdx, groupSlots }
            );
        }
    });

    document.getElementById('btn-wiz-finish')?.addEventListener('click', () => {
        const err = getScoreValidationError();
        if (err) {
            setStep(4);
            showToast(`⚠️ ${err}`, 4400);
            return;
        }
        const originFeat = getSelectedFeatData();
        const newChar = buildCharacterFromWizard({
            name: state.name || 'Novo Personagem',
            race: getRace(),
            subrace: getSubrace(),
            size: state.size,
            abilityBonuses: getEffectiveAbilityBonuses(),
            cls: getClass(),
            subclass: getSubclass(),
            background: getBackground(),
            baseScores: getBaseScores(10),
            selectedSkills: state.selectedSkills,
            selectedEquipmentIds: getSelectedEquipmentIds(),
            selectedRacialSpells: state.selectedRacialSpells,
            selectedClassCantrips: state.selectedClassCantrips,
            selectedFightingStyle: state.selectedFightingStyle,
            selectedFeat: originFeat
        }, OFFICIAL_ITEMS, OFFICIAL_SPELLS);

        applyOriginFeatExtras(newChar, originFeat);
        saveCharacter(newChar);
        document.getElementById('view-wizard').classList.add('hidden');
        showToast(`★ Personagem <strong>${newChar.name}</strong> criado com sucesso!`, 3000);

        if (callbacks.onFinish) callbacks.onFinish(newChar);
    });
}