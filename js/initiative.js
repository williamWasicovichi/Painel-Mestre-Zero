import { rollDice, showToast } from './talespire.js';
import { getDmState, saveDmState } from './storage.js';
import { calculateAC, getEffectiveMaxHp, fmtMod, CONDITIONS_5E } from './engine.js';
import { renderEncountersSubtab } from './encounters.js';

let combatSubtab = 'queue'; // 'queue' | 'generator'
let onSyncOtherTabs = null;
let resultListenerBound = false;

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

// Procura o monstro pela instância (e não pelo índice da aba, que muda quando uma aba é fechada)
function findMonsterInstance(state, refId) {
    if (!refId) return null;
    return (state.monsterTabs || []).find(m => m && m.instanceId === refId) || null;
}

function hasInit(entry) {
    return entry.init !== null && entry.init !== undefined && entry.init !== '' && !Number.isNaN(Number(entry.init));
}

// Ordena do maior para o menor (quem ainda não tem valor vai para o fim)
// e mantém a seta de turno no mesmo combatente.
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

// Rola no TaleSpire; o resultado volta pelo evento 'ts:initiativeResult' e preenche o campo.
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
        }
    }
}

function applyHpDelta(entry, delta, isHeal, state) {
    const val = Math.abs(parseInt(delta, 10) || 0);
    if (val <= 0) return;

    if (entry.kind === 'pc' && entry.refId) {
        const pc = (state.party || []).find(p => p.id === entry.refId);
        if (pc) {
            const max = getEffectiveMaxHp(pc);
            if (isHeal) {
                pc.hpCurrent = Math.min(max, (pc.hpCurrent || 0) + val);
            } else {
                let rem = val;
                if ((pc.hpTemp || 0) > 0) {
                    const abs = Math.min(pc.hpTemp, rem);
                    pc.hpTemp -= abs;
                    rem -= abs;
                }
                pc.hpCurrent = Math.max(0, (pc.hpCurrent || 0) - rem);
            }
            entry.hpCurrent = pc.hpCurrent;
            entry.hpMax = max;
            entry.hpTemp = pc.hpTemp || 0;
        }
    } else if (entry.kind === 'monster') {
        const mon = findMonsterInstance(state, entry.refId);
        if (mon) {
            mon.hpCurrent = isHeal
                ? Math.min(mon.hpMax, mon.hpCurrent + val)
                : Math.max(0, mon.hpCurrent - val);
            entry.hpCurrent = mon.hpCurrent;
            entry.hpMax = mon.hpMax;
        }
    } else {
        entry.hpCurrent = isHeal
            ? Math.min(entry.hpMax || 999, (entry.hpCurrent || 0) + val)
            : Math.max(0, (entry.hpCurrent || 0) - val);
    }

    saveDmState();
    renderInitiativeTab();
    if (onSyncOtherTabs) onSyncOtherTabs();
}

