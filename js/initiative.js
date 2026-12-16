import { rollDice, showToast } from './talespire.js';
import { getDmState, saveDmState } from './storage.js';
import {
    calculateAC,
    calculatePassives,
    calculateSkillTotal,
    calcProfBonus,
    getTotalLevel,
    formatClassesSummary,
    getSpellcastingProfile,
    ensureClassesState,
    ensureConditionsState,
    getEffectiveMaxHp,
    fmtMod,
    CONDITIONS_5E
} from './engine.js';
import { renderEncountersSubtab } from './encounters.js';
import { linkifyRolls, parseBonusChips } from './bestiary.js';

let combatSubtab = 'queue'; // 'queue' | 'generator'
let onSyncOtherTabs = null;
let resultListenerBound = false;

// Estado manual de expansão por combatente: Map<entryId, boolean>
// Se não estiver no Map, segue automaticamente o turno ativo (isTurn).
const manualExpandOverrides = new Map();

function esc(str = '') {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function normKey(str = '') {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase();
}

const CLASS_ICONS = {
    barbaro:     { file: 'Class_Barbarian_Badge_Icon.png', fallback: '🪓' },
    barbarian:   { file: 'Class_Barbarian_Badge_Icon.png', fallback: '🪓' },
    bardo:       { file: 'Class_Bard_Badge_Icon.png',      fallback: '🎻' },
    bard:        { file: 'Class_Bard_Badge_Icon.png',      fallback: '🎻' },
    bruxo:       { file: 'Class_Warlock_Badge_Icon.png',   fallback: '👁️' },
    warlock:     { file: 'Class_Warlock_Badge_Icon.png',   fallback: '👁️' },
    clerigo:     { file: 'Class_Cleric_Badge_Icon.png',    fallback: '✝️' },
    cleric:      { file: 'Class_Cleric_Badge_Icon.png',    fallback: '✝️' },
    druida:      { file: 'Class_Druid_Badge_Icon.png',     fallback: '🌿' },
    druid:       { file: 'Class_Druid_Badge_Icon.png',     fallback: '🌿' },
    feiticeiro:  { file: 'Class_Sorcerer_Badge_Icon.png',  fallback: '🔥' },
    sorcerer:    { file: 'Class_Sorcerer_Badge_Icon.png',  fallback: '🔥' },
    guerreiro:   { file: 'Class_Fighter_Badge_Icon.png',   fallback: '⚔️' },
    fighter:     { file: 'Class_Fighter_Badge_Icon.png',   fallback: '⚔️' },
    ladino:      { file: 'Class_Rogue_Badge_Icon.png',     fallback: '🗡️' },
    rogue:       { file: 'Class_Rogue_Badge_Icon.png',     fallback: '🗡️' },
    mago:        { file: 'Class_Wizard_Badge_Icon.png',    fallback: '📖' },
    wizard:      { file: 'Class_Wizard_Badge_Icon.png',    fallback: '📖' },
    monge:       { file: 'Class_Monk_Badge_Icon.png',      fallback: '👊' },
    monk:        { file: 'Class_Monk_Badge_Icon.png',      fallback: '👊' },
    paladino:    { file: 'Class_Paladin_Badge_Icon.png',   fallback: '🛡️' },
    paladin:     { file: 'Class_Paladin_Badge_Icon.png',   fallback: '🛡️' },
    patrulheiro: { file: 'Class_Ranger_Badge_Icon.png',    fallback: '🏹' },
    ranger:      { file: 'Class_Ranger_Badge_Icon.png',    fallback: '🏹' },
    artifice:    { file: 'Class_Artificer_Icon.png',       fallback: '⚙️' },
    artificer:   { file: 'Class_Artificer_Icon.png',       fallback: '⚙️' }
};

function getAvatarHtml(charClass = '') {
    const key = normKey(charClass);
    const entry = CLASS_ICONS[key]
        || Object.entries(CLASS_ICONS).find(([k]) => key.includes(k))?.[1]
        || null;
    if (!entry) return '⚔️';
    return `<img class="class-avatar-img" src="assets/classes/${entry.file}" alt="${esc(charClass)}" onerror="this.replaceWith(document.createTextNode('${entry.fallback}'))">`;
}

function calcMod(score) {
    return Math.floor(((parseInt(score, 10) || 10) - 10) / 2);
}

function findMonsterInstance(state, refId) {
    if (!refId) return null;
    return (state.monsterTabs || []).find(m => m && m.instanceId === refId) || null;
}

function hasInit(entry) {
    return entry.init !== null && entry.init !== undefined && entry.init !== '' && !Number.isNaN(Number(entry.init));
}

function sortEntries(init) {
    const currentId = init.entries[init.turnIndex]?.id;
    const val = (e) => (hasInit(e) ? Number(e.init) : -Infinity);
    init.entries.sort((a, b) => {
        const diff = val(b) - val(a);
        return (Number.isNaN(diff) || diff === 0) ? ((b.dexMod || 0) - (a.dexMod || 0)) : diff;
    });
    const idx = init.entries.findIndex(e => e.id === currentId);
    init.turnIndex = idx >= 0 ? idx : 0;
}

function rollInitiativeFor(entry) {
    const mod = parseInt(entry.dexMod, 10) || 0;
    rollDice(`${entry.name} • Iniciativa`, `1d20${fmtMod(mod)}`, 'normal', {
        isInitiative: true,
        initKey: entry.id
    });
}

function getNextHordeStartNumber(entries, baseName, qtyToAdd) {
    const baseKey = normKey(baseName);
    let maxNum = 0;
    let hasPlain = false;

    (entries || []).forEach(e => {
        const key = normKey(e.name || '');
        if (key === baseKey) {
            hasPlain = true;
            return;
        }
        if (key.startsWith(`${baseKey} `)) {
            const suffix = key.slice(baseKey.length).trim();
            if (/^\d+$/.test(suffix)) {
                maxNum = Math.max(maxNum, parseInt(suffix, 10));
            }
        }
    });

    if (maxNum === 0 && !hasPlain) {
        return qtyToAdd === 1 ? 0 : 1; // 0 = entra sem número se for apenas 1 cópia única
    }
    return Math.max(maxNum, hasPlain ? 1 : 0) + 1;
}

function addHordeToInitiative(selections) {
    const state = getDmState();
    const init = state.initiative;
    let totalAdded = 0;
    const summaryParts = [];

    selections.forEach(({ mon, qty }) => {
        const count = Math.max(0, Math.min(30, parseInt(qty, 10) || 0));
        if (!mon || count <= 0) return;

        const baseName = String(mon.customName || mon.name || 'Monstro').trim();
        const startNum = getNextHordeStartNumber(init.entries, baseName, count);
        const hpMax = Math.max(1, parseInt(mon.hpMax, 10) || 1);
        const dexMod = calcMod(mon.scores?.dex);

        for (let i = 0; i < count; i++) {
            const label = startNum === 0 ? baseName : `${baseName} ${startNum + i}`;
            const cloned = structuredClone(mon);
            cloned.instanceId = null;
            cloned.customName = label;
            cloned.hpCurrent = hpMax;
            cloned.hpMax = hpMax;
            cloned.conditions = [];

            init.entries.push({
                id: `init_horde_${Date.now()}_${Math.random().toString(36).slice(2, 6)}_${i}`,
                kind: 'monster',
                refId: null,
                name: label,
                init: null,
                dexMod,
                ac: mon.ac,
                hpCurrent: hpMax,
                hpMax,
                conditions: [],
                monsterData: cloned
            });
            totalAdded++;
        }
        summaryParts.push(`${count}× ${baseName}`);
    });

    if (totalAdded > 0) {
        saveDmState();
        renderInitiativeTab();
        showToast(
            `⚔️ Horda adicionada: <strong>${esc(summaryParts.join(', '))}</strong>. Digite a iniciativa ou clique em <strong>🎲 ROLAR MONSTROS</strong>.`,
            3400
        );
    }
}

function openHordeModal(state) {
    const mons = (state.monsterTabs || []).filter(Boolean);
    if (mons.length === 0) {
        showToast('Abra pelo menos um monstro na aba <strong>Monstros</strong> primeiro para adicionar uma horda.', 3200);
        return;
    }

    document.getElementById('dm-horde-modal-backdrop')?.remove();

    const defaultQty = mons.length === 1 ? 2 : 0;
    const quantities = mons.map(() => defaultQty);

    const backdrop = document.createElement('div');
    backdrop.id = 'dm-horde-modal-backdrop';
    backdrop.className = 'dm-hb-modal-backdrop';
    backdrop.innerHTML = `
        <div class="dm-hb-modal" role="dialog" aria-modal="true" aria-label="Adicionar Horda">
            <div class="dm-hb-modal-head">
                <h3>⚔️ ADICIONAR HORDA AO COMBATE</h3>
                <button type="button" class="btn-close-x" data-horde-close="1" title="Fechar">×</button>
            </div>
            <div class="dm-hb-modal-body">
                <p class="wiz-hint" style="margin:0;">
                    Escolha quantas cópias independentes de cada monstro aberto na aba <strong>Monstros</strong> entram na fila (sem iniciativa, para rolar IRL ou em <strong>🎲 ROLAR MONSTROS</strong>).
                </p>
                <div class="dm-enc-items" id="dm-horde-list">
                    ${mons.map((mon, i) => {
                        const name = mon.customName || mon.name || `Monstro ${i + 1}`;
                        return `
                            <div class="dm-enc-item-row">
                                <div style="min-width:0;">
                                    <div style="font-weight:700;font-size:12.5px;">${esc(name)}</div>
                                    <div class="label-xs">CA ${esc(mon.ac ?? '?')} • PV ${esc(mon.hpMax ?? '?')}${mon.cr !== undefined ? ` • ND ${esc(mon.cr)}` : ''}</div>
                                </div>
                                <div class="dm-enc-qty-ctrl">
                                    <button type="button" class="res-step-btn" data-horde-step="${i}:-1">−</button>
                                    <input type="number" class="dm-campaign-input dm-mini-num" min="0" max="30" value="${defaultQty}" data-horde-inp="${i}" style="width:50px;">
                                    <button type="button" class="res-step-btn" data-horde-step="${i}:1">+</button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            <div class="dm-hb-modal-foot">
                <button type="button" class="btn-outline" data-horde-close="1">CANCELAR</button>
                <button type="button" class="btn-small" id="btn-horde-confirm">ADICIONAR</button>
            </div>
        </div>
    `;

    const closeModal = () => {
        document.removeEventListener('keydown', onKeyDown);
        backdrop.remove();
    };
    const onKeyDown = (ev) => {
        if (ev.key === 'Escape') closeModal();
    };

    const updateConfirmBtn = () => {
        const total = quantities.reduce((acc, q) => acc + (parseInt(q, 10) || 0), 0);
        const btn = backdrop.querySelector('#btn-horde-confirm');
        if (!btn) return;
        btn.disabled = total <= 0;
        btn.textContent = total > 0
            ? `ADICIONAR ${total} ${total === 1 ? 'MONSTRO' : 'MONSTROS'}`
            : 'SELECIONE A QUANTIDADE';
    };

    backdrop.addEventListener('click', (ev) => {
        if (ev.target === backdrop) closeModal();
    });
    backdrop.querySelectorAll('[data-horde-close]').forEach(btn => btn.addEventListener('click', closeModal));

    backdrop.querySelectorAll('[data-horde-step]').forEach(btn => {
        btn.addEventListener('click', () => {
            const [idxStr, deltaStr] = btn.dataset.hordeStep.split(':');
            const idx = parseInt(idxStr, 10);
            const delta = parseInt(deltaStr, 10);
            quantities[idx] = Math.max(0, Math.min(30, (quantities[idx] || 0) + delta));
            const inp = backdrop.querySelector(`[data-horde-inp="${idx}"]`);
            if (inp) inp.value = String(quantities[idx]);
            updateConfirmBtn();
        });
    });

    backdrop.querySelectorAll('[data-horde-inp]').forEach(inp => {
        inp.addEventListener('input', () => {
            const idx = parseInt(inp.dataset.hordeInp, 10);
            const val = Math.max(0, Math.min(30, parseInt(inp.value, 10) || 0));
            quantities[idx] = val;
            updateConfirmBtn();
        });
        inp.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter') backdrop.querySelector('#btn-horde-confirm')?.click();
        });
    });

    backdrop.querySelector('#btn-horde-confirm').addEventListener('click', () => {
        const selections = mons.map((mon, i) => ({ mon, qty: quantities[i] || 0 })).filter(x => x.qty > 0);
        if (selections.length === 0) return;
        closeModal();
        addHordeToInitiative(selections);
    });

    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(backdrop);
    updateConfirmBtn();
}

function syncEntryStatsFromSource(entry, state) {
    if (entry.kind === 'pc' && entry.refId) {
        const pc = (state.party || []).find(p => p.id === entry.refId);
        if (pc) {
            entry.name = pc.name;
            entry.ac = calculateAC(pc).total;
            entry.hpCurrent = parseInt(pc.hpCurrent, 10) || 0;
            entry.hpMax = getEffectiveMaxHp(pc);
            entry.hpTemp = Math.max(0, parseInt(pc.hpTemp, 10) || 0);
            entry.conditions = Array.isArray(pc.conditions) ? [...pc.conditions] : [];
        }
    } else if (entry.kind === 'monster') {
        const mon = findMonsterInstance(state, entry.refId);
        if (mon) {
            entry.name = mon.customName || mon.name;
            entry.ac = mon.ac;
            entry.hpCurrent = mon.hpCurrent;
            entry.hpMax = mon.hpMax;
            entry.conditions = Array.isArray(mon.conditions) ? [...mon.conditions] : [];
        }
    }
}

function ensurePcSpellSlotsLocal(pc) {
    ensureClassesState(pc);
    const profile = getSpellcastingProfile(pc.charClass, getTotalLevel(pc), pc.subclass || pc.subclassId, pc);
    if (!pc.spellcasting) {
        pc.spellcasting = { ability: profile.ability || 'int', concentration: null, pactUsed: 0, slots: {}, spells: [] };
    }
    if (!pc.spellcasting.slots) pc.spellcasting.slots = {};
    for (let lvl = 1; lvl <= 9; lvl++) {
        if (!pc.spellcasting.slots[lvl]) {
            pc.spellcasting.slots[lvl] = { max: profile.slots[lvl] || 0, used: 0 };
        }
        const s = pc.spellcasting.slots[lvl];
        if (!pc.spellcasting.manualSlots) s.max = profile.slots[lvl] || 0;
        s.used = Math.max(0, Math.min(s.max, parseInt(s.used, 10) || 0));
    }
    if (profile.pactSlots) {
        pc.spellcasting.pactUsed = Math.max(0, Math.min(profile.pactSlots.count, parseInt(pc.spellcasting.pactUsed, 10) || 0));
    }
    return { sc: pc.spellcasting, profile };
}

function applyHpDelta(entry, delta, isHeal, state, isTemp = false) {
    const val = Math.abs(parseInt(delta, 10) || 0);
    if (val <= 0) return;

    if (entry.kind === 'pc' && entry.refId) {
        const pc = (state.party || []).find(p => p.id === entry.refId);
        if (pc) {
            const max = getEffectiveMaxHp(pc);
            if (isTemp) {
                pc.hpTemp = Math.max(pc.hpTemp || 0, val);
            } else if (isHeal) {
                pc.hpCurrent = Math.min(max, (pc.hpCurrent || 0) + val);
            } else {
                let rem = val;
                if ((pc.hpTemp || 0) > 0) {
                    const abs = Math.min(pc.hpTemp, rem);
                    pc.hpTemp -= abs;
                    rem -= abs;
                }
                pc.hpCurrent = Math.max(0, (pc.hpCurrent || 0) - rem);
                if (pc.hpCurrent <= 0 && pc.spellcasting?.concentration?.spellName) {
                    pc.spellcasting.concentration = null;
                    showToast(`◆ Concentração de <strong>${esc(pc.name)}</strong> encerrada (0 PV).`, 3000);
                }
            }
            entry.hpCurrent = pc.hpCurrent;
            entry.hpMax = max;
            entry.hpTemp = pc.hpTemp || 0;
        }
    } else if (entry.kind === 'monster') {
        const mon = findMonsterInstance(state, entry.refId);
        if (mon) {
            if (!isTemp) {
                mon.hpCurrent = isHeal
                    ? Math.min(mon.hpMax, mon.hpCurrent + val)
                    : Math.max(0, mon.hpCurrent - val);
                entry.hpCurrent = mon.hpCurrent;
                entry.hpMax = mon.hpMax;
            }
        } else if (!isTemp) {
            entry.hpCurrent = isHeal
                ? Math.min(entry.hpMax || 999, (entry.hpCurrent || 0) + val)
                : Math.max(0, (entry.hpCurrent || 0) - val);
            if (entry.monsterData) entry.monsterData.hpCurrent = entry.hpCurrent;
        }
    } else if (!isTemp) {
        entry.hpCurrent = isHeal
            ? Math.min(entry.hpMax || 999, (entry.hpCurrent || 0) + val)
            : Math.max(0, (entry.hpCurrent || 0) - val);
    }

    saveDmState();
    renderInitiativeTab();
    if (onSyncOtherTabs) onSyncOtherTabs();
}

// ==========================================
// RENDERIZAÇÃO DO CORPO EXPANDIDO (PC / MON)
// ==========================================

function buildCombatHpBlockHtml({ ac, acTitle = '', curHp, maxHp, tempHp = 0, idx, showTemp = false }) {
    const hpPct = maxHp > 0 ? Math.min(100, Math.round((curHp / maxHp) * 100)) : 0;
    const hpTone = hpPct <= 25 ? 'is-low' : (hpPct <= 55 ? 'is-mid' : '');
    const tempHtml = tempHp > 0
        ? `<span class="dm-hp-temp-tag clickable" data-iclear-temp="${idx}" title="Clique para zerar PV Temporário">+${tempHp} TEMP ×</span>`
        : '';

    return `
        <div class="dm-pc-combat">
            <div class="dm-ac-badge" ${acTitle ? `title="${esc(acTitle)}"` : ''}>
                <span class="label-xs">CA</span>
                <strong>${esc(ac)}</strong>
            </div>
            <div class="dm-hp-panel">
                <div class="dm-hp-head">
                    <span>PV: <strong>${curHp} / ${maxHp}</strong></span>
                    ${tempHtml}
                </div>
                <div class="dm-hp-bar-track">
                    <div class="dm-hp-bar-fill ${hpTone}" style="width:${hpPct}%"></div>
                </div>
                <div class="dm-hp-controls">
                    <button type="button" class="btn-damage" data-ihp-dmg="${idx}">DANO</button>
                    <input type="number" class="dm-hp-delta" data-ihp-input="${idx}" min="1" placeholder="0">
                    <button type="button" class="btn-heal" data-ihp-heal="${idx}">CURAR</button>
                    ${showTemp
                        ? `<button type="button" class="btn-temp-hp" data-ihp-temp="${idx}" title="Adicionar PV Temporário (5e: mantém o maior valor)">+TEMP</button>`
                        : ''}
                </div>
            </div>
        </div>
    `;
}

function buildExpandedPcBodyHtml(pc, idx) {
    ensureClassesState(pc);
    ensureConditionsState(pc);
    const { sc, profile } = ensurePcSpellSlotsLocal(pc);
    const totalLvl = getTotalLevel(pc);
    const prof = calcProfBonus(totalLvl);
    const passives = calculatePassives(pc, prof);

    const secretSkills = [
        { id: 'perception', stat: 'wis', label: 'Percep.' },
        { id: 'insight', stat: 'wis', label: 'Intuiç.' },
        { id: 'investigation', stat: 'int', label: 'Invest.' },
        { id: 'stealth', stat: 'dex', label: 'Furtiv.' }
    ];

    const concHtml = sc.concentration?.spellName
        ? `<span class="conc-badge clickable" data-iclear-conc="${idx}" title="Clique para encerrar concentração">◆ ${esc(sc.concentration.spellName)} ×</span>`
        : '';

    const activeCondsHtml = (pc.conditions || []).map(cId => {
        const def = CONDITIONS_5E.find(x => x.id === cId);
        if (!def) return '';
        const tone = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
        return `<span class="cond-pill-tag ${tone} clickable" data-iremove-cond="${idx}:${cId}" title="Clique para remover">${esc(def.name)} ×</span>`;
    }).join('');

    const slotPills = [];
    let hasSpentSlots = false;
    for (let lvl = 1; lvl <= 9; lvl++) {
        const s = sc.slots[lvl];
        if (s && s.max > 0) {
            const rem = Math.max(0, s.max - s.used);
            if (s.used > 0) hasSpentSlots = true;
            const stateCls = rem === 0 ? 'is-empty' : (s.used > 0 ? 'is-spent' : '');
            slotPills.push(`<span class="dm-slot-pill ${stateCls}" data-islot="${idx}:${lvl}" title="Clique esquerdo: gastar | Clique direito: recuperar">${lvl}º: ${rem}/${s.max}</span>`);
        }
    }
    if (profile.casterType === 'multiclass' && profile.pactSlots?.count > 0) {
        const pUsed = sc.pactUsed || 0;
        const pRem = Math.max(0, profile.pactSlots.count - pUsed);
        if (pUsed > 0) hasSpentSlots = true;
        const stateCls = pRem === 0 ? 'is-empty' : (pUsed > 0 ? 'is-spent' : '');
        slotPills.push(`<span class="dm-slot-pill is-pact ${stateCls}" data-ipact="${idx}" title="Clique esquerdo: gastar | Clique direito: recuperar">Pacto ${profile.pactSlots.level}º: ${pRem}/${profile.pactSlots.count}</span>`);
    }
    if (hasSpentSlots) {
        slotPills.push(`<button type="button" class="dm-slot-reset-btn" data-irecover-slots="${idx}" title="Recuperar todos os espaços de magia de ${esc(pc.name)}">↺ Recuperar</button>`);
    }

    return `
        <div class="dm-init-expanded-body" style="border-top:none; padding-top:2px; margin-top:0;">
            <div class="dm-pc-senses">
                <div class="dm-sense-chip" title="Percepção Passiva"><span>PER</span><strong>${passives.per}</strong></div>
                <div class="dm-sense-chip" title="Investigação Passiva"><span>INV</span><strong>${passives.inv}</strong></div>
                <div class="dm-sense-chip" title="Intuição Passiva"><span>INT</span><strong>${passives.ins}</strong></div>
            </div>

            <div class="dm-secret-rolls">
                <span class="label-xs" style="margin-right:2px;">🎲 SECRETO:</span>
                ${secretSkills.map(sk => {
                    const mod = calculateSkillTotal(pc, sk.id, sk.stat, prof);
                    return `<button type="button" class="dm-secret-btn" data-iroll-formula="1d20${fmtMod(mod)}" data-iroll-label="${esc(pc.name)} • ${sk.label} (Mestre)">${sk.label} ${fmtMod(mod)}</button>`;
                }).join('')}
            </div>

            <div class="dm-pc-status-row">
                ${concHtml}
                ${activeCondsHtml}
                <select class="dm-cond-select" data-iadd-cond="${idx}" title="Adicionar condição">
                    <option value="">+ Condição...</option>
                    ${CONDITIONS_5E.filter(c => !(pc.conditions || []).includes(c.id)).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
                </select>
            </div>

            ${slotPills.length > 0 ? `<div class="dm-slots-wrap">${slotPills.join('')}</div>` : ''}
        </div>
    `;
}

function buildExpandedMonsterBodyHtml(mon, entry, idx) {
    const displayName = entry.name || mon.customName || mon.name;
    const dexMod = calcMod(mon.scores?.dex ?? entry.dexMod ?? 0);
    const statKeys = [
        { k: 'str', l: 'FOR' }, { k: 'dex', l: 'DES' }, { k: 'con', l: 'CON' },
        { k: 'int', l: 'INT' }, { k: 'wis', l: 'SAB' }, { k: 'cha', l: 'CAR' }
    ];

    const renderBlockSection = (title, items) => {
        if (!items?.length) return '';
        return `
            <div class="dm-monster-section">
                <div class="section-title">${title}</div>
                ${items.map(it => `<p class="dm-monster-entry"><strong>${esc(it.name)}.</strong> ${linkifyRolls(it.text, displayName, it.name)}</p>`).join('')}
            </div>
        `;
    };

    const condsList = Array.isArray(entry.conditions) ? entry.conditions : (mon.conditions || []);
    const activeCondsHtml = condsList.map(cId => {
        const def = CONDITIONS_5E.find(x => x.id === cId);
        if (!def) return '';
        const tone = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
        return `<span class="cond-pill-tag ${tone} clickable" data-iremove-cond="${idx}:${cId}" title="Clique para remover">${esc(def.name)} ×</span>`;
    }).join('');

    const hasFullSheet = Boolean(mon.scores);

    return `
        <div class="dm-init-expanded-body">
            ${mon.size || mon.type ? `
                <div class="dm-pc-sub">${esc(mon.size || '')} ${esc(mon.type || '')} ${mon.align ? `• ${esc(mon.align)}` : ''} • <strong>ND ${esc(mon.cr ?? '?')}</strong></div>
            ` : ''}

            <div class="dm-monster-quick-bar">
                <button type="button" class="dm-dice-chip is-atk" data-init-roll="${idx}" title="Rolar iniciativa somente no Painel">⚡ Iniciativa ${fmtMod(dexMod)}</button>
                ${mon.speed ? `<span class="label-xs">Desl.: <strong>${esc(mon.speed)}</strong></span>` : ''}
            </div>

            ${hasFullSheet ? `
                <div class="dm-monster-stats">
                    ${statKeys.map(s => {
                        const val = mon.scores?.[s.k] ?? 10;
                        const m = calcMod(val);
                        return `
                            <button type="button" class="dm-stat-btn" data-iroll-formula="1d20${fmtMod(m)}" data-iroll-label="${esc(displayName)} • Teste de ${s.l}">
                                <span class="label-xs">${s.l}</span>
                                <strong>${val}</strong>
                                <span class="dm-stat-mod">${fmtMod(m)}</span>
                            </button>
                        `;
                    }).join('')}
                </div>
            ` : ''}

            ${(mon.saves || mon.skills || mon.vuln || mon.resist || mon.immune || mon.condImmune || mon.senses) ? `
                <div class="dm-monster-meta">
                    ${mon.saves ? `<div><strong>TRs:</strong> ${parseBonusChips(mon.saves, displayName, 'TR')}</div>` : ''}
                    ${mon.skills ? `<div><strong>Perícias:</strong> ${parseBonusChips(mon.skills, displayName, 'Perícia')}</div>` : ''}
                    ${mon.vuln ? `<div><strong>Vulnerabilidades:</strong> ${esc(mon.vuln)}</div>` : ''}
                    ${mon.resist ? `<div><strong>Resistências:</strong> ${esc(mon.resist)}</div>` : ''}
                    ${mon.immune ? `<div><strong>Imunidades (Dano):</strong> ${esc(mon.immune)}</div>` : ''}
                    ${mon.condImmune ? `<div><strong>Imunidades (Condição):</strong> ${esc(mon.condImmune)}</div>` : ''}
                    ${mon.senses ? `<div><strong>Sentidos:</strong> ${esc(mon.senses)}</div>` : ''}
                </div>
            ` : ''}

            <div class="dm-pc-status-row">
                ${activeCondsHtml}
                <select class="dm-cond-select" data-iadd-cond="${idx}" title="Adicionar condição">
                    <option value="">+ Condição...</option>
                    ${CONDITIONS_5E.filter(c => !condsList.includes(c.id)).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
                </select>
            </div>

            ${renderBlockSection('TRAÇOS & MAGIAS', mon.traits)}
            ${renderBlockSection('AÇÕES', mon.actions)}
            ${renderBlockSection('REAÇÕES', mon.reactions)}
            ${renderBlockSection('AÇÕES LENDÁRIAS', mon.legendary)}
        </div>
    `;
}

// ==========================================
// EXPORTS DE ADIÇÃO À FILA
// ==========================================

export function addMonsterInstanceToInitiative(mon) {
    const state = getDmState();
    const init = state.initiative;
    const name = mon.customName || mon.name;

    let entry = init.entries.find(e => e.refId === mon.instanceId);
    if (entry) {
        entry.name = name;
        entry.ac = mon.ac;
        entry.hpCurrent = mon.hpCurrent;
        entry.hpMax = mon.hpMax;
        entry.conditions = Array.isArray(mon.conditions) ? [...mon.conditions] : [];
    } else {
        entry = {
            id: `init_mon_${mon.instanceId}`,
            kind: 'monster',
            refId: mon.instanceId,
            name,
            init: null,
            dexMod: calcMod(mon.scores?.dex),
            ac: mon.ac,
            hpCurrent: mon.hpCurrent,
            hpMax: mon.hpMax,
            conditions: Array.isArray(mon.conditions) ? [...mon.conditions] : []
        };
        init.entries.push(entry);
    }

    saveDmState();
    renderInitiativeTab();

    if (hasInit(entry)) {
        showToast(`⚔️ <strong>${esc(name)}</strong> já está no Combate (iniciativa ${entry.init}).`, 2600);
    } else {
        showToast(`⚔️ <strong>${esc(name)}</strong> entrou no Combate. Digite a iniciativa ou clique em <strong>🎲 ROLAR MONSTROS</strong>.`, 2800);
    }
}

export function addSheetCharacterToInitiative(char, role = 'enemy') {
    if (!char || !char.name) return;
    const state = getDmState();
    const init = state.initiative;
    const refId = `sheet_${char.id || Date.now()}`;
    const ac = calculateAC(char).total;
    const hpMax = getEffectiveMaxHp(char);
    const hpCurrent = Math.max(0, parseInt(char.hpCurrent, 10) || hpMax);
    const dexMod = calcMod(char.scores?.dex);
    const kind = role === 'player' ? 'pc' : (role === 'enemy' ? 'monster' : 'npc');

    let entry = init.entries.find(e => e.refId === refId);
    if (entry) {
        entry.name = char.name;
        entry.ac = ac;
        entry.hpCurrent = hpCurrent;
        entry.hpMax = hpMax;
        entry.dexMod = dexMod;
        entry.kind = kind;
    } else {
        entry = {
            id: `init_${refId}`,
            kind,
            refId,
            name: char.name,
            init: null,
            dexMod,
            ac,
            hpCurrent,
            hpMax
        };
        init.entries.push(entry);
    }

    saveDmState();
    renderInitiativeTab();
    showToast(`⚔️ <strong>${esc(char.name)}</strong> enviado para o Combate (CA ${ac} • PV ${hpCurrent}/${hpMax})!`, 2800);
}

export function initInitiativeModule({ onSync } = {}) {
    onSyncOtherTabs = onSync || null;

    if (!resultListenerBound) {
        resultListenerBound = true;
        window.addEventListener('ts:initiativeResult', (ev) => {
            const { key, total, isExternal, name } = ev.detail || {};
            const state = getDmState();
            const init = state.initiative;
            const n = parseInt(total, 10);
            if (Number.isNaN(n)) return;

            let entry = key ? init.entries.find(e => e.id === key) : null;

            if (!entry && isExternal) {
                const targetName = normKey(name);

                if (targetName && targetName !== 'jogador') {
                    entry = init.entries.find(e => normKey(e.name) === targetName);
                }

                if (!entry && targetName && targetName !== 'jogador') {
                    const pc = (state.party || []).find(p => normKey(p.name) === targetName);
                    if (pc) {
                        entry = {
                            id: `init_pc_${pc.id}`,
                            kind: 'pc',
                            refId: pc.id,
                            name: pc.name,
                            init: null,
                            dexMod: calcMod(pc.scores?.dex),
                            ac: calculateAC(pc).total,
                            hpCurrent: parseInt(pc.hpCurrent, 10) || 0,
                            hpMax: getEffectiveMaxHp(pc)
                        };
                        init.entries.push(entry);
                    }
                }

                if (!entry) {
                    entry = {
                        id: `init_ext_${Date.now()}`,
                        kind: 'pc',
                        refId: null,
                        name: name || 'Jogador',
                        init: null,
                        dexMod: 0,
                        ac: 10,
                        hpCurrent: 10,
                        hpMax: 10
                    };
                    init.entries.push(entry);
                }
            }

            if (!entry) return;
            entry.init = n;
            sortEntries(init);
            saveDmState();
            renderInitiativeTab();

            if (isExternal) {
                showToast(`⚔️ <strong>${esc(entry.name)}</strong> rolou iniciativa: <strong>${n}</strong>!`, 2800);
            }
        });
    }

    renderInitiativeTab();
}

export function renderInitiativeTab() {
    const container = document.getElementById('dm-tab-initiative');
    if (!container) return;

    const state = getDmState();
    const init = state.initiative;
    init.entries.forEach(e => syncEntryStatsFromSource(e, state));
    if (init.turnIndex >= init.entries.length) init.turnIndex = 0;
    const isAtStart = (init.round || 1) <= 1 && (init.turnIndex || 0) <= 0;

    const subtabsHtml = `
        <div class="dm-drawer-seg-tabs dm-combat-subtabs" style="grid-template-columns: 1fr 1fr; margin-bottom: 10px;">
            <button type="button" class="dm-seg-btn ${combatSubtab === 'queue' ? 'active' : ''}" data-combat-sub="queue">⚔️ FILA DE INICIATIVA</button>
            <button type="button" class="dm-seg-btn ${combatSubtab === 'generator' ? 'active' : ''}" data-combat-sub="generator">🎲 GERADOR DE ENCONTROS</button>
        </div>
    `;

    if (combatSubtab === 'generator') {
        container.innerHTML = `${subtabsHtml}<div id="dm-combat-sub-body"></div>`;
        container.querySelectorAll('[data-combat-sub]').forEach(btn => {
            btn.addEventListener('click', () => {
                combatSubtab = btn.dataset.combatSub;
                renderInitiativeTab();
            });
        });
        renderEncountersSubtab(container.querySelector('#dm-combat-sub-body'), {
            onSendToCombat: () => {
                combatSubtab = 'queue';
                renderInitiativeTab();
            }
        });
        return;
    }

    container.innerHTML = `
        ${subtabsHtml}
        <div class="dm-init-toolbar">
            <button type="button" class="btn-small" id="btn-init-pull-party">+ GRUPO</button>
            <button type="button" class="btn-small" id="btn-init-pull-mons">+ MONSTROS</button>
            <button type="button" class="btn-small" id="btn-init-horde" title="Escolher quantas cópias de cada monstro aberto adicionar à fila">+ HORDA</button>
            <button type="button" class="btn-outline" id="btn-init-roll-mons" title="Rolar (somente no Painel) a iniciativa dos monstros que ainda não têm valor">🎲 ROLAR MONSTROS</button>
            <button type="button" class="btn-outline" id="btn-init-add-manual">+ MANUAL</button>
            <button type="button" class="btn-outline" id="btn-init-sort" title="Ordenar e voltar o turno para o primeiro">↕ ORDENAR</button>
            <button type="button" class="btn-del" id="btn-init-clear" title="Limpar combate">🗑</button>
        </div>

        <div class="ddb-box dm-init-round-bar">
            <button type="button" class="btn-outline" id="btn-init-prev" ${isAtStart ? 'disabled' : ''}>◀ ANTERIOR</button>
            <div class="dm-round-display">
                <span class="label-xs">RODADA</span>
                <strong>${init.round}</strong>
            </div>
            <button type="button" class="btn-small" id="btn-init-next">PRÓXIMO ▶</button>
        </div>

        ${init.entries.length > 0
            ? '<p class="wiz-hint">O combatente do <strong>turno atual</strong> expande automaticamente. Use <strong>▼ / ▲</strong> para abrir ou recolher qualquer ficha.</p>'
            : ''}

        <div class="dm-init-list">
            ${init.entries.length === 0
                ? '<p class="empty-msg">Nenhum combatente na fila.<br>Use <strong>+ GRUPO</strong>, <strong>+ MONSTROS</strong> ou <strong>+ HORDA</strong> acima para montar o combate.</p>'
                : init.entries.map((e, idx) => {
                    const isTurn = idx === init.turnIndex;
                    const isExpanded = manualExpandOverrides.has(e.id)
                        ? manualExpandOverrides.get(e.id)
                        : isTurn;

                    const curHp = Math.max(0, parseInt(e.hpCurrent, 10) || 0);
                    const maxHp = Math.max(0, parseInt(e.hpMax, 10) || 0);
                    const hpPct = maxHp > 0 ? Math.min(100, Math.round((curHp / maxHp) * 100)) : 0;
                    const hpTone = hpPct <= 25 ? 'is-low' : (hpPct <= 55 ? 'is-mid' : '');
                    const dead = curHp <= 0;
                    const badge = e.kind === 'pc' ? 'PC' : (e.kind === 'monster' ? 'MON' : 'NPC');
                    const emptyStyle = hasInit(e) ? '' : 'border-color:#ef4444;';
                    const tempHp = Math.max(0, parseInt(e.hpTemp, 10) || 0);
                    const tempHtml = tempHp > 0
                        ? ` <span class="dm-hp-temp-tag clickable" data-iclear-temp="${idx}" title="Clique para zerar PV Temporário">+${tempHp} TEMP ×</span>`
                        : '';

                    const pc = (e.kind === 'pc' && e.refId)
                        ? (state.party || []).find(p => p.id === e.refId)
                        : null;
                    const mon = (e.kind === 'monster')
                        ? (findMonsterInstance(state, e.refId) || e.monsterData || null)
                        : null;

                    const initInputHtml = `
                        <input type="text" inputmode="numeric" class="dm-init-val" data-init-idx="${idx}"
                            value="${hasInit(e) ? esc(e.init) : ''}" placeholder="—" style="${emptyStyle}"
                            title="Iniciativa: digite o valor e aperte Enter">
                    `;

                    // Versão EXPANDIDA de PC: idêntica ao card do Grupo + campo de iniciativa
                    if (isExpanded && pc) {
                        ensureClassesState(pc);
                        const acInfo = calculateAC(pc);
                        const combatHpBlock = buildCombatHpBlockHtml({
                            ac: acInfo.total,
                            acTitle: acInfo.breakdown,
                            curHp,
                            maxHp: getEffectiveMaxHp(pc),
                            tempHp,
                            idx,
                            showTemp: true
                        });
                        const pcBodyHtml = buildExpandedPcBodyHtml(pc, idx);

                        return `
                            <div class="ddb-box dm-init-row dm-pc-card ${isTurn ? 'is-active-turn' : ''} is-expanded ${dead ? 'is-down' : ''}">
                                <div class="dm-init-top">
                                    ${initInputHtml}
                                    <div class="dm-pc-avatar">${getAvatarHtml(pc.charClass)}</div>
                                    <div class="dm-pc-identity">
                                        <div class="dm-init-name-line">
                                            ${isTurn ? '<span class="dm-turn-arrow">▶</span>' : ''}
                                            <span class="dm-init-badge is-pc">PC</span>
                                            <span class="dm-pc-name">${esc(pc.name)}</span>
                                            ${isTurn ? '<span class="dm-turn-pill">TURNO ATUAL</span>' : ''}
                                        </div>
                                        <div class="dm-pc-sub">${esc(pc.race || '')}${pc.race ? ' • ' : ''}${esc(formatClassesSummary(pc))}</div>
                                    </div>
                                    <div class="dm-pc-top-btns">
                                        <button type="button" class="dm-insp-btn ${pc.inspiration ? 'active' : ''}" data-iinsp="${idx}" title="Alternar Inspiração Heroica">${pc.inspiration ? '✦' : '○'}</button>
                                        <button type="button" class="btn-outline dm-init-expand-btn" data-init-expand="${idx}" title="Recolher detalhes">▲</button>
                                        <button type="button" class="btn-del" data-init-del="${idx}" title="Remover">×</button>
                                    </div>
                                </div>
                                ${combatHpBlock}
                                ${pcBodyHtml}
                            </div>
                        `;
                    }

                    // Versão EXPANDIDA de Monstro / NPC / Manual (também com caixa de CA + barra de PV)
                    if (isExpanded) {
                        const combatHpBlock = buildCombatHpBlockHtml({
                            ac: e.ac,
                            curHp,
                            maxHp,
                            tempHp,
                            idx,
                            showTemp: e.kind === 'pc'
                        });

                        let expandedBodyHtml = '';
                        if (mon) {
                            expandedBodyHtml = buildExpandedMonsterBodyHtml(mon, e, idx);
                        } else {
                            const condsList = e.conditions || [];
                            const manualCondsHtml = condsList.map(cId => {
                                const def = CONDITIONS_5E.find(x => x.id === cId);
                                if (!def) return '';
                                const tone = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
                                return `<span class="cond-pill-tag ${tone} clickable" data-iremove-cond="${idx}:${cId}">${esc(def.name)} ×</span>`;
                            }).join('');
                            expandedBodyHtml = `
                                <div class="dm-init-expanded-body">
                                    <div class="dm-pc-status-row">
                                        ${manualCondsHtml}
                                        <select class="dm-cond-select" data-iadd-cond="${idx}">
                                            <option value="">+ Condição...</option>
                                            ${CONDITIONS_5E.filter(c => !condsList.includes(c.id)).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
                                        </select>
                                    </div>
                                </div>
                            `;
                        }

                        return `
                            <div class="ddb-box dm-init-row ${isTurn ? 'is-active-turn' : ''} is-expanded ${dead ? 'is-down' : ''}">
                                <div class="dm-init-top">
                                    ${initInputHtml}
                                    <div class="dm-init-info">
                                        <div class="dm-init-name-line">
                                            ${isTurn ? '<span class="dm-turn-arrow">▶</span>' : ''}
                                            <span class="dm-init-badge is-${e.kind}">${badge}</span>
                                            <strong>${esc(e.name)}</strong>
                                            ${isTurn ? '<span class="dm-turn-pill">TURNO ATUAL</span>' : ''}
                                        </div>
                                    </div>
                                    <button type="button" class="btn-outline dm-init-expand-btn" data-init-expand="${idx}" title="Recolher detalhes">▲</button>
                                    ${e.kind !== 'pc'
                                        ? `<button type="button" class="btn-small" data-init-roll="${idx}" title="Rolar iniciativa no Painel (1d20 ${fmtMod(e.dexMod || 0)})">🎲</button>`
                                        : ''}
                                    <button type="button" class="btn-del" data-init-del="${idx}" title="Remover">×</button>
                                </div>
                                ${combatHpBlock}
                                ${expandedBodyHtml}
                            </div>
                        `;
                    }

                    // Versão RECOLHIDA (com barra de vida compacta)
                    const condsHtml = (e.conditions || []).map(cId => {
                        const def = CONDITIONS_5E.find(x => x.id === cId);
                        if (!def) return '';
                        const tone = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
                        return `<span class="cond-pill-tag ${tone}">${esc(def.name)}</span>`;
                    }).filter(Boolean).join('');

                    return `
                        <div class="ddb-box dm-init-row ${isTurn ? 'is-active-turn' : ''} ${dead ? 'is-down' : ''}">
                            <div class="dm-init-top">
                                ${initInputHtml}
                                <div class="dm-init-info">
                                    <div class="dm-init-name-line">
                                        ${isTurn ? '<span class="dm-turn-arrow">▶</span>' : ''}
                                        <span class="dm-init-badge is-${e.kind}">${badge}</span>
                                        <strong>${esc(e.name)}</strong>
                                        ${isTurn ? '<span class="dm-turn-pill">TURNO ATUAL</span>' : ''}
                                    </div>
                                    <div class="label-xs">CA ${e.ac} • PV <strong>${curHp}/${maxHp}</strong>${tempHtml}</div>
                                    <div class="dm-hp-bar-track" style="margin-top:4px;">
                                        <div class="dm-hp-bar-fill ${hpTone}" style="width:${hpPct}%"></div>
                                    </div>
                                    ${condsHtml ? `<div class="dm-pc-status-row" style="margin-top:4px;">${condsHtml}</div>` : ''}
                                </div>
                                <button type="button" class="btn-outline dm-init-expand-btn" data-init-expand="${idx}"
                                    title="Expandir detalhes completos">▼</button>
                                ${e.kind !== 'pc'
                                    ? `<button type="button" class="btn-small" data-init-roll="${idx}" title="Rolar iniciativa no Painel (1d20 ${fmtMod(e.dexMod || 0)})">🎲</button>`
                                    : ''}
                                <button type="button" class="btn-del" data-init-del="${idx}" title="Remover">×</button>
                            </div>

                            <div class="dm-hp-controls">
                                <button type="button" class="btn-damage" data-ihp-dmg="${idx}">DANO</button>
                                <input type="number" class="dm-hp-delta" data-ihp-input="${idx}" min="1" placeholder="0">
                                <button type="button" class="btn-heal" data-ihp-heal="${idx}">CURAR</button>
                                ${e.kind === 'pc'
                                    ? `<button type="button" class="btn-temp-hp" data-ihp-temp="${idx}" title="Adicionar PV Temporário (5e: mantém o maior valor)">+TEMP</button>`
                                    : ''}
                            </div>
                        </div>
                    `;
                }).join('')
            }
        </div>
    `;

    container.querySelectorAll('[data-combat-sub]').forEach(btn => {
        btn.addEventListener('click', () => {
            combatSubtab = btn.dataset.combatSub;
            renderInitiativeTab();
        });
    });

    // Expandir / recolher manualmente um combatente
    container.querySelectorAll('[data-init-expand]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.initExpand, 10);
            const entry = init.entries[idx];
            if (!entry) return;
            const isTurn = idx === init.turnIndex;
            const cur = manualExpandOverrides.has(entry.id) ? manualExpandOverrides.get(entry.id) : isTurn;
            manualExpandOverrides.set(entry.id, !cur);
            renderInitiativeTab();
        });
    });

    // Alternar Inspiração Heroica do PC
    container.querySelectorAll('[data-iinsp]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.iinsp, 10);
            const entry = init.entries[idx];
            const pc = entry?.refId ? (state.party || []).find(p => p.id === entry.refId) : null;
            if (!pc) return;
            pc.inspiration = !pc.inspiration;
            saveDmState();
            renderInitiativeTab();
            if (onSyncOtherTabs) onSyncOtherTabs();
        });
    });

    // Puxar jogadores do Grupo
    container.querySelector('#btn-init-pull-party').addEventListener('click', () => {
        let added = 0;
        (state.party || []).forEach(pc => {
            if (init.entries.some(e => e.refId === pc.id)) return;
            init.entries.push({
                id: `init_pc_${pc.id}`,
                kind: 'pc',
                refId: pc.id,
                name: pc.name,
                init: null,
                dexMod: calcMod(pc.scores?.dex),
                ac: calculateAC(pc).total,
                hpCurrent: parseInt(pc.hpCurrent, 10) || 0,
                hpMax: getEffectiveMaxHp(pc)
            });
            added++;
        });
        if (added > 0) {
            saveDmState();
            renderInitiativeTab();
            showToast(`🛡️ <strong>${added}</strong> jogador(es) adicionado(s). Digite a iniciativa de cada um.`, 2800);
        }
    });

    // Puxar monstros das abas (1 de cada)
    container.querySelector('#btn-init-pull-mons').addEventListener('click', () => {
        let added = 0;
        (state.monsterTabs || []).forEach((mon) => {
            if (!mon || init.entries.some(e => e.refId === mon.instanceId)) return;
            init.entries.push({
                id: `init_mon_${mon.instanceId}`,
                kind: 'monster',
                refId: mon.instanceId,
                name: mon.customName || mon.name,
                init: null,
                dexMod: calcMod(mon.scores?.dex),
                ac: mon.ac,
                hpCurrent: mon.hpCurrent,
                hpMax: mon.hpMax,
                conditions: Array.isArray(mon.conditions) ? [...mon.conditions] : []
            });
            added++;
        });
        if (added > 0) {
            saveDmState();
            renderInitiativeTab();
            showToast(`🐉 <strong>${added}</strong> monstro(s) adicionado(s). Digite ou clique em <strong>🎲 ROLAR MONSTROS</strong>.`, 2800);
        }
    });

    // Abrir popup de Horda
    container.querySelector('#btn-init-horde').addEventListener('click', () => {
        openHordeModal(state);
    });

    // Rolar (localmente no Painel) só os inimigos que ainda NÃO têm iniciativa
    container.querySelector('#btn-init-roll-mons').addEventListener('click', () => {
        const targets = init.entries.filter(e => e.kind !== 'pc' && !hasInit(e));
        if (targets.length === 0) {
            showToast('Todos os inimigos já têm iniciativa. Use o 🎲 da linha para rolar novamente.', 3000);
            return;
        }

        const results = [];
        targets.forEach(entry => {
            const die = Math.floor(Math.random() * 20) + 1;
            const mod = parseInt(entry.dexMod, 10) || 0;
            entry.init = die + mod;
            results.push(`${esc(entry.name)} (<strong>${entry.init}</strong>)`);
        });

        sortEntries(init);
        saveDmState();
        renderInitiativeTab();

        const preview = results.length > 6
            ? `${results.slice(0, 6).join(', ')} e +${results.length - 6} outro(s)`
            : results.join(', ');
        showToast(`🔒 <strong>Iniciativa (Painel):</strong> ${preview}`, 4000);
    });

    // Adicionar combatente manual
    container.querySelector('#btn-init-add-manual').addEventListener('click', () => {
        init.entries.push({
            id: `init_man_${Date.now()}`,
            kind: 'manual',
            refId: null,
            name: `Combatente ${init.entries.length + 1}`,
            init: null,
            dexMod: 0,
            ac: 12,
            hpCurrent: 20,
            hpMax: 20
        });
        saveDmState();
        renderInitiativeTab();
    });

    // Ordenar
    container.querySelector('#btn-init-sort').addEventListener('click', () => {
        sortEntries(init);
        init.turnIndex = 0;
        manualExpandOverrides.clear();
        saveDmState();
        renderInitiativeTab();
    });

    // Limpar
    container.querySelector('#btn-init-clear').addEventListener('click', () => {
        init.entries = [];
        init.round = 1;
        init.turnIndex = 0;
        manualExpandOverrides.clear();
        saveDmState(true);
        renderInitiativeTab();
    });

    // Controles de Turno / Rodada (limpa override manual dos envolvidos para acompanhar o turno)
    container.querySelector('#btn-init-next').addEventListener('click', () => {
        if (init.entries.length === 0) return;
        const prevEntry = init.entries[init.turnIndex];
        if (prevEntry) manualExpandOverrides.delete(prevEntry.id);

        init.turnIndex++;
        if (init.turnIndex >= init.entries.length) {
            init.turnIndex = 0;
            init.round++;
        }
        const nextEntry = init.entries[init.turnIndex];
        if (nextEntry) manualExpandOverrides.delete(nextEntry.id);

        saveDmState();
        renderInitiativeTab();
    });

    container.querySelector('#btn-init-prev').addEventListener('click', () => {
        try {
            if (init.entries.length === 0) return;
            const atStart = (init.round || 1) <= 1 && (init.turnIndex || 0) <= 0;
            if (atStart) return;

            const prevEntry = init.entries[init.turnIndex];
            if (prevEntry) manualExpandOverrides.delete(prevEntry.id);

            init.turnIndex--;
            if (init.turnIndex < 0) {
                init.turnIndex = init.entries.length - 1;
                init.round = Math.max(1, init.round - 1);
            }
            const nextEntry = init.entries[init.turnIndex];
            if (nextEntry) manualExpandOverrides.delete(nextEntry.id);

            saveDmState();
            renderInitiativeTab();
        } catch (err) {
            console.error('[INIT PREV ERROR]', err);
        }
    });

    // Campo de iniciativa
    container.querySelectorAll('[data-init-idx]').forEach(inp => {
        inp.addEventListener('focus', () => inp.select());
        inp.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter') inp.blur();
        });
        inp.addEventListener('change', () => {
            const idx = parseInt(inp.dataset.initIdx, 10);
            const entry = init.entries[idx];
            if (!entry) return;
            const raw = inp.value.trim();
            const n = parseInt(raw, 10);
            entry.init = (raw === '' || Number.isNaN(n)) ? null : n;
            sortEntries(init);
            saveDmState();
            renderInitiativeTab();
        });
    });

    // Botão 🎲 da linha (rola localmente no Painel)
    container.querySelectorAll('[data-init-roll]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.initRoll, 10);
            if (init.entries[idx]) rollInitiativeFor(init.entries[idx]);
        });
    });

    container.querySelectorAll('[data-init-del]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.initDel, 10);
            const removed = init.entries[idx];
            if (removed) manualExpandOverrides.delete(removed.id);
            init.entries.splice(idx, 1);
            if (init.turnIndex >= init.entries.length) init.turnIndex = 0;
            saveDmState();
            renderInitiativeTab();
        });
    });

    // Dano / Cura / +Temp sincronizado
    container.querySelectorAll('[data-ihp-dmg]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.ihpDmg, 10);
            const inp = container.querySelector(`[data-ihp-input="${idx}"]`);
            applyHpDelta(init.entries[idx], inp?.value, false, state, false);
        });
    });

    container.querySelectorAll('[data-ihp-heal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.ihpHeal, 10);
            const inp = container.querySelector(`[data-ihp-input="${idx}"]`);
            applyHpDelta(init.entries[idx], inp?.value, true, state, false);
        });
    });

    container.querySelectorAll('[data-ihp-temp]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.ihpTemp, 10);
            const inp = container.querySelector(`[data-ihp-input="${idx}"]`);
            applyHpDelta(init.entries[idx], inp?.value, false, state, true);
        });
    });

    container.querySelectorAll('[data-iclear-temp]').forEach(tag => {
        tag.addEventListener('click', () => {
            const idx = parseInt(tag.dataset.iclearTemp, 10);
            const entry = init.entries[idx];
            if (!entry || entry.kind !== 'pc' || !entry.refId) return;
            const pc = (state.party || []).find(p => p.id === entry.refId);
            if (pc) pc.hpTemp = 0;
            entry.hpTemp = 0;
            saveDmState();
            renderInitiativeTab();
            if (onSyncOtherTabs) onSyncOtherTabs();
        });
    });

    // Adicionar condição (PC, Monstro, Horda ou Manual)
    container.querySelectorAll('[data-iadd-cond]').forEach(sel => {
        sel.addEventListener('change', (e) => {
            const condId = e.target.value;
            if (!condId) return;
            const idx = parseInt(sel.dataset.iaddCond, 10);
            const entry = init.entries[idx];
            if (!entry) return;

            if (entry.kind === 'pc' && entry.refId) {
                const pc = (state.party || []).find(p => p.id === entry.refId);
                if (pc) {
                    if (!Array.isArray(pc.conditions)) pc.conditions = [];
                    if (!pc.conditions.includes(condId)) pc.conditions.push(condId);
                }
            } else if (entry.kind === 'monster') {
                const mon = findMonsterInstance(state, entry.refId);
                if (mon) {
                    if (!Array.isArray(mon.conditions)) mon.conditions = [];
                    if (!mon.conditions.includes(condId)) mon.conditions.push(condId);
                }
            }
            if (!Array.isArray(entry.conditions)) entry.conditions = [];
            if (!entry.conditions.includes(condId)) entry.conditions.push(condId);
            if (entry.monsterData) entry.monsterData.conditions = [...entry.conditions];

            saveDmState();
            renderInitiativeTab();
            if (onSyncOtherTabs) onSyncOtherTabs();
        });
    });

    // Remover condição
    container.querySelectorAll('[data-iremove-cond]').forEach(tag => {
        tag.addEventListener('click', () => {
            const [idxStr, condId] = tag.dataset.iremoveCond.split(':');
            const idx = parseInt(idxStr, 10);
            const entry = init.entries[idx];
            if (!entry) return;

            if (entry.kind === 'pc' && entry.refId) {
                const pc = (state.party || []).find(p => p.id === entry.refId);
                if (pc) pc.conditions = (pc.conditions || []).filter(id => id !== condId);
            } else if (entry.kind === 'monster') {
                const mon = findMonsterInstance(state, entry.refId);
                if (mon) mon.conditions = (mon.conditions || []).filter(id => id !== condId);
            }
            entry.conditions = (entry.conditions || []).filter(id => id !== condId);
            if (entry.monsterData) entry.monsterData.conditions = [...entry.conditions];

            saveDmState();
            renderInitiativeTab();
            if (onSyncOtherTabs) onSyncOtherTabs();
        });
    });

    // Encerrar concentração do PC
    container.querySelectorAll('[data-iclear-conc]').forEach(tag => {
        tag.addEventListener('click', () => {
            const idx = parseInt(tag.dataset.iclearConc, 10);
            const entry = init.entries[idx];
            const pc = entry?.refId ? (state.party || []).find(p => p.id === entry.refId) : null;
            if (pc?.spellcasting) {
                pc.spellcasting.concentration = null;
                saveDmState();
                renderInitiativeTab();
                if (onSyncOtherTabs) onSyncOtherTabs();
            }
        });
    });

    // Espaços de Magia do PC (esquerdo gasta / direito recupera)
    container.querySelectorAll('[data-islot]').forEach(pill => {
        const [idxStr, lvlStr] = pill.dataset.islot.split(':');
        const idx = parseInt(idxStr, 10);
        const lvl = parseInt(lvlStr, 10);
        pill.addEventListener('click', () => {
            const pc = (state.party || []).find(p => p.id === init.entries[idx]?.refId);
            if (!pc) return;
            const { sc, profile } = ensurePcSpellSlotsLocal(pc);
            const s = sc.slots?.[lvl];
            if (s && s.used < s.max) {
                s.used++;
                if (profile.casterType === 'pact' && profile.pactSlots?.level === lvl) sc.pactUsed = s.used;
                saveDmState();
                renderInitiativeTab();
                if (onSyncOtherTabs) onSyncOtherTabs();
            }
        });
        pill.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            const pc = (state.party || []).find(p => p.id === init.entries[idx]?.refId);
            if (!pc) return;
            const { sc, profile } = ensurePcSpellSlotsLocal(pc);
            const s = sc.slots?.[lvl];
            if (s && s.used > 0) {
                s.used--;
                if (profile.casterType === 'pact' && profile.pactSlots?.level === lvl) sc.pactUsed = s.used;
                saveDmState();
                renderInitiativeTab();
                if (onSyncOtherTabs) onSyncOtherTabs();
            }
        });
    });

    // Espaços de Pacto do PC
    container.querySelectorAll('[data-ipact]').forEach(pill => {
        const idx = parseInt(pill.dataset.ipact, 10);
        pill.addEventListener('click', () => {
            const pc = (state.party || []).find(p => p.id === init.entries[idx]?.refId);
            if (!pc) return;
            const { sc, profile } = ensurePcSpellSlotsLocal(pc);
            if (profile.pactSlots && (sc.pactUsed || 0) < profile.pactSlots.count) {
                sc.pactUsed = (sc.pactUsed || 0) + 1;
                saveDmState();
                renderInitiativeTab();
                if (onSyncOtherTabs) onSyncOtherTabs();
            }
        });
        pill.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            const pc = (state.party || []).find(p => p.id === init.entries[idx]?.refId);
            if (!pc) return;
            const { sc } = ensurePcSpellSlotsLocal(pc);
            if ((sc.pactUsed || 0) > 0) {
                sc.pactUsed--;
                saveDmState();
                renderInitiativeTab();
                if (onSyncOtherTabs) onSyncOtherTabs();
            }
        });
    });

    // Recuperar todos os espaços de magia do PC
    container.querySelectorAll('[data-irecover-slots]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.irecoverSlots, 10);
            const pc = (state.party || []).find(p => p.id === init.entries[idx]?.refId);
            if (!pc) return;
            const { sc } = ensurePcSpellSlotsLocal(pc);
            for (let lvl = 1; lvl <= 9; lvl++) {
                if (sc.slots[lvl]) sc.slots[lvl].used = 0;
            }
            sc.pactUsed = 0;
            saveDmState();
            renderInitiativeTab();
            if (onSyncOtherTabs) onSyncOtherTabs();
            showToast(`🔮 Espaços de magia de <strong>${esc(pc.name)}</strong> recuperados!`, 2600);
        });
    });

    // Rolagens secretas (PC) e rolagens de atributos/ataques/dano (Monstro) — todas discretas no Painel
    container.querySelectorAll('[data-iroll-formula]').forEach(btn => {
        btn.addEventListener('click', () => {
            rollDice(btn.dataset.irollLabel, btn.dataset.irollFormula);
        });
    });
    container.querySelectorAll('[data-roll-formula]').forEach(btn => {
        btn.addEventListener('click', () => {
            rollDice(btn.dataset.rollLabel, btn.dataset.rollFormula);
        });
    });
}