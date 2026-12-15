import { getDmState, saveDmState, getActiveCampaign } from './storage.js';
import { getTotalLevel } from './engine.js';
import { showToast } from './talespire.js';

// Tabela oficial de XP D&D 5e (níveis 1 a 20)
const XP_TABLE_5E = [
    0, 0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000,
    64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000
];

const ENTRY_TYPES = {
    encounter:     { label: 'Encontro',          icon: '⚔️', tone: 'is-encounter' },
    puzzle:        { label: 'Puzzle',            icon: '🧩', tone: 'is-puzzle' },
    arc:           { label: 'Conclusão de Arco', icon: '🏆', tone: 'is-arc' },
    xp_group:      { label: 'XP Conjunto',       icon: '👥', tone: 'is-group' },
    xp_individual: { label: 'XP Individual',     icon: '👤', tone: 'is-indiv' },
    table_log:     { label: 'Log da Mesa', icon: '🎲', tone: 'is-group' },
};

const CAL_EVENT_TYPES = {
    combat:    { label: 'Combate / Confronto', tone: 'is-encounter' },
    travel:    { label: 'Viagem / Exploração', tone: 'is-travel' },
    social:    { label: 'Social / Intriga',    tone: 'is-puzzle' },
    milestone: { label: 'Marco / Evento',      tone: 'is-arc' },
    rest:      { label: 'Descanso / Downtime', tone: 'is-group' }
};

const CAL_PRESETS = {
    harptos: {
        label: 'Harptos (Forgotten Realms)',
        suffix: 'DR',
        weekdays: ['Dia 1', 'Dia 2', 'Dia 3', 'Dia 4', 'Dia 5', 'Dia 6', 'Dia 7', 'Dia 8', 'Dia 9', 'Dia 10'],
        months: [
            { name: 'Hammer', days: 30 }, { name: 'Alturiak', days: 30 }, { name: 'Ches', days: 30 },
            { name: 'Tarsakh', days: 30 }, { name: 'Mirtul', days: 30 }, { name: 'Kythorn', days: 30 },
            { name: 'Flamerule', days: 30 }, { name: 'Eleasis', days: 30 }, { name: 'Eleint', days: 30 },
            { name: 'Marpenoth', days: 30 }, { name: 'Uktar', days: 30 }, { name: 'Nightal', days: 30 }
        ]
    },
    gregorian: {
        label: 'Gregoriano',
        suffix: '',
        weekdays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
        months: [
            { name: 'Janeiro', days: 31 }, { name: 'Fevereiro', days: 28 }, { name: 'Março', days: 31 },
            { name: 'Abril', days: 30 }, { name: 'Maio', days: 31 }, { name: 'Junho', days: 30 },
            { name: 'Julho', days: 31 }, { name: 'Agosto', days: 31 }, { name: 'Setembro', days: 30 },
            { name: 'Outubro', days: 31 }, { name: 'Novembro', days: 30 }, { name: 'Dezembro', days: 31 }
        ]
    },
    custom: {
        label: 'Customizado (12×30)',
        suffix: 'Era',
        weekdays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
        months: Array.from({ length: 12 }, (_, i) => ({ name: `Mês ${i + 1}`, days: 30 }))
    }
};

const TIME_SHORTCUTS = [
    { label: 'Alvorada', h: 6, m: 0 },
    { label: 'Manhã', h: 9, m: 0 },
    { label: 'Meio-dia', h: 12, m: 0 },
    { label: 'Tarde', h: 15, m: 0 },
    { label: 'Entardecer', h: 18, m: 0 },
    { label: 'Noite', h: 21, m: 0 },
    { label: 'Meia-noite', h: 0, m: 0 }
];

let uiState = {
    isOpen: false,
    drawerTab: 'sessions', // 'sessions' | 'calendar' | 'cal_config'
    search: '',
    filter: 'all',
    showProgress: true,
    openSessionIds: new Set(),
    addingToSessionId: null,
    draftType: 'encounter',
    // Estado de visualização do Calendário
    viewYear: null,
    viewMonth: null,
    selectedDay: null,
    editingDateTime: false,
    addingCalEvent: false
};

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

function pad2(n) {
    return String(Math.max(0, parseInt(n, 10) || 0)).padStart(2, '0');
}

function todayBr() {
    const d = new Date();
    return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}

function ensureSessions(state) {
    if (!Array.isArray(state.sessions)) state.sessions = [];
    return state.sessions;
}

function clonePreset(presetKey) {
    const p = CAL_PRESETS[presetKey] || CAL_PRESETS.harptos;
    return {
        suffix: p.suffix,
        weekdays: [...p.weekdays],
        months: p.months.map(m => ({ name: m.name, days: m.days }))
    };
}

function ensureCalendar(state) {
    if (!state.calendar || typeof state.calendar !== 'object') {
        const base = clonePreset('harptos');
        state.calendar = {
            preset: 'harptos',
            suffix: base.suffix,
            weekdays: base.weekdays,
            months: base.months,
            year: 1492,
            month: 6,
            day: 1,
            hour: 8,
            minute: 0,
            events: []
        };
    }
    const cal = state.calendar;
    const fallback = clonePreset(cal.preset || 'harptos');

    if (typeof cal.suffix !== 'string') cal.suffix = fallback.suffix;
    if (!Array.isArray(cal.weekdays) || cal.weekdays.length === 0) cal.weekdays = fallback.weekdays;
    if (!Array.isArray(cal.months) || cal.months.length === 0) cal.months = fallback.months;
    if (!Array.isArray(cal.events)) cal.events = [];

    cal.months = cal.months.map((m, idx) => ({
        name: String(m?.name || `Mês ${idx + 1}`).trim() || `Mês ${idx + 1}`,
        days: Math.max(1, Math.min(99, parseInt(m?.days, 10) || 30))
    }));
    cal.weekdays = cal.weekdays.map((w, idx) => String(w || `Dia ${idx + 1}`).trim() || `Dia ${idx + 1}`);

    cal.month = Math.max(0, Math.min(cal.months.length - 1, parseInt(cal.month, 10) || 0));
    cal.day = Math.max(1, Math.min(cal.months[cal.month].days, parseInt(cal.day, 10) || 1));
    cal.year = Math.max(1, parseInt(cal.year, 10) || 1);
    cal.hour = Math.max(0, Math.min(23, parseInt(cal.hour, 10) || 0));
    cal.minute = Math.max(0, Math.min(59, parseInt(cal.minute, 10) || 0));

    if (uiState.viewYear === null) uiState.viewYear = cal.year;
    if (uiState.viewMonth === null || uiState.viewMonth >= cal.months.length) uiState.viewMonth = cal.month;
    if (uiState.selectedDay === null || uiState.selectedDay > cal.months[uiState.viewMonth].days) uiState.selectedDay = cal.day;

    return cal;
}

function getCalDateKey(y, m, d) {
    return `${y}-${m}-${d}`;
}

function getMonthStartWeekdayIndex(cal, year, monthIdx) {
    const daysPerYear = cal.months.reduce((sum, m) => sum + m.days, 0);
    let totalDays = Math.max(0, year - 1) * daysPerYear;
    for (let i = 0; i < monthIdx; i++) {
        totalDays += cal.months[i]?.days || 30;
    }
    return totalDays % cal.weekdays.length;
}

