import { rollDice, showToast } from './talespire.js';
import { initMonstersModule, renderMonstersTab } from './bestiary.js';
import { initSessionsModule, openSessionsDrawer, renderSessionsDrawer } from './sessions.js';
import { initInitiativeModule, renderInitiativeTab, addMonsterInstanceToInitiative, addSheetCharacterToInitiative } from './initiative.js';
import { initNpcsModule, renderNpcsTab } from './npcs.js';
import { initMapsModule, renderMapsTab } from './maps.js';
import { initLookupModule, renderLookupTab, appendTableLog } from './lookup.js';
import {
    initDmStorage,
    getDmState,
    saveDmState,
    importPartyMembers,
    removePartyMember,
    getCampaignsInfo,
    getActiveCampaign,
    switchCampaign,
    createCampaign,
    renameCampaign,
    deleteCampaign,
    exportActiveCampaignData,
    importCampaignData,
    getStorageStatus
} from './storage.js';
import {
    CONDITIONS_5E,
    calcProfBonus,
    fmtMod,
    calculateAC,
    calculatePassives,
    calculateSkillTotal,
    getTotalLevel,
    formatClassesSummary,
    getSpellcastingProfile,
    ensureClassesState,
    ensureConditionsState,
    getEffectiveMaxHp
} from './engine.js';

let campEditMode = null; // 'new' | 'rename'

function escapeHtml(str = '') {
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
    return `<img class="class-avatar-img" src="assets/classes/${entry.file}" alt="${escapeHtml(charClass)}" onerror="this.replaceWith(document.createTextNode('${entry.fallback}'))">`;
}

// ==========================================
// BARRA DE CAMPANHAS
// ==========================================

function renderCampaignSelector() {
    const select = document.getElementById('dm-campaign-select');
    const btnDel = document.getElementById('btn-camp-delete');
    if (!select) return;

    const { activeId, list } = getCampaignsInfo();
    select.innerHTML = list.map(c =>
        `<option value="${c.id}" ${c.id === activeId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`
    ).join('');

    if (btnDel) btnDel.disabled = list.length <= 1;
}

function openCampaignEditor(mode, initialValue = '') {
    campEditMode = mode;
    const editor = document.getElementById('dm-camp-editor');
    const input = document.getElementById('dm-camp-name-input');
    if (!editor || !input) return;

    input.value = initialValue;
    input.placeholder = mode === 'new' ? 'Nome da nova campanha...' : 'Novo nome da campanha...';
    editor.classList.remove('hidden');
    input.focus();
    input.select();
}

function closeCampaignEditor() {
    campEditMode = null;
    document.getElementById('dm-camp-editor')?.classList.add('hidden');
}

function postStoreToSheetFrame() {
    const frame = document.getElementById('dm-sheet-frame');
    if (!frame?.contentWindow) return;
    const state = getDmState();
    if (!Array.isArray(state.embeddedSheets)) state.embeddedSheets = [];
    if (!Array.isArray(state.embeddedHomebrew)) state.embeddedHomebrew = [];
    frame.contentWindow.postMessage({
        type: 'dm:hydrateStore',
        characters: state.embeddedSheets,
        homebrewItems: state.embeddedHomebrew
    }, '*');
}

function postRoleToSheetFrame(role) {
    const frame = document.getElementById('dm-sheet-frame');
    if (frame?.contentWindow) {
        frame.contentWindow.postMessage({ type: 'dm:setRoleFilter', role }, '*');
    }
}

function initSheetTabRole() {
    const sel = document.getElementById('dm-sheet-role-select');
    const frame = document.getElementById('dm-sheet-frame');
    if (!sel) return;

    const validRoles = ['all', 'player', 'ally', 'enemy'];
    const state = getDmState();
    sel.value = validRoles.includes(state.sheetRole) ? state.sheetRole : 'all';

    sel.addEventListener('change', () => {
        const current = getDmState();
        current.sheetRole = sel.value;
        saveDmState();
        postRoleToSheetFrame(sel.value);
    });

    frame?.addEventListener('load', () => {
        postRoleToSheetFrame(sel.value);
    });

    window.addEventListener('message', (ev) => {
        const msg = ev.data;
        if (!msg || typeof msg !== 'object') return;

        if ((msg.type === 'sheet:spellSlotsSync' || msg.type === 'sheet:xpSync') && msg.text) {
         window.handleChatMessage?.({ payload: { body: msg.text } });
        return;
        }

        if (msg.type === 'sheet:spellSlotsSync' && msg.text) {
            window.handleChatMessage?.({ payload: { body: msg.text } });
            return;
        }

        if (msg.type === 'sheet:sendToDm' && msg.character) {
            const role = ['player', 'ally', 'enemy'].includes(msg.role) ? msg.role : 'player';
            const charData = { ...msg.character, tableRole: role };

            if (role === 'enemy') {
                addSheetCharacterToInitiative(charData, 'enemy');
            } else {
                const imported = importPartyMembers(charData);
                if (imported.length > 0) {
                    renderParty();
                    const tag = role === 'ally' ? 'NPC - Aliado' : 'Jogador';
                    showToast(`🛡️ <strong>${escapeHtml(charData.name)}</strong> (${tag}) enviado para o Grupo!`, 3000);
                }
            }
        }
    });
}

