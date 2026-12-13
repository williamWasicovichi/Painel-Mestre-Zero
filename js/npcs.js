import { getDmState, saveDmState } from './storage.js';
import { showToast } from './talespire.js';

const FIRST_NAMES = [
    'Aldric', 'Bram', 'Caelum', 'Darian', 'Elara', 'Faelar', 'Garrick', 'Helena',
    'Ivor', 'Jora', 'Kael', 'Lyra', 'Marek', 'Nadia', 'Orin', 'Petra',
    'Quentin', 'Rowan', 'Soren', 'Talia', 'Ulric', 'Vesper', 'Wren', 'Yara', 'Zane'
];

const LAST_NAMES = [
    'Ferreiro', 'Corvo', 'Valen', 'Pedralta', 'Sombrio', 'Lobo', 'Vento-Frio',
    'Montenegro', 'Cinza', 'Bravura', 'Ourofino', 'Cardoso', 'Ribeiro', 'Alvorada',
    'Espinho', 'Martelo', 'Silva', 'Norte', 'Estrela', 'Cavalcante'
];

const RACES = [
    'Humano', 'Elfo', 'Anão', 'Halfling', 'Meio-Elfo', 'Meio-Orc',
    'Gnomo', 'Tiefling', 'Draconato', 'Goblin', 'Aasimar', 'Tabaxi'
];

const ROLES = [
    'Taverneiro', 'Ferreiro', 'Mercador', 'Guarda da Cidade', 'Sacerdote',
    'Alquimista', 'Ladrão de Guilda', 'Nobre Local', 'Bardo Viajante',
    'Caçador de Recompensas', 'Escriba', 'Capitão de Navio', 'Curandeiro',
    'Informante', 'Mago Recluso', 'Estalajadeiro', 'Cartógrafo'
];

const APPEARANCES = [
    'Cicatriz funda no rosto', 'Olhos de cores diferentes', 'Voz rouca e baixa',
    'Usa um anel de sinete gasto', 'Manca levemente da perna esquerda',
    'Sempre mastiga um graveto', 'Roupas impecáveis apesar da poeira',
    'Tatuagem arcana no pulso', 'Cabelo branco prematuro', 'Sorriso nervoso constante',
    'Cheira a especiarias e fumaça', 'Mãos manchadas de tinta ou fuligem'
];

const TRAITS = [
    'Desconfiado com estranhos, mas leal aos amigos',
    'Fala rápido e muda de assunto toda hora',
    'Extremamente educado, mesmo ao ameaçar alguém',
    'Obcecado por moedas antigas e boatos',
    'Sempre otimista, ignora o perigo óbvio',
    'Ranzinza por fora, mas ajuda quem precisa',
    'Supersticioso com presságios e números',
    'Orgulhoso demais para admitir um erro',
    'Calmo e calculista, mede cada palavra',
    'Curioso sem limites sobre magia e monstros'
];

const SECRETS = [
    'Está endividado com a guilda de ladrões local',
    'Testemunhou um crime de um nobre influente',
    'Esconde um item mágico roubado no porão',
    'É um espião trabalhando para outra cidade',
    'Fugiu do próprio passado sob um nome falso',
    'Fez um pacto menor e busca como quebrá-lo',
    'Sabe a localização de uma ruína esquecida',
    'Protege um parente procurado pela guarda',
    'Envenenou um rival anos atrás e teme ser descoberto',
    'Não tem segredo sombrio — só quer juntar dinheiro e aposentar'
];

let npcUi = {
    search: '',
    expandedId: null,
    onSendToCombat: null
};

