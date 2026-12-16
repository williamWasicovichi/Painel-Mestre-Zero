let toastTimer;
const pendingRolls = new Map();

function sendPrivateChatToGms(text) {
    const api = window.TS || window.com?.bouncyrock?.talespire;
    if (api?.chat?.send) {
        api.chat.send(String(text).slice(0, 400), 'gms').catch(err => {
            console.warn('Falha ao enviar rolagem privada para gms:', err);
        });
    }
}

export function showToast(html, duration = 4000) {
    const toast = document.getElementById('roll-toast');
    if (!toast) return;
    toast.innerHTML = html;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), duration);
}

// Extrai o valor natural do d20 (sem modificador) do resultado do TaleSpire ou do simulador
function extractNaturalD20(group) {
    if (!group) return null;
    if (Array.isArray(group._mockRolls) && group._mockRolls.length > 0) {
        return group._mockRolls[0];
    }
    const findD20 = (node) => {
        if (!node || typeof node !== 'object') return null;
        if (node.kind === 'd20' && Array.isArray(node.results) && node.results.length > 0) {
            return node.results[0];
        }
        if (Array.isArray(node.operands)) {
            for (const op of node.operands) {
                const found = findD20(op);
                if (found !== null) return found;
            }
        }
        return null;
    };
    return findD20(group.result);
}

// Extrai todos os resultados individuais de dados de um grupo (usado no 4d6 descarta o menor)
function extractAllDiceResults(group) {
    if (!group) return [];
    if (Array.isArray(group._mockRolls) && group._mockRolls.length > 0) {
        return group._mockRolls.map(n => Number(n) || 1);
    }
    const out = [];
    const walk = (node) => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node.results)) {
            node.results.forEach(r => out.push(Number(r) || 1));
        }
        if (Array.isArray(node.operands)) {
            node.operands.forEach(walk);
        }
    };
    walk(group.result);
    return out;
}

function compute4d6DropLowest(rawDice = []) {
    const dice = rawDice.slice(0, 4).map(n => Math.max(1, Math.min(6, Number(n) || 1)));
    while (dice.length < 4) dice.push(Math.floor(Math.random() * 6) + 1);
    const sorted = [...dice].sort((a, b) => a - b);
    const dropped = sorted[0];
    const total = sorted[1] + sorted[2] + sorted[3];
    return { dice, dropped, total };
}

// Simula uma rolagem simples quando está fora do TaleSpire
function simulateFormula(formula) {
    let total = 0;
    const rolls = [];
    const tokens = String(formula).replace(/\s+/g, '').match(/[+-]?[^+-]+/g) || [];

    for (const token of tokens) {
        const match = token.match(/^([+-]?)(\d*)d(\d+)$/i);
        if (match) {
            const sign = match[1] === '-' ? -1 : 1;
            const count = match[2] ? parseInt(match[2], 10) : 1;
            const sides = parseInt(match[3], 10);
            for (let i = 0; i < count; i++) {
                const val = Math.floor(Math.random() * sides) + 1;
                rolls.push(val);
                total += sign * val;
            }
        } else {
            const num = parseInt(token, 10);
            if (!isNaN(num)) total += num;
        }
    }
    return { total, rolls };
}