function syncSheetTabRoleUi() {
    const sel = document.getElementById('dm-sheet-role-select');
    if (!sel) return;
    const validRoles = ['all', 'player', 'ally', 'enemy'];
    const state = getDmState();
    sel.value = validRoles.includes(state.sheetRole) ? state.sheetRole : 'all';
    postRoleToSheetFrame(sel.value);
}

function initCampaignBar(onRefreshAll) {
    renderCampaignSelector();

    document.getElementById('dm-campaign-select')?.addEventListener('change', async (e) => {
        if (await switchCampaign(e.target.value)) {
            closeCampaignEditor();
            onRefreshAll();
            showToast(`📚 Campanha ativa: <strong>${escapeHtml(getActiveCampaign().name)}</strong>`, 2400);
        }
    });

    document.getElementById('btn-camp-new')?.addEventListener('click', () => {
        openCampaignEditor('new', '');
    });

    document.getElementById('btn-camp-rename')?.addEventListener('click', () => {
        const active = getActiveCampaign();
        if (active) openCampaignEditor('rename', active.name);
    });

    document.getElementById('btn-camp-cancel')?.addEventListener('click', closeCampaignEditor);

    const handleSaveName = async () => {
        const input = document.getElementById('dm-camp-name-input');
        const name = input?.value.trim();
        if (!name) return;

        if (campEditMode === 'new') {
            await createCampaign(name);
            renderCampaignSelector();
            onRefreshAll();
            showToast(`✨ Campanha <strong>${escapeHtml(name)}</strong> criada!`, 2600);
        } else if (campEditMode === 'rename') {
            const active = getActiveCampaign();
            await renameCampaign(active.id, name);
            renderCampaignSelector();
            showToast(`✏️ Renomeada para <strong>${escapeHtml(name)}</strong>.`, 2400);
        }
        closeCampaignEditor();
    };

    document.getElementById('btn-camp-save')?.addEventListener('click', handleSaveName);
    document.getElementById('dm-camp-name-input')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSaveName();
        if (e.key === 'Escape') closeCampaignEditor();
    });

    // Exportar backup (.json)
    document.getElementById('btn-camp-export')?.addEventListener('click', () => {
        const data = exportActiveCampaignData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const safeName = data.name.toLowerCase().replace(/[^a-z0-9]+/gi, '_');
        a.href = url;
        a.download = `campanha_${safeName}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast(`💾 Backup de <strong>${escapeHtml(data.name)}</strong> exportado!`, 2600);
    });

    // Importar backup (.json)
    const importInput = document.getElementById('import-camp-file');
    document.getElementById('btn-camp-import')?.addEventListener('click', () => importInput?.click());
    importInput?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const parsed = JSON.parse(await file.text());
            const importedName = await importCampaignData(parsed);
            renderCampaignSelector();
            onRefreshAll();
            showToast(`📂 Campanha <strong>${escapeHtml(importedName)}</strong> importada!`, 2800);
        } catch (err) {
            showToast(`<strong>Erro ao importar:</strong> ${escapeHtml(err.message)}`, 3200);
        } finally {
            importInput.value = '';
        }
    });

    // Excluir campanha (duplo clique de segurança)
    const TRASH_ICON_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`;
    let delConfirmTimer = null;
    const btnDel = document.getElementById('btn-camp-delete');
    btnDel?.addEventListener('click', async () => {
        if (btnDel.dataset.confirming !== '1') {
            btnDel.dataset.confirming = '1';
            btnDel.classList.add('is-confirming');
            btnDel.textContent = 'CONFIRMAR?';
            clearTimeout(delConfirmTimer);
            delConfirmTimer = setTimeout(() => {
                btnDel.dataset.confirming = '';
                btnDel.classList.remove('is-confirming');
                btnDel.innerHTML = TRASH_ICON_SVG;
            }, 3500);
            return;
        }
        clearTimeout(delConfirmTimer);
        btnDel.dataset.confirming = '';
        btnDel.classList.remove('is-confirming');
        btnDel.innerHTML = TRASH_ICON_SVG;

        const active = getActiveCampaign();
        if (await deleteCampaign(active.id)) {
            renderCampaignSelector();
            onRefreshAll();
            showToast(`Campanha <strong>${escapeHtml(active.name)}</strong> excluída.`, 2600);
        }
    });
}

// ==========================================
// INDICADOR DISCRETO DE ARMAZENAMENTO
// ==========================================

let lastAlertState = null;

function formatBytes(bytes = 0) {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function updateStorageBadge(status) {
    const badge = document.getElementById('dm-storage-badge');
    if (!badge || !status) return;

    const usedStr = formatBytes(status.bytes || 0);
    const maxStr = formatBytes(status.maxBytes || 5 * 1024 * 1024);
    const pct = Math.min(100, Math.round(((status.bytes || 0) / (status.maxBytes || 1)) * 100));

    badge.classList.remove('is-warn', 'is-error', 'is-saving');

    if (status.state === 'error') {
        badge.textContent = 'ERRO AO SALVAR';
        badge.classList.add('is-error');
        badge.title = `${status.message || 'Falha ao salvar!'} (${usedStr} / ${maxStr})`;
        if (lastAlertState !== 'error') {
            showToast(`<strong>Erro ao salvar!</strong> ${escapeHtml(status.message || 'Exporte um backup JSON agora.')}`, 5000);
        }
    } else if (status.state === 'warn') {
        badge.textContent = `USO ${pct}%`;
        badge.classList.add('is-warn');
        badge.title = `${status.message} (${usedStr} / ${maxStr})`;
        if (lastAlertState !== 'warn') {
            showToast(`<strong>Armazenamento em ${pct}%</strong> (${usedStr} / ${maxStr}). Exporte um backup JSON por segurança.`, 4200);
        }
    } else if (status.state === 'saving') {
        badge.textContent = 'SALVANDO...';
        badge.classList.add('is-saving');
        badge.title = `Salvando... (${usedStr} / ${maxStr})`;
    } else {
        badge.textContent = `${usedStr} / ${maxStr}`;
        badge.title = `Salvo (${status.backend}) • ${usedStr} / ${maxStr} (${pct}%) — Clique para ver detalhes`;
    }

    lastAlertState = status.state;
}

function initStorageBadge() {
    const badge = document.getElementById('dm-storage-badge');
    badge?.addEventListener('click', () => {
        const st = getStorageStatus();
        const usedStr = formatBytes(st.bytes || 0);
        const maxStr = formatBytes(st.maxBytes || 5 * 1024 * 1024);
        const pct = Math.min(100, Math.round(((st.bytes || 0) / (st.maxBytes || 1)) * 100));
        showToast(`💾 Uso: <strong>${usedStr} / ${maxStr}</strong> (${pct}%) • Modo: ${escapeHtml(st.backend)}`, 3200);
    });

    window.addEventListener('ts:dmStorageStatus', (ev) => {
        updateStorageBadge(ev.detail);
    });

    updateStorageBadge(getStorageStatus());
}


// ==========================================
// ABA GRUPO (MINI-FICHAS)
// ==========================================

function ensurePcSlots(pc) {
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

function renderParty() {
    const state = getDmState();
    const listEl = document.getElementById('dm-party-list');
    const countEl = document.getElementById('dm-party-count');
    if (!listEl) return;

    const party = state.party || [];
    if (countEl) countEl.textContent = `${party.length} ${party.length === 1 ? 'jogador' : 'jogadores'}`;
    listEl.innerHTML = '';

    if (party.length === 0) {
        listEl.innerHTML = `<p class="empty-msg">Nenhum jogador importado ainda.<br>Peça o arquivo <strong>.json</strong> da ficha aos jogadores e clique em "+ IMPORTAR FICHA(S) JSON".</p>`;
        return;
    }

    party.forEach(pc => {
        ensureClassesState(pc);
        ensureConditionsState(pc);
        const { sc, profile } = ensurePcSlots(pc);
        const totalLvl = getTotalLevel(pc);
        const prof = calcProfBonus(totalLvl);
        const acInfo = calculateAC(pc);
        const passives = calculatePassives(pc, prof);
        const effMax = getEffectiveMaxHp(pc);
        const curHp = Math.max(0, parseInt(pc.hpCurrent, 10) || 0);
        const tempHp = Math.max(0, parseInt(pc.hpTemp, 10) || 0);
        const hpPct = effMax > 0 ? Math.min(100, Math.round((curHp / effMax) * 100)) : 0;
        const hpTone = hpPct <= 25 ? 'is-low' : (hpPct <= 55 ? 'is-mid' : '');

        const secretSkills = [
            { id: 'perception', stat: 'wis', label: 'Percep.' },
            { id: 'insight', stat: 'wis', label: 'Intuiç.' },
            { id: 'investigation', stat: 'int', label: 'Invest.' },
            { id: 'stealth', stat: 'dex', label: 'Furtiv.' }
        ];

        const activeCondsHtml = (pc.conditions || []).map(cId => {
            const def = CONDITIONS_5E.find(x => x.id === cId);
            if (!def) return '';
            const tone = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
            return `<span class="cond-pill-tag ${tone} clickable" data-remove-cond="${cId}" title="Clique para remover">${def.name} ×</span>`;
        }).join('');

        const concHtml = sc.concentration?.spellName
            ? `<span class="conc-badge clickable" data-clear-conc="1" title="Clique para encerrar concentração">◆ ${escapeHtml(sc.concentration.spellName)} ×</span>`
            : '';

        const slotPills = [];
        let hasSpentSlots = false;
        for (let lvl = 1; lvl <= 9; lvl++) {
            const s = sc.slots[lvl];
            if (s && s.max > 0) {
                const rem = Math.max(0, s.max - s.used);
                if (s.used > 0) hasSpentSlots = true;
                const stateCls = rem === 0 ? 'is-empty' : (s.used > 0 ? 'is-spent' : '');
                slotPills.push(`<span class="dm-slot-pill ${stateCls}" data-slot-lvl="${lvl}" title="Clique esquerdo: gastar | Clique direito: recuperar">${lvl}º: ${rem}/${s.max}</span>`);
            }
        }
        if (profile.casterType === 'multiclass' && profile.pactSlots?.count > 0) {
            const pUsed = sc.pactUsed || 0;
            const pRem = Math.max(0, profile.pactSlots.count - pUsed);
            if (pUsed > 0) hasSpentSlots = true;
            const stateCls = pRem === 0 ? 'is-empty' : (pUsed > 0 ? 'is-spent' : '');
            slotPills.push(`<span class="dm-slot-pill is-pact ${stateCls}" data-pact-slot="1" title="Clique esquerdo: gastar | Clique direito: recuperar">Pacto ${profile.pactSlots.level}º: ${pRem}/${profile.pactSlots.count}</span>`);
        }
        if (hasSpentSlots) {
            slotPills.push(`<button type="button" class="dm-slot-reset-btn" data-recover-pc-slots="1" title="Recuperar todos os espaços de magia de ${escapeHtml(pc.name)}">↺ Recuperar</button>`);
        }

        const card = document.createElement('article');
        card.className = 'ddb-box dm-pc-card';
        card.innerHTML = `
            <div class="dm-pc-top">
                <div class="dm-pc-avatar">${getAvatarHtml(pc.charClass)}</div>
                <div class="dm-pc-identity">
                    <div class="dm-pc-name-row">
                        <span class="dm-pc-name">${escapeHtml(pc.name)}</span>
                    </div>
                    <div class="dm-pc-sub">${escapeHtml(pc.race || '')} • ${escapeHtml(formatClassesSummary(pc))}</div>
                </div>
                <div class="dm-pc-top-btns">
                    <button type="button" class="dm-insp-btn ${pc.inspiration ? 'active' : ''}" title="Alternar Inspiração Heroica">${pc.inspiration ? '✦' : '○'}</button>
                    <button type="button" class="btn-del" data-remove-pc="1" title="Remover do grupo">×</button>
                </div>
            </div>

            <div class="dm-pc-combat">
                <div class="dm-ac-badge" title="${escapeHtml(acInfo.breakdown)}">
                    <span class="label-xs">CA</span>
                    <strong>${acInfo.total}</strong>
                </div>
                <div class="dm-hp-panel">
                    <div class="dm-hp-head">
                        <span>PV: <strong>${curHp} / ${effMax}</strong></span>
                        ${tempHp > 0 ? `<span class="dm-hp-temp-tag clickable" data-clear-temp="1" title="Clique para zerar PV Temporário">+${tempHp} TEMP ×</span>` : ''}
                    </div>
                    <div class="dm-hp-bar-track">
                        <div class="dm-hp-bar-fill ${hpTone}" style="width:${hpPct}%"></div>
                    </div>
                    <div class="dm-hp-controls">
                        <button type="button" class="btn-damage" data-hp-act="dmg">DANO</button>
                        <input type="number" class="dm-hp-delta" min="1" placeholder="0">
                        <button type="button" class="btn-heal" data-hp-act="heal">CURAR</button>
                        <button type="button" class="btn-temp-hp" data-hp-act="temp" title="Adicionar PV Temporário (5e: mantém o maior valor)">+TEMP</button>
                    </div>
                </div>
            </div>

            <div class="dm-pc-senses">
                <div class="dm-sense-chip" title="Percepção Passiva"><span>PER</span><strong>${passives.per}</strong></div>
                <div class="dm-sense-chip" title="Investigação Passiva"><span>INV</span><strong>${passives.inv}</strong></div>
                <div class="dm-sense-chip" title="Intuição Passiva"><span>INT</span><strong>${passives.ins}</strong></div>
            </div>

            <div class="dm-secret-rolls">
                <span class="label-xs" style="margin-right:2px;">🎲 SECRETO:</span>
                ${secretSkills.map(sk => {
                    const mod = calculateSkillTotal(pc, sk.id, sk.stat, prof);
                    return `<button type="button" class="dm-secret-btn" data-secret-skill="${sk.id}" data-secret-mod="${mod}" data-secret-label="${sk.label}">${sk.label} ${fmtMod(mod)}</button>`;
                }).join('')}
            </div>

            <div class="dm-pc-status-row">
                ${concHtml}
                ${activeCondsHtml}
                <select class="dm-cond-select" title="Adicionar condição">
                    <option value="">+ Condição...</option>
                    ${CONDITIONS_5E.filter(c => !(pc.conditions || []).includes(c.id)).map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                </select>
            </div>

            ${slotPills.length > 0 ? `<div class="dm-slots-wrap">${slotPills.join('')}</div>` : ''}
        `;

        card.querySelector('.dm-insp-btn').addEventListener('click', () => {
            pc.inspiration = !pc.inspiration;
            saveDmState();
            renderParty();
        });

        card.querySelector('[data-remove-pc]').addEventListener('click', () => {
            removePartyMember(pc.id);
            renderParty();
        });

        const deltaInput = card.querySelector('.dm-hp-delta');
        card.querySelector('[data-hp-act="dmg"]').addEventListener('click', () => {
            let val = parseInt(deltaInput.value, 10) || 0;
            if (val <= 0) return;
            if ((pc.hpTemp || 0) > 0) {
                const abs = Math.min(pc.hpTemp, val);
                pc.hpTemp -= abs;
                val -= abs;
            }
            pc.hpCurrent = Math.max(0, (pc.hpCurrent || 0) - val);
            if (pc.hpCurrent <= 0 && sc.concentration?.spellName) {
                sc.concentration = null;
                showToast(`◆ Concentração de <strong>${escapeHtml(pc.name)}</strong> encerrada (0 PV).`, 3000);
            }
            saveDmState();
            renderParty();
        });

        card.querySelector('[data-hp-act="heal"]').addEventListener('click', () => {
            const val = parseInt(deltaInput.value, 10) || 0;
            if (val <= 0) return;
            pc.hpCurrent = Math.min(effMax, (pc.hpCurrent || 0) + val);
            saveDmState();
            renderParty();
        });

        card.querySelector('[data-hp-act="temp"]').addEventListener('click', () => {
            const val = parseInt(deltaInput.value, 10) || 0;
            if (val <= 0) return;
            pc.hpTemp = Math.max(pc.hpTemp || 0, val);
            saveDmState();
            renderParty();
        });

        card.querySelector('[data-clear-temp]')?.addEventListener('click', () => {
            pc.hpTemp = 0;
            saveDmState();
            renderParty();
        });

        card.querySelectorAll('.dm-secret-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const mod = parseInt(btn.dataset.secretMod, 10) || 0;
                rollDice(`${pc.name} • ${btn.dataset.secretLabel} (Mestre)`, `1d20${fmtMod(mod)}`);
            });
        });

        card.querySelector('.dm-cond-select').addEventListener('change', (e) => {
            const condId = e.target.value;
            if (!condId) return;
            if (!pc.conditions.includes(condId)) pc.conditions.push(condId);
            saveDmState();
            renderParty();
        });

        card.querySelectorAll('[data-remove-cond]').forEach(tag => {
            tag.addEventListener('click', () => {
                pc.conditions = pc.conditions.filter(id => id !== tag.dataset.removeCond);
                saveDmState();
                renderParty();
            });
        });

        card.querySelector('[data-clear-conc]')?.addEventListener('click', () => {
            sc.concentration = null;
            saveDmState();
            renderParty();
        });

        card.querySelectorAll('[data-slot-lvl]').forEach(pill => {
            const lvl = parseInt(pill.dataset.slotLvl, 10);
            pill.addEventListener('click', () => {
                const s = sc.slots[lvl];
                if (s && s.used < s.max) {
                    s.used++;
                    if (profile.casterType === 'pact' && profile.pactSlots?.level === lvl) sc.pactUsed = s.used;
                    saveDmState();
                    renderParty();
                    renderInitiativeTab();
                }
            });
            pill.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                const s = sc.slots[lvl];
                if (s && s.used > 0) {
                    s.used--;
                    if (profile.casterType === 'pact' && profile.pactSlots?.level === lvl) sc.pactUsed = s.used;
                    saveDmState();
                    renderParty();
                    renderInitiativeTab();
                }
            });
        });

        card.querySelector('[data-pact-slot]')?.addEventListener('click', () => {
            if (profile.pactSlots && (sc.pactUsed || 0) < profile.pactSlots.count) {
                sc.pactUsed = (sc.pactUsed || 0) + 1;
                saveDmState();
                renderParty();
                renderInitiativeTab();
            }
        });
        card.querySelector('[data-pact-slot]')?.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            if ((sc.pactUsed || 0) > 0) {
                sc.pactUsed--;
                saveDmState();
                renderParty();
                renderInitiativeTab();
            }
        });

        card.querySelector('[data-recover-pc-slots]')?.addEventListener('click', () => {
            for (let lvl = 1; lvl <= 9; lvl++) {
                if (sc.slots[lvl]) sc.slots[lvl].used = 0;
            }
            sc.pactUsed = 0;
            saveDmState();
            renderParty();
            renderInitiativeTab();
            showToast(`🔮 Espaços de magia de <strong>${escapeHtml(pc.name)}</strong> recuperados!`, 2600);
        });

        listEl.appendChild(card);
    });
}