function esc(str = '') {
    return String(str ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function norm(str = '') {
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function createRandomNpc() {
    const dex = 8 + Math.floor(Math.random() * 8); // 8 a 15
    const hp = 8 + Math.floor(Math.random() * 20); // 8 a 27
    return {
        id: `npc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
        race: pick(RACES),
        role: pick(ROLES),
        location: '',
        appearance: pick(APPEARANCES),
        trait: pick(TRAITS),
        secret: pick(SECRETS),
        notes: '',
        ac: 10 + Math.floor((dex - 10) / 2),
        hpMax: hp,
        hpCurrent: hp,
        dexMod: Math.floor((dex - 10) / 2)
    };
}

export function initNpcsModule({ onSendToCombat } = {}) {
    npcUi.onSendToCombat = onSendToCombat || null;
    renderNpcsTab();
}

export function renderNpcsTab() {
    const container = document.getElementById('dm-tab-npcs');
    if (!container) return;

    const state = getDmState();
    if (!Array.isArray(state.npcs)) state.npcs = [];

    const q = norm(npcUi.search.trim());
    const filtered = q
        ? state.npcs.filter(n =>
            norm(n.name).includes(q)
            || norm(n.race).includes(q)
            || norm(n.role).includes(q)
            || norm(n.location).includes(q)
            || norm(n.notes).includes(q)
            || norm(n.secret).includes(q)
        )
        : state.npcs;

    container.innerHTML = `
        <div class="dm-npc-toolbar">
            <button type="button" class="btn-small" id="btn-npc-random">🎲 GERAR NPC</button>
            <button type="button" class="btn-outline" id="btn-npc-blank">+ MANUAL</button>
            <span class="rest-counter-pill">${state.npcs.length} ${state.npcs.length === 1 ? 'NPC' : 'NPCs'}</span>
        </div>

        <div class="dm-npc-search-row">
            <input type="text" id="dm-npc-search" class="dm-campaign-input"
                placeholder="Buscar NPC por nome, raça, ocupação, local ou segredo..."
                value="${esc(npcUi.search)}">
            ${npcUi.search ? '<button type="button" class="btn-outline" id="btn-npc-clear-search">LIMPAR</button>' : ''}
        </div>

        <div class="dm-npc-list">
            ${filtered.length === 0
                ? `<p class="empty-msg">${state.npcs.length === 0
                    ? 'Nenhum NPC salvo nesta campanha.<br>Clique em <strong>🎲 GERAR NPC</strong> para criar um na hora.'
                    : 'Nenhum NPC encontrado para essa busca.'}</p>`
                : filtered.map(npc => renderNpcCard(npc)).join('')
            }
        </div>
    `;

    bindNpcEvents(container, state);
}

function renderNpcCard(npc) {
    const isOpen = npcUi.expandedId === npc.id;
    return `
        <article class="ddb-box dm-npc-card">
            <div class="dm-npc-head" data-npc-toggle="${npc.id}">
                <div class="dm-npc-head-info">
                    <div class="dm-npc-name-line">
                        <strong>${esc(npc.name)}</strong>
                        ${npc.location ? `<span class="dm-mini-pill">📍 ${esc(npc.location)}</span>` : ''}
                    </div>
                    <div class="label-xs">${esc(npc.race)} • ${esc(npc.role)} • CA ${npc.ac || 10} • PV ${npc.hpCurrent ?? npc.hpMax ?? 10}</div>
                </div>
                <div class="dm-npc-head-actions">
                    <button type="button" class="btn-outline" data-npc-combat="${npc.id}" title="Enviar para a fila de Combate">⚔️</button>
                    <button type="button" class="btn-del" data-npc-del="${npc.id}" title="Excluir NPC">🗑</button>
                    <span>${isOpen ? '▲' : '▼'}</span>
                </div>
            </div>

            ${!isOpen ? `
                <div class="dm-npc-preview">
                    ${npc.appearance ? `<div><span class="label-xs">APARÊNCIA:</span> ${esc(npc.appearance)}</div>` : ''}
                    ${npc.trait ? `<div><span class="label-xs">TRAÇO:</span> ${esc(npc.trait)}</div>` : ''}
                    ${npc.secret ? `<div class="dm-npc-secret-line"><span class="label-xs">SEGREDO:</span> ${esc(npc.secret)}</div>` : ''}
                </div>
            ` : `
                <div class="dm-npc-editor" data-npc-edit="${npc.id}">
                    <div class="dm-npc-grid-2">
                        <input type="text" class="dm-campaign-input" data-field="name" value="${esc(npc.name)}" placeholder="Nome">
                        <input type="text" class="dm-campaign-input" data-field="location" value="${esc(npc.location || '')}" placeholder="Local / Facção (ex.: Taverna do Javali)">
                    </div>
                    <div class="dm-npc-grid-2">
                        <input type="text" class="dm-campaign-input" data-field="race" value="${esc(npc.race || '')}" placeholder="Raça">
                        <input type="text" class="dm-campaign-input" data-field="role" value="${esc(npc.role || '')}" placeholder="Ocupação / Papel">
                    </div>
                    <div class="dm-npc-grid-3">
                        <label class="dm-npc-num-field"><span class="label-xs">CA</span><input type="number" class="dm-campaign-input" data-field="ac" value="${npc.ac ?? 10}"></label>
                        <label class="dm-npc-num-field"><span class="label-xs">PV</span><input type="number" class="dm-campaign-input" data-field="hpMax" value="${npc.hpMax ?? 10}"></label>
                        <label class="dm-npc-num-field"><span class="label-xs">MOD DES</span><input type="number" class="dm-campaign-input" data-field="dexMod" value="${npc.dexMod ?? 0}"></label>
                    </div>
                    <input type="text" class="dm-campaign-input" data-field="appearance" value="${esc(npc.appearance || '')}" placeholder="Aparência marcante">
                    <input type="text" class="dm-campaign-input" data-field="trait" value="${esc(npc.trait || '')}" placeholder="Traço de personalidade">
                    <input type="text" class="dm-campaign-input" data-field="secret" value="${esc(npc.secret || '')}" placeholder="Segredo / Objetivo">
                    <textarea class="dm-session-summary" rows="2" data-field="notes" placeholder="Anotações extras sobre interações com o grupo...">${esc(npc.notes || '')}</textarea>
                    <div class="dm-npc-editor-actions">
                        <button type="button" class="btn-outline" data-npc-reroll="${npc.id}">🎲 RE-SORTEAR TRAÇOS</button>
                        <button type="button" class="btn-small" data-npc-done="${npc.id}">CONCLUIR</button>
                    </div>
                </div>
            `}
        </article>
    `;
}

function bindNpcEvents(container, state) {
    container.querySelector('#btn-npc-random')?.addEventListener('click', () => {
        const npc = createRandomNpc();
        state.npcs.unshift(npc);
        npcUi.expandedId = npc.id;
        saveDmState();
        renderNpcsTab();
        showToast(`🎭 NPC <strong>${esc(npc.name)}</strong> gerado!`, 2400);
    });

    container.querySelector('#btn-npc-blank')?.addEventListener('click', () => {
        const npc = {
            id: `npc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            name: `Novo NPC ${state.npcs.length + 1}`,
            race: 'Humano',
            role: 'Plebeu',
            location: '',
            appearance: '',
            trait: '',
            secret: '',
            notes: '',
            ac: 10,
            hpMax: 10,
            hpCurrent: 10,
            dexMod: 0
        };
        state.npcs.unshift(npc);
        npcUi.expandedId = npc.id;
        saveDmState();
        renderNpcsTab();
    });

    const searchInp = container.querySelector('#dm-npc-search');
    searchInp?.addEventListener('input', (e) => {
        npcUi.search = e.target.value;
        const pos = e.target.selectionStart;
        renderNpcsTab();
        const next = container.querySelector('#dm-npc-search');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
    });

    container.querySelector('#btn-npc-clear-search')?.addEventListener('click', () => {
        npcUi.search = '';
        renderNpcsTab();
    });

    // Abrir/fechar edição do NPC
    container.querySelectorAll('[data-npc-toggle]').forEach(head => {
        head.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;
            const id = head.dataset.npcToggle;
            npcUi.expandedId = npcUi.expandedId === id ? null : id;
            renderNpcsTab();
        });
    });

    // Salvar campos editados
    container.querySelectorAll('[data-npc-edit]').forEach(editor => {
        const npc = state.npcs.find(n => n.id === editor.dataset.npcEdit);
        if (!npc) return;

        editor.querySelectorAll('[data-field]').forEach(inp => {
            inp.addEventListener('change', () => {
                const field = inp.dataset.field;
                if (field === 'ac' || field === 'dexMod') {
                    npc[field] = parseInt(inp.value, 10) || 0;
                } else if (field === 'hpMax') {
                    const hp = Math.max(1, parseInt(inp.value, 10) || 1);
                    npc.hpMax = hp;
                    npc.hpCurrent = hp;
                } else {
                    npc[field] = inp.value;
                }
                saveDmState();
            });
        });
    });

    container.querySelectorAll('[data-npc-done]').forEach(btn => {
        btn.addEventListener('click', () => {
            npcUi.expandedId = null;
            renderNpcsTab();
        });
    });

    container.querySelectorAll('[data-npc-reroll]').forEach(btn => {
        btn.addEventListener('click', () => {
            const npc = state.npcs.find(n => n.id === btn.dataset.npcReroll);
            if (!npc) return;
            npc.appearance = pick(APPEARANCES);
            npc.trait = pick(TRAITS);
            npc.secret = pick(SECRETS);
            saveDmState();
            renderNpcsTab();
        });
    });

    // Mandar NPC para a fila de Combate
    container.querySelectorAll('[data-npc-combat]').forEach(btn => {
        btn.addEventListener('click', () => {
            const npc = state.npcs.find(n => n.id === btn.dataset.npcCombat);
            if (!npc) return;
            state.initiative.entries.push({
                id: `init_npc_${npc.id}_${Date.now()}`,
                kind: 'manual',
                refId: null,
                name: npc.name,
                init: null,
                dexMod: parseInt(npc.dexMod, 10) || 0,
                ac: parseInt(npc.ac, 10) || 10,
                hpCurrent: parseInt(npc.hpCurrent ?? npc.hpMax, 10) || 10,
                hpMax: parseInt(npc.hpMax, 10) || 10
            });
            saveDmState();
            showToast(`⚔️ <strong>${esc(npc.name)}</strong> enviado para o Combate!`, 2400);
            if (npcUi.onSendToCombat) npcUi.onSendToCombat();
        });
    });

    // Excluir NPC (confirmação em 2 cliques)
    container.querySelectorAll('[data-npc-del]').forEach(btn => {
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
            const id = btn.dataset.npcDel;
            state.npcs = state.npcs.filter(n => n.id !== id);
            if (npcUi.expandedId === id) npcUi.expandedId = null;
            saveDmState();
            renderNpcsTab();
            showToast('🗑 NPC excluído.', 2200);
        });
    });
}