window.handleRollResult = async function (rollEvent) {
    if (!rollEvent || rollEvent.kind !== 'rollResults') return;

    const payload = rollEvent.payload;
    if (!payload || !payload.rollId) return;

    const tracked = pendingRolls.get(payload.rollId);
    if (!tracked) return;
    pendingRolls.delete(payload.rollId);

    const api = window.TS || window.com?.bouncyrock?.talespire;
    const groups = payload.resultsGroups || [];
    if (groups.length === 0) return;

    const isAdvDis = tracked.mode === 'adv' || tracked.mode === 'dis';

    try {
        let chosenGroup = groups[0];
        let chosenVal = null;
        let discardedVal = null;

        if (isAdvDis && groups.length >= 2) {
            const totals = api?.dice?.evaluateDiceResultsGroup
                ? await Promise.all(groups.map(g => api.dice.evaluateDiceResultsGroup(g)))
                : groups.map(g => g._mockTotal);

            const chosenIndex = tracked.mode === 'adv'
                ? (totals[1] > totals[0] ? 1 : 0)
                : (totals[1] < totals[0] ? 1 : 0);

            chosenGroup = groups[chosenIndex];
            chosenVal = totals[chosenIndex];
            discardedVal = totals[chosenIndex === 0 ? 1 : 0];

            // Só publica o card de rolagem na mesa se NÃO for privada
            if (!tracked.isPrivate && api?.dice?.sendDiceResult) {
                await api.dice.sendDiceResult([chosenGroup], payload.rollId);
            }

           

        } else {
            chosenVal = api?.dice?.evaluateDiceResultsGroup
                ? await api.dice.evaluateDiceResultsGroup(chosenGroup)
                : chosenGroup._mockTotal;
        }

        const natD20 = extractNaturalD20(chosenGroup);
        const critThreshold = Math.max(1, Math.min(20, parseInt(tracked.critThreshold, 10) || 20));
        const isCrit = Boolean(tracked.isAttack && natD20 !== null && natD20 >= critThreshold);

        if (tracked.isAttack && tracked.attackKey) {
            window.dispatchEvent(new CustomEvent('ts:attackResult', {
                detail: { attackKey: tracked.attackKey, isCrit, natD20, critThreshold, label: tracked.label }
            }));
        }

        if (tracked.isDeathSave) {
            const d20Val = natD20 ?? chosenVal;
            window.dispatchEvent(new CustomEvent('ts:deathSaveResult', {
                detail: { natD20: d20Val, total: chosenVal }
            }));
        }

        if (tracked.isHitDie) {
            window.dispatchEvent(new CustomEvent('ts:hitDieResult', {
                detail: { total: chosenVal, count: tracked.hitDiceCount || 1, dieSize: tracked.hitDieSize || null }
            }));
        }

        if (tracked.isItemRecharge) {
            window.dispatchEvent(new CustomEvent('ts:itemRechargeResult', {
                detail: {
                    total: chosenVal,
                    instanceId: tracked.itemInstanceId,
                    containerId: tracked.containerId || null,
                    label: tracked.label
                }
            }));
        }

        if (tracked.isTempHp) {
            window.dispatchEvent(new CustomEvent('ts:tempHpResult', {
                detail: { total: chosenVal, label: tracked.label }
            }));
        }

        if (tracked.isLevelUpHp) {
            const dieVal = Math.max(1, parseInt(chosenVal, 10) || 1);
            window.dispatchEvent(new CustomEvent('ts:levelUpHpResult', {
                detail: { die: dieVal, total: chosenVal }
            }));
        }

        let concLost = false;
        if (tracked.isConcentrationSave) {
            const dc = Number(tracked.dc) || 10;
            const totalNum = Number(chosenVal) || 0;
            concLost = totalNum < dc;
            window.dispatchEvent(new CustomEvent('ts:concentrationSaveResult', {
                detail: { total: totalNum, dc, passed: !concLost, spellName: tracked.spellName || '' }
            }));
        }

        let abilityDisplayVal = null;
        if (tracked.isAbilityRoll) {
            const rollStyle = tracked.rollStyle || '1d6+10';

            if (Array.isArray(tracked.groupSlots) && tracked.groupSlots.length > 0) {
                let items = [];
                if (rollStyle === '4d6kh3') {
                    items = tracked.groupSlots.map((slotInfo, idx) => {
                        const rawDice = extractAllDiceResults(groups[idx] || chosenGroup);
                        const res = compute4d6DropLowest(rawDice);
                        return {
                            rollStyle,
                            dice: res.dice,
                            dropped: res.dropped,
                            total: res.total,
                            abilitySlot: slotInfo
                        };
                    });
                    abilityDisplayVal = '6 atributos (4d6) rolados!';
                } else {
                    const groupVals = api?.dice?.evaluateDiceResultsGroup
                        ? await Promise.all(groups.map(g => api.dice.evaluateDiceResultsGroup(g)))
                        : groups.map(g => g._mockTotal);

                    items = tracked.groupSlots.map((slotInfo, idx) => {
                        const raw = groupVals[idx] ?? chosenVal ?? 1;
                        const dieVal = Math.max(1, Math.min(6, Number(raw) || 1));
                        return {
                            rollStyle,
                            die: dieVal,
                            total: dieVal + 10,
                            abilitySlot: slotInfo
                        };
                    });
                    abilityDisplayVal = '6 dados rolados!';
                }

                window.dispatchEvent(new CustomEvent('ts:abilityGroupRollResult', {
                    detail: { gIdx: tracked.gIdx, rollStyle, items }
                }));
            } else if (rollStyle === '4d6kh3') {
                const rawDice = extractAllDiceResults(chosenGroup);
                const res = compute4d6DropLowest(rawDice);
                abilityDisplayVal = `${res.total} [${res.dice.join(', ')} • desc. ${res.dropped}]`;
                window.dispatchEvent(new CustomEvent('ts:abilityRollResult', {
                    detail: {
                        rollStyle,
                        dice: res.dice,
                        dropped: res.dropped,
                        total: res.total,
                        abilitySlot: tracked.abilitySlot
                    }
                }));
            } else {
                const dieVal = Math.max(1, Math.min(6, Number(chosenVal) || 1));
                abilityDisplayVal = `${dieVal + 10} (${dieVal}+10)`;
                window.dispatchEvent(new CustomEvent('ts:abilityRollResult', {
                    detail: {
                        rollStyle,
                        die: dieVal,
                        total: dieVal + 10,
                        abilitySlot: tracked.abilitySlot
                    }
                }));
            }
        }

        const simTag = api?.dice ? '' : ' <span style="opacity:0.5;">[SIM]</span>';
        const critTag = isCrit
            ? ` <strong style="color:#fde047;">★ ACERTO CRÍTICO${critThreshold < 20 ? ` (${natD20})` : ''}!</strong>`
            : '';
        const concTag = tracked.isConcentrationSave
            ? (concLost
                ? ` <strong style="color:#ef4444;">◆ CONCENTRAÇÃO PERDIDA! (CD ${tracked.dc})</strong>`
                : ` <strong style="color:#22c55e;">◆ MANTEVE CONCENTRAÇÃO (CD ${tracked.dc})</strong>`)
            : '';

        const privPrefix = tracked.isPrivate ? '🔒 ' : '';
        if (tracked.isPrivate) {
            const modeTxt = isAdvDis ? (tracked.mode === 'adv' ? ' (Vantagem)' : ' (Desvantagem)') : '';
            const discTxt = isAdvDis ? ` (descartado: ${discardedVal})` : '';
            const valTxt = abilityDisplayVal !== null ? abilityDisplayVal : chosenVal;
            const critPlain = isCrit ? ' <color=#fde047><b>[CRITICO!]</b></color>' : '';
            const concPlain = tracked.isConcentrationSave
                ? (concLost ? ` [CONCENTRACAO PERDIDA CD ${tracked.dc}]` : ` [MANTEVE CONCENTRACAO CD ${tracked.dc}]`)
                : '';
            sendPrivateChatToGms(`<color=#c084fc><b>[PRIVADO]</b></color> ${tracked.label}${modeTxt}: <b>${valTxt}</b>${discTxt}${critPlain}${concPlain}`);
        }

        if (isAdvDis) {
            const tag = tracked.mode === 'adv' ? 'Vantagem' : 'Desvantagem';
            showToast(
                `${privPrefix}<strong>${tracked.label} (${tag})</strong>${simTag} — resultado: <code>${chosenVal}</code> <span style="opacity:0.6;">(descartado: ${discardedVal})</span>${critTag}${concTag}`
            );
        } else if (isCrit || tracked.isDeathSave || tracked.isHitDie || tracked.isItemRecharge || tracked.isPrivate || tracked.isLevelUpHp || tracked.isConcentrationSave || tracked.isAbilityRoll || tracked.isTempHp || !api?.dice) {
            const displayVal = abilityDisplayVal !== null ? abilityDisplayVal : chosenVal;
            showToast(
                `${privPrefix}<strong>${tracked.label}</strong>${simTag} — resultado: <code>${displayVal}</code>${critTag}${concTag}`
            );
        }
    } catch (err) {
        console.error('Erro ao processar resultado:', err);
        if (isAdvDis && !tracked.isPrivate && api?.dice?.sendDiceResult) {
            api.dice.sendDiceResult(groups, payload.rollId);
        }
    }
};