function bindEvents() {
    document.querySelectorAll('.dm-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.dmTab;
            document.querySelectorAll('.dm-tab-btn').forEach(b => b.classList.toggle('active', b === btn));
            document.querySelectorAll('.dm-pane').forEach(p => {
                const isTarget = p.id === `dm-tab-${target}`;
                p.classList.toggle('active', isTarget);
                p.classList.toggle('hidden', !isTarget);
            });
        });
    });

    document.getElementById('btn-open-sessions')?.addEventListener('click', () => {
        openSessionsDrawer();
    });

    const fileInput = document.getElementById('import-party-file');
    document.getElementById('btn-import-party')?.addEventListener('click', () => {
        if (fileInput) fileInput.value = '';
        fileInput?.click();
    });

    fileInput?.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        let totalImported = 0;
        for (const file of files) {
            try {
                const text = await file.text();
                const parsed = JSON.parse(text);
                const list = importPartyMembers(parsed);
                totalImported += list.length;
            } catch (err) {
                console.error(`Erro ao importar ${file.name}:`, err);
            }
        }

        if (totalImported > 0) {
            renderParty();
            showToast(`📥 <strong>${totalImported}</strong> ficha(s) importada(s) para o Grupo!`, 3200);
        } else {
            showToast('<strong>Nenhum JSON válido</strong> de ficha encontrado.', 3200);
        }
    });

    document.getElementById('btn-dm-rest-short')?.addEventListener('click', () => {
        const party = getDmState().party || [];
        if (party.length === 0) return;
        party.forEach(pc => {
            const { sc, profile } = ensurePcSlots(pc);
            if (profile.pactSlots) {
                sc.pactUsed = 0;
                if (profile.casterType === 'pact' && sc.slots[profile.pactSlots.level]) {
                    sc.slots[profile.pactSlots.level].used = 0;
                }
            }
        });
        saveDmState(true);
        renderParty();
        renderInitiativeTab();
        showToast('⛺ <strong>Descanso Curto</strong> aplicado ao grupo (espaços de Pacto restaurados).', 3000);
    });

    document.getElementById('btn-dm-rest-long')?.addEventListener('click', () => {
        const party = getDmState().party || [];
        if (party.length === 0) return;
        party.forEach(pc => {
            const { sc } = ensurePcSlots(pc);
            if ((pc.exhaustion || 0) > 0 && pc.exhaustion < 6) pc.exhaustion--;
            pc.hpCurrent = getEffectiveMaxHp(pc);
            pc.hpTemp = 0;
            sc.concentration = null;
            sc.pactUsed = 0;
            pc.spellRecoveryUsed = { arcane: false, natural: false };
            for (let lvl = 1; lvl <= 9; lvl++) {
                if (sc.slots[lvl]) sc.slots[lvl].used = 0;
            }
        });
        saveDmState(true);
        renderParty();
        renderInitiativeTab();
        showToast('🌙 <strong>Descanso Longo</strong> aplicado a todo o grupo!', 3000);
    });
}