function formatInGameDate(cal, dateObj, includeTime = false) {
    if (!dateObj) return '';
    const mInfo = cal.months[dateObj.month] || cal.months[0];
    const suffix = cal.suffix ? ` ${cal.suffix}` : '';
    const base = `${dateObj.day} ${mInfo.name}, ${dateObj.year}${suffix}`;
    if (includeTime && dateObj.hour !== undefined) {
        return `${base} • ${pad2(dateObj.hour)}:${pad2(dateObj.minute || 0)}`;
    }
    return base;
}

function advanceCalendarMinutes(cal, deltaMinutes) {
    const months = cal.months;
    let totalMin = cal.hour * 60 + cal.minute + deltaMinutes;
    let dayDelta = Math.floor(totalMin / 1440);
    totalMin = ((totalMin % 1440) + 1440) % 1440;

    cal.hour = Math.floor(totalMin / 60);
    cal.minute = totalMin % 60;

    while (dayDelta > 0) {
        cal.day++;
        if (cal.day > months[cal.month].days) {
            cal.day = 1;
            cal.month++;
            if (cal.month >= months.length) {
                cal.month = 0;
                cal.year++;
            }
        }
        dayDelta--;
    }

    while (dayDelta < 0) {
        cal.day--;
        if (cal.day < 1) {
            cal.month--;
            if (cal.month < 0) {
                cal.month = months.length - 1;
                cal.year = Math.max(1, cal.year - 1);
            }
            cal.day = months[cal.month].days;
        }
        dayDelta++;
    }

    uiState.viewYear = cal.year;
    uiState.viewMonth = cal.month;
    uiState.selectedDay = cal.day;
}

function collectItemsByDateKey(state) {
    const cal = ensureCalendar(state);
    const sessions = ensureSessions(state);
    const map = new Map();

    const push = (key, item) => {
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(item);
    };

    cal.events.forEach(ev => {
        const key = getCalDateKey(ev.year, ev.month, ev.day);
        push(key, { source: 'calendar', data: ev });
    });

    sessions.forEach(sess => {
        (sess.entries || []).forEach(entry => {
            if (entry.inGameDate) {
                const d = entry.inGameDate;
                const key = getCalDateKey(d.year, d.month, d.day);
                push(key, { source: 'session', sessId: sess.id, sessTitle: sess.title, data: entry });
            }
        });
    });

    return map;
}

// ==========================================
// CÁLCULOS DE XP E FILTROS DE SESSÕES
// ==========================================

function computePartyXpSummary(state) {
    const party = state.party || [];
    const sessions = ensureSessions(state);
    const map = new Map();

    party.forEach(pc => {
        const baseXp = Math.max(0, parseInt(pc.xp ?? pc.experience ?? 0, 10) || 0);
        const level = Math.max(1, Math.min(20, getTotalLevel(pc)));
        map.set(pc.id, {
            id: pc.id,
            name: pc.name,
            level,
            baseXp,
            loggedXp: 0,
            totalXp: baseXp,
            nextLevelXp: level < 20 ? XP_TABLE_5E[level + 1] : null
        });
    });

    sessions.forEach(sess => {
        (sess.entries || []).forEach(entry => {
            if (entry.mode === 'individual' && entry.targetPcId) {
                const row = map.get(entry.targetPcId);
                if (row) row.loggedXp += (parseInt(entry.xp, 10) || 0);
            } else if (entry.mode === 'group' && Array.isArray(entry.participantIds) && entry.participantIds.length > 0) {
                const share = Math.floor((parseInt(entry.xp, 10) || 0) / entry.participantIds.length);
                entry.participantIds.forEach(pcId => {
                    const row = map.get(pcId);
                    if (row) row.loggedXp += share;
                });
            }
        });
    });

    map.forEach(row => {
        row.totalXp = row.baseXp + row.loggedXp;
        row.canLevelUp = row.nextLevelXp !== null && row.totalXp >= row.nextLevelXp;
    });

    return Array.from(map.values());
}

function computeSessionTotals(sess) {
    let totalGroupXp = 0;
    let totalIndivXp = 0;
    let puzzles = 0;
    let arcs = 0;
    let encounters = 0;

    (sess.entries || []).forEach(e => {
        const xp = parseInt(e.xp, 10) || 0;
        if (e.mode === 'individual') totalIndivXp += xp;
        else totalGroupXp += xp;

        if (e.type === 'encounter') encounters++;
        else if (e.type === 'puzzle') puzzles++;
        else if (e.type === 'arc') arcs++;
    });

    return { totalGroupXp, totalIndivXp, totalXp: totalGroupXp + totalIndivXp, encounters, puzzles, arcs };
}

function entryMatchesFilter(entry, filter) {
    if (filter === 'all') return true;
    if (filter === 'xp') return entry.type === 'xp_group' || entry.type === 'xp_individual' || (parseInt(entry.xp, 10) || 0) > 0;
    return entry.type === filter;
}

function sessionMatchesSearch(sess, query, partyById) {
    if (!query) return true;
    const q = norm(query);
    if (norm(sess.title).includes(q) || norm(sess.date).includes(q) || norm(sess.summary).includes(q)) {
        return true;
    }
    return (sess.entries || []).some(e => {
        const targetName = e.targetPcId ? (partyById.get(e.targetPcId)?.name || '') : '';
        return norm(e.title).includes(q)
            || norm(e.notes).includes(q)
            || norm(ENTRY_TYPES[e.type]?.label || '').includes(q)
            || norm(targetName).includes(q);
    });
}

// ==========================================
// API PÚBLICA
// ==========================================