export function rollDice(label, formula, mode = 'normal', options = {}) {
    const isPrivate = Boolean(options.isPrivate);
    const baseFormula = String(formula).replace(/\s+/g, '').replace(/\+0$/, '');
    const api = window.TS || window.com?.bouncyrock?.talespire;
    

    // Dano fixo sem dados (ex: Zarabatana "1" ou "1+3") — evita rejeição no putDiceInTray do TaleSpire
    if (!Array.isArray(options.groupSlots) && !/d\d+/i.test(baseFormula)) {
    const fixedTotal = simulateFormula(baseFormula).total;
    if (isPrivate) {
        sendPrivateChatToGms(`🔒 [PRIVADO] ${label}: ${fixedTotal} (${baseFormula})`);
    }
    showToast(`${isPrivate ? '🔒 ' : ''}<strong>${label}</strong> — valor fixo: <strong>${fixedTotal}</strong> <code>(${baseFormula})</code>`);
    return;
    }

    let diceTray = [];
    let toastMsg = '';
    const isAdvDis = mode === 'adv' || mode === 'dis';
    const isAbilityRoll = Boolean(options.isAbilityRoll);
    const rollStyle = options.rollStyle || '1d6+10';
    const isAttack = Boolean(options.isAttack);
    const critThreshold = Math.max(1, Math.min(20, parseInt(options.critThreshold, 10) || 20));
    const isDeathSave = Boolean(options.isDeathSave);
    const isHitDie = Boolean(options.isHitDie);
    const hitDiceCount = Math.max(1, parseInt(options.hitDiceCount, 10) || 1);
    const hitDieSize = options.hitDieSize ? parseInt(options.hitDieSize, 10) : null;
    const isTempHp = Boolean(options.isTempHp);
    const isLevelUpHp = Boolean(options.isLevelUpHp);
    const isConcentrationSave = Boolean(options.isConcentrationSave);
    const dc = options.dc ?? null;
    const abilitySlot = options.abilitySlot || null;
    const groupSlots = Array.isArray(options.groupSlots) ? options.groupSlots : null;
    const gIdx = options.gIdx ?? null;
    const spellName = options.spellName || '';
    const attackKey = options.attackKey || null;
    const isItemRecharge = Boolean(options.isItemRecharge);
    const itemInstanceId = options.itemInstanceId || null;
    const containerId = options.containerId || null;
    const needsTracking = isPrivate || isItemRecharge || isAdvDis || isAttack || isDeathSave || isHitDie || isLevelUpHp || isConcentrationSave || isAbilityRoll || isTempHp;

    if (groupSlots && groupSlots.length > 0) {
        const dieExpr = rollStyle === '4d6kh3' ? '4d6' : '1d6';
        const suffix = rollStyle === '4d6kh3' ? '4d6' : '1d6+10';
        diceTray = groupSlots.map((_, idx) => ({
            name: `Conjunto ${(gIdx ?? 0) + 1} • Dado ${idx + 1} (${suffix})`,
            roll: dieExpr
        }));
        toastMsg = `<strong>${label}</strong> — enviando ${diceTray.length}× <code>${dieExpr}</code>...`;
    } else if (mode === 'adv') {
        diceTray = [
            { name: `${label} (Vantagem)`, roll: baseFormula },
            { name: `${label} (Vantagem)`, roll: baseFormula }
        ];
        toastMsg = `<strong>${label} (Vantagem)</strong> — role os 2 dados na mesa...`;
    } else if (mode === 'dis') {
        diceTray = [
            { name: `${label} (Desvantagem)`, roll: baseFormula },
            { name: `${label} (Desvantagem)`, roll: baseFormula }
        ];
        toastMsg = `<strong>${label} (Desvantagem)</strong> — role os 2 dados na mesa...`;
    } else {
        diceTray = [{ name: label, roll: baseFormula }];
        toastMsg = `<strong>${label}</strong> — enviando <code>${baseFormula}</code>...`;
    }

    const trackPayload = {
        label, mode, isPrivate, isAttack, critThreshold, isDeathSave, isHitDie, hitDiceCount, hitDieSize,
        isTempHp, isLevelUpHp, isConcentrationSave, isAbilityRoll, rollStyle, dc,
        abilitySlot, groupSlots, gIdx, spellName, attackKey, isItemRecharge, itemInstanceId, containerId
    };

    if (api && api.dice && api.dice.putDiceInTray) {
        showToast(toastMsg);

        api.dice.putDiceInTray(diceTray, isAdvDis || isPrivate)
            .then(rollId => {
                if (needsTracking && rollId) {
                    pendingRolls.set(rollId, trackPayload);
                }
            })
            .catch(err => {
                console.error('Erro na API do TaleSpire:', err);
                showToast(`<strong>Erro TaleSpire:</strong> ${err?.cause || err?.message || JSON.stringify(err)}`);
            });
    } else {
        // MODO SIMULADOR (fora do TaleSpire)
        const fakeRollId = 'sim_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
        if (needsTracking) {
            pendingRolls.set(fakeRollId, trackPayload);
            const resultsGroups = diceTray.map(item => {
                const r = simulateFormula(item.roll);
                return { name: item.name, _mockTotal: r.total, _mockRolls: r.rolls };
            });
            window.handleRollResult({
                kind: 'rollResults',
                payload: { rollId: fakeRollId, resultsGroups }
            });
        } else {
            const r = simulateFormula(baseFormula);
            showToast(
                `<strong>${label}</strong> <span style="opacity:0.5;">[SIM]</span> — <code>${baseFormula}</code> = <strong>${r.total}</strong>`
            );
        }
    }
}