function renderAllDmTabs() {
    renderLookupTab();
    renderParty();
    renderMonstersTab();
    renderSessionsDrawer();
    renderNpcsTab();
    renderInitiativeTab();
    postStoreToSheetFrame();
    renderMapsTab();
    syncSheetTabRoleUi();
}

// ==========================================
// ARRANQUE DA APLICAÇÃO
// ==========================================

async function boot() {
    await initDmStorage();

    bindEvents();
    initCampaignBar(renderAllDmTabs);
    initSheetTabRole();
    if (typeof initStorageBadge === 'function') {
        initStorageBadge();
    }
    initSessionsModule();
    initLookupModule();
    initMapsModule();

    initMonstersModule({
        onAddToInitiative: (mon, tabIdx) => addMonsterInstanceToInitiative(mon, tabIdx)
    });

    initInitiativeModule({
        onSync: () => {
            renderParty();
            renderMonstersTab();
        }
    });

    initNpcsModule({
        onSendToCombat: () => renderInitiativeTab()
    });

    renderAllDmTabs();
}

window.addEventListener('ts:dmStorageHydrated', () => {
    renderCampaignSelector();
    renderAllDmTabs();
});

boot();

// Sincronização automática de PV, Condições e Espaços de Magia vindo da Ficha 5e (via TaleSpire)
function findSyncedTargets(state, name) {
    const targetKey = normKey(name);
    const partyList = state.party || [];
    const pc = partyList.find(p => normKey(p.name) === targetKey);
    const initEntry = (state.initiative?.entries || []).find(
        e => (pc && e.refId === pc.id) || normKey(e.name) === targetKey
    );

    console.log('[SYNC DEBUG]', {
        recebido: name,
        encontrouNoGrupo: Boolean(pc),
        encontrouNoCombate: Boolean(initEntry),
        nomesNoGrupo: partyList.map(p => p.name)
    });

    return { pc, initEntry };
}