export function logEncounterToActiveSession({ title, notes = '', totalXp = 0 }) {
    const state = getDmState();
    const sessions = ensureSessions(state);
    const cal = ensureCalendar(state);

    if (sessions.length === 0) {
        const first = {
            id: `sess_${Date.now()}`,
            number: 1,
            title: 'Sessão 1',
            date: todayBr(),
            summary: '',
            entries: []
        };
        sessions.unshift(first);
        uiState.openSessionIds.add(first.id);
    }

    const activeSess = sessions[0];
    const participantIds = (state.party || []).map(p => p.id);
    activeSess.entries.unshift({
        id: `ent_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        type: 'encounter',
        title: title || 'Encontro',
        notes,
        xp: Math.max(0, parseInt(totalXp, 10) || 0),
        mode: 'group',
        participantIds,
        targetPcId: null,
        inGameDate: { year: cal.year, month: cal.month, day: cal.day, hour: cal.hour, minute: cal.minute },
        createdAt: Date.now()
    });

    saveDmState();
    if (uiState.isOpen) renderSessionsDrawer();
    showToast(`<strong>${esc(title || 'Encontro')}</strong> registrado na ${esc(activeSess.title)} (${esc(formatInGameDate(cal, cal))})!`, 2800);
}

export function logTableEventToActiveSession({ title, notes = '' }) {
    const state = getDmState();
    const sessions = ensureSessions(state);
    const cal = ensureCalendar(state);

    if (sessions.length === 0) {
        const first = {
            id: `sess_${Date.now()}`,
            number: 1,
            title: 'Sessão 1',
            date: todayBr(),
            summary: '',
            entries: []
        };
        sessions.unshift(first);
        uiState.openSessionIds.add(first.id);
    }

    const now = new Date();
    const hora = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const activeSess = sessions[0];

    activeSess.entries.unshift({
        id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        type: 'table_log',
        title: `[${hora}] ${title}`,
        notes,
        xp: 0,
        mode: 'group',
        participantIds: [],
        targetPcId: null,
        inGameDate: { year: cal.year, month: cal.month, day: cal.day, hour: cal.hour, minute: cal.minute },
        createdAt: Date.now()
    });

    saveDmState();
    if (uiState.isOpen) renderSessionsDrawer();
}

export function openSessionsDrawer(initialTab = 'sessions') {
    uiState.isOpen = true;
    if (['sessions', 'calendar', 'cal_config'].includes(initialTab)) {
        uiState.drawerTab = initialTab;
    }
    const state = getDmState();
    const sessions = ensureSessions(state);
    ensureCalendar(state);
    if (sessions.length > 0 && uiState.openSessionIds.size === 0) {
        uiState.openSessionIds.add(sessions[0].id);
    }
    renderSessionsDrawer();
}

export function closeSessionsDrawer() {
    uiState.isOpen = false;
    uiState.editingDateTime = false;
    const backdrop = document.getElementById('dm-sessions-drawer');
    if (backdrop) backdrop.classList.add('hidden');
}

export function initSessionsModule() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && uiState.isOpen) {
            if (uiState.editingDateTime) {
                uiState.editingDateTime = false;
                renderSessionsDrawer();
            } else {
                closeSessionsDrawer();
            }
        }
    });
}

// ==========================================
// RENDERIZAÇÃO DA GAVETA (SESSÕES + CALENDÁRIO + CONFIG)
// ==========================================

export function renderSessionsDrawer() {
    const backdrop = document.getElementById('dm-sessions-drawer');
    if (!backdrop) return;

    if (!uiState.isOpen) {
        backdrop.classList.add('hidden');
        return;
    }

    backdrop.classList.remove('hidden');

    const state = getDmState();
    const sessions = ensureSessions(state);
    const cal = ensureCalendar(state);
    const party = state.party || [];
    const partyById = new Map(party.map(p => [p.id, p]));

    let bodyHtml = '';
    if (uiState.drawerTab === 'calendar') {
        bodyHtml = renderCalendarPane(state, cal);
    } else if (uiState.drawerTab === 'cal_config') {
        bodyHtml = renderCalendarConfigPane(cal);
    } else {
        bodyHtml = renderSessionsPane(state, sessions, cal, party, partyById);
    }

    backdrop.innerHTML = `
        <div class="dm-drawer-panel" role="dialog" aria-label="Sessões, XP e Calendário">
            <div class="dm-drawer-header">
                <h2>SESSÕES, XP &amp; CALENDÁRIO</h2>
                <button type="button" class="dm-drawer-close" id="btn-close-sessions" title="Fechar">✕</button>
            </div>

            <div class="dm-drawer-main-tabs">
                <button type="button" class="dm-seg-btn ${uiState.drawerTab === 'sessions' ? 'active' : ''}" data-drawer-tab="sessions">
                    SESSÕES (${sessions.length})
                </button>
                <button type="button" class="dm-seg-btn ${uiState.drawerTab === 'calendar' ? 'active' : ''}" data-drawer-tab="calendar">
                    CALENDÁRIO
                </button>
                <button type="button" class="dm-seg-btn ${uiState.drawerTab === 'cal_config' ? 'active' : ''}" data-drawer-tab="cal_config">
                    CONFIG. CALENDÁRIO
                </button>
            </div>

            <div class="dm-drawer-body">${bodyHtml}</div>
        </div>
    `;

    bindDrawerEvents(backdrop, state, sessions, cal, party);
}

function renderSessionsPane(state, sessions, cal, party, partyById) {
    const xpSummary = computePartyXpSummary(state);

    const filteredSessions = sessions.filter(sess => {
        if (!sessionMatchesSearch(sess, uiState.search, partyById)) return false;
        if (uiState.filter === 'all') return true;
        return (sess.entries || []).some(e => entryMatchesFilter(e, uiState.filter));
    });

    return `
        <div class="dm-drawer-card">
            <button type="button" class="dm-drawer-acc-head" id="btn-toggle-xp-progress">
                <div>
                    <div class="dm-drawer-acc-title">PROGRESSÃO &amp; XP DO GRUPO</div>
                    <div class="dm-drawer-acc-sub is-green">${party.length} ${party.length === 1 ? 'jogador' : 'jogadores'} • ${sessions.length} ${sessions.length === 1 ? 'sessão' : 'sessões'}</div>
                </div>
                <span>${uiState.showProgress ? '▲' : '▼'}</span>
            </button>
            ${uiState.showProgress ? `
                <div class="dm-xp-grid">
                    ${xpSummary.length === 0
                        ? '<p class="wiz-hint" style="margin:6px 0 0;">Importe fichas na aba GRUPO para acompanhar o XP individual e em conjunto.</p>'
                        : xpSummary.map(row => `
                            <div class="dm-xp-row ${row.canLevelUp ? 'is-levelup' : ''}">
                                <div>
                                    <strong>${esc(row.name)}</strong>
                                    <span class="label-xs">Nv. ${row.level}</span>
                                </div>
                                <div class="dm-xp-vals">
                                    <strong>${row.totalXp.toLocaleString('pt-BR')} XP</strong>
                                    ${row.nextLevelXp !== null
                                        ? `<span class="label-xs">${row.canLevelUp ? '★ SUBIU DE NÍVEL!' : `Falta ${(row.nextLevelXp - row.totalXp).toLocaleString('pt-BR')}`}</span>`
                                        : '<span class="label-xs">Nível Máx.</span>'}
                                </div>
                            </div>
                        `).join('')
                    }
                </div>
            ` : ''}
        </div>

        <div class="dm-drawer-top-actions">
            <span class="dm-drawer-section-label">REGISTROS DA CAMPANHA</span>
            <button type="button" class="btn-small" id="btn-new-session">+ NOVA SESSÃO</button>
        </div>

        <div class="dm-drawer-search-row">
            <input type="text" id="dm-sessions-search" class="dm-campaign-input"
                placeholder="Buscar sessão, monstro, puzzle, arco ou jogador..."
                value="${esc(uiState.search)}">
            ${uiState.search ? '<button type="button" class="btn-outline" id="btn-clear-sess-search">LIMPAR</button>' : ''}
        </div>

        <div class="dm-drawer-seg-tabs">
            <button type="button" class="dm-seg-btn ${uiState.filter === 'all' ? 'active' : ''}" data-sess-filter="all">TUDO</button>
            <button type="button" class="dm-seg-btn ${uiState.filter === 'encounter' ? 'active' : ''}" data-sess-filter="encounter">ENCONTROS</button>
            <button type="button" class="dm-seg-btn ${uiState.filter === 'puzzle' ? 'active' : ''}" data-sess-filter="puzzle">PUZZLES</button>
            <button type="button" class="dm-seg-btn ${uiState.filter === 'arc' ? 'active' : ''}" data-sess-filter="arc">ARCOS</button>
            <button type="button" class="dm-seg-btn ${uiState.filter === 'xp' ? 'active' : ''}" data-sess-filter="xp">XP</button>
            <button type="button" class="dm-seg-btn ${uiState.filter === 'table_log' ? 'active' : ''}" data-sess-filter="table_log">LOG</button>
        </div>

        <div class="dm-sessions-list">
            ${filteredSessions.length === 0
                ? `<p class="empty-msg">${sessions.length === 0
                    ? 'Nenhuma sessão registrada ainda.<br>Clique em <strong>+ NOVA SESSÃO</strong> para começar o log da campanha.'
                    : 'Nenhuma sessão encontrada para este filtro ou busca.'}</p>`
                : filteredSessions.map(sess => renderSessionCard(sess, cal, party, partyById)).join('')
            }
        </div>
    `;
}

function renderSessionCard(sess, cal, party, partyById) {
    const isOpen = uiState.openSessionIds.has(sess.id);
    const totals = computeSessionTotals(sess);
    const visibleEntries = (sess.entries || []).filter(e => entryMatchesFilter(e, uiState.filter));
    const isAdding = uiState.addingToSessionId === sess.id;

    return `
        <div class="dm-drawer-card dm-session-card">
            <div class="dm-session-head" data-toggle-sess="${sess.id}">
                <div class="dm-session-head-left">
                    <div class="dm-session-title-line">
                        <strong>${esc(sess.title)}</strong>
                        <span class="label-xs">• ${esc(sess.date)}</span>
                    </div>
                    <div class="dm-session-badges">
                        <span class="dm-mini-pill">${totals.totalXp.toLocaleString('pt-BR')} XP</span>
                        ${totals.encounters > 0 ? `<span class="dm-mini-pill">⚔️ ${totals.encounters}</span>` : ''}
                        ${totals.puzzles > 0 ? `<span class="dm-mini-pill is-puzzle">🧩 ${totals.puzzles}</span>` : ''}
                        ${totals.arcs > 0 ? `<span class="dm-mini-pill is-arc">🏆 ${totals.arcs}</span>` : ''}
                    </div>
                </div>
                <div class="dm-session-head-right">
                    <button type="button" class="btn-del" data-del-sess="${sess.id}" title="Excluir sessão">🗑</button>
                    <span>${isOpen ? '▲' : '▼'}</span>
                </div>
            </div>

            ${isOpen ? `
                <div class="dm-session-body">
                    <div class="dm-session-meta-edit">
                        <input type="text" class="dm-campaign-input" data-edit-sess-title="${sess.id}" value="${esc(sess.title)}" placeholder="Título da sessão">
                        <input type="text" class="dm-campaign-input dm-date-inp" data-edit-sess-date="${sess.id}" value="${esc(sess.date)}" placeholder="DD/MM/AAAA">
                    </div>

                    <textarea class="dm-session-summary" data-edit-sess-summary="${sess.id}" rows="2"
                        placeholder="Resumo rápido da sessão (onde pararam, ganchos, NPCs importantes)...">${esc(sess.summary || '')}</textarea>

                    <div class="dm-session-entries-head">
                        <span class="label-xs">EVENTOS, PUZZLES, ARCOS &amp; XP (${visibleEntries.length})</span>
                        <button type="button" class="btn-small" data-open-add-entry="${sess.id}">${isAdding ? 'FECHAR' : '+ REGISTRAR'}</button>
                    </div>

                    ${isAdding ? renderAddEntryForm(sess.id, cal, party) : ''}

                    <div class="dm-entries-list">
                        ${visibleEntries.length === 0
                            ? '<p class="wiz-hint" style="margin:4px 0;">Nenhum registro nesta sessão para o filtro atual.</p>'
                            : visibleEntries.map(e => renderEntryItem(sess.id, e, cal, partyById)).join('')
                        }
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function renderAddEntryForm(sessId, cal, party) {
    const isIndiv = uiState.draftType === 'xp_individual';
    return `
        <div class="dm-add-entry-box" data-entry-form="${sessId}">
            <div class="dm-entry-form-row">
                <select id="dm-entry-type" class="dm-campaign-select">
                    <option value="encounter" ${uiState.draftType === 'encounter' ? 'selected' : ''}>⚔️ Encontro</option>
                    <option value="puzzle" ${uiState.draftType === 'puzzle' ? 'selected' : ''}>🧩 Puzzle</option>
                    <option value="arc" ${uiState.draftType === 'arc' ? 'selected' : ''}>🏆 Conclusão de Arco</option>
                    <option value="xp_group" ${uiState.draftType === 'xp_group' ? 'selected' : ''}>👥 XP Conjunto</option>
                    <option value="xp_individual" ${uiState.draftType === 'xp_individual' ? 'selected' : ''}>👤 XP Individual</option>
                </select>
                <input type="number" id="dm-entry-xp" class="dm-campaign-input dm-xp-inp" min="0" placeholder="XP (opcional)">
            </div>

            <input type="text" id="dm-entry-title" class="dm-campaign-input"
                placeholder="${uiState.draftType === 'puzzle' ? 'Nome do puzzle (ex.: Enigma das Estátuas)'
                    : uiState.draftType === 'arc' ? 'Nome do arco concluído (ex.: Queda do Culto)'
                    : 'Título (ex.: Emboscada Goblin, Bônus de RP...)'}">

            <textarea id="dm-entry-notes" class="dm-session-summary" rows="2"
                placeholder="${uiState.draftType === 'puzzle' ? 'Solução, pistas usadas ou resultado do puzzle...'
                    : uiState.draftType === 'arc' ? 'Consequências, recompensas ou ganchos do arco...'
                    : 'Detalhes, monstros ou observações...'}"></textarea>

            <label class="dm-part-chip" style="align-self:flex-start;">
                <input type="checkbox" id="dm-entry-link-cal" checked>
                <span>Marcar no calendário (${esc(formatInGameDate(cal, cal))})</span>
            </label>

            ${party.length > 0 ? (isIndiv ? `
                <div class="dm-entry-form-row">
                    <label class="label-xs" for="dm-entry-target">JOGADOR:</label>
                    <select id="dm-entry-target" class="dm-campaign-select">
                        ${party.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}
                    </select>
                </div>
            ` : `
                <div class="dm-entry-participants">
                    <span class="label-xs">DIVIDIR XP ENTRE:</span>
                    <div class="dm-part-checks">
                        ${party.map(p => `
                            <label class="dm-part-chip">
                                <input type="checkbox" class="dm-part-cb" value="${p.id}" checked>
                                <span>${esc(p.name)}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `) : ''}

            <div class="dm-entry-form-actions">
                <button type="button" class="btn-small" id="btn-save-entry" data-sess-id="${sessId}">SALVAR REGISTRO</button>
            </div>
        </div>
    `;
}

function renderEntryItem(sessId, entry, cal, partyById) {
    const meta = ENTRY_TYPES[entry.type] || ENTRY_TYPES.encounter;
    const xp = parseInt(entry.xp, 10) || 0;
    let xpText = '';

    if (xp > 0) {
        if (entry.mode === 'individual') {
            const pcName = partyById.get(entry.targetPcId)?.name || 'Jogador';
            xpText = `+${xp.toLocaleString('pt-BR')} XP → ${esc(pcName)}`;
        } else {
            const count = Array.isArray(entry.participantIds) ? entry.participantIds.length : 0;
            const share = count > 0 ? Math.floor(xp / count) : xp;
            xpText = `${xp.toLocaleString('pt-BR')} XP total${count > 0 ? ` (${share.toLocaleString('pt-BR')} cada × ${count})` : ''}`;
        }
    }

    const calDate = entry.inGameDate;
    const calBtnHtml = calDate
        ? `<button type="button" class="dm-cal-link-pill" data-jump-cal="${calDate.year}:${calDate.month}:${calDate.day}" title="Ver este dia no Calendário">${esc(formatInGameDate(cal, calDate))}</button>`
        : '';

    return `
        <div class="dm-entry-item ${meta.tone}">
            <div class="dm-entry-top">
                <div class="dm-entry-title-wrap">
                    <span class="dm-entry-badge ${meta.tone}">${meta.icon} ${meta.label}</span>
                    <strong>${esc(entry.title)}</strong>
                </div>
                <button type="button" class="btn-del" data-del-entry="${entry.id}" data-sess-id="${sessId}" title="Remover">×</button>
            </div>
            ${(xpText || calBtnHtml) ? `<div class="dm-entry-meta-line">${xpText ? `<span class="dm-entry-xp-line">${xpText}</span>` : ''}${calBtnHtml}</div>` : ''}
            ${entry.notes ? `<div class="dm-entry-notes">${esc(entry.notes)}</div>` : ''}
        </div>
    `;
}

// ==========================================
// RENDERIZAÇÃO DO CALENDÁRIO DA CAMPANHA
// ==========================================

function renderCalendarPane(state, cal) {
    const campName = getActiveCampaign()?.name || 'Campanha';
    const viewMonthInfo = cal.months[uiState.viewMonth] || cal.months[0];
    const itemsByKey = collectItemsByDateKey(state);
    const selKey = getCalDateKey(uiState.viewYear, uiState.viewMonth, uiState.selectedDay);
    const selItems = itemsByKey.get(selKey) || [];
    const isSelectedToday = uiState.viewYear === cal.year && uiState.viewMonth === cal.month && uiState.selectedDay === cal.day;

    const cols = Math.max(1, Math.min(10, cal.weekdays.length));
    const startOffset = getMonthStartWeekdayIndex(cal, uiState.viewYear, uiState.viewMonth);

    const weekdaysHeaderHtml = cal.weekdays.map(w =>
        `<div class="dm-cal-wd" title="${esc(w)}">${esc(w.slice(0, 4))}</div>`
    ).join('');

    const blanksHtml = Array.from({ length: startOffset }, () => `<div class="dm-cal-blank"></div>`).join('');

    const daysHtml = Array.from({ length: viewMonthInfo.days }, (_, idx) => {
        const dayNum = idx + 1;
        const key = getCalDateKey(uiState.viewYear, uiState.viewMonth, dayNum);
        const dayItems = itemsByKey.get(key) || [];
        const isToday = uiState.viewYear === cal.year && uiState.viewMonth === cal.month && dayNum === cal.day;
        const isSel = dayNum === uiState.selectedDay;

        const dotsHtml = dayItems.slice(0, 4).map(it => {
            const tone = it.source === 'session'
                ? (ENTRY_TYPES[it.data.type]?.tone || 'is-encounter')
                : (CAL_EVENT_TYPES[it.data.type]?.tone || 'is-arc');
            return `<span class="dm-cal-dot ${tone}"></span>`;
        }).join('');

        return `
            <button type="button" class="dm-cal-cell ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}"
                data-cal-day="${dayNum}" title="Clique para ver eventos • Duplo clique para definir como HOJE">
                <span>${dayNum}</span>
                <span class="dm-cal-dots">${dotsHtml}</span>
            </button>
        `;
    }).join('');

    return `
        <div class="dm-drawer-card dm-cal-top-card">
            <div class="dm-cal-now-row">
                <button type="button" class="dm-cal-now-btn" id="btn-cal-toggle-edit" title="Clique para editar data e hora">
                    <span class="label-xs">${esc(campName).toUpperCase()}</span>
                    <strong>${esc(formatInGameDate(cal, cal, true))}</strong>
                </button>
                <button type="button" class="btn-outline" id="btn-cal-edit-btn">${uiState.editingDateTime ? 'FECHAR' : 'EDITAR'}</button>
            </div>

            ${uiState.editingDateTime ? `
                <div class="dm-cal-edit-box">
                    <div class="dm-cal-edit-grid">
                        <label class="dm-cal-field"><span>DIA</span><input type="number" id="cal-edit-day" min="1" max="${cal.months[cal.month].days}" value="${cal.day}"></label>
                        <label class="dm-cal-field"><span>MÊS</span>
                            <select id="cal-edit-month">
                                ${cal.months.map((m, i) => `<option value="${i}" ${i === cal.month ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}
                            </select>
                        </label>
                        <label class="dm-cal-field"><span>ANO</span><input type="number" id="cal-edit-year" min="1" value="${cal.year}"></label>
                        <label class="dm-cal-field"><span>HORA</span><input type="number" id="cal-edit-hour" min="0" max="23" value="${cal.hour}"></label>
                        <label class="dm-cal-field"><span>MIN</span><input type="number" id="cal-edit-min" min="0" max="59" value="${cal.minute}"></label>
                    </div>
                    <div class="dm-cal-shortcuts">
                        ${TIME_SHORTCUTS.map(s => `<button type="button" class="btn-outline dm-cal-sc-btn" data-cal-sc="${s.h}:${s.m}">${s.label} ${pad2(s.h)}:${pad2(s.m)}</button>`).join('')}
                    </div>
                    <div class="dm-cal-edit-footer" style="justify-content:flex-end;">
                        <button type="button" class="btn-small" id="btn-cal-save-dt">APLICAR</button>
                    </div>
                </div>
            ` : ''}

            <div class="dm-cal-advance-bar">
                <button type="button" class="btn-outline" data-cal-adv="-1440">-1 DIA</button>
                <button type="button" class="btn-outline" data-cal-adv="10">+10m</button>
                <button type="button" class="btn-outline" data-cal-adv="60">+1h</button>
                <button type="button" class="btn-outline" data-cal-adv="480">+8h</button>
                <button type="button" class="btn-outline" data-cal-adv="1440">+1 DIA</button>
            </div>
        </div>

        <div class="dm-drawer-card">
            <div class="dm-cal-month-nav">
                <button type="button" class="btn-outline" id="btn-cal-prev-m">◀</button>
                <strong>${esc(viewMonthInfo.name)}, ${uiState.viewYear}${cal.suffix ? ` ${esc(cal.suffix)}` : ''}</strong>
                <button type="button" class="btn-outline" id="btn-cal-next-m">▶</button>
            </div>
            <div class="dm-cal-weekdays" style="--cal-cols:${cols}">${weekdaysHeaderHtml}</div>
            <div class="dm-cal-grid" style="--cal-cols:${cols}">${blanksHtml}${daysHtml}</div>
        </div>

        <div class="dm-drawer-card">
            <div class="dm-session-entries-head" style="margin-bottom:6px;">
                <strong style="font-size:12px;">${esc(formatInGameDate(cal, { year: uiState.viewYear, month: uiState.viewMonth, day: uiState.selectedDay }))}</strong>
                <div style="display:flex;gap:5px;">
                    ${!isSelectedToday ? '<button type="button" class="btn-outline" id="btn-cal-set-today">DEFINIR HOJE</button>' : ''}
                    <button type="button" class="btn-small" id="btn-cal-toggle-add">${uiState.addingCalEvent ? 'FECHAR' : '+ EVENTO'}</button>
                </div>
            </div>

            ${uiState.addingCalEvent ? `
                <div class="dm-add-entry-box" style="margin-bottom:8px;">
                    <div class="dm-entry-form-row">
                        <select id="cal-ev-type" class="dm-campaign-select">
                            ${Object.entries(CAL_EVENT_TYPES).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}
                        </select>
                        <input type="text" id="cal-ev-time" class="dm-campaign-input dm-xp-inp" placeholder="Hora (ex: 14:30)">
                    </div>
                    <input type="text" id="cal-ev-title" class="dm-campaign-input" placeholder="Título (ex.: Confronto na Ponte, Chegada em Waterdeep)">
                    <textarea id="cal-ev-notes" class="dm-session-summary" rows="2" placeholder="Detalhes do que aconteceu neste dia..."></textarea>
                    <div class="dm-entry-form-actions">
                        <button type="button" class="btn-small" id="btn-cal-save-ev">SALVAR NO DIA</button>
                    </div>
                </div>
            ` : ''}

            <div class="dm-entries-list">
                ${selItems.length === 0
                    ? '<p class="wiz-hint" style="margin:4px 0;">Nenhum evento ou registro de sessão neste dia.</p>'
                    : selItems.map(it => {
                        if (it.source === 'session') {
                            const e = it.data;
                            const meta = ENTRY_TYPES[e.type] || ENTRY_TYPES.encounter;
                            return `
                                <div class="dm-entry-item ${meta.tone}">
                                    <div class="dm-entry-top">
                                        <div class="dm-entry-title-wrap">
                                            <span class="dm-entry-badge ${meta.tone}">${meta.icon} ${meta.label}</span>
                                            <strong>${esc(e.title)}</strong>
                                        </div>
                                        <button type="button" class="dm-cal-link-pill" data-jump-sess="${it.sessId}">${esc(it.sessTitle)}</button>
                                    </div>
                                    ${e.notes ? `<div class="dm-entry-notes">${esc(e.notes)}</div>` : ''}
                                </div>
                            `;
                        }
                        const ev = it.data;
                        const meta = CAL_EVENT_TYPES[ev.type] || CAL_EVENT_TYPES.milestone;
                        return `
                            <div class="dm-entry-item ${meta.tone}">
                                <div class="dm-entry-top">
                                    <div class="dm-entry-title-wrap">
                                        <span class="dm-entry-badge ${meta.tone}">${meta.label}</span>
                                        <strong>${esc(ev.title)}</strong>
                                        ${ev.time ? `<span class="label-xs">${esc(ev.time)}</span>` : ''}
                                    </div>
                                    <button type="button" class="btn-del" data-del-cal-ev="${ev.id}" title="Remover evento">×</button>
                                </div>
                                ${ev.notes ? `<div class="dm-entry-notes">${esc(ev.notes)}</div>` : ''}
                            </div>
                        `;
                    }).join('')
                }
            </div>
        </div>
    `;
}

// ==========================================
// ABA 3: CONFIGURAÇÃO / CRIAÇÃO DO CALENDÁRIO
// ==========================================

function renderCalendarConfigPane(cal) {
    return `
        <div class="dm-drawer-card dm-cal-top-card">
            <span class="label-xs">MODELO BASE (OPCIONAL)</span>
            <div class="dm-cal-edit-footer">
                <select id="cfg-cal-preset" class="dm-campaign-select">
                    ${Object.entries(CAL_PRESETS).map(([k, v]) => `<option value="${k}" ${k === cal.preset ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}
                </select>
                <button type="button" class="btn-outline" id="btn-cfg-load-preset">CARREGAR MODELO</button>
            </div>

            <label class="dm-cal-field">
                <span>SUFIXO DA ERA (EX.: DR, ERA, D.C. OU VAZIO)</span>
                <input type="text" id="cfg-cal-suffix" value="${esc(cal.suffix)}" placeholder="Ex.: DR">
            </label>
        </div>

        <div class="dm-drawer-card dm-cal-top-card">
            <div class="dm-session-entries-head">
                <span class="label-xs">DIAS DA SEMANA (${cal.weekdays.length})</span>
                <button type="button" class="btn-outline" id="btn-cfg-add-wd">+ DIA</button>
            </div>
            <div class="dm-cal-cfg-list">
                ${cal.weekdays.map((w, i) => `
                    <div class="dm-cal-cfg-row">
                        <span class="label-xs" style="width:18px;">${i + 1}.</span>
                        <input type="text" class="dm-campaign-input cfg-wd-input" value="${esc(w)}" placeholder="Nome do dia">
                        <button type="button" class="btn-del" data-cfg-del-wd="${i}" ${cal.weekdays.length <= 1 ? 'disabled' : ''} title="Remover dia">×</button>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="dm-drawer-card dm-cal-top-card">
            <div class="dm-session-entries-head">
                <span class="label-xs">MESES DO ANO (${cal.months.length})</span>
                <button type="button" class="btn-outline" id="btn-cfg-add-month">+ MÊS</button>
            </div>
            <div class="dm-cal-cfg-list">
                ${cal.months.map((m, i) => `
                    <div class="dm-cal-cfg-row">
                        <span class="label-xs" style="width:18px;">${i + 1}.</span>
                        <input type="text" class="dm-campaign-input cfg-m-name" value="${esc(m.name)}" placeholder="Nome do mês">
                        <input type="number" class="dm-campaign-input cfg-m-days" min="1" max="99" value="${m.days}" title="Dias no mês">
                        <button type="button" class="btn-del" data-cfg-del-month="${i}" ${cal.months.length <= 1 ? 'disabled' : ''} title="Remover mês">×</button>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="dm-entry-form-actions">
            <button type="button" class="btn-small" id="btn-cfg-save-cal" style="width:100%;">SALVAR CONFIGURAÇÃO DO CALENDÁRIO</button>
        </div>
    `;
}

// ==========================================
// EVENTOS DA GAVETA
// ==========================================

function bindDrawerEvents(backdrop, state, sessions, cal, party) {
    backdrop.onclick = (e) => {
        if (e.target === backdrop) closeSessionsDrawer();
    };
    backdrop.querySelector('#btn-close-sessions')?.addEventListener('click', closeSessionsDrawer);

    backdrop.querySelectorAll('[data-drawer-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            uiState.drawerTab = btn.dataset.drawerTab;
            renderSessionsDrawer();
        });
    });

    backdrop.querySelectorAll('[data-jump-cal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const [y, m, d] = btn.dataset.jumpCal.split(':').map(Number);
            uiState.viewYear = y;
            uiState.viewMonth = Math.min(cal.months.length - 1, Math.max(0, m));
            uiState.selectedDay = Math.min(cal.months[uiState.viewMonth].days, Math.max(1, d));
            uiState.drawerTab = 'calendar';
            renderSessionsDrawer();
        });
    });

    backdrop.querySelectorAll('[data-jump-sess]').forEach(btn => {
        btn.addEventListener('click', () => {
            const sessId = btn.dataset.jumpSess;
            uiState.openSessionIds.add(sessId);
            uiState.filter = 'all';
            uiState.search = '';
            uiState.drawerTab = 'sessions';
            renderSessionsDrawer();
        });
    });

    if (uiState.drawerTab === 'calendar') {
        bindCalendarEvents(backdrop, state, cal);
        return;
    }

    if (uiState.drawerTab === 'cal_config') {
        bindCalendarConfigEvents(backdrop, cal);
        return;
    }

    // --- EVENTOS DA ABA SESSÕES & XP ---
    backdrop.querySelector('#btn-toggle-xp-progress')?.addEventListener('click', () => {
        uiState.showProgress = !uiState.showProgress;
        renderSessionsDrawer();
    });

    backdrop.querySelector('#btn-new-session')?.addEventListener('click', () => {
        const nextNum = sessions.length + 1;
        const created = {
            id: `sess_${Date.now()}`,
            number: nextNum,
            title: `Sessão ${nextNum}`,
            date: todayBr(),
            summary: '',
            entries: []
        };
        sessions.unshift(created);
        uiState.openSessionIds.add(created.id);
        uiState.addingToSessionId = created.id;
        saveDmState();
        renderSessionsDrawer();
    });

    const searchInput = backdrop.querySelector('#dm-sessions-search');
    searchInput?.addEventListener('input', (e) => {
        uiState.search = e.target.value;
        const pos = e.target.selectionStart;
        renderSessionsDrawer();
        const nextInp = document.getElementById('dm-sessions-search');
        if (nextInp) {
            nextInp.focus();
            nextInp.setSelectionRange(pos, pos);
        }
    });

    backdrop.querySelector('#btn-clear-sess-search')?.addEventListener('click', () => {
        uiState.search = '';
        renderSessionsDrawer();
    });

    backdrop.querySelectorAll('[data-sess-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            uiState.filter = btn.dataset.sessFilter;
            renderSessionsDrawer();
        });
    });

    backdrop.querySelectorAll('[data-toggle-sess]').forEach(head => {
        head.addEventListener('click', (e) => {
            if (e.target.closest('[data-del-sess]')) return;
            const id = head.dataset.toggleSess;
            if (uiState.openSessionIds.has(id)) uiState.openSessionIds.delete(id);
            else uiState.openSessionIds.add(id);
            renderSessionsDrawer();
        });
    });

    backdrop.querySelectorAll('[data-del-sess]').forEach(btn => {
        let timer = null;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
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
            const id = btn.dataset.delSess;
            state.sessions = sessions.filter(s => s.id !== id);
            uiState.openSessionIds.delete(id);
            if (uiState.addingToSessionId === id) uiState.addingToSessionId = null;
            saveDmState();
            renderSessionsDrawer();
            showToast('Sessão excluída.', 2200);
        });
    });

    backdrop.querySelectorAll('[data-edit-sess-title]').forEach(inp => {
        inp.addEventListener('change', () => {
            const sess = sessions.find(s => s.id === inp.dataset.editSessTitle);
            if (sess) { sess.title = inp.value.trim() || 'Sessão'; saveDmState(); renderSessionsDrawer(); }
        });
    });

    backdrop.querySelectorAll('[data-edit-sess-date]').forEach(inp => {
        inp.addEventListener('change', () => {
            const sess = sessions.find(s => s.id === inp.dataset.editSessDate);
            if (sess) { sess.date = inp.value.trim(); saveDmState(); renderSessionsDrawer(); }
        });
    });

    backdrop.querySelectorAll('[data-edit-sess-summary]').forEach(ta => {
        ta.addEventListener('change', () => {
            const sess = sessions.find(s => s.id === ta.dataset.editSessSummary);
            if (sess) { sess.summary = ta.value; saveDmState(); }
        });
    });

    backdrop.querySelectorAll('[data-open-add-entry]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.openAddEntry;
            uiState.addingToSessionId = uiState.addingToSessionId === id ? null : id;
            renderSessionsDrawer();
        });
    });

    backdrop.querySelector('#dm-entry-type')?.addEventListener('change', (e) => {
        uiState.draftType = e.target.value;
        renderSessionsDrawer();
    });

    backdrop.querySelector('#btn-save-entry')?.addEventListener('click', (e) => {
        const sessId = e.currentTarget.dataset.sessId;
        const sess = sessions.find(s => s.id === sessId);
        if (!sess) return;

        const type = backdrop.querySelector('#dm-entry-type')?.value || 'encounter';
        const title = backdrop.querySelector('#dm-entry-title')?.value.trim();
        const notes = backdrop.querySelector('#dm-entry-notes')?.value.trim() || '';
        const xp = Math.max(0, parseInt(backdrop.querySelector('#dm-entry-xp')?.value, 10) || 0);
        const linkCal = backdrop.querySelector('#dm-entry-link-cal')?.checked;

        if (!title) {
            showToast('Digite um título para o registro.', 2200);
            return;
        }

        const isIndiv = type === 'xp_individual';
        const targetPcId = isIndiv ? (backdrop.querySelector('#dm-entry-target')?.value || null) : null;
        const participantIds = isIndiv
            ? []
            : Array.from(backdrop.querySelectorAll('.dm-part-cb:checked')).map(cb => cb.value);

        sess.entries.unshift({
            id: `ent_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            type,
            title,
            notes,
            xp,
            mode: isIndiv ? 'individual' : 'group',
            participantIds: participantIds.length > 0 ? participantIds : party.map(p => p.id),
            targetPcId,
            inGameDate: linkCal ? { year: cal.year, month: cal.month, day: cal.day, hour: cal.hour, minute: cal.minute } : null,
            createdAt: Date.now()
        });

        uiState.addingToSessionId = null;
        saveDmState();
        renderSessionsDrawer();
        showToast(`${ENTRY_TYPES[type]?.icon || ''} <strong>${esc(title)}</strong> salvo na sessão!`, 2400);
    });

    backdrop.querySelectorAll('[data-del-entry]').forEach(btn => {
        let timer = null;
        btn.addEventListener('click', () => {
            if (btn.dataset.confirming !== '1') {
                btn.dataset.confirming = '1';
                btn.textContent = 'CONFIRMAR?';
                clearTimeout(timer);
                timer = setTimeout(() => {
                    btn.dataset.confirming = '';
                    btn.textContent = '×';
                }, 3500);
                return;
            }
            clearTimeout(timer);
            const sess = sessions.find(s => s.id === btn.dataset.sessId);
            if (!sess) return;
            sess.entries = (sess.entries || []).filter(e => e.id !== btn.dataset.delEntry);
            saveDmState();
            renderSessionsDrawer();
            showToast('Registro removido da sessão.', 2200);
        });
    });
}

function bindCalendarEvents(backdrop, state, cal) {
    const toggleEdit = () => {
        uiState.editingDateTime = !uiState.editingDateTime;
        renderSessionsDrawer();
    };
    backdrop.querySelector('#btn-cal-toggle-edit')?.addEventListener('click', toggleEdit);
    backdrop.querySelector('#btn-cal-edit-btn')?.addEventListener('click', toggleEdit);

    backdrop.querySelectorAll('[data-cal-sc]').forEach(btn => {
        btn.addEventListener('click', () => {
            const [h, m] = btn.dataset.calSc.split(':').map(Number);
            const hInp = backdrop.querySelector('#cal-edit-hour');
            const mInp = backdrop.querySelector('#cal-edit-min');
            if (hInp) hInp.value = h;
            if (mInp) mInp.value = m;
        });
    });

    const applyEdit = () => {
        cal.month = Math.max(0, Math.min(cal.months.length - 1, parseInt(backdrop.querySelector('#cal-edit-month')?.value, 10) || 0));
        cal.day = Math.max(1, Math.min(cal.months[cal.month].days, parseInt(backdrop.querySelector('#cal-edit-day')?.value, 10) || 1));
        cal.year = Math.max(1, parseInt(backdrop.querySelector('#cal-edit-year')?.value, 10) || 1);
        cal.hour = Math.max(0, Math.min(23, parseInt(backdrop.querySelector('#cal-edit-hour')?.value, 10) || 0));
        cal.minute = Math.max(0, Math.min(59, parseInt(backdrop.querySelector('#cal-edit-min')?.value, 10) || 0));
        uiState.viewYear = cal.year;
        uiState.viewMonth = cal.month;
        uiState.selectedDay = cal.day;
        uiState.editingDateTime = false;
        saveDmState();
        renderSessionsDrawer();
    };

    backdrop.querySelector('#btn-cal-save-dt')?.addEventListener('click', applyEdit);
    backdrop.querySelectorAll('.dm-cal-edit-box input').forEach(inp => {
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyEdit(); });
    });

    backdrop.querySelectorAll('[data-cal-adv]').forEach(btn => {
        btn.addEventListener('click', () => {
            advanceCalendarMinutes(cal, parseInt(btn.dataset.calAdv, 10) || 0);
            saveDmState();
            renderSessionsDrawer();
        });
    });

    backdrop.querySelector('#btn-cal-prev-m')?.addEventListener('click', () => {
        uiState.viewMonth--;
        if (uiState.viewMonth < 0) {
            uiState.viewMonth = cal.months.length - 1;
            uiState.viewYear = Math.max(1, uiState.viewYear - 1);
        }
        uiState.selectedDay = Math.min(uiState.selectedDay, cal.months[uiState.viewMonth].days);
        renderSessionsDrawer();
    });

    backdrop.querySelector('#btn-cal-next-m')?.addEventListener('click', () => {
        uiState.viewMonth++;
        if (uiState.viewMonth >= cal.months.length) {
            uiState.viewMonth = 0;
            uiState.viewYear++;
        }
        uiState.selectedDay = Math.min(uiState.selectedDay, cal.months[uiState.viewMonth].days);
        renderSessionsDrawer();
    });

    backdrop.querySelectorAll('[data-cal-day]').forEach(cell => {
        const dayNum = parseInt(cell.dataset.calDay, 10);
        cell.addEventListener('click', () => {
            uiState.selectedDay = dayNum;
            renderSessionsDrawer();
        });
        cell.addEventListener('dblclick', () => {
            cal.year = uiState.viewYear;
            cal.month = uiState.viewMonth;
            cal.day = dayNum;
            uiState.selectedDay = dayNum;
            saveDmState();
            renderSessionsDrawer();
            showToast(`Data atual definida para <strong>${esc(formatInGameDate(cal, cal))}</strong>.`, 2200);
        });
    });

    backdrop.querySelector('#btn-cal-set-today')?.addEventListener('click', () => {
        cal.year = uiState.viewYear;
        cal.month = uiState.viewMonth;
        cal.day = uiState.selectedDay;
        saveDmState();
        renderSessionsDrawer();
    });

    backdrop.querySelector('#btn-cal-toggle-add')?.addEventListener('click', () => {
        uiState.addingCalEvent = !uiState.addingCalEvent;
        renderSessionsDrawer();
    });

    backdrop.querySelector('#btn-cal-save-ev')?.addEventListener('click', () => {
        const title = backdrop.querySelector('#cal-ev-title')?.value.trim();
        if (!title) {
            showToast('Digite um título para o evento.', 2200);
            return;
        }
        cal.events.unshift({
            id: `cev_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            year: uiState.viewYear,
            month: uiState.viewMonth,
            day: uiState.selectedDay,
            type: backdrop.querySelector('#cal-ev-type')?.value || 'milestone',
            time: backdrop.querySelector('#cal-ev-time')?.value.trim() || '',
            title,
            notes: backdrop.querySelector('#cal-ev-notes')?.value.trim() || ''
        });
        uiState.addingCalEvent = false;
        saveDmState();
        renderSessionsDrawer();
        showToast(`Evento <strong>${esc(title)}</strong> salvo no calendário!`, 2400);
    });

    backdrop.querySelectorAll('[data-del-cal-ev]').forEach(btn => {
        btn.addEventListener('click', () => {
            cal.events = cal.events.filter(ev => ev.id !== btn.dataset.delCalEv);
            saveDmState();
            renderSessionsDrawer();
            showToast('Evento removido do calendário.', 2000);
        });
    });
}