// ==========================================
// INTEGRAÇÃO COM MINIATURAS (TALESPIRE)
// ==========================================

export async function getSelectedCreature() {
    const api = window.TS || window.com?.bouncyrock?.talespire;
    if (!api?.creatures?.getSelectedCreatures) {
        showToast('<strong>Fora do TaleSpire:</strong> vinculação de miniatura disponível apenas dentro do jogo.', 3200);
        return null;
    }

    try {
        const selected = await api.creatures.getSelectedCreatures();
        if (!Array.isArray(selected) || selected.length === 0) {
            showToast('<strong>Nenhuma miniatura selecionada.</strong> Clique em uma miniatura no tabuleiro primeiro.', 3200);
            return null;
        }

        const first = selected[0];
        const creatureId = typeof first === 'string' ? first : first?.id;
        if (!creatureId) return null;

        let creatureName = '';
        if (api.creatures.getMoreInfo) {
            try {
                const infoList = await api.creatures.getMoreInfo([creatureId]);
                creatureName = infoList?.[0]?.name || '';
            } catch {
                // nome opcional
            }
        }

        return { id: creatureId, name: creatureName };
    } catch (err) {
        console.error('Erro ao obter miniatura selecionada:', err);
        showToast('<strong>Erro</strong> ao ler a miniatura selecionada no TaleSpire.', 3200);
        return null;
    }
}