// Chamado pelo botão "⚔️ INIC." da ficha do monstro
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
            hpMax: mon.hpMax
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

    // Resultado do dado rolado no TaleSpire -> preenche o campo e reordena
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

                // 1) Procura na fila de combate atual pelo nome
                if (targetName && targetName !== 'jogador') {
                    entry = init.entries.find(e => norm(e.name) === targetName);
                }

                // 2) Se não está na fila, procura no Grupo (state.party) e adiciona automaticamente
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

                // 3) Fallback: se não encontrou pelo nome, adiciona como PC avulso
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
        });;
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
            <button type="button" class="btn-outline" id="btn-init-prev">◀ ANTERIOR</button>
            <div class="dm-round-display">
                <span class="label-xs">RODADA</span>
                <strong>${init.round}</strong>
            </div>
            <button type="button" class="btn-small" id="btn-init-next">PRÓXIMO ▶</button>
        </div>

        ${init.entries.length > 0
            ? '<p class="wiz-hint">Digite a iniciativa de cada um e aperte <strong>Enter</strong>: a ordem se ajusta sozinha. Monstros têm o botão 🎲 para rolar.</p>'
            : ''}

        <div class="dm-init-list">
            ${init.entries.length === 0
                ? '<p class="empty-msg">Nenhum combatente na fila.<br>Use <strong>+ GRUPO</strong> e <strong>+ MONSTROS</strong> acima para montar o combate.</p>'
                : init.entries.map((e, idx) => {
                    const isTurn = idx === init.turnIndex;
                    const dead = (e.hpCurrent || 0) <= 0;
                    const badge = e.kind === 'pc' ? 'PC' : (e.kind === 'monster' ? 'MON' : 'NPC');
                    const emptyStyle = hasInit(e) ? '' : 'border-color:#ef4444;';
                    const tempHp = Math.max(0, parseInt(e.hpTemp, 10) || 0);
                    const tempHtml = tempHp > 0
                        ? ` <span class="dm-hp-temp-tag" style="margin-left:4px;">+${tempHp} TEMP</span>`
                        : '';
                    const condsHtml = (e.conditions || []).map(cId => {
                        const def = CONDITIONS_5E.find(x => x.id === cId);
                        if (!def) return '';
                        const tone = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
                        return `<span class="cond-pill-tag ${tone}">${esc(def.name)}</span>`;
                    }).filter(Boolean).join('');
                    return `
                        <div class="ddb-box dm-init-row ${isTurn ? 'is-active-turn' : ''} ${dead ? 'is-down' : ''}">
                            <div class="dm-init-top">
                                <input type="text" inputmode="numeric" class="dm-init-val" data-init-idx="${idx}"
                                    value="${hasInit(e) ? esc(e.init) : ''}" placeholder="—" style="${emptyStyle}"
                                    title="Iniciativa: digite o valor e aperte Enter">
                                <div class="dm-init-info">
                                    <div class="dm-init-name-line">
                                        ${isTurn ? '<span class="dm-turn-arrow">▶</span>' : ''}
                                        <span class="dm-init-badge is-${e.kind}">${badge}</span>
                                        <strong>${esc(e.name)}</strong>
                                    </div>
                                    <div class="label-xs">CA ${e.ac} • PV <strong>${e.hpCurrent}/${e.hpMax}</strong>${tempHtml}</div>
                                    ${condsHtml ? `<div class="dm-pc-status-row" style="margin-top:4px;">${condsHtml}</div>` : ''}
                                </div>
                                ${e.kind !== 'pc'
                                    ? `<button type="button" class="btn-small" data-init-roll="${idx}" title="Rolar iniciativa (1d20 ${fmtMod(e.dexMod || 0)})">🎲</button>`
                                    : ''}
                                <button type="button" class="btn-del" data-init-del="${idx}" title="Remover">×</button>
                            </div>
                            <div class="dm-hp-controls">
                                <button type="button" class="btn-damage" data-ihp-dmg="${idx}">DANO</button>
                                <input type="number" class="dm-hp-delta" data-ihp-input="${idx}" min="1" placeholder="0">
                                <button type="button" class="btn-heal" data-ihp-heal="${idx}">CURAR</button>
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

    // Puxar monstros das abas (entram sem iniciativa: digite ou use o 🎲)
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
                hpMax: mon.hpMax
            });
            added++;
        });
        if (added > 0) {
            saveDmState();
            renderInitiativeTab();
            showToast(`🐉 <strong>${added}</strong> monstro(s) adicionado(s). Digite ou role a iniciativa.`, 2800);
        }
    });

    // Rolar só os inimigos que ainda não têm iniciativa (não sobrescreve o que foi digitado)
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

    // Ordenar (e voltar o turno para o primeiro)
    container.querySelector('#btn-init-sort').addEventListener('click', () => {
        sortEntries(init);
        init.turnIndex = 0;
        saveDmState();
        renderInitiativeTab();
    });

    // Limpar
    container.querySelector('#btn-init-clear').addEventListener('click', () => {
        init.entries = [];
        init.round = 1;
        init.turnIndex = 0;
        saveDmState(true);
        renderInitiativeTab();
    });

    // Controles de Turno / Rodada
    container.querySelector('#btn-init-next').addEventListener('click', () => {
        if (init.entries.length === 0) return;
        init.turnIndex++;
        if (init.turnIndex >= init.entries.length) {
            init.turnIndex = 0;
            init.round++;
        }
        saveDmState();
        renderInitiativeTab();
    });

    container.querySelector('#btn-init-prev').addEventListener('click', () => {
        if (init.entries.length === 0) return;
        init.turnIndex--;
        if (init.turnIndex < 0) {
            init.turnIndex = init.entries.length - 1;
            init.round = Math.max(1, init.round - 1);
        }
        saveDmState();
        renderInitiativeTab();
    });

    // Campo de iniciativa: ao terminar de digitar (Enter ou sair do campo) a ordem se ajusta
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

    // Botão 🎲 da linha (monstros e NPCs)
    container.querySelectorAll('[data-init-roll]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.initRoll, 10);
            if (init.entries[idx]) rollInitiativeFor(init.entries[idx]);
        });
    });

    container.querySelectorAll('[data-init-del]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.initDel, 10);
            init.entries.splice(idx, 1);
            if (init.turnIndex >= init.entries.length) init.turnIndex = 0;
            saveDmState();
            renderInitiativeTab();
        });
    });

    // Dano / Cura sincronizado
    container.querySelectorAll('[data-ihp-dmg]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.ihpDmg, 10);
            const inp = container.querySelector(`[data-ihp-input="${idx}"]`);
            applyHpDelta(init.entries[idx], inp?.value, false, state);
        });
    });

    container.querySelectorAll('[data-ihp-heal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.ihpHeal, 10);
            const inp = container.querySelector(`[data-ihp-input="${idx}"]`);
            applyHpDelta(init.entries[idx], inp?.value, true, state);
        });
    });
}