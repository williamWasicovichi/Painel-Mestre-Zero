import { rollDice, showToast } from './talespire.js';
import { getDmState, saveDmState } from './storage.js';
import {
    calculateAC,
    calculatePassives,
    calculateSkillTotal,
    calcProfBonus,
    getTotalLevel,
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
    for (let lvl = 1; lvl <= 9; lvl++) {
        const s = sc.slots[lvl];
        if (s && s.max > 0) {
            const rem = Math.max(0, s.max - s.used);
            slotPills.push(`<span class="dm-slot-pill ${rem === 0 ? 'is-empty' : ''}" data-islot="${idx}:${lvl}" title="Clique esquerdo: gastar | Clique direito: recuperar">${lvl}º: ${rem}/${s.max}</span>`);
        }
    }
    if (profile.casterType === 'multiclass' && profile.pactSlots?.count > 0) {
        const pRem = Math.max(0, profile.pactSlots.count - (sc.pactUsed || 0));
        slotPills.push(`<span class="dm-slot-pill is-pact ${pRem === 0 ? 'is-empty' : ''}" data-ipact="${idx}" title="Clique esquerdo: gastar | Clique direito: recuperar">Pacto ${profile.pactSlots.level}º: ${pRem}/${profile.pactSlots.count}</span>`);
    }

    return `
        <div class="dm-init-expanded-body">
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
    const displayName = mon.customName || mon.name || entry.name;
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

    const condsList = mon.conditions || entry.conditions || [];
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
                <button type="button" class="dm-dice-chip is-atk" data-iroll-formula="1d20${fmtMod(dexMod)}" data-iroll-label="${esc(displayName)} • Iniciativa">⚡ Iniciativa ${fmtMod(dexMod)}</button>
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
        rollInitiativeFor(entry);
        showToast(`⚔️ <strong>${esc(name)}</strong> entrou no Combate — rolando iniciativa...`, 2600);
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
                const norm = (s = '') => String(s)
                    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
                const targetName = norm(name);

                if (targetName && targetName !== 'jogador') {
                    entry = init.entries.find(e => norm(e.name) === targetName);
                }

                if (!entry && targetName && targetName !== 'jogador') {
                    const pc = (state.party || []).find(p => norm(p.name) === targetName);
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
            <button type="button" class="btn-outline" id="btn-init-roll-mons" title="Rolar a iniciativa dos monstros que ainda não têm valor">🎲 ROLAR MONSTROS</button>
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
                ? '<p class="empty-msg">Nenhum combatente na fila.<br>Use <strong>+ GRUPO</strong> e <strong>+ MONSTROS</strong> acima para montar o combate.</p>'
                : init.entries.map((e, idx) => {
                    const isTurn = idx === init.turnIndex;
                    const isExpanded = manualExpandOverrides.has(e.id)
                        ? manualExpandOverrides.get(e.id)
                        : isTurn;

                    const dead = (e.hpCurrent || 0) <= 0;
                    const badge = e.kind === 'pc' ? 'PC' : (e.kind === 'monster' ? 'MON' : 'NPC');
                    const emptyStyle = hasInit(e) ? '' : 'border-color:#ef4444;';
                    const tempHp = Math.max(0, parseInt(e.hpTemp, 10) || 0);
                    const tempHtml = tempHp > 0
                        ? ` <span class="dm-hp-temp-tag clickable" data-iclear-temp="${idx}" title="Clique para zerar PV Temporário">+${tempHp} TEMP ×</span>`
                        : '';

                    // No modo minimizado mostra as pílulas de condição no cabeçalho
                    const condsHtml = !isExpanded ? (e.conditions || []).map(cId => {
                        const def = CONDITIONS_5E.find(x => x.id === cId);
                        if (!def) return '';
                        const tone = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
                        return `<span class="cond-pill-tag ${tone}">${esc(def.name)}</span>`;
                    }).filter(Boolean).join('') : '';

                    const pc = (e.kind === 'pc' && e.refId)
                        ? (state.party || []).find(p => p.id === e.refId)
                        : null;
                    const mon = (e.kind === 'monster')
                        ? (findMonsterInstance(state, e.refId) || e.monsterData || null)
                        : null;

                    let expandedBodyHtml = '';
                    if (isExpanded) {
                        if (pc) {
                            expandedBodyHtml = buildExpandedPcBodyHtml(pc, idx);
                        } else if (mon) {
                            expandedBodyHtml = buildExpandedMonsterBodyHtml(mon, e, idx);
                        } else {
                            // Combatente manual ou avulso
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
                    }

                    return `
                        <div class="ddb-box dm-init-row ${isTurn ? 'is-active-turn' : ''} ${isExpanded ? 'is-expanded' : ''} ${dead ? 'is-down' : ''}">
                            <div class="dm-init-top">
                                <input type="text" inputmode="numeric" class="dm-init-val" data-init-idx="${idx}"
                                    value="${hasInit(e) ? esc(e.init) : ''}" placeholder="—" style="${emptyStyle}"
                                    title="Iniciativa: digite o valor e aperte Enter">
                                <div class="dm-init-info">
                                    <div class="dm-init-name-line">
                                        ${isTurn ? '<span class="dm-turn-arrow">▶</span>' : ''}
                                        <span class="dm-init-badge is-${e.kind}">${badge}</span>
                                        <strong>${esc(e.name)}</strong>
                                        ${isTurn ? '<span class="dm-turn-pill">TURNO ATUAL</span>' : ''}
                                    </div>
                                    <div class="label-xs">CA ${e.ac} • PV <strong>${e.hpCurrent}/${e.hpMax}</strong>${tempHtml}</div>
                                    ${condsHtml ? `<div class="dm-pc-status-row" style="margin-top:4px;">${condsHtml}</div>` : ''}
                                </div>
                                <button type="button" class="btn-outline dm-init-expand-btn" data-init-expand="${idx}"
                                    title="${isExpanded ? 'Recolher detalhes' : 'Expandir detalhes completos'}">${isExpanded ? '▲' : '▼'}</button>
                                ${e.kind !== 'pc'
                                    ? `<button type="button" class="btn-small" data-init-roll="${idx}" title="Rolar iniciativa (1d20 ${fmtMod(e.dexMod || 0)})">🎲</button>`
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

                            ${expandedBodyHtml}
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

    // Puxar monstros das abas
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
            showToast(`🐉 <strong>${added}</strong> monstro(s) adicionado(s). Digite ou role a iniciativa.`, 2800);
        }
    });

    // Rolar só os inimigos que ainda não têm iniciativa
    container.querySelector('#btn-init-roll-mons').addEventListener('click', () => {
        const targets = init.entries.filter(e => e.kind !== 'pc' && !hasInit(e));
        if (targets.length === 0) {
            showToast('Todos os inimigos já têm iniciativa. Use o 🎲 da linha para rolar de novo.', 3000);
            return;
        }
        targets.forEach(rollInitiativeFor);
        showToast(`🎲 Rolando a iniciativa de <strong>${targets.length}</strong> inimigo(s)...`, 2400);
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
        const isAtStart = (init.round || 1) <= 1 && (init.turnIndex || 0) <= 0;
        if (isAtStart) return;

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

    // Botão 🎲 da linha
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

    // Adicionar condição (PC, Monstro ou Manual)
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
            const s = pc?.spellcasting?.slots?.[lvl];
            if (s && s.used < s.max) {
                s.used++;
                saveDmState();
                renderInitiativeTab();
                if (onSyncOtherTabs) onSyncOtherTabs();
            }
        });
        pill.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            const pc = (state.party || []).find(p => p.id === init.entries[idx]?.refId);
            const s = pc?.spellcasting?.slots?.[lvl];
            if (s && s.used > 0) {
                s.used--;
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

    // Rolagens secretas (PC) e rolagens de atributos/ataques/dano (Monstro)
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