window.handleCreatureSelectionChange = async function (event) {
    console.log('[TS] onCreatureSelectionChange:', event);

    const api = window.TS || window.com?.bouncyrock?.talespire;
    let rawList = [];

    if (api?.creatures?.getSelectedCreatures) {
        try {
            const selected = await api.creatures.getSelectedCreatures();
            if (Array.isArray(selected)) rawList = selected;
        } catch (err) {
            console.error('Erro ao consultar seleção:', err);
        }
    }

    if (rawList.length === 0 && event?.payload) {
        const p = event.payload;
        if (Array.isArray(p)) rawList = p;
        else if (Array.isArray(p.creatures)) rawList = p.creatures;
        else if (Array.isArray(p.selectedCreatures)) rawList = p.selectedCreatures;
        else if (Array.isArray(p.creatureIds)) rawList = p.creatureIds;
        else if (p.creatureId || p.id) rawList = [p.creatureId || p.id];
    }

    if (rawList.length !== 1) return;

    const first = rawList[0];
    const creatureId = typeof first === 'string' ? first : (first?.id || first?.creatureId);
    if (!creatureId) return;

    window.dispatchEvent(new CustomEvent('ts:creatureSelected', {
        detail: { creatureId }
    }));
};

let hpSyncTimer = null;
let condSyncTimer = null;