function readConfigInputsIntoCal(backdrop, cal) {
    cal.suffix = backdrop.querySelector('#cfg-cal-suffix')?.value.trim() ?? '';

    const wdInputs = Array.from(backdrop.querySelectorAll('.cfg-wd-input'));
    if (wdInputs.length > 0) {
        cal.weekdays = wdInputs.map((inp, i) => inp.value.trim() || `Dia ${i + 1}`);
    }

    const nameInputs = Array.from(backdrop.querySelectorAll('.cfg-m-name'));
    const dayInputs = Array.from(backdrop.querySelectorAll('.cfg-m-days'));
    if (nameInputs.length > 0) {
        cal.months = nameInputs.map((inp, i) => ({
            name: inp.value.trim() || `Mês ${i + 1}`,
            days: Math.max(1, Math.min(99, parseInt(dayInputs[i]?.value, 10) || 30))
        }));
    }

    cal.month = Math.min(cal.month, cal.months.length - 1);
    cal.day = Math.min(cal.day, cal.months[cal.month].days);
    uiState.viewMonth = Math.min(uiState.viewMonth, cal.months.length - 1);
    uiState.selectedDay = Math.min(uiState.selectedDay, cal.months[uiState.viewMonth].days);
}

function bindCalendarConfigEvents(backdrop, cal) {
    backdrop.querySelector('#btn-cfg-load-preset')?.addEventListener('click', () => {
        const key = backdrop.querySelector('#cfg-cal-preset')?.value || 'harptos';
        const base = clonePreset(key);
        cal.preset = key;
        cal.suffix = base.suffix;
        cal.weekdays = base.weekdays;
        cal.months = base.months;
        cal.month = Math.min(cal.month, cal.months.length - 1);
        cal.day = Math.min(cal.day, cal.months[cal.month].days);
        uiState.viewMonth = cal.month;
        uiState.selectedDay = cal.day;
        saveDmState();
        renderSessionsDrawer();
        showToast(`Modelo <strong>${esc(CAL_PRESETS[key]?.label || key)}</strong> carregado.`, 2200);
    });

    backdrop.querySelector('#btn-cfg-add-wd')?.addEventListener('click', () => {
        readConfigInputsIntoCal(backdrop, cal);
        cal.weekdays.push(`Dia ${cal.weekdays.length + 1}`);
        saveDmState();
        renderSessionsDrawer();
    });

    backdrop.querySelectorAll('[data-cfg-del-wd]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (cal.weekdays.length <= 1) return;
            readConfigInputsIntoCal(backdrop, cal);
            cal.weekdays.splice(parseInt(btn.dataset.cfgDelWd, 10), 1);
            saveDmState();
            renderSessionsDrawer();
        });
    });

    backdrop.querySelector('#btn-cfg-add-month')?.addEventListener('click', () => {
        readConfigInputsIntoCal(backdrop, cal);
        cal.months.push({ name: `Mês ${cal.months.length + 1}`, days: 30 });
        saveDmState();
        renderSessionsDrawer();
    });

    backdrop.querySelectorAll('[data-cfg-del-month]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (cal.months.length <= 1) return;
            readConfigInputsIntoCal(backdrop, cal);
            cal.months.splice(parseInt(btn.dataset.cfgDelMonth, 10), 1);
            cal.month = Math.min(cal.month, cal.months.length - 1);
            cal.day = Math.min(cal.day, cal.months[cal.month].days);
            saveDmState();
            renderSessionsDrawer();
        });
    });

    backdrop.querySelector('#btn-cfg-save-cal')?.addEventListener('click', () => {
        readConfigInputsIntoCal(backdrop, cal);
        cal.preset = 'custom';
        saveDmState(true);
        uiState.drawerTab = 'calendar';
        renderSessionsDrawer();
        showToast('Calendário da campanha salvo!', 2400);
    });
}