window.addEventListener('ts:playerHpSync', (ev) => {
    const { name, hpCurrent, hpTemp } = ev.detail || {};
    if (!name) return;

    const state = getDmState();
    const { pc, initEntry } = findSyncedTargets(state, name);
    if (!pc && !initEntry) return;

    const oldHp = pc
        ? Math.max(0, parseInt(pc.hpCurrent, 10) || 0)
        : Math.max(0, parseInt(initEntry.hpCurrent, 10) || 0);
    const oldTemp = pc
        ? Math.max(0, parseInt(pc.hpTemp, 10) || 0)
        : Math.max(0, parseInt(initEntry.hpTemp, 10) || 0);

    const maxHp = pc
        ? getEffectiveMaxHp(pc)
        : Math.max(1, parseInt(initEntry.hpMax, 10) || 1);
    const newHp = Math.max(0, Math.min(maxHp, parseInt(hpCurrent, 10) || 0));
    const newTemp = hpTemp !== null && hpTemp !== undefined ? Math.max(0, parseInt(hpTemp, 10) || 0) : oldTemp;

    if (newHp === oldHp && newTemp === oldTemp) return;

    if (pc) {
        pc.hpCurrent = newHp;
        pc.hpTemp = newTemp;
    }
    if (initEntry) {
        initEntry.hpCurrent = newHp;
        initEntry.hpTemp = newTemp;
    }

    saveDmState();
    renderParty();
    renderInitiativeTab();

    const displayName = pc?.name || initEntry?.name || name;
    const tempTxt = newTemp > 0 ? ` (+${newTemp} temp)` : (oldTemp > 0 ? ' (temp zerado)' : '');
    showToast(`❤️ <strong>${escapeHtml(displayName)}</strong>: <strong>${newHp}/${maxHp} PV</strong>${tempTxt}`, 3200);

    appendTableLog(`${displayName}: ${newHp}/${maxHp} PV${tempTxt}`);
});