export function syncHpToTaleSpire(charName, hpCurrent, hpTemp = 0) {
    const api = window.TS || window.com?.bouncyrock?.talespire;
    if (!api?.chat?.send) return;

    const cleanName = String(charName || '').trim();
    const val = Math.max(0, parseInt(hpCurrent, 10) || 0);
    const temp = Math.max(0, parseInt(hpTemp, 10) || 0);
    if (!cleanName) return;

    clearTimeout(hpSyncTimer);
    hpSyncTimer = setTimeout(() => {
        api.chat.send(`[PV] ${cleanName} • ${val} (+${temp})`, 'gms').catch(err => {
            console.warn('Falha ao sincronizar PV via chat:', err);
        });
    }, 2000);
}

export function syncConditionsToTaleSpire(charName, conditions = []) {
    const api = window.TS || window.com?.bouncyrock?.talespire;
    if (!api?.chat?.send) return;

    const cleanName = String(charName || '').trim();
    if (!cleanName) return;

    const list = (Array.isArray(conditions) ? conditions : [])
        .map(c => String(c || '').trim())
        .filter(Boolean);

    clearTimeout(condSyncTimer);
    condSyncTimer = setTimeout(() => {
        const text = list.length ? list.join(', ') : 'Nenhuma';
        api.chat.send(`[COND] ${cleanName} • ${text}`, 'gms').catch(err => {
            console.warn('Falha ao sincronizar Condições via chat:', err);
        });
    }, 1000);
}
let spellSyncTimer = null;

export function syncSpellSlotsToTaleSpire(charName, slotsSummary = '', reason = '') {
    const cleanName = String(charName || '').trim();
    const cleanSlots = String(slotsSummary || '').trim();
    if (!cleanName || !cleanSlots) return;

    const cleanReason = String(reason || '').trim();
    const msg = `[MAGIA] ${cleanName} • ${cleanSlots}${cleanReason ? ` | ${cleanReason}` : ''}`;

    clearTimeout(spellSyncTimer);
    spellSyncTimer = setTimeout(() => {
        const api = window.TS || window.com?.bouncyrock?.talespire;
        if (api?.chat?.send) {
            api.chat.send(msg.slice(0, 400), 'gms').catch(err => {
                console.warn('Falha ao sincronizar Espaços de Magia via chat:', err);
            });
        } else if (window !== window.top && window.parent) {
            // Permite sincronizar/testar também na aba FICHA embutida quando offline
            window.parent.postMessage({ type: 'sheet:spellSlotsSync', text: msg }, '*');
        }
    }, 350);
}