function resolveConditionIds(rawList = []) {
    const ids = [];
    (Array.isArray(rawList) ? rawList : []).forEach(item => {
        const key = normKey(item);
        if (!key) return;
        const def = CONDITIONS_5E.find(c => normKey(c.id) === key || normKey(c.name) === key);
        if (def && !ids.includes(def.id)) ids.push(def.id);
    });
    return ids;
}

window.addEventListener('ts:playerConditionsSync', (ev) => {
    const { name, conditions } = ev.detail || {};
    if (!name) return;

    const state = getDmState();
    const { pc, initEntry } = findSyncedTargets(state, name);
    if (!pc && !initEntry) return;

    const nextIds = resolveConditionIds(conditions);
    if (pc) pc.conditions = [...nextIds];
    if (initEntry) initEntry.conditions = [...nextIds];

    saveDmState();
    renderParty();
    renderInitiativeTab();

    const displayName = pc?.name || initEntry?.name || name;
    const labels = nextIds.map(id => CONDITIONS_5E.find(c => c.id === id)?.name || id);
    const label = labels.length ? labels.join(', ') : 'Nenhuma';
    showToast(`⚡ <strong>${escapeHtml(displayName)}</strong> — Condições: ${escapeHtml(label)}`, 3200);

    appendTableLog(`${displayName}: Condições → ${label}`);
});

window.addEventListener('ts:playerSpellSlotsSync', (ev) => {
    const { name, slots, pact, reason } = ev.detail || {};
    if (!name) return;

    const state = getDmState();
    const { pc } = findSyncedTargets(state, name);
    if (!pc) return;

    const { sc, profile } = ensurePcSlots(pc);
    const changes = [];
    let totalDiff = 0;
    const purePactLvl = (profile.casterType === 'pact' && profile.pactSlots?.count > 0)
        ? profile.pactSlots.level
        : null;

    Object.entries(slots || {}).forEach(([lvlStr, info]) => {
        const lvl = parseInt(lvlStr, 10);
        if (pact && lvl === purePactLvl) return;
        const s = sc.slots?.[lvl];
        if (!s || !info) return;

        const oldMax = s.max || 0;
        const oldUsed = s.used || 0;
        const oldRem = Math.max(0, oldMax - oldUsed);

        if (info.max > 0 && info.max !== oldMax) {
            s.max = info.max;
            sc.manualSlots = true;
        }

        const newUsed = Math.max(0, Math.min(s.max, s.max - info.rem));
        const newRem = Math.max(0, s.max - newUsed);

        if (newUsed !== oldUsed || s.max !== oldMax) {
            s.used = newUsed;
            const diff = newRem - oldRem;
            totalDiff += diff;
            const diffTxt = diff !== 0 ? ` (${diff > 0 ? '+' : ''}${diff})` : '';
            changes.push(`${lvl}º: ${newRem}/${s.max}${diffTxt}`);
        }
    });

    if (pact && (profile.pactSlots || pact.max > 0)) {
        const pactLvl = pact.level || profile.pactSlots?.level || null;
        const pMax = pact.max > 0 ? pact.max : (profile.pactSlots?.count || 0);
        if (pMax > 0) {
            const oldPactUsed = purePactLvl && sc.slots?.[purePactLvl]
                ? (sc.slots[purePactLvl].used || 0)
                : (sc.pactUsed || 0);
            const oldPactMax = purePactLvl && sc.slots?.[purePactLvl]?.max
                ? sc.slots[purePactLvl].max
                : (profile.pactSlots?.count || pMax);
            const oldPactRem = Math.max(0, oldPactMax - oldPactUsed);

            const newPactUsed = Math.max(0, Math.min(pMax, pMax - pact.rem));
            const newPactRem = Math.max(0, pMax - newPactUsed);

            if (newPactUsed !== oldPactUsed || pMax !== oldPactMax) {
                sc.pactUsed = newPactUsed;
                if (profile.casterType === 'pact' && pactLvl && sc.slots?.[pactLvl]) {
                    if (pMax !== sc.slots[pactLvl].max) {
                        sc.slots[pactLvl].max = pMax;
                        sc.manualSlots = true;
                    }
                    sc.slots[pactLvl].used = newPactUsed;
                }
                const diff = newPactRem - oldPactRem;
                totalDiff += diff;
                const diffTxt = diff !== 0 ? ` (${diff > 0 ? '+' : ''}${diff})` : '';
                const pactLabel = pactLvl ? `Pacto ${pactLvl}º` : 'Pacto';
                changes.push(`${pactLabel}: ${newPactRem}/${pMax}${diffTxt}`);
            }
        }
    }

    if (changes.length === 0) return;

    saveDmState();
    renderParty();
    renderInitiativeTab();

    const displayName = pc.name || name;
    const actionLabel = totalDiff < 0
        ? 'gastou espaço'
        : (totalDiff > 0 ? 'recuperou espaço' : 'atualizou espaços');
    const icon = totalDiff < 0 ? '✨' : '🔮';
    const reasonTxt = reason ? ` • ${reason}` : '';
    const summary = changes.join(', ');

    showToast(
        `${icon} <strong>${escapeHtml(displayName)}</strong> (${actionLabel}${escapeHtml(reasonTxt)}): <strong>${escapeHtml(summary)}</strong>`,
        3600
    );

    appendTableLog(`${displayName}: Magia (${summary})${reasonTxt}`);
});
window.addEventListener('ts:playerXpSync', (ev) => {
    const { name, xpTotal, delta } = ev.detail || {};
    if (!name) return;

    const totalFmt = Math.max(0, parseInt(xpTotal, 10) || 0).toLocaleString('pt-BR');
    const diff = delta !== null && delta !== undefined ? parseInt(delta, 10) : null;
    const line = (diff !== null && !Number.isNaN(diff) && diff !== 0)
        ? `${name}: ${diff > 0 ? '+' : ''}${diff.toLocaleString('pt-BR')} XP (Total: ${totalFmt} XP)`
        : `${name}: ${totalFmt} XP`;

    appendTableLog(line);
    showToast(`⭐ <strong>${escapeHtml(line)}</strong>`, 3200);
});

window.addEventListener('ts:externalRoll', (ev) => {
    const { label, total } = ev.detail || {};
    if (!label || total === undefined || total === null) return;
    appendTableLog(`🎲 ${label}: ${total}`);
});