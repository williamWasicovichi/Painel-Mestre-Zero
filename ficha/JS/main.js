import { rollDice, showToast, syncHpToTaleSpire, syncConditionsToTaleSpire, syncSpellSlotsToTaleSpire } from './talespire.js';
import { OFFICIAL_ITEMS } from '../data/items.js';
import { OFFICIAL_SPELLS } from '../data/spells.js';
import { SPELLCASTER_CLASSES, SPELL_CLASS_MAP } from '../data/spellLists.js';
import { initWizard, openWizard } from './wizard.js';
import * as CLASSES_MOD from '../data/classes.js';
import * as FEATS_MOD from '../data/feats.js';
import {
    initStorage, getAllCharacters, getCharacterById, saveCharacter, deleteCharacter,
    getHomebrewItems, saveHomebrewItem, saveHomebrewItemsBatch,
    importCharacterData, getGlobalAppearance, saveGlobalAppearance, getStorageUsageInfo
} from './storage.js';
import {
    ABILITIES, STAT_SHORT_PT, SKILLS, CONDITIONS_5E, EXHAUSTION_LEVELS,
    FIGHTING_STYLES, SUBCHOICE_CATALOGS,
    calcMod, calcProfBonus, fmtMod, calculateAC, calculateSpeed,
    calculateInitiative, calculateSaveTotal, calculateSkillTotal,
    calculatePassives, getAutoAttacks, createBlankCharacter,
    getSkillAdvDis, getHitDieSize, ensureCombatState, ensureConditionsState,
    getAttackConditionAdvDis, getSaveConditionState, getClassSpellListId,
    getCantripsLimit, getKnownSpellsLimit, getSpellcastingProfile, getPreparedSpellsLimit,
    getScaledSpellEffect, getSpellHealingAndDamageMod, applyBonusToDiceFormula,
    XP_TABLE, ensureXpState, getXpProgress,
    getLevelUpPreview, applyLevelUp, findClassAndSubclass,
    applySubclassToCharacter, applyFeatToCharacter, applyFightingStyleToCharacter,
    ensureCurrencyState, getCurrencyTotalInGold, adjustCurrency,
    ensureActiveEffects, hasActiveEffect, setActiveEffect,
    removeActiveEffect, getRageDamageBonus, hasFightingStyle,
    ensureClassesState, getTotalLevel, getClassLevel, formatClassesSummary,
    checkMulticlassEligibility, getEffectiveMaxHp, getAttunementLimit,
    getCritThreshold, getExtraCritDiceCount, buildCritDamageFormula,
    getConcentrationSaveInfo, SPELL_SCHOOLS, getSpellSchoolRestriction,
    ensureInventoryState, hydrateInventoryItem, getAllInventoryEntries,
    ensureRulesState, calculateCarryingCapacity, getItemUnitWeight,
    getContainerWeightInfo, getWeaponAmmoInfo, consumeWeaponAmmo,
    getTotalSpentAmmo, recoverSpentAmmo,
    extractAttunementRequirement, checkAttunementEligibility,
    ensureSpellRecoveryState, getShortRestSpellRecoveryOptions,
    applyShortRestSpellRecovery, resetShortRestSpellRecovery
} from './engine.js';

const OFFICIAL_CLASSES = CLASSES_MOD.OFFICIAL_CLASSES || CLASSES_MOD.CLASSES || Object.values(CLASSES_MOD).find(Array.isArray) || [];
const OFFICIAL_FEATS = FEATS_MOD.OFFICIAL_FEATS || FEATS_MOD.FEATS || Object.values(FEATS_MOD).find(Array.isArray) || [];

let currentChar = null;
let lastSyncedSnapshot = { id: null, hpCurrent: null, hpTemp: null, condKey: null, spellSummary: null };
let pendingSpellSyncReason = '';

function getConditionNamesForSync(c) {
    return (c?.conditions || [])
        .map(id => CONDITIONS_5E.find(x => x.id === id)?.name || id)
        .filter(Boolean);
}

function buildSpellSlotsSummary(c) {
    if (!c?.spellcasting) return '';
    const { sc, profile } = ensureSpellcastingState(c);
    const parts = [];
    const purePactLvl = (profile?.casterType === 'pact' && (profile.pactSlots?.count || 0) > 0)
        ? profile.pactSlots.level
        : null;

    for (let lvl = 1; lvl <= 9; lvl++) {
        if (lvl === purePactLvl) continue;
        const s = sc.slots?.[lvl];
        const max = parseInt(s?.max, 10) || 0;
        if (max > 0) {
            const used = Math.max(0, Math.min(max, parseInt(s.used, 10) || 0));
            parts.push(`${lvl}º:${Math.max(0, max - used)}/${max}`);
        }
    }

    if (profile?.pactSlots && (parseInt(profile.pactSlots.count, 10) || 0) > 0) {
        const pMax = purePactLvl && sc.manualSlots
            ? (parseInt(sc.slots?.[purePactLvl]?.max, 10) || profile.pactSlots.count)
            : (parseInt(profile.pactSlots.count, 10) || 0);
        const rawUsed = purePactLvl && sc.manualSlots
            ? (parseInt(sc.slots?.[purePactLvl]?.used, 10) || 0)
            : (parseInt(sc.pactUsed, 10) || 0);
        const pUsed = Math.max(0, Math.min(pMax, rawUsed));
        if (pMax > 0) {
            parts.push(`Pacto ${profile.pactSlots.level}º:${Math.max(0, pMax - pUsed)}/${pMax}`);
        }
    }

    return parts.join(', ');
}

function captureSyncSnapshot(c) {
    if (!c) {
        lastSyncedSnapshot = { id: null, hpCurrent: null, hpTemp: null, condKey: null, spellSummary: null };
        return;
    }
    lastSyncedSnapshot = {
        id: c.id,
        hpCurrent: Math.max(0, parseInt(c.hpCurrent, 10) || 0),
        hpTemp: Math.max(0, parseInt(c.hpTemp, 10) || 0),
        condKey: JSON.stringify(getConditionNamesForSync(c)),
        spellSummary: buildSpellSlotsSummary(c)
    };
}

let editingInvIndex = null;
let editingSubIndex = null;
const expandedContainerIds = new Set();
let draggedInvData = null;
function fmtWeight(val) {
    const n = Math.round((Number(val) || 0) * 100) / 100;
    return n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}
let editingManualAttackIdx = null;
const activeCrits = new Set();
let activeActionFilter = 'all';
let activeFeatureFilter = 'all';
let activeSpellLevelFilter = 'all';
let activeManageSpellScope = 'all';
let selectedShortRestDie = null;
let shortRestRecoveryPicks = {};

function escapeHtml(str = '') {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function normSearch(str = '') {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase();
}

const CLASS_ICONS_BG3 = {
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

function getClassAvatarHtml(charClass = '') {
    const key = normSearch(charClass);
    const entry = CLASS_ICONS_BG3[key]
        || Object.entries(CLASS_ICONS_BG3).find(([k]) => key.includes(k))?.[1]
        || null;

    if (!entry) return '⚔️';
    const src = `assets/classes/${entry.file}`;
    const safeAlt = escapeHtml(charClass || 'Classe');
    return `<img class="class-avatar-img" src="${src}" alt="${safeAlt}" onerror="this.replaceWith(document.createTextNode('${entry.fallback}'))">`;
}

// ==========================================
// PERSONALIZAÇÃO DE APARÊNCIA (FICHA / GLOBAL)
// ==========================================
const DEFAULT_THEME_VARS = {
    '--bg-main': '#101114',
    '--bg-panel': '#191a1f',
    '--bg-input': '#111216',
    '--border-red': '#b52b2b',
    '--border-red-bright': '#e03c3c',
    '--border-subtle': '#2e3038',
    '--text-main': '#f1f2f4',
    '--text-muted': '#9398a3',
    '--accent-green': '#22c55e',
    '--accent-gold': '#f59e0b'
};

const COLOR_VAR_DEFS = [
    { key: '--bg-main', label: 'Fundo Principal', desc: 'Fundo geral da tela' },
    { key: '--bg-panel', label: 'Fundo dos Cartões', desc: 'Caixas e painéis' },
    { key: '--bg-input', label: 'Fundo dos Campos', desc: 'Inputs, linhas e listas' },
    { key: '--border-red', label: 'Borda Principal', desc: 'Contorno dos blocos' },
    { key: '--border-red-bright', label: 'Destaque / Hover', desc: 'Foco, abas ativas e realces' },
    { key: '--border-subtle', label: 'Linhas Divisórias', desc: 'Separadores internos' },
    { key: '--text-main', label: 'Texto Principal', desc: 'Títulos e valores' },
    { key: '--text-muted', label: 'Texto Secundário', desc: 'Rótulos e descrições' },
    { key: '--accent-green', label: 'Destaque Positivo', desc: 'Cura, preparo e vantagem' },
    { key: '--accent-gold', label: 'Destaque Dourado', desc: 'Críticos, XP e moedas' }
];

const THEME_PRESETS = [
    {
        id: 'crimson',
        name: 'D&D Crimson',
        vars: { ...DEFAULT_THEME_VARS }
    },
    {
        id: 'arcane',
        name: 'Arcano Roxo',
        vars: {
            ...DEFAULT_THEME_VARS,
            '--bg-main': '#0f0d15',
            '--bg-panel': '#181524',
            '--bg-input': '#110f1a',
            '--border-red': '#7e22ce',
            '--border-red-bright': '#a855f7',
            '--border-subtle': '#2d2842'
        }
    },
    {
        id: 'druid',
        name: 'Esmeralda Druida',
        vars: {
            ...DEFAULT_THEME_VARS,
            '--bg-main': '#0c1310',
            '--bg-panel': '#131f1a',
            '--bg-input': '#0e1713',
            '--border-red': '#15803d',
            '--border-red-bright': '#22c55e',
            '--border-subtle': '#24382f'
        }
    },
    {
        id: 'paladin',
        name: 'Dourado Paladino',
        vars: {
            ...DEFAULT_THEME_VARS,
            '--bg-main': '#13110d',
            '--bg-panel': '#1e1b14',
            '--bg-input': '#15130e',
            '--border-red': '#b45309',
            '--border-red-bright': '#f59e0b',
            '--border-subtle': '#363024'
        }
    },
    {
        id: 'ocean',
        name: 'Oceano Tempestade',
        vars: {
            ...DEFAULT_THEME_VARS,
            '--bg-main': '#0b1117',
            '--bg-panel': '#121c26',
            '--bg-input': '#0d151d',
            '--border-red': '#0369a1',
            '--border-red-bright': '#38bdf8',
            '--border-subtle': '#223344'
        }
    },
    {
        id: 'parchment',
        name: 'Pergaminho Claro',
        vars: {
            '--bg-main': '#e9dec8',
            '--bg-panel': '#f5eedc',
            '--bg-input': '#efe5cf',
            '--border-red': '#8b261d',
            '--border-red-bright': '#b83327',
            '--border-subtle': '#cbbba0',
            '--text-main': '#231b12',
            '--text-muted': '#5c4d3c',
            '--accent-green': '#15803d',
            '--accent-gold': '#b45309'
        }
    }
];

const FONT_PRESETS = [
    { id: 'system', label: 'Padrão (Segoe UI / Sans)', stack: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif" },
    { id: 'georgia', label: 'Clássica Serif (Georgia)', stack: "Georgia, 'Times New Roman', serif" },
    { id: 'palatino', label: 'Livro Antigo (Palatino)', stack: "'Palatino Linotype', 'Book Antiqua', Palatino, serif" },
    { id: 'garamond', label: 'Garamond Literária', stack: "Garamond, Baskerville, 'Times New Roman', serif" },
    { id: 'trebuchet', label: 'Trebuchet Modern', stack: "'Trebuchet MS', 'Segoe UI', sans-serif" },
    { id: 'verdana', label: 'Verdana Legível', stack: "Verdana, Geneva, sans-serif" },
    { id: 'tahoma', label: 'Tahoma Compacta', stack: "Tahoma, Geneva, sans-serif" },
    { id: 'cambria', label: 'Cambria Editorial', stack: "Cambria, Georgia, serif" },
    { id: 'calibri', label: 'Calibri Suave', stack: "Calibri, 'Segoe UI', sans-serif" },
    { id: 'courier', label: 'Máquina de Escrever (Courier)', stack: "'Courier New', Courier, monospace" },
    { id: 'consolas', label: 'Monospace Técnica (Consolas)', stack: "Consolas, 'Lucida Console', monospace" }
];

const FONT_SIZE_MAP = {
    sm: '12px',
    md: '13px',
    lg: '14.5px'
};

let activeSettingsTab = 'rules';
let activeAppearanceScope = 'character';

function createEmptyAppearance() {
    return {
        themeId: '',
        vars: {},
        avatarUrl: '',
        fontSize: '',
        fontPreset: '',
        customFont: ''
    };
}

function normalizeHexColor(raw) {
    if (!raw) return null;
    let s = String(raw).trim();
    if (!s.startsWith('#')) s = '#' + s;
    if (/^#[0-9a-fA-F]{3}$/.test(s)) {
        s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    }
    return /^#[0-9a-fA-F]{6}$/.test(s) ? s.toLowerCase() : null;
}

function resolveEffectiveAppearance(c = null) {
    const g = getGlobalAppearance() || {};
    const ch = (c && c.appearance && typeof c.appearance === 'object') ? c.appearance : {};

    let globalVars = { ...(g.vars || {}) };
    if (g.themeId && g.themeId !== 'custom') {
        const gPreset = THEME_PRESETS.find(p => p.id === g.themeId);
        if (gPreset) {
            globalVars = { ...gPreset.vars, ...globalVars };
        }
    }

    let charVars = { ...(ch.vars || {}) };
    if (ch.themeId && ch.themeId !== 'custom') {
        const preset = THEME_PRESETS.find(p => p.id === ch.themeId);
        if (preset) {
            charVars = { ...preset.vars, ...charVars };
        }
    }

    const mergedVars = {
        ...DEFAULT_THEME_VARS,
        ...globalVars,
        ...charVars
    };

    const avatarUrl = (ch.avatarUrl && ch.avatarUrl.trim())
        ? ch.avatarUrl.trim()
        : ((g.avatarUrl && g.avatarUrl.trim()) ? g.avatarUrl.trim() : '');
    const fontSize = ch.fontSize || g.fontSize || 'md';
    const customFont = (ch.customFont && ch.customFont.trim())
        ? ch.customFont.trim()
        : ((g.customFont && g.customFont.trim()) ? g.customFont.trim() : '');
    const fontPreset = ch.fontPreset || g.fontPreset || 'system';
    const presetObj = FONT_PRESETS.find(f => f.id === fontPreset) || FONT_PRESETS[0];
    const fontFamily = customFont || presetObj.stack;

    return { vars: mergedVars, avatarUrl, fontSize, fontPreset, customFont, fontFamily };
}

function isLightHexColor(hex) {
    const valid = normalizeHexColor(hex);
    if (!valid) return false;
    const r = parseInt(valid.slice(1, 3), 16);
    const g = parseInt(valid.slice(3, 5), 16);
    const b = parseInt(valid.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.58;
}

function applyAppearanceToDom(c = null) {
    const eff = resolveEffectiveAppearance(c);
    const root = document.documentElement;
    Object.entries(DEFAULT_THEME_VARS).forEach(([varName, defVal]) => {
        root.style.setProperty(varName, eff.vars[varName] || defVal);
    });
    if (eff.vars['--border-red-bright']) {
        root.style.setProperty('--accent-red', eff.vars['--border-red-bright']);
    }
    const bgMain = eff.vars['--bg-main'] || DEFAULT_THEME_VARS['--bg-main'];
    root.dataset.themeMode = isLightHexColor(bgMain) ? 'light' : 'dark';
    document.body.style.fontSize = FONT_SIZE_MAP[eff.fontSize] || '13px';
    document.body.style.fontFamily = eff.fontFamily;
}

function getCharacterAvatarHtml(c) {
    const eff = resolveEffectiveAppearance(c);
    if (eff.avatarUrl) {
        const safeUrl = escapeHtml(eff.avatarUrl);
        const safeAlt = escapeHtml(c?.name || c?.charClass || 'Avatar');
        return `<img class="custom-avatar-img" src="${safeUrl}" alt="${safeAlt}" onerror="this.onerror=null;this.replaceWith(document.createTextNode('⚔️'))">`;
    }
    return getClassAvatarHtml(c?.charClass || '');
}

function getScopeAppearanceTarget() {
    if (activeAppearanceScope === 'global') {
        return getGlobalAppearance() || createEmptyAppearance();
    }
    if (!currentChar) return createEmptyAppearance();
    if (!currentChar.appearance || typeof currentChar.appearance !== 'object') {
        currentChar.appearance = createEmptyAppearance();
    }
    return currentChar.appearance;
}

function saveScopeAppearanceTarget(targetObj) {
    if (activeAppearanceScope === 'global') {
        saveGlobalAppearance(targetObj);
        applyAppearanceToDom(currentChar);
        if (currentChar) renderSheet();
        else renderLobby();
    } else if (currentChar) {
        currentChar.appearance = targetObj;
        updateAndSave();
    }
}

function compressImageFileToDataUrl(file, maxDim = 256) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Falha ao ler arquivo'));
        reader.onload = (ev) => {
            const img = new Image();
            img.onerror = () => reject(new Error('Imagem inválida'));
            img.onload = () => {
                let w = img.width;
                let h = img.height;
                if (w > maxDim || h > maxDim) {
                    if (w >= h) {
                        h = Math.round((h * maxDim) / w);
                        w = maxDim;
                    } else {
                        w = Math.round((w * maxDim) / h);
                        h = maxDim;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, w);
                canvas.height = Math.max(1, h);
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                let quality = 0.82;
                let dataUrl = canvas.toDataURL('image/webp', quality);
                if (!dataUrl.startsWith('data:image/webp')) {
                    dataUrl = canvas.toDataURL('image/jpeg', quality);
                }
                while (dataUrl.length > 220 * 1024 && quality > 0.4) {
                    quality -= 0.1;
                    dataUrl = canvas.toDataURL('image/jpeg', quality);
                }
                resolve(dataUrl);
            };
            img.src = String(ev.target?.result || '');
        };
        reader.readAsDataURL(file);
    });
}

function renderStorageUsageAlert() {
    const alertEl = document.getElementById('app-storage-alert');
    if (!alertEl) return;
    const { percent, usedBytes } = getStorageUsageInfo();
    const usedMb = (usedBytes / (1024 * 1024)).toFixed(2);

    if (percent >= 100) {
        alertEl.classList.remove('hidden');
        alertEl.classList.add('is-danger');
        alertEl.innerHTML = `🚨 <strong>Limite de 5 MB atingido (${usedMb} MB / ${percent}%):</strong> Remova imagens pesadas ou use URLs externas para evitar falha ao salvar no TaleSpire.`;
    } else if (percent >= 80) {
        alertEl.classList.remove('hidden');
        alertEl.classList.add('is-danger');
        alertEl.innerHTML = `⚠️ <strong>Armazenamento em ${percent}% (${usedMb} MB de 5 MB):</strong> Próximo do limite do TaleSpire. Prefira URLs externas para novos retratos.`;
    } else if (percent >= 50) {
        alertEl.classList.remove('hidden');
        alertEl.classList.remove('is-danger');
        alertEl.innerHTML = `ℹ️ <strong>Armazenamento em ${percent}% (${usedMb} MB de 5 MB):</strong> Metade da cota local ocupada.`;
    } else {
        alertEl.classList.add('hidden');
        alertEl.classList.remove('is-danger');
        alertEl.innerHTML = '';
    }
}

function switchSettingsDrawerTab(tabName) {
    activeSettingsTab = tabName === 'appearance' ? 'appearance' : 'rules';
    document.querySelectorAll('#settings-drawer-tabs [data-settings-tab]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.settingsTab === activeSettingsTab);
    });
    document.getElementById('settings-pane-rules')?.classList.toggle('hidden', activeSettingsTab !== 'rules');
    document.getElementById('settings-pane-appearance')?.classList.toggle('hidden', activeSettingsTab !== 'appearance');
    document.getElementById('settings-appearance-footer')?.classList.toggle('hidden', activeSettingsTab !== 'appearance');

    if (activeSettingsTab === 'appearance') {
        renderAppearanceDrawer();
    } else if (currentChar) {
        renderRulesDrawer(currentChar);
    }
}

function renderAppearanceDrawer() {
    if (!currentChar && activeAppearanceScope === 'character') {
        activeAppearanceScope = 'global';
    }

    document.querySelectorAll('#app-scope-segmented [data-app-scope]').forEach(btn => {
        const isCharBtn = btn.dataset.appScope === 'character';
        btn.disabled = isCharBtn && !currentChar;
        btn.classList.toggle('active', btn.dataset.appScope === activeAppearanceScope);
    });

    const scopeBadge = document.getElementById('app-scope-badge');
    const scopeHint = document.getElementById('app-scope-hint');
    if (scopeBadge) {
        scopeBadge.textContent = activeAppearanceScope === 'global' ? 'LOBBY' : 'SÓ NESTA FICHA';
    }
    if (scopeHint) {
        scopeHint.textContent = activeAppearanceScope === 'global'
            ? 'Altera a cor e aparência do Lobby (e serve de base quando a ficha não tiver cor própria).'
            : 'Salvo apenas neste personagem (sobrepõe o visual do Lobby nesta ficha).';
    }

    const target = getScopeAppearanceTarget();
    const eff = resolveEffectiveAppearance(activeAppearanceScope === 'character' ? currentChar : null);

    // Temas prontos
    const themesGrid = document.getElementById('app-themes-grid');
    if (themesGrid) {
        themesGrid.innerHTML = THEME_PRESETS.map(preset => `
            <button type="button" class="app-theme-chip ${target.themeId === preset.id ? 'active' : ''}" data-theme-id="${preset.id}">
                <span class="app-theme-swatches">
                    <span class="app-theme-dot" style="background:${preset.vars['--bg-panel']};"></span>
                    <span class="app-theme-dot" style="background:${preset.vars['--border-red-bright']};"></span>
                </span>
                <span>${escapeHtml(preset.name)}</span>
            </button>
        `).join('');

        themesGrid.querySelectorAll('[data-theme-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const preset = THEME_PRESETS.find(p => p.id === btn.dataset.themeId);
                if (!preset) return;
                const next = getScopeAppearanceTarget();
                next.themeId = preset.id;
                next.vars = { ...preset.vars };
                saveScopeAppearanceTarget(next);
                renderAppearanceDrawer();
            });
        });
    }

    // 10 variáveis de cor individuais
    const varsList = document.getElementById('app-color-vars-list');
    if (varsList) {
        varsList.innerHTML = '';
        COLOR_VAR_DEFS.forEach(def => {
            const ownVal = target.vars?.[def.key] || '';
            const activeVal = ownVal || eff.vars[def.key] || DEFAULT_THEME_VARS[def.key];
            const row = document.createElement('div');
            row.className = 'app-color-row';
            row.innerHTML = `
                <div class="app-color-info">
                    <span class="app-color-label">${escapeHtml(def.label)}</span>
                    <span class="app-color-var">${escapeHtml(def.desc)}</span>
                </div>
                <div class="app-color-controls">
                    <input type="color" class="app-color-picker" value="${activeVal}" title="Escolher cor">
                    <input type="text" class="app-color-hex" value="${activeVal}" maxlength="7" placeholder="#000000" title="Código hexadecimal">
                    <button type="button" class="app-color-reset" title="Resetar esta cor" ${ownVal ? '' : 'disabled'}>↺</button>
                </div>
            `;

            const picker = row.querySelector('.app-color-picker');
            const hexInp = row.querySelector('.app-color-hex');
            const resetBtn = row.querySelector('.app-color-reset');

            const applyVarChange = (rawHex) => {
                const valid = normalizeHexColor(rawHex);
                if (!valid) {
                    hexInp.value = activeVal;
                    return;
                }
                const next = getScopeAppearanceTarget();
                if (!next.vars) next.vars = {};
                next.vars[def.key] = valid;
                next.themeId = 'custom';
                saveScopeAppearanceTarget(next);
                renderAppearanceDrawer();
            };

            picker.addEventListener('input', (e) => {
                hexInp.value = e.target.value;
                document.documentElement.style.setProperty(def.key, e.target.value);
            });
            picker.addEventListener('change', (e) => applyVarChange(e.target.value));
            hexInp.addEventListener('change', (e) => applyVarChange(e.target.value));
            hexInp.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') applyVarChange(e.target.value);
            });
            resetBtn.addEventListener('click', () => {
                const next = getScopeAppearanceTarget();
                if (next.vars) delete next.vars[def.key];
                next.themeId = 'custom';
                saveScopeAppearanceTarget(next);
                renderAppearanceDrawer();
            });

            varsList.appendChild(row);
        });
    }

    // Avatar
    const previewEl = document.getElementById('app-avatar-preview');
    const urlInput = document.getElementById('app-avatar-url');
    const ownAvatar = target.avatarUrl || '';
    if (previewEl) {
        if (ownAvatar) {
            previewEl.innerHTML = `<img src="${escapeHtml(ownAvatar)}" alt="Avatar" onerror="this.replaceWith(document.createTextNode('⚠️'))">`;
        } else {
            previewEl.innerHTML = currentChar ? getCharacterAvatarHtml(currentChar) : '⚔️';
        }
    }
    if (urlInput) {
        urlInput.value = ownAvatar.startsWith('data:') ? '' : ownAvatar;
        urlInput.placeholder = ownAvatar.startsWith('data:')
            ? 'Imagem enviada do computador (salva na ficha)'
            : 'Cole a URL da imagem (https://...)';
    }

    // Tipografia
    const activeSize = target.fontSize || eff.fontSize || 'md';
    document.querySelectorAll('#app-font-size-row [data-font-size]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.fontSize === activeSize);
    });

    const fontSel = document.getElementById('app-font-preset-select');
    if (fontSel) {
        fontSel.innerHTML = FONT_PRESETS.map(fp => `<option value="${fp.id}">${escapeHtml(fp.label)}</option>`).join('');
        fontSel.value = target.fontPreset || eff.fontPreset || 'system';
    }

    const customFontInp = document.getElementById('app-font-custom-input');
    if (customFontInp) {
        customFontInp.value = target.customFont || '';
    }

    renderStorageUsageAlert();
}let showAllCompendiumCircles = false;
let showAllCompendiumSchools = false;
const expandedSpellIds = new Set();
const expandedActionSpellIds = new Set();
const expandedManageSpellIds = new Set();
const expandedConditionIds = new Set();
const selectedCompendiumClasses = new Set();
const selectedCompendiumSchools = new Set();
const selectedSpellCastLevels = new Map();
let smiteState = { slotLevel: null, undeadOrFiend: false, isCrit: false };
let shortRestSpendQty = 1;
let levelUpState = {
    targetClassId: '',
    hpMode: 'fixed',
    rolledDie: null,
    asiMode: 'asi',
    asiAb1: 'str',
    asiAb2: 'str',
    featId: '',
    featAbility: '',
    featExtra: '',
    subclassId: '',
    selectedCantrips: [],
    fightingStyleId: '',
    expertisePicks: []
};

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
    const sortedLevels = Array.from(levelSet).filter(n => !Number.isNaN(n) && n > 0).sort((a, b) => a - b);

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
        const spells = (sub.spellsByLevel?.[lvl] || []).map(id => spellMap.get(id) || id).filter(Boolean);
        const featsHtml = feats.map(f => `<div class="sub-prog-feat"><strong>${f.name}:</strong> ${f.desc || ''}</div>`).join('');
        const spellsHtml = spells.length > 0 ? `<div class="sub-prog-spells">✨ <strong>Magias (Sempre Prep.):</strong> ${spells.join(', ')}</div>` : '';
        return `
            <tr class="${lvl <= unlockLevel ? 'is-unlock-now' : ''}">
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
                        <thead><tr><th style="text-align:center;">NVL</th><th>CARACTERÍSTICAS &amp; MAGIAS</th></tr></thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            ` : ''}
        </div>
    `;
}

function buildCastDieButtonHtml(hasNoSlots, title) {
    return `
        <button type="button" class="btn-cast-die ${hasNoSlots ? 'no-slots' : ''}" title="${title}" aria-label="${title}">
            <svg viewBox="0 0 28 28" aria-hidden="true">
                <polygon class="die-bg" points="14,1.5 25.2,7.8 25.2,20.2 14,26.5 2.8,20.2 2.8,7.8"/>
                <line class="die-facets" x1="14" y1="1.5" x2="14" y2="5.5"/>
                <line class="die-facets" x1="25.2" y1="7.8" x2="21.5" y2="9.8"/>
                <line class="die-facets" x1="2.8" y1="7.8" x2="6.5" y2="9.8"/>
                <line class="die-facets" x1="25.2" y1="20.2" x2="21.5" y2="18.2"/>
                <line class="die-facets" x1="2.8" y1="20.2" x2="6.5" y2="18.2"/>
                <line class="die-facets" x1="14" y1="26.5" x2="14" y2="22.5"/>
                <text class="die-letter" x="14" y="14.5">C</text>
            </svg>
        </button>
    `;
}

let measureCanvasCtx = null;
function measureTextWidth(text, el) {
    if (!measureCanvasCtx) {
        const canvas = document.createElement('canvas');
        measureCanvasCtx = canvas.getContext('2d');
    }
    const style = el ? window.getComputedStyle(el) : null;
    measureCanvasCtx.font = `${style?.fontWeight || '600'} ${style?.fontSize || '12px'} ${style?.fontFamily || "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"}`;
    return measureCanvasCtx.measureText(String(text || '')).width;
}

function autoSizeHeaderControl(el, text, { min = 44, max = 195, extra = 12 } = {}) {
    if (!el) return;
    const w = Math.ceil(measureTextWidth(text, el)) + extra;
    el.style.width = `${Math.max(min, Math.min(max, w))}px`;
}

function syncDefaultCompendiumClass(c) {
    selectedCompendiumClasses.clear();
    selectedCompendiumSchools.clear();
    showAllCompendiumSchools = false;
    const showAllSchoolsCb = document.getElementById('manage-compendium-show-all-schools');
    if (showAllSchoolsCb) showAllSchoolsCb.checked = false;

    const list = ensureClassesState(c);
    list.forEach(entry => {
        const detected = getClassSpellListId(entry.name, entry.subclass);
        if (detected) selectedCompendiumClasses.add(detected);
    });
}

const MAX_SPELL_LEVEL = 9;

function ensureSpellcastingState(c) {
    ensureClassesState(c);
    const profile = getSpellcastingProfile(c.charClass, c.level, c.subclass || c.subclassId, c);

    if (!c.spellcasting) {
        c.spellcasting = {
            ability: profile.ability || 'cha',
            manualAbility: false,
            manualSlots: false,
            concentration: null,
            pactUsed: 0,
            slots: {},
            spells: []
        };
    }

    if (c.spellcasting.manualAbility === undefined) c.spellcasting.manualAbility = false;
    if (c.spellcasting.manualSlots === undefined) c.spellcasting.manualSlots = false;
    if (c.spellcasting.concentration === undefined) c.spellcasting.concentration = null;
    if (typeof c.spellcasting.pactUsed !== 'number') c.spellcasting.pactUsed = 0;

    if (!c.spellcasting.manualAbility && profile.casterType !== 'none') {
        c.spellcasting.ability = profile.ability;
    }
    if (!['int', 'wis', 'cha'].includes(c.spellcasting.ability)) {
        c.spellcasting.ability = profile.ability || 'cha';
    }

    if (!c.spellcasting.slots) c.spellcasting.slots = {};
    for (let lvl = 1; lvl <= MAX_SPELL_LEVEL; lvl++) {
        if (!c.spellcasting.slots[lvl]) c.spellcasting.slots[lvl] = { max: 0, used: 0 };
        if (!c.spellcasting.manualSlots) {
            c.spellcasting.slots[lvl].max = profile.slots[lvl] || 0;
        } else {
            c.spellcasting.slots[lvl].max = Math.max(0, parseInt(c.spellcasting.slots[lvl].max, 10) || 0);
        }
        c.spellcasting.slots[lvl].used = Math.max(0, Math.min(c.spellcasting.slots[lvl].max, parseInt(c.spellcasting.slots[lvl].used, 10) || 0));
    }

    if (profile.pactSlots) {
        c.spellcasting.pactUsed = Math.max(0, Math.min(profile.pactSlots.count, parseInt(c.spellcasting.pactUsed, 10) || 0));
    } else {
        c.spellcasting.pactUsed = 0;
    }

    if (!Array.isArray(c.spellcasting.spells)) {
        c.spellcasting.spells = [];
    } else {
        c.spellcasting.spells.forEach(sp => {
            if (!sp.hitType) sp.hitType = 'none';
            if (sp.saveStat === undefined) sp.saveStat = '';
            if (sp.upcast === undefined) sp.upcast = false;
            if ((parseInt(sp.level, 10) || 0) === 0 && sp.status === 'always' && !String(sp.source || '').includes('•') && !sp.isBonusCantrip) {
                sp.status = 'known';
            }
        });
    }

    return { sc: c.spellcasting, profile };
}

function getMaxAvailableSpellLevel(c) {
    const { sc, profile } = ensureSpellcastingState(c);
    let maxLvl = 0;
    for (let lvl = 1; lvl <= MAX_SPELL_LEVEL; lvl++) {
        if ((sc.slots[lvl]?.max || 0) > 0) maxLvl = lvl;
    }
    if (profile.pactSlots) {
        maxLvl = Math.max(maxLvl, profile.pactSlots.level);
    }
    const wlLvl = getClassLevel(c, ['bruxo', 'warlock']);
    if (wlLvl >= 17) maxLvl = Math.max(maxLvl, 9);
    else if (wlLvl >= 15) maxLvl = Math.max(maxLvl, 8);
    else if (wlLvl >= 13) maxLvl = Math.max(maxLvl, 7);
    else if (wlLvl >= 11) maxLvl = Math.max(maxLvl, 6);
    return maxLvl;
}

function getAvailableCastLevels(sc, sp, profile = null) {
    if (!sp || (parseInt(sp.level, 10) || 0) <= 0) return [0];
    const baseLevel = parseInt(sp.level, 10);
    const levels = new Set();
    if ((sc.slots[baseLevel]?.max || 0) > 0 || !sp.upcast) levels.add(baseLevel);
    if (sp.upcast) {
        for (let l = baseLevel + 1; l <= MAX_SPELL_LEVEL; l++) {
            if ((sc.slots[l]?.max || 0) > 0) levels.add(l);
        }
    }
    if (profile?.pactSlots && profile.pactSlots.level >= baseLevel && profile.pactSlots.count > 0) {
        levels.add(profile.pactSlots.level);
    }
    const arr = Array.from(levels).sort((a, b) => a - b);
    if (arr.length === 0) arr.push(getDefaultCastLevel(sc, sp));
    return arr;
}

function getSelectedCastLevel(sc, sp, profile = null) {
    const available = getAvailableCastLevels(sc, sp, profile);
    const saved = selectedSpellCastLevels.get(sp.id);
    return {
        available,
        castLevel: available.includes(saved) ? saved : available[0]
    };
}

function getShadowBladeAttackStats(c, castLevel = 2) {
    const prof = calcProfBonus(getTotalLevel(c));
    const strMod = calcMod(c.scores?.str);
    const dexMod = calcMod(c.scores?.dex);
    const useDex = dexMod >= strMod;
    const abMod = useDex ? dexMod : strMod;
    const abLabel = useDex ? 'DES' : 'FOR';
    const hitBonus = abMod + prof;
    const diceCount = castLevel >= 7 ? 5 : castLevel >= 5 ? 4 : castLevel >= 3 ? 3 : 2;
    const damageFormula = abMod === 0 ? `${diceCount}d8` : `${diceCount}d8${fmtMod(abMod)}`;
    return { hitBonus, damageFormula, abLabel, diceCount };
}

const CONC_ATTACK_SPELLS = new Set(['sp_shadow_blade', 'sp_flame_blade', 'sp_dragons_breath']);
const ADD_MOD_DAMAGE_SPELLS = new Set(['sp_spiritual_weapon', 'sp_magic_stone', 'sp_shillelagh']);
const IMBUE_ONLY_ON_CAST_SPELLS = new Set(['sp_shadow_blade', 'sp_flame_blade', 'sp_dragons_breath', 'sp_shillelagh', 'sp_magic_stone']);

function appendSignedMod(formula, mod) {
    if (!formula) return '';
    const m = parseInt(mod, 10) || 0;
    return m === 0 ? formula : `${formula}${fmtMod(m)}`;
}

function getSpellCombatStats(c, sp, castLevel, prof) {
    const { sc } = ensureSpellcastingState(c);
    const spellMod = calcMod(c.scores?.[sc.ability] ?? 10);
    const spellAtkBonus = spellMod + prof;
    const spellSaveDc = 8 + spellMod + prof;
    const scaledEffect = getScaledSpellEffect(sp, getTotalLevel(c), castLevel);

    if (sp.id === 'sp_shadow_blade') {
        const sb = getShadowBladeAttackStats(c, castLevel);
        return {
            hitType: 'attack', hitBonus: sb.hitBonus,
            hitTitle: `Rolar Ataque com Arma (${sb.abLabel} + Prof — clique direito para Vantagem/Desvantagem)`,
            saveStat: '', saveDc: spellSaveDc, damageFormula: sb.damageFormula,
            effectExtraText: `Psíquico (${sb.abLabel})`,
            metaEffectTxt: `${sb.damageFormula} Psíquico (${sb.abLabel} • Acuidade)`,
            activeRange: '5 ft. (20/60)', activeMeta: `${sb.abLabel} • Prof • Acuidade • Leve • Psíquico`,
            isConcAttackSpell: true, skipRollOnCast: true
        };
    }

    if (sp.id === 'sp_flame_blade') {
        const dice = extractDiceFormula(scaledEffect) || '3d6';
        return {
            hitType: 'attack', hitBonus: spellAtkBonus,
            hitTitle: 'Rolar Ataque Mágico Corpo a Corpo (clique direito para Vantagem/Desvantagem)',
            saveStat: '', saveDc: spellSaveDc, damageFormula: dice,
            effectExtraText: 'Fogo', metaEffectTxt: `${dice} Fogo (Ataque Mágico • 1A)`,
            activeRange: 'Toque (5 ft.)', activeMeta: 'Ataque Mágico Corpo a Corpo • Fogo • Luz 10/20 ft.',
            isConcAttackSpell: true, skipRollOnCast: true
        };
    }

    if (sp.id === 'sp_dragons_breath') {
        const dice = extractDiceFormula(scaledEffect) || '3d6';
        return {
            hitType: 'save', hitBonus: spellAtkBonus, hitTitle: '',
            saveStat: sp.saveStat || 'DES', saveDc: spellSaveDc, damageFormula: dice,
            effectExtraText: 'Elemental', metaEffectTxt: `${dice} Elemental (Cone 15 ft. • 1A)`,
            activeRange: 'Cone 15 ft.', activeMeta: 'Sopro Elemental (Ácido/Frio/Fogo/Elét./Veneno) • Metade em sucesso',
            isConcAttackSpell: true, skipRollOnCast: true
        };
    }

    let diceFormula = extractDiceFormula(scaledEffect);
    if (!diceFormula && sp.id === 'sp_shillelagh') diceFormula = '1d8';
    if (!diceFormula && sp.id === 'sp_magic_stone') diceFormula = '1d6';

    const effectExtraText = stripDiceFormula(scaledEffect);
    let hitType = sp.hitType || 'none';
    const addsSpellMod = ADD_MOD_DAMAGE_SPELLS.has(sp.id);

    if (addsSpellMod && diceFormula) {
        diceFormula = appendSignedMod(diceFormula, spellMod);
    }

    // Automação de Cura (Modificador + Clérigo da Vida) e Dano Mágico (Rajada Agonizante, Evocação, Dracônico, Conjuração Poderosa)
    const modInfo = getSpellHealingAndDamageMod(c, sp, castLevel);
    const autoBonus = modInfo.healBonus || modInfo.dmgBonus || 0;
    const autoReasons = modInfo.healReasons.length ? modInfo.healReasons : modInfo.dmgReasons;
    if (autoBonus !== 0 && diceFormula && !addsSpellMod) {
        diceFormula = applyBonusToDiceFormula(diceFormula, autoBonus);
    }

    if (sp.id === 'sp_shillelagh' || sp.id === 'sp_magic_stone') hitType = 'attack';

    const abShort = STAT_SHORT_PT[sc.ability] || sc.ability.toUpperCase();
    let metaEffectTxt = scaledEffect;
    if (addsSpellMod && diceFormula) {
        metaEffectTxt = `${diceFormula}${effectExtraText ? ` ${effectExtraText}` : ''} (${abShort})`;
    } else if (autoBonus !== 0 && diceFormula) {
        metaEffectTxt = `${diceFormula}${effectExtraText ? ` ${effectExtraText}` : ''} [${autoReasons.join(' + ')}]`;
    }

    return {
        hitType, hitBonus: spellAtkBonus,
        hitTitle: sp.id === 'sp_shillelagh'
            ? `Rolar Ataque com Bordão Místico (${abShort} + Prof — clique direito para Vantagem/Desvantagem)`
            : 'Rolar Ataque Mágico (clique direito para Vantagem/Desvantagem)',
        saveStat: sp.saveStat || 'DES', saveDc: spellSaveDc,
        damageFormula: diceFormula, effectExtraText, metaEffectTxt,
        activeRange: sp.range || '30 ft.', activeMeta: '',
        isConcAttackSpell: false, skipRollOnCast: IMBUE_ONLY_ON_CAST_SPELLS.has(sp.id)
    };
}

function getAttacksPerAction(c) {
    const fighterLvl = getClassLevel(c, ['guerreiro', 'fighter']);
    if (fighterLvl >= 20) return 4;
    if (fighterLvl >= 11) return 3;
    if (fighterLvl >= 5) return 2;

    if (getClassLevel(c, ['paladino', 'paladin', 'barbaro', 'barbarian', 'patrulheiro', 'ranger', 'monge', 'monk']) >= 5) {
        return 2;
    }

    const list = ensureClassesState(c);
    for (const e of list) {
        const sub = normSearch(`${e.subclass || ''} ${e.subclassId || ''}`);
        if ((sub.includes('armeiro') || sub.includes('armorer') || sub.includes('ferreiro de batalha') || sub.includes('battle_smith') || sub.includes('battle smith')) && e.level >= 5) return 2;
        if ((sub.includes('valor') || sub.includes('espadas') || sub.includes('swords') || sub.includes('cantores da lamina') || sub.includes('bladesinging')) && e.level >= 6) return 2;
    }
    return 1;
}

function doubleDamageDice(formula) {
    return buildCritDamageFormula(formula, 0);
}

function extractDiceFormula(text) {
    if (!text) return null;
    const match = String(text).match(/\b\d+d\d+(?:\s*[+-]\s*(?:\d+d\d+|\d+))*/i);
    return match ? match[0].replace(/\s+/g, '') : null;
}

function stripDiceFormula(text) {
    if (!text) return '';
    return String(text).replace(/[+-]?\b\d+d\d+(?:\s*[+-]\s*(?:\d+d\d+|\d+))*/i, '').trim();
}

window.addEventListener('ts:attackResult', (e) => {
    const { attackKey, isCrit } = e.detail || {};
    if (!attackKey) return;
    if (isCrit) activeCrits.add(attackKey);
    else activeCrits.delete(attackKey);
    if (currentChar) {
        renderAttacks(currentChar);
        renderTurnActions(currentChar);
        renderSpellsTab(currentChar, calcProfBonus(getTotalLevel(currentChar)));
    }
});

window.addEventListener('ts:deathSaveResult', (e) => {
    if (!currentChar) return;
    ensureCombatState(currentChar);
    const { natD20 } = e.detail || {};
    const ds = currentChar.deathSaves;

    if (natD20 === 20) {
        currentChar.hpCurrent = 1;
        ds.successes = 0; ds.failures = 0; ds.dead = false; ds.instantDeath = false;
    } else if (natD20 === 1) {
        ds.failures = Math.min(3, ds.failures + 2);
        if (ds.failures >= 3) ds.dead = true;
    } else if (natD20 >= 10) {
        ds.successes = Math.min(3, ds.successes + 1);
    } else {
        ds.failures = Math.min(3, ds.failures + 1);
        if (ds.failures >= 3) ds.dead = true;
    }
    updateAndSave();
});

window.addEventListener('ts:hitDieResult', (e) => {
    if (!currentChar) return;
    const { pools } = ensureCombatState(currentChar);
    const spent = Math.max(1, parseInt(e.detail?.count, 10) || 1);
    const targetDie = parseInt(e.detail?.dieSize, 10) || selectedShortRestDie || pools[0]?.die;
    const total = Number(e.detail?.total ?? 0);
    const healed = Math.max(spent, total);

    const pool = pools.find(p => p.die === targetDie) || pools[0];
    if (pool) pool.current = Math.max(0, pool.current - spent);

    const effMax = getEffectiveMaxHp(currentChar);
    currentChar.hpCurrent = Math.min(effMax, (currentChar.hpCurrent || 0) + healed);
    if (currentChar.hpCurrent > 0) {
        currentChar.deathSaves = { successes: 0, failures: 0, dead: false, instantDeath: false };
    }
    shortRestSpendQty = Math.min(shortRestSpendQty, Math.max(1, pool?.current || 1));
    updateAndSave();
});

window.addEventListener('ts:itemRechargeResult', (e) => {
    if (!currentChar) return;
    const { instanceId, containerId, total } = e.detail || {};
    const gained = Math.max(1, parseInt(total, 10) || 1);
    const entry = getAllInventoryEntries(currentChar).find(
        x => x.item.instanceId === instanceId && (x.containerId || null) === (containerId || null)
    );
    if (!entry || !entry.item.chargesMax) return;
    const before = entry.item.chargesCurrent ?? 0;
    entry.item.chargesCurrent = Math.min(entry.item.chargesMax, before + gained);
    updateAndSave();
    showToast(`☀️ <strong>${entry.item.name}</strong>: +${gained} carga(s) (${entry.item.chargesCurrent}/${entry.item.chargesMax}).`, 3200);
});

window.addEventListener('ts:tempHpResult', (e) => {
    if (!currentChar) return;
    const gained = Math.max(0, Math.floor(Number(e.detail?.total ?? 0)));
    const prev = parseInt(currentChar.hpTemp, 10) || 0;
    if (gained > prev) {
        currentChar.hpTemp = gained;
        updateAndSave();
        showToast(`🛡️ <strong>+${gained} PV Temporários</strong> aplicados (${e.detail?.label || 'Magia'}).`, 3200);
    } else {
        showToast(`🛡️ PV Temporários mantidos em <strong>${prev}</strong> (maior que ${gained}).`, 3200);
    }
});

window.addEventListener('ts:levelUpHpResult', (e) => {
    if (!currentChar) return;
    const dieVal = Math.max(1, parseInt(e.detail?.die ?? e.detail?.total ?? 1, 10) || 1);
    levelUpState.hpMode = 'roll';
    levelUpState.rolledDie = dieVal;
    const inputEl = document.getElementById('lu-hp-rolled-input');
    if (inputEl) inputEl.value = dieVal;
    renderLevelUpDrawer(currentChar);
});

window.addEventListener('ts:concentrationSaveResult', (e) => {
    if (!currentChar) return;
    const { passed } = e.detail || {};
    if (!passed) {
        const { sc } = ensureSpellcastingState(currentChar);
        sc.concentration = null;
        updateAndSave();
    }
});

function closeRollMenu() {
    document.getElementById('roll-context-menu')?.classList.add('hidden');
}

function openRollMenu(event, { label, formula, options = {}, onBeforeRoll = null }) {
    event.preventDefault();
    event.stopPropagation();
    const menu = document.getElementById('roll-context-menu');
    if (!menu) return;

    menu.innerHTML = `
        <button type="button" class="roll-ctx-item is-adv" data-roll-mode="adv"><span class="adv-badge is-adv" style="margin:0;">V</span> Vantagem</button>
        <button type="button" class="roll-ctx-item" data-roll-mode="normal"><span class="adv-badge is-normal" style="margin:0;">N</span> Normal</button>
        <button type="button" class="roll-ctx-item is-dis" data-roll-mode="dis"><span class="adv-badge is-dis" style="margin:0;">D</span> Desvantagem</button>
        <div class="roll-ctx-divider"></div>
        <div class="roll-ctx-section-title">🔒 PRIVADO (MESTRE)</div>
        <button type="button" class="roll-ctx-item is-priv" data-roll-mode="adv" data-roll-private="true"><span class="adv-badge is-adv" style="margin:0;">V</span> Vantagem</button>
        <button type="button" class="roll-ctx-item is-priv" data-roll-mode="normal" data-roll-private="true"><span class="adv-badge is-normal" style="margin:0;">N</span> Normal</button>
        <button type="button" class="roll-ctx-item is-priv" data-roll-mode="dis" data-roll-private="true"><span class="adv-badge is-dis" style="margin:0;">D</span> Desvantagem</button>
    `;

    menu.querySelectorAll('.roll-ctx-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (typeof onBeforeRoll === 'function' && onBeforeRoll() === false) {
                closeRollMenu();
                return;
            }
            const forcePrivate = btn.dataset.rollPrivate === 'true';
            const rollOpts = forcePrivate ? { ...options, isPrivate: true } : options;
            rollDice(label, formula, btn.dataset.rollMode, rollOpts);
            closeRollMenu();
        });
    });

    menu.classList.remove('hidden');
    const rect = menu.getBoundingClientRect();
    const margin = 10;
    menu.style.left = `${Math.max(margin, Math.min(event.clientX, document.documentElement.clientWidth - rect.width - margin))}px`;
    menu.style.top = `${Math.max(margin, Math.min(event.clientY, document.documentElement.clientHeight - rect.height - margin))}px`;
}

function bindRollButton(el, { label, formula, defaultMode = 'normal', options = {} }) {
    if (!el) return;
    el.addEventListener('click', () => {
        closeRollMenu();
        rollDice(label, formula, defaultMode, options);
    });
    el.addEventListener('contextmenu', (e) => {
        openRollMenu(e, { label, formula, options });
    });
}

function closeDrawers() {
    [
        'short-rest-panel', 'short-rest-backdrop',
        'manage-spells-drawer', 'manage-spells-backdrop',
        'xp-drawer', 'xp-backdrop',
        'levelup-drawer', 'levelup-backdrop',
        'conditions-drawer', 'conditions-backdrop',
        'currency-drawer', 'currency-backdrop',
        'rules-drawer', 'rules-backdrop'
    ].forEach(id => document.getElementById(id)?.classList.add('hidden'));
}

document.addEventListener('click', closeRollMenu);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeRollMenu(); closeDrawers(); }
});

const ARMOR_PROF_OPTIONS = [
    { value: 'all', label: 'Todas as Armaduras e Escudos' },
    { value: 'light', label: 'Armaduras Leves' },
    { value: 'medium', label: 'Armaduras Médias' },
    { value: 'heavy', label: 'Armaduras Pesadas' },
    { value: 'shield', label: 'Escudos' }
];

const WEAPON_CATEGORY_OPTIONS = [
    { value: 'all', label: 'Todas as Armas' },
    { value: 'simple', label: 'Armas Simples' },
    { value: 'martial', label: 'Armas Marciais' }
];

function getFullCompendium() { return [...OFFICIAL_ITEMS, ...getHomebrewItems()]; }
function getFilterType() { return document.getElementById('compendium-type-filter')?.value || 'all'; }
function getSearchText() { return document.getElementById('compendium-search')?.value || ''; }

function isConsumableItem(item) {
    if (!item) return false;
    if (item.type === 'consumable' || item.consumable === true) return true;
    const name = (item.name || '').toLowerCase();
    const summary = (item.summary || '').toLowerCase();
    return name.includes('poção') || name.includes('pocao') || name.includes('pergaminho') || name.includes('óleo') || name.includes('oleo') || summary.includes('consum') || summary.includes('cura ');
}

function updateHbFieldsVisibility(type) {
    document.getElementById('hb-weapon-fields').classList.toggle('hidden', type !== 'weapon');
    document.getElementById('hb-armor-fields').classList.toggle('hidden', type !== 'armor');
    document.getElementById('hb-shield-fields').classList.toggle('hidden', type !== 'shield');
    document.getElementById('hb-consumable-fields').classList.toggle('hidden', type !== 'consumable');
    document.getElementById('hb-gear-extra-damage-row').classList.toggle('hidden', type === 'weapon' || type === 'consumable');
}

function updateVersatileVisibility() {
    document.getElementById('hb-versatile-fields').classList.toggle('hidden', !document.getElementById('hb-versatile').checked);
}

function updateAttunementReqVisibility() {
    const cb = document.getElementById('hb-attunement');
    const row = document.getElementById('hb-attunement-req-row');
    if (cb && row) row.classList.toggle('hidden', !cb.checked);
}

function resetHomebrewForm() {
    editingInvIndex = null;
    editingSubIndex = null;
    document.getElementById('hb-name').value = '';
    document.getElementById('hb-type').value = 'weapon';
    const hbWeapCat = document.getElementById('hb-weapon-category');
    if (hbWeapCat) hbWeapCat.value = 'simple';
    document.getElementById('hb-damage').value = '1d8';
    document.getElementById('hb-damage-type').value = '';
    document.getElementById('hb-range').value = '5 ft.';
    document.getElementById('hb-finesse').checked = false;
    document.getElementById('hb-ranged').checked = false;
    document.getElementById('hb-light').checked = false;
    document.getElementById('hb-twohanded').checked = false;
    document.getElementById('hb-versatile').checked = false;
    document.getElementById('hb-versatile-damage').value = '1d10';
    document.getElementById('hb-extra-damage').value = '';
    document.getElementById('hb-extra-damage-type').value = '';
    document.getElementById('hb-ac').value = '14';
    document.getElementById('hb-armor-type').value = 'light';
    document.getElementById('hb-stealth-disadv').checked = false;
    document.getElementById('hb-shield-ac').value = '2';
    document.getElementById('hb-heal-dice').value = '';
    document.getElementById('hb-summary').value = '';
    document.getElementById('hb-gear-extra-damage').value = '';
    document.getElementById('hb-gear-extra-damage-type').value = '';
    document.getElementById('hb-magic').value = '0';
    document.getElementById('hb-attunement').checked = false;
    document.getElementById('btn-save-hb').textContent = 'SALVAR E ADICIONAR';
    document.getElementById('hb-qty').value = '1';
    document.getElementById('hb-charges-max').value = '0';
    document.getElementById('hb-charges-recovery').value = 'dawn';
    document.getElementById('hb-charges-roll').value = '';
    document.getElementById('hb-container').checked = false;
    if (document.getElementById('hb-weight')) document.getElementById('hb-weight').value = '';
    if (document.getElementById('hb-container-cap')) document.getElementById('hb-container-cap').value = '';
    if (document.getElementById('hb-extradimensional')) document.getElementById('hb-extradimensional').checked = false;
    if (document.getElementById('hb-attunement-req')) document.getElementById('hb-attunement-req').value = '';
    updateVersatileVisibility();
    updateAttunementReqVisibility();
    updateHbFieldsVisibility('weapon');
}

function openEditInventoryItem(idx, subIdx = null) {
    if (!currentChar || !currentChar.inventory[idx]) return;
    const item = subIdx !== null ? currentChar.inventory[idx].contents?.[subIdx] : currentChar.inventory[idx];
    if (!item) return;
    editingInvIndex = idx;
    editingSubIndex = subIdx;

    const validTypes = ['weapon', 'armor', 'shield', 'consumable', 'gear'];
    const type = item.consumable && item.type !== 'weapon' && item.type !== 'armor' && item.type !== 'shield'
        ? 'consumable'
        : (validTypes.includes(item.type) ? item.type : 'gear');

    document.getElementById('hb-name').value = item.name || '';
    document.getElementById('hb-type').value = type;
    document.getElementById('hb-magic').value = item.magicBonus ?? 0;
    document.getElementById('hb-attunement').checked = Boolean(item.attunement || (item.summary && item.summary.includes('Sint.')));
    document.getElementById('hb-summary').value = item.summary || '';
    const hbWeapCat = document.getElementById('hb-weapon-category');
    if (hbWeapCat) hbWeapCat.value = item.weaponCategory || 'simple';
    document.getElementById('hb-damage').value = item.damage || '1d8';
    document.getElementById('hb-damage-type').value = item.damageType || '';
    document.getElementById('hb-range').value = item.range || '5 ft.';

    const props = Array.isArray(item.properties) ? item.properties : [];
    document.getElementById('hb-finesse').checked = props.includes('finesse');
    document.getElementById('hb-ranged').checked = props.includes('ranged');
    document.getElementById('hb-light').checked = props.includes('light');
    document.getElementById('hb-twohanded').checked = props.includes('two-handed');
    document.getElementById('hb-versatile').checked = Boolean(item.versatileDamage || props.includes('versatile'));
    document.getElementById('hb-versatile-damage').value = item.versatileDamage || '1d10';
    document.getElementById('hb-extra-damage').value = item.extraDamage || '';
    document.getElementById('hb-extra-damage-type').value = item.extraDamageType || '';
    document.getElementById('hb-ac').value = item.baseAC ?? 14;
    document.getElementById('hb-armor-type').value = item.armorType || 'light';
    document.getElementById('hb-stealth-disadv').checked = Boolean(item.stealthDisadv);
    document.getElementById('hb-shield-ac').value = item.acBonus ?? 2;
    document.getElementById('hb-heal-dice').value = extractDiceFormula(item.summary) || '';
    document.getElementById('hb-gear-extra-damage').value = item.extraDamage || '';
    document.getElementById('hb-gear-extra-damage-type').value = item.extraDamageType || '';
    document.getElementById('hb-qty').value = item.qty ?? 1;
    document.getElementById('hb-charges-max').value = item.chargesMax ?? 0;
    document.getElementById('hb-charges-recovery').value = item.chargesRecovery || 'dawn';
    document.getElementById('hb-charges-roll').value = item.chargesRoll || '';
    document.getElementById('hb-container').checked = Boolean(item.isContainer);
    if (document.getElementById('hb-weight')) document.getElementById('hb-weight').value = item.weight ?? '';
    if (document.getElementById('hb-container-cap')) document.getElementById('hb-container-cap').value = item.containerCapacity ?? '';
    if (document.getElementById('hb-extradimensional')) document.getElementById('hb-extradimensional').checked = Boolean(item.isExtradimensional);
    if (document.getElementById('hb-attunement-req')) document.getElementById('hb-attunement-req').value = extractAttunementRequirement(item) || '';

    updateHbFieldsVisibility(type);
    updateVersatileVisibility();
    updateAttunementReqVisibility();
    document.getElementById('btn-save-hb').textContent = 'SALVAR ALTERAÇÕES';
    const form = document.getElementById('homebrew-form');
    form.classList.remove('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function getProfLabel(type, value) {
    const baseList = type === 'armor' ? ARMOR_PROF_OPTIONS : WEAPON_CATEGORY_OPTIONS;
    const foundBase = baseList.find(o => o.value === value);
    if (foundBase) return foundBase.label;
    const compItem = getFullCompendium().find(i => i.name.toLowerCase() === String(value).toLowerCase());
    return compItem ? compItem.name : value;
}

function populateProficiencySelects() {
    const armorSel = document.getElementById('prof-armor-select');
    const weaponSel = document.getElementById('prof-weapon-select');
    if (!armorSel || !weaponSel) return;

    const comp = getFullCompendium();
    armorSel.innerHTML = '';
    const grpArmorCat = document.createElement('optgroup');
    grpArmorCat.label = 'Categorias';
    ARMOR_PROF_OPTIONS.forEach(opt => {
        const el = document.createElement('option');
        el.value = opt.value; el.textContent = opt.label;
        grpArmorCat.appendChild(el);
    });
    armorSel.appendChild(grpArmorCat);

    const grpArmorItems = document.createElement('optgroup');
    grpArmorItems.label = 'Armaduras / Escudos Específicos';
    comp.filter(i => i.type === 'armor' || i.type === 'shield').forEach(item => {
        const el = document.createElement('option');
        el.value = item.name.toLowerCase(); el.textContent = `[${item.source}] ${item.name}`;
        grpArmorItems.appendChild(el);
    });
    armorSel.appendChild(grpArmorItems);

    weaponSel.innerHTML = '';
    const grpWeapCat = document.createElement('optgroup');
    grpWeapCat.label = 'Categorias';
    WEAPON_CATEGORY_OPTIONS.forEach(opt => {
        const el = document.createElement('option');
        el.value = opt.value; el.textContent = opt.label;
        grpWeapCat.appendChild(el);
    });
    weaponSel.appendChild(grpWeapCat);

    const allWeapons = comp.filter(i => i.type === 'weapon');
    const grpSimple = document.createElement('optgroup');
    grpSimple.label = 'Armas Simples';
    allWeapons.filter(i => i.weaponCategory === 'simple').forEach(item => {
        const el = document.createElement('option');
        el.value = item.name.toLowerCase(); el.textContent = `[Simples] ${item.name} (${item.source})`;
        grpSimple.appendChild(el);
    });
    weaponSel.appendChild(grpSimple);

    const grpMartial = document.createElement('optgroup');
    grpMartial.label = 'Armas Marciais';
    allWeapons.filter(i => i.weaponCategory !== 'simple').forEach(item => {
        const el = document.createElement('option');
        el.value = item.name.toLowerCase(); el.textContent = `[Marcial] ${item.name} (${item.source})`;
        grpMartial.appendChild(el);
    });
    weaponSel.appendChild(grpMartial);
}

function getFeatExtraOptions(feat) {
    if (!feat) return null;
    if (feat.id === 'feat_fighting_initiate') {
        return { type: 'fighting_style', label: 'Estilo de Luta', options: FIGHTING_STYLES.map(fs => ({ id: fs.id, label: `${fs.name} (${fs.source})` })) };
    }
    if (feat.id === 'feat_elemental_adept') {
        return { type: 'element', label: 'Elemento', options: SUBCHOICE_CATALOGS.elements.map(el => ({ id: el.id, label: el.name })) };
    }
    return null;
}

function applyFeatExtraSelection(c, feat, extraVal) {
    if (!c || !feat || !extraVal) return;
    if (feat.id === 'feat_fighting_initiate') {
        applyFightingStyleToCharacter(c, extraVal, 'Talento: Iniciado em Luta');
    } else if (feat.id === 'feat_elemental_adept') {
        if (!c.choices) c.choices = { invocations: [], metamagic: [], maneuvers: [], infusions: [], elementalAdept: [] };
        if (!Array.isArray(c.choices.elementalAdept)) c.choices.elementalAdept = [];
        if (!c.choices.elementalAdept.includes(extraVal)) c.choices.elementalAdept.push(extraVal);
    }
}

function populateFeatCompendiumBar(filterText = '') {
    const sel = document.getElementById('feat-compendium-select');
    if (!sel) return;
    const term = String(filterText || '').trim().toLowerCase();
    const prevVal = sel.value;

    const filtered = OFFICIAL_FEATS.filter(f => {
        if (!term) return true;
        return `${f.name} ${f.source || ''} ${f.desc || ''}`.toLowerCase().includes(term);
    });

    sel.innerHTML = '';
    if (filtered.length === 0) {
        const opt = document.createElement('option');
        opt.value = ''; opt.textContent = 'Nenhum talento encontrado...';
        sel.appendChild(opt);
    } else {
        filtered.forEach(f => {
            const opt = document.createElement('option');
            opt.value = f.id;
            opt.textContent = `[${f.source || 'PHB'}] ${f.name}${f.abilityIncrease ? ' (+1)' : ''}`;
            sel.appendChild(opt);
        });
        if (filtered.some(f => f.id === prevVal)) sel.value = prevVal;
    }
    syncFeatCompendiumPreview();
}

function syncFeatCompendiumPreview() {
    const sel = document.getElementById('feat-compendium-select');
    const abSel = document.getElementById('feat-compendium-ability');
    const extraSel = document.getElementById('feat-compendium-extra');
    const prevEl = document.getElementById('feat-compendium-preview');
    const addBtn = document.getElementById('btn-add-feat-compendium');
    if (!sel || !abSel || !prevEl) return;

    const feat = OFFICIAL_FEATS.find(f => f.id === sel.value) || null;
    if (addBtn) addBtn.disabled = !feat;

    if (!feat) {
        abSel.classList.add('hidden'); abSel.innerHTML = '';
        if (extraSel) { extraSel.classList.add('hidden'); extraSel.innerHTML = ''; }
        prevEl.textContent = '';
        return;
    }

    prevEl.textContent = feat.desc || '';
    const opts = feat.abilityIncrease?.options || [];
    if (opts.length > 0) {
        const prevAb = abSel.value;
        const amt = feat.abilityIncrease.amount || 1;
        abSel.innerHTML = opts.map(abId => `<option value="${abId}">+${amt} ${STAT_SHORT_PT[abId] || abId.toUpperCase()} (${currentChar?.scores?.[abId] ?? 10})</option>`).join('');
        if (opts.includes(prevAb)) abSel.value = prevAb;
        abSel.classList.remove('hidden');
    } else {
        abSel.classList.add('hidden'); abSel.innerHTML = '';
    }

    if (extraSel) {
        const extraCfg = getFeatExtraOptions(feat);
        if (extraCfg) {
            const prevEx = extraSel.value;
            extraSel.innerHTML = extraCfg.options.map(o => `<option value="${o.id}">${o.label}</option>`).join('');
            if (extraCfg.options.some(o => o.id === prevEx)) extraSel.value = prevEx;
            extraSel.classList.remove('hidden');
        } else {
            extraSel.classList.add('hidden'); extraSel.innerHTML = '';
        }
    }
}

function renderHeaderClassControls(c) {
    const raceInput = document.getElementById('char-race');
    const classSel = document.getElementById('char-class');
    const subSel = document.getElementById('char-subclass');
    const subSep = document.getElementById('char-subclass-sep');
    const mcSummary = document.getElementById('char-multiclass-summary');
    const list = ensureClassesState(c);
    const isMulticlass = list.length > 1;

    if (raceInput) {
        raceInput.value = c.race || '';
        autoSizeHeaderControl(raceInput, c.race || 'Raça', { min: 48, max: 220, extra: 10 });
    }

    if (isMulticlass && mcSummary) {
        classSel?.classList.add('hidden');
        subSel?.classList.add('hidden');
        subSep?.classList.add('hidden');
        mcSummary.classList.remove('hidden');
        mcSummary.textContent = formatClassesSummary(c);
        return;
    }

    mcSummary?.classList.add('hidden');
    classSel?.classList.remove('hidden');

    const { matchedClass, matchedSubclass } = findClassAndSubclass(c, OFFICIAL_CLASSES);
    if (classSel) {
        classSel.innerHTML = '';
        if (!matchedClass && c.charClass) {
            const customOpt = document.createElement('option');
            customOpt.value = c.charClass; customOpt.textContent = c.charClass;
            classSel.appendChild(customOpt);
        }
        OFFICIAL_CLASSES.forEach(cls => {
            const opt = document.createElement('option');
            opt.value = cls.name; opt.textContent = cls.name;
            classSel.appendChild(opt);
        });
        const selectedClassName = matchedClass ? matchedClass.name : (c.charClass || OFFICIAL_CLASSES[0]?.name || '');
        classSel.value = selectedClassName;
        autoSizeHeaderControl(classSel, selectedClassName, { min: 52, max: 160, extra: 14 });
    }

    if (subSel && subSep) {
        const subs = matchedClass?.subclasses || [];
        const lvl = getTotalLevel(c);
        const unlockLvl = matchedClass?.subclassLevel || 3;
        const shouldShowSub = subs.length > 0 && (Boolean(matchedSubclass || c.subclass) || lvl >= unlockLvl);

        if (shouldShowSub) {
            subSel.classList.remove('hidden');
            subSep.classList.remove('hidden');
            const placeholderLabel = `Escolher ${matchedClass.subclassLabel || 'Subclasse'}`;
            subSel.innerHTML = `<option value="">${placeholderLabel}</option>` + subs.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
            if (matchedSubclass) subSel.value = matchedSubclass.id;
            else if (c.subclass) {
                const customSubOpt = document.createElement('option');
                customSubOpt.value = `__custom__:${c.subclass}`; customSubOpt.textContent = c.subclass;
                subSel.appendChild(customSubOpt);
                subSel.value = customSubOpt.value;
            } else subSel.value = '';
            const displayedText = subSel.options[subSel.selectedIndex]?.textContent || placeholderLabel;
            autoSizeHeaderControl(subSel, displayedText, { min: 65, max: 360, extra: 18 });
        } else {
            subSel.classList.add('hidden');
            subSep.classList.add('hidden');
            subSel.innerHTML = '';
        }
    }
}

function renderProficiencyTags(c) {
    const armorBox = document.getElementById('prof-armor-tags');
    const weaponBox = document.getElementById('prof-weapon-tags');
    if (!armorBox || !weaponBox) return;

    const renderGroup = (container, type, list) => {
        container.innerHTML = '';
        if (!list || list.length === 0) {
            container.innerHTML = `<span class="label-xs" style="opacity:0.6;">Nenhuma</span>`;
            return;
        }
        list.forEach(val => {
            const tag = document.createElement('span');
            tag.className = 'prof-tag';
            tag.innerHTML = `<span>${getProfLabel(type, val)}</span><button type="button" title="Remover">×</button>`;
            tag.querySelector('button').addEventListener('click', () => {
                c.proficiencies[type] = c.proficiencies[type].filter(item => item !== val);
                updateAndSave();
            });
            container.appendChild(tag);
        });
    };

    renderGroup(armorBox, 'armor', c.proficiencies?.armor || []);
    renderGroup(weaponBox, 'weapons', c.proficiencies?.weapons || []);
}

function showLobby() {
    currentChar = null;
    editingManualAttackIdx = null;
    activeCrits.clear();
    expandedSpellIds.clear();
    expandedActionSpellIds.clear();
    expandedManageSpellIds.clear();
    selectedSpellCastLevels.clear();
    showAllCompendiumCircles = false;
    showAllCompendiumSchools = false;
    selectedCompendiumSchools.clear();
    smiteState = { slotLevel: null, undeadOrFiend: false, isCrit: false };
    resetHomebrewForm();
    ['homebrew-form', 'resource-form', 'new-spell-form', 'view-wizard'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
    closeDrawers();
    document.getElementById('view-lobby').classList.remove('hidden');
    document.getElementById('view-sheet').classList.add('hidden');
    applyAppearanceToDom(null);
    renderLobby();
}

function openCharacter(id) {
    const char = getCharacterById(id);
    if (!char) return;
    if (!char.inventory) char.inventory = [];
    if (!char.attacks) char.attacks = [];
    if (!Array.isArray(char.resources)) char.resources = [];
    if (!char.proficiencies) char.proficiencies = { armor: [], weapons: [] };
    if (!char.choices) char.choices = { invocations: [], metamagic: [], maneuvers: [], infusions: [], elementalAdept: [] };
    ensureClassesState(char);
    ensureCombatState(char);
    ensureSpellcastingState(char);
    ensureXpState(char);
    ensureConditionsState(char);
    ensureCurrencyState(char);
    ensureActiveEffects(char);
    ensureInventoryState(char, OFFICIAL_ITEMS);
    ensureRulesState(char);
    ensureSpellRecoveryState(char);
    shortRestSpendQty = 1;
    selectedShortRestDie = null;
    shortRestRecoveryPicks = {};
    currentChar = char;
    editingManualAttackIdx = null;
    activeCrits.clear();
    expandedSpellIds.clear();
    expandedActionSpellIds.clear();
    expandedManageSpellIds.clear();
    selectedSpellCastLevels.clear();
    showAllCompendiumCircles = false;
    activeSpellLevelFilter = 'all';
    smiteState = { slotLevel: null, undeadOrFiend: false, isCrit: false };

    const showAllCb = document.getElementById('manage-compendium-show-all');
    if (showAllCb) showAllCb.checked = false;
    const showAllSchoolsCb = document.getElementById('manage-compendium-show-all-schools');
    if (showAllSchoolsCb) showAllSchoolsCb.checked = false;

    resetHomebrewForm();
    ['homebrew-form', 'resource-form', 'new-spell-form', 'view-wizard'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
    closeDrawers();
    document.getElementById('view-lobby').classList.add('hidden');
    document.getElementById('view-sheet').classList.remove('hidden');

    ['compendium-search', 'feat-compendium-search', 'manage-spell-search'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    const typeSelect = document.getElementById('compendium-type-filter');
    if (typeSelect) typeSelect.value = 'all';
    const manageLvl = document.getElementById('manage-spell-level-filter');
    if (manageLvl) manageLvl.value = 'all';

    populateCompendiumSelect('', 'all');
    populateFeatCompendiumBar('');
    populateProficiencySelects();
    applyAppearanceToDom(currentChar);
    captureSyncSnapshot(currentChar);
    renderSheet();
}

function slugifyFileName(name) {
    return String(name || 'personagem').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'personagem';
}

function exportCharacterJson(char) {
    const payload = { schema: 'talespire-ddb-5e-character', version: 2, exportedAt: new Date().toISOString(), character: char };
    const fileName = `ficha-5e-${slugifyFileName(char.name)}.json`;
    try {
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url; link.download = fileName;
        document.body.appendChild(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast(`💾 Backup de <strong>${char.name}</strong> exportado (<code>${fileName}</code>).`, 3500);
    } catch (err) {
        console.error('Erro ao baixar JSON:', err);
        showToast('<strong>Erro</strong> ao exportar ficha em JSON.', 3000);
    }
}

function renderLobby() {
    const grid = document.getElementById('lobby-grid');
    const chars = getAllCharacters();
    grid.innerHTML = '';

    if (chars.length === 0) {
        grid.innerHTML = `<p class="empty-msg">Nenhum personagem criado ainda. Clique em "★ CRIAR PERSONAGEM" ou "+ FICHA EM BRANCO" acima.</p>`;
        return;
    }

    chars.forEach(c => {
        const acInfo = calculateAC(c);
        const classLabel = formatClassesSummary(c);
        const card = document.createElement('div');
        card.className = 'ddb-box lobby-card';
        card.innerHTML = `
            <div class="lobby-card-top">
                <div class="avatar">${getCharacterAvatarHtml(c)}</div>
                <div>
                    <div class="lobby-char-name">${escapeHtml(c.name)}</div>
                    <div class="lobby-char-sub">${escapeHtml(c.race)} • ${escapeHtml(classLabel)}</div>
                </div>
            </div>
            <div class="lobby-card-stats">
                <span>PV: <strong>${c.hpCurrent}/${c.hpMax}</strong></span>
                <span>CA: <strong>${acInfo.total}</strong></span>
            </div>
            <div class="lobby-card-actions">
                <button class="btn-small btn-open">ABRIR FICHA</button>
                <button type="button" class="btn-outline btn-export-char" title="Baixar backup em .json">EXPORTAR</button>
                <button class="btn-outline btn-remove" title="Excluir personagem">EXCLUIR</button>
            </div>
        `;
        card.querySelector('.btn-open').addEventListener('click', () => openCharacter(c.id));
        card.querySelector('.btn-export-char').addEventListener('click', () => exportCharacterJson(c));
        card.querySelector('.btn-remove').addEventListener('click', () => { deleteCharacter(c.id); renderLobby(); });
        grid.appendChild(card);
    });
}

function updateAndSave() {
    if (!currentChar) return;
    ensureClassesState(currentChar);
    ensureCombatState(currentChar);
    ensureSpellcastingState(currentChar);
    ensureXpState(currentChar);
    ensureConditionsState(currentChar);
    ensureCurrencyState(currentChar);
    ensureActiveEffects(currentChar);
    ensureInventoryState(currentChar, OFFICIAL_ITEMS);
    ensureRulesState(currentChar);
    ensureSpellRecoveryState(currentChar);
    if ((currentChar.hpTemp || 0) <= 0 && hasActiveEffect(currentChar, 'agathys')) {
        removeActiveEffect(currentChar, 'agathys');
    }
    const effMax = getEffectiveMaxHp(currentChar);
    if ((currentChar.hpCurrent || 0) > effMax) {
        currentChar.hpCurrent = effMax;
    }
    saveCharacter(currentChar);

    const curHp = Math.max(0, parseInt(currentChar.hpCurrent, 10) || 0);
    const curTemp = Math.max(0, parseInt(currentChar.hpTemp, 10) || 0);
    const condNames = getConditionNamesForSync(currentChar);
    const condKey = JSON.stringify(condNames);
    const nextSpellSummary = buildSpellSlotsSummary(currentChar);

    if (lastSyncedSnapshot.id === currentChar.id) {
        if (curHp !== lastSyncedSnapshot.hpCurrent || curTemp !== lastSyncedSnapshot.hpTemp) {
            syncHpToTaleSpire(currentChar.name, curHp, curTemp);
        }
        if (condKey !== lastSyncedSnapshot.condKey) {
            syncConditionsToTaleSpire(currentChar.name, condNames);
        }
        if (nextSpellSummary && nextSpellSummary !== (lastSyncedSnapshot.spellSummary ?? '')) {
            syncSpellSlotsToTaleSpire(currentChar.name, nextSpellSummary, pendingSpellSyncReason);
        }
    }
    pendingSpellSyncReason = '';
    captureSyncSnapshot(currentChar);

    renderSheet();
}

function renderSheet() {
    const c = currentChar;
    const totalLvl = getTotalLevel(c);
    const prof = calcProfBonus(totalLvl);
    const acInfo = calculateAC(c);
    const speedInfo = calculateSpeed(c);
    const initInfo = calculateInitiative(c);

    document.getElementById('prof-bonus').textContent = fmtMod(prof);
    document.getElementById('char-name').value = c.name;
    document.getElementById('char-level').value = totalLvl;
    renderHeaderClassControls(c);
    applyAppearanceToDom(c);
    const avatarEl = document.getElementById('char-avatar');
    if (avatarEl) {
        avatarEl.innerHTML = getCharacterAvatarHtml(c);
        avatarEl.title = formatClassesSummary(c);
    }

    const speedInput = document.getElementById('char-speed');
    if (speedInput) speedInput.value = speedInfo.total;
    const speedBox = document.getElementById('speed-box');
    if (speedBox) speedBox.title = speedInfo.breakdown;
    const speedHint = document.getElementById('speed-bonus-hint');
    if (speedHint) {
        speedHint.textContent = speedInfo.conditionMod
            ? speedInfo.conditionMod.toUpperCase()
            : (speedInfo.bonus > 0 ? `CAMINHADA (+${speedInfo.bonus})` : 'CAMINHADA');
    }

    const acEl = document.getElementById('char-ac');
    const acBox = acEl?.closest('.stat-box') || acEl?.parentElement;
    if (acBox) acBox.classList.toggle('ac-unproficient', Boolean(acInfo.unproficientGear?.length));
    acEl.value = acInfo.total;
    acEl.parentElement.title = `CA Automática: ${acInfo.breakdown}`;

    document.getElementById('hp-current').value = c.hpCurrent;
    document.getElementById('hp-max').value = c.hpMax;
    document.getElementById('hp-temp').value = c.hpTemp;
    const hpFooterEl = document.querySelector('#hp-normal-view .hp-footer');
    if (hpFooterEl) {
        const exh = parseInt(c.exhaustion, 10) || 0;
        if (exh >= 4) {
            hpFooterEl.textContent = `PV MÁX EFETIVO: ${getEffectiveMaxHp(c)} (EXAUSTÃO ${exh})`;
            hpFooterEl.style.color = '#f87171';
        } else {
            hpFooterEl.textContent = 'PONTOS DE VIDA';
            hpFooterEl.style.color = '';
        }
    }

    const inspIcon = document.getElementById('inspiration-icon');
    inspIcon.textContent = c.inspiration ? '✦' : '○';
    inspIcon.style.color = c.inspiration ? '#e03c3c' : '#9398a3';

    const initValEl = document.getElementById('val-initiative');
    if (initValEl) initValEl.textContent = fmtMod(initInfo.total);
    const btnInit = document.getElementById('btn-initiative');
    if (btnInit) btnInit.title = `Rolar Iniciativa (${initInfo.breakdown})`;

    Object.entries(c.texts || {}).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    });

    syncFeatCompendiumPreview();
    renderProficiencyTags(c);
    renderAbilities(c);
    renderSaves(c, prof);
    renderSkills(c, prof);
    renderPassives(c, prof);
    renderAttacks(c);
    renderTurnActions(c);
    renderConcentrationBanner(c);
    renderActiveEffectsBar(c);
    renderSpellsTab(c, prof);
    if (!document.getElementById('manage-spells-drawer')?.classList.contains('hidden')) {
        renderManageSpellsDrawer(c);
    }
    renderInventory(c);
    renderDeathAndHitDice(c);
    renderSubchoicesPanel(c);
    renderResources(c);
    renderXpHeaderAndDrawer(c);
    renderConditionsBox(c);
    if (!document.getElementById('conditions-drawer')?.classList.contains('hidden')) {
        renderConditionsDrawer(c);
    }
    renderCurrencyBar(c);
    const rules = ensureRulesState(c);
    document.getElementById('btn-open-rules')?.classList.toggle('has-active-rules', rules.trackWeight || rules.trackAmmo);
    if (!document.getElementById('rules-drawer')?.classList.contains('hidden')) {
        renderRulesDrawer(c);
    }
    if (!document.getElementById('currency-drawer')?.classList.contains('hidden')) {
        renderCurrencyDrawer(c);
    }
}

function spendSpellSlotIfNeeded(c, castLevel, reason = '') {
    if (castLevel <= 0) return true;
    const { sc, profile } = ensureSpellcastingState(c);

    const regularSlot = sc.slots[castLevel];
    const hasRegular = regularSlot && (regularSlot.max - regularSlot.used) > 0;
    const hasPact = Boolean(profile.pactSlots && profile.pactSlots.level === castLevel && (profile.pactSlots.count - (sc.pactUsed || 0)) > 0);

    if (profile.casterType === 'pact' && hasPact) {
        sc.pactUsed = Math.min(profile.pactSlots.count, (sc.pactUsed || 0) + 1);
        if (regularSlot && regularSlot.max > 0) regularSlot.used = sc.pactUsed;
        pendingSpellSyncReason = reason || `${castLevel}º círculo`;
        updateAndSave();
        return true;
    }

    if (hasRegular) {
        regularSlot.used = Math.min(regularSlot.max, regularSlot.used + 1);
        pendingSpellSyncReason = reason || `${castLevel}º círculo`;
        updateAndSave();
        return true;
    }

    if (hasPact) {
        sc.pactUsed = Math.min(profile.pactSlots.count, (sc.pactUsed || 0) + 1);
        pendingSpellSyncReason = reason || `Pacto ${castLevel}º`;
        updateAndSave();
        showToast(`✨ Usado 1 <strong>Espaço de Pacto (${castLevel}º)</strong>.`, 2400);
        return true;
    }

    showToast(`<strong>Sem espaços</strong> de ${castLevel}º círculo disponíveis!`, 3200);
    return false;
}
function parseSpellAcBonus(sp) {
    const match = String(sp?.effect || '').match(/([+-]\d+)\s*CA\b/i);
    return match ? parseInt(match[1], 10) : 0;
}

function setActiveConcentration(c, sp, castLevel = null) {
    const { sc } = ensureSpellcastingState(c);
    const previous = sc.concentration;
    const acBonus = parseSpellAcBonus(sp);

    sc.concentration = {
        spellId: sp.id,
        spellName: sp.name,
        castLevel: castLevel ?? (parseInt(sp.level, 10) || 0),
        acBonus,
        acBonusSelf: (acBonus > 0 || sp.id === 'sp_barkskin') ? String(sp.range || '').toLowerCase().includes('pessoal') : false
    };

    if (previous && previous.spellName && previous.spellName !== sp.name) {
        showToast(`◆ Concentração em <strong>${previous.spellName}</strong> encerrada por <strong>${sp.name}</strong>.`, 3200);
    }
}

function clearConcentration(c, reasonText = '') {
    const { sc } = ensureSpellcastingState(c);
    if (!sc.concentration) return;
    const oldName = sc.concentration.spellName;
    sc.concentration = null;
    updateAndSave();
    if (reasonText) showToast(`◆ Concentração em <strong>${oldName}</strong> encerrada (${reasonText}).`, 3200);
}

function renderConcentrationBanner(c) {
    const { sc } = ensureSpellcastingState(c);
    const banner = document.getElementById('concentration-banner');
    if (!banner) return;

    const conc = sc.concentration;
    if (!conc || !conc.spellName) {
        banner.classList.add('hidden');
        return;
    }

    banner.classList.remove('hidden');
    document.getElementById('conc-spell-name').textContent = conc.spellName;

    const extraEl = document.getElementById('conc-extra-info');
    const selfAcBtn = document.getElementById('btn-conc-self-ac');

    if (conc.acBonus > 0) {
        extraEl.textContent = `• ${fmtMod(conc.acBonus)} CA`;
        selfAcBtn.classList.remove('hidden');
        selfAcBtn.classList.toggle('btn-conc-self', true);
        selfAcBtn.classList.toggle('active', Boolean(conc.acBonusSelf));
        selfAcBtn.textContent = conc.acBonusSelf ? `EM MIM (${fmtMod(conc.acBonus)} CA)` : `APLICAR EM MIM (${fmtMod(conc.acBonus)} CA)`;
        selfAcBtn.onclick = () => { conc.acBonusSelf = !conc.acBonusSelf; updateAndSave(); };
    } else if (conc.spellId === 'sp_barkskin') {
        extraEl.textContent = '• CA mínima 16';
        selfAcBtn.classList.remove('hidden');
        selfAcBtn.classList.toggle('btn-conc-self', true);
        selfAcBtn.classList.toggle('active', Boolean(conc.acBonusSelf));
        selfAcBtn.textContent = conc.acBonusSelf ? 'EM MIM (CA mín. 16)' : 'APLICAR EM MIM (CA mín. 16)';
        selfAcBtn.onclick = () => { conc.acBonusSelf = !conc.acBonusSelf; updateAndSave(); };
    } else if (CONC_ATTACK_SPELLS.has(conc.spellId)) {
        extraEl.textContent = `• ${conc.castLevel || 2}º Círculo (pronta em Ações de Ataque)`;
        selfAcBtn.classList.add('hidden');
        selfAcBtn.onclick = null;
    } else {
        extraEl.textContent = '• Teste de CON ao sofrer dano';
        selfAcBtn.classList.add('hidden');
        selfAcBtn.onclick = null;
    }

    document.getElementById('btn-end-conc').onclick = () => clearConcentration(c, 'encerrada manualmente');
}

function applyTempHpRule(c, gained) {
    const prev = parseInt(c.hpTemp, 10) || 0;
    const val = Math.max(0, Math.floor(parseInt(gained, 10) || 0));
    if (val > prev) {
        c.hpTemp = val;
        return { replaced: true, final: val, prev };
    }
    return { replaced: false, final: prev, prev };
}

function renderActiveEffectsBar(c) {
    const bar = document.getElementById('active-effects-bar');
    if (!bar) return;
    const effects = ensureActiveEffects(c);
    if (effects.length === 0) {
        bar.classList.add('hidden');
        bar.innerHTML = '';
        return;
    }

    bar.classList.remove('hidden');
    bar.innerHTML = '';
    effects.forEach(eff => {
        const pill = document.createElement('span');
        const toneCls = eff.tone === 'rage' ? 'is-rage' : (eff.tone === 'warn' ? 'is-warn' : '');
        pill.className = `effect-pill ${toneCls}`;
        pill.innerHTML = `
            <span>${eff.icon || '✨'} ${escapeHtml(eff.name)}</span>
            ${eff.detail ? `<span class="effect-pill-detail">• ${escapeHtml(eff.detail)}</span>` : ''}
            <button type="button" class="effect-pill-close" title="Encerrar efeito">×</button>
        `;
        pill.querySelector('.effect-pill-close').addEventListener('click', () => {
            removeActiveEffect(c, eff.id);
            updateAndSave();
        });
        bar.appendChild(pill);
    });
}

function syncSpellTabLevelFilterButtons(c, activeSpells) {
    const maxAvail = getMaxAvailableSpellLevel(c);
    const presentLevels = new Set(activeSpells.map(sp => parseInt(sp.level, 10) || 0));

    let currentFilterHidden = false;
    document.querySelectorAll('#spell-level-filters [data-spell-level]').forEach(btn => {
        const val = btn.dataset.spellLevel;
        if (val === 'all' || val === '0') {
            btn.classList.remove('hidden');
            return;
        }
        const lvlNum = parseInt(val, 10);
        const visible = lvlNum <= maxAvail || presentLevels.has(lvlNum);
        btn.classList.toggle('hidden', !visible);
        if (!visible && String(activeSpellLevelFilter) === String(val)) currentFilterHidden = true;
    });

    if (currentFilterHidden) activeSpellLevelFilter = 'all';
    document.querySelectorAll('#spell-level-filters [data-spell-level]').forEach(btn => {
        btn.classList.toggle('active', String(btn.dataset.spellLevel) === String(activeSpellLevelFilter));
    });
}

function renderSpellsTab(c, prof) {
    const { sc, profile } = ensureSpellcastingState(c);
    const mod = calcMod(c.scores?.[sc.ability] ?? 10);
    const atkBonus = mod + prof;
    const saveDc = 8 + mod + prof;

    const selAbility = document.getElementById('spell-ability-select');
    if (selAbility) selAbility.value = sc.ability;

    const atkEl = document.getElementById('spell-attack-bonus');
    const dcEl = document.getElementById('spell-save-dc');
    if (atkEl) atkEl.textContent = fmtMod(atkBonus);
    if (dcEl) dcEl.textContent = String(saveDc);

    // Barra separada de Magia de Pacto (Multiclasse com Bruxo)
    const pactBanner = document.getElementById('pact-slots-banner');
    if (pactBanner) {
        if (profile.casterType === 'multiclass' && profile.pactSlots && profile.pactSlots.count > 0) {
            const pCount = profile.pactSlots.count;
            const pRem = Math.max(0, pCount - (sc.pactUsed || 0));
            pactBanner.classList.remove('hidden');
            pactBanner.innerHTML = `<span class="pact-slots-title">✦ MAGIA DE PACTO (${profile.pactSlots.level}º CÍRCULO • DESCANSO CURTO)</span>`;
            const pipsWrap = document.createElement('div');
            pipsWrap.className = 'res-pips';
            for (let i = 1; i <= pCount; i++) {
                const isAvail = i <= pRem;
                const pip = document.createElement('button');
                pip.type = 'button';
                pip.className = `res-pip ${isAvail ? '' : 'used'}`;
                pip.title = isAvail ? 'Gastar espaço de Pacto' : 'Recuperar espaço de Pacto';
                pip.addEventListener('click', () => {
                    sc.pactUsed = isAvail ? Math.min(pCount, (sc.pactUsed || 0) + 1) : Math.max(0, (sc.pactUsed || 0) - 1);
                    pendingSpellSyncReason = isAvail ? 'Ajuste manual' : 'Recuperação manual';
                    updateAndSave();
                });
                pipsWrap.appendChild(pip);
            }
            pactBanner.appendChild(pipsWrap);
        } else {
            pactBanner.classList.add('hidden');
            pactBanner.innerHTML = '';
        }
    }

    const searchTerm = normSearch(document.getElementById('spell-search-input')?.value || '');
    const container = document.getElementById('spellbook-levels-container');
    if (!container) return;
    container.innerHTML = '';

    const activeSpells = sc.spells.filter(sp => sp.level === 0 || sp.status === 'prepared' || sp.status === 'always');
    syncSpellTabLevelFilterButtons(c, activeSpells);

    const matchesSearch = (sp) => {
        if (!searchTerm) return true;
        return normSearch(`${sp.name} ${sp.castingTime} ${sp.range} ${sp.effect} ${sp.notes} ${sp.desc} ${sp.saveStat || ''}`).includes(searchTerm);
    };

    const levelLabels = {
        0: 'TRUQUES', 1: '1º CÍRCULO', 2: '2º CÍRCULO', 3: '3º CÍRCULO', 4: '4º CÍRCULO',
        5: '5º CÍRCULO', 6: '6º CÍRCULO', 7: '7º CÍRCULO', 8: '8º CÍRCULO', 9: '9º CÍRCULO'
    };

    const getEntriesForLevel = (lvl) => activeSpells.filter(s => s.level === lvl && matchesSearch(s));
    const levelsToShow = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(lvl => {
        if (activeSpellLevelFilter !== 'all') return String(lvl) === String(activeSpellLevelFilter);
        const entries = getEntriesForLevel(lvl);
        const hasSlots = lvl > 0 && (sc.slots[lvl]?.max || 0) > 0;
        return entries.length > 0 || hasSlots;
    });

    if (levelsToShow.length === 0) {
        container.innerHTML = `<p class="empty-msg" style="padding:14px 0;">Nenhuma magia preparada ou espaço disponível. Clique em "GERENCIAR MAGIAS" para adicionar magias.</p>`;
        return;
    }

    levelsToShow.forEach(lvl => {
        const block = document.createElement('div');
        block.className = 'spell-level-block';

        const header = document.createElement('div');
        header.className = 'spell-level-header';
        header.innerHTML = `<span class="spell-level-title">${levelLabels[lvl]}</span>`;

        const slotInfo = lvl > 0 ? (sc.slots[lvl] || { max: 0, used: 0 }) : null;
        const remainingSlots = slotInfo ? Math.max(0, slotInfo.max - slotInfo.used) : Infinity;

        if (lvl > 0) {
            const slotsBar = document.createElement('div');
            slotsBar.className = 'spell-slots-bar';
            slotsBar.innerHTML = `<span>ESPAÇOS:</span>`;
            if (slotInfo.max > 0) {
                const pipsWrap = document.createElement('div');
                pipsWrap.className = 'res-pips';
                for (let i = 1; i <= slotInfo.max; i++) {
                    const isAvailable = i <= remainingSlots;
                    const pip = document.createElement('button');
                    pip.type = 'button';
                    pip.className = `res-pip ${isAvailable ? '' : 'used'}`;
                    pip.title = isAvailable ? 'Clique para gastar espaço' : 'Clique para recuperar espaço';
                    pip.addEventListener('click', () => {
                        slotInfo.used = isAvailable ? Math.min(slotInfo.max, slotInfo.used + 1) : Math.max(0, slotInfo.used - 1);
                        if (profile.casterType === 'pact' && profile.pactSlots?.level === lvl) sc.pactUsed = slotInfo.used;
                        pendingSpellSyncReason = isAvailable ? 'Ajuste manual' : 'Recuperação manual';
                        updateAndSave();
                    });
                    pipsWrap.appendChild(pip);
                }
                slotsBar.appendChild(pipsWrap);
            } else {
                const noneSpan = document.createElement('span');
                noneSpan.textContent = '0';
                slotsBar.appendChild(noneSpan);
            }
            header.appendChild(slotsBar);
        }

        block.appendChild(header);

        const entries = getEntriesForLevel(lvl);
        if (entries.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'spell-meta-cell';
            empty.style.padding = '4px 8px';
            empty.textContent = 'Nenhuma magia preparada neste círculo.';
            block.appendChild(empty);
            container.appendChild(block);
            return;
        }

        const tableHead = document.createElement('div');
        tableHead.className = 'spell-table-head';
        tableHead.innerHTML = `<span></span><span>NOME</span><span>TEMPO</span><span>ALCANCE</span><span style="text-align:center;">HIT / DC</span><span>EFEITO</span><span>NOTAS</span><span></span>`;
        block.appendChild(tableHead);

        entries.forEach(sp => {
            const { available: availableCastLevels, castLevel } = getSelectedCastLevel(sc, sp, profile);
            const isUpcast = sp.level > 0 && castLevel > sp.level;
            const stats = getSpellCombatStats(c, sp, castLevel, prof);
            const spellCritThreshold = getCritThreshold(c, { isSpell: true, spellId: sp.id });

            const castSlotInfo = castLevel > 0 ? (sc.slots[castLevel] || { max: 0, used: 0 }) : null;
            const castRegRem = castSlotInfo ? Math.max(0, castSlotInfo.max - castSlotInfo.used) : Infinity;
            const castPactRem = (profile.pactSlots && profile.pactSlots.level === castLevel)
                ? Math.max(0, profile.pactSlots.count - (sc.pactUsed || 0))
                : 0;
            const hasNoSlots = castLevel > 0 && castRegRem <= 0 && castPactRem <= 0;

            const rowKey = sp.id;
            const attackKey = `spell_${sp.id}_lvl${castLevel}`;
            const isCrit = activeCrits.has(attackKey);
            const isExpanded = expandedSpellIds.has(rowKey);
            const scaledEffect = getScaledSpellEffect(sp, getTotalLevel(c), castLevel);
            const diceFormula = stats.damageFormula;
            const effectExtraText = stats.effectExtraText;
            const effectiveAtkBonus = stats.hitBonus;

            const row = document.createElement('div');
            row.className = 'spell-row';

            const upcastSelectHtml = availableCastLevels.length > 1
                ? `<select class="spell-upcast-select ${isUpcast ? 'is-upcast' : ''}" title="Escolher círculo de conjuração (Upcast)">
                    ${availableCastLevels.map(l => `<option value="${l}" ${l === castLevel ? 'selected' : ''}>${l === sp.level ? `${l}º` : `▲ ${l}º`}</option>`).join('')}
                   </select>`
                : '';

            const tagsHtml = [
                sp.concentration ? `<span class="spell-tag" title="Concentração">C</span>` : '',
                sp.ritual ? `<span class="spell-tag" title="Ritual">R</span>` : '',
                sp.status === 'always' ? `<span class="spell-tag always">SEMPRE</span>` : '',
                upcastSelectHtml
            ].filter(Boolean).join('');

            const subMetaText = isUpcast
                ? `Base ${sp.level}º Círculo • Conjurando em ${castLevel}º`
                : (castLevel === 0 ? (sp.source || 'Truque') : `${sp.source || 'Magia'}`);

            let hitDcHtml = `<span class="spell-meta-cell">—</span>`;
            if (stats.hitType === 'attack') {
                hitDcHtml = `<button type="button" class="roll-badge btn-spell-hit" title="${stats.hitTitle}">${fmtMod(effectiveAtkBonus)}</button>`;
            } else if (stats.hitType === 'save') {
                hitDcHtml = `<span class="spell-dc-stat">${stats.saveStat}</span><span class="spell-dc-val">${stats.saveDc}</span>`;
            }

            let effectHtml = `<span class="spell-meta-cell">${scaledEffect || '—'}</span>`;
            if (diceFormula) {
                const btnLabel = isCrit ? `★ ${doubleDamageDice(diceFormula)}` : diceFormula;
                effectHtml = `
                    <button type="button" class="spell-effect-btn ${isCrit ? 'is-crit' : ''}" title="${isCrit ? 'CRÍTICO! Clique para rolar dados dobrados' : 'Rolar efeito/dano da magia'}">${btnLabel}</button>
                    ${effectExtraText ? `<span class="spell-meta-cell">${effectExtraText}</span>` : ''}
                `;
            }

            const castBtnClass = castLevel === 0 ? 'btn-cast is-cantrip' : (hasNoSlots ? 'btn-cast no-slots' : 'btn-cast');

            row.innerHTML = `
                <div class="spell-row-main">
                    <button type="button" class="${castBtnClass}" title="${castLevel === 0 ? 'Conjurar Truque' : (hasNoSlots ? `Sem espaços de ${castLevel}º círculo` : `Conjurar gastando 1 espaço de ${castLevel}º círculo`)}">${isUpcast ? `CAST ${castLevel}º` : 'CAST'}</button>
                    <div class="spell-name-wrap">
                        <div class="spell-name-cell"><span>${sp.name}</span>${tagsHtml}</div>
                        <span class="spell-sub-meta">${subMetaText}</span>
                    </div>
                    <span class="spell-meta-cell">${sp.castingTime || '1A'}</span>
                    <span class="spell-meta-cell">${sp.range || '30 ft.'}</span>
                    <div class="spell-hit-dc">${hitDcHtml}</div>
                    <div class="spell-effect-cell">${effectHtml}</div>
                    <span class="spell-meta-cell">${sp.notes || '—'}</span>
                    <button type="button" class="btn-spell-expand" title="Expandir descrição">${isExpanded ? '▲' : '▼'}</button>
                </div>
                ${isExpanded ? `<div class="spell-expand-body">${sp.desc || 'Sem descrição cadastrada.'}</div>` : ''}
            `;

            row.querySelector('.spell-upcast-select')?.addEventListener('change', (e) => {
                selectedSpellCastLevels.set(sp.id, parseInt(e.target.value, 10));
                renderSheet();
            });

            const castBtn = row.querySelector('.btn-cast');
            const castLabelSuffix = isUpcast ? ` (${castLevel}º)` : '';
            castBtn.addEventListener('click', () => castSpellFromAction(c, sp, castLevel, effectiveAtkBonus, attackKey));

            if (stats.hitType === 'attack' && !stats.skipRollOnCast) {
                castBtn.addEventListener('contextmenu', (e) => {
                    openRollMenu(e, {
                        label: `${sp.name}${castLabelSuffix} (Atq)`,
                        formula: `1d20${fmtMod(effectiveAtkBonus)}`,
                        options: { isAttack: true, attackKey, critThreshold: spellCritThreshold },
                        onBeforeRoll: () => {
                            if (!spendSpellSlotIfNeeded(c, castLevel, castLevel > sp.level ? `${sp.name} (${castLevel}º)` : sp.name)) return false;
                            if (sp.concentration) { setActiveConcentration(c, sp, castLevel); updateAndSave(); }
                            return true;
                        }
                    });
                });
            }

            const hitBtn = row.querySelector('.btn-spell-hit');
            if (hitBtn) {
                bindRollButton(hitBtn, {
                    label: `${sp.name}${castLabelSuffix} (Atq)`,
                    formula: `1d20${fmtMod(effectiveAtkBonus)}`,
                    options: { isAttack: true, attackKey, critThreshold: spellCritThreshold }
                });
            }

            const effectBtn = row.querySelector('.spell-effect-btn');
            if (effectBtn && diceFormula) {
                effectBtn.addEventListener('click', () => {
                    if (activeCrits.has(attackKey)) {
                        activeCrits.delete(attackKey);
                        rollDice(`${sp.name}${castLabelSuffix} (CRÍTICO)`, doubleDamageDice(diceFormula));
                        renderSheet();
                    } else {
                        rollDice(`${sp.name}${castLabelSuffix}`, diceFormula);
                    }
                });
            }

            row.querySelector('.btn-spell-expand').addEventListener('click', () => {
                if (expandedSpellIds.has(rowKey)) expandedSpellIds.delete(rowKey);
                else expandedSpellIds.add(rowKey);
                renderSpellsTab(c, prof);
            });

            block.appendChild(row);
        });

        container.appendChild(block);
    });
}

function renderManageSpellsDrawer(c) {
    const { sc, profile } = ensureSpellcastingState(c);

    const prepLimit = getPreparedSpellsLimit(c);
    const countedPrepared = sc.spells.filter(s => s.level > 0 && s.status === 'prepared');
    const alwaysPrepared = sc.spells.filter(s => s.level > 0 && s.status === 'always');
    const isPrepFull = prepLimit !== null && countedPrepared.length >= prepLimit;

    const knownLimit = getKnownSpellsLimit(c);
    const knownCount = sc.spells.filter(s => s.level > 0 && s.status !== 'always').length;
    const knownStatusEl = document.getElementById('manage-known-limit-status');
    if (knownStatusEl) {
        if (knownLimit !== null) {
            const isOver = knownCount > knownLimit;
            const colorStyle = isOver ? 'color:#ef4444;font-weight:700;' : (knownCount >= knownLimit ? 'color:#f59e0b;font-weight:600;' : '');
            knownStatusEl.innerHTML = `<span style="${colorStyle}">MAGIAS CONHECIDAS (1º–9º): <strong>${knownCount} / ${knownLimit}</strong>${isOver ? ' — Acima do limite' : ''}</span>`;
            knownStatusEl.classList.remove('hidden');
        } else {
            knownStatusEl.classList.add('hidden');
            knownStatusEl.innerHTML = '';
        }
    }

    const schoolRestriction = getSpellSchoolRestriction(c);
    const allowedSchoolSet = schoolRestriction
        ? new Set(schoolRestriction.allowedSchools.map(normSearch))
        : null;

    const schoolStatusEl = document.getElementById('manage-school-limit-status');
    if (schoolStatusEl) {
        if (schoolRestriction) {
            const over = schoolRestriction.isOverFreeLimit;
            const full = schoolRestriction.freeSlotsUsed >= schoolRestriction.freeSlotsMax;
            const colorStyle = over
                ? 'color:#ef4444;font-weight:700;'
                : (full ? 'color:#f59e0b;font-weight:600;' : 'color:#c084fc;font-weight:600;');
            const extraNote = schoolRestriction.hasOtherCasterClass
                ? ' (Multiclasse)'
                : (over ? ' — Acima do limite' : '');
            schoolStatusEl.innerHTML = `<span style="${colorStyle}">ESCOLAS (${schoolRestriction.subclassName}): <strong>${schoolRestriction.allowedSchools.join(' / ')}</strong> • Vagas livres: <strong>${schoolRestriction.freeSlotsUsed}/${schoolRestriction.freeSlotsMax}</strong>${extraNote}</span>`;
            schoolStatusEl.classList.remove('hidden');
        } else {
            schoolStatusEl.classList.add('hidden');
            schoolStatusEl.innerHTML = '';
        }
    }

    const cantripLimit = getCantripsLimit(c);
    const classCantrips = sc.spells.filter(s => (parseInt(s.level, 10) || 0) === 0 && s.status !== 'always');
    const bonusCantrips = sc.spells.filter(s => (parseInt(s.level, 10) || 0) === 0 && s.status === 'always');
    const isCantripsFull = cantripLimit > 0 ? classCantrips.length >= cantripLimit : true;
    const isCantripsOver = cantripLimit > 0 ? classCantrips.length > cantripLimit : classCantrips.length > 0;

    const maxAvailableCircle = getMaxAvailableSpellLevel(c);
    const highestKnownCircle = sc.spells.reduce((m, s) => Math.max(m, parseInt(s.level, 10) || 0), 0);
    const selectCapCircle = showAllCompendiumCircles ? MAX_SPELL_LEVEL : Math.max(maxAvailableCircle, highestKnownCircle);

    const lvlFilterEl = document.getElementById('manage-spell-level-filter');
    if (lvlFilterEl) {
        const curVal = lvlFilterEl.value || 'all';
        Array.from(lvlFilterEl.options).forEach(opt => {
            if (opt.value === 'all' || opt.value === '0') { opt.hidden = false; return; }
            opt.hidden = parseInt(opt.value, 10) > selectCapCircle;
        });
        if (curVal !== 'all' && parseInt(curVal, 10) > selectCapCircle) lvlFilterEl.value = 'all';
    }

    const schoolCapRow = document.getElementById('manage-compendium-school-cap-row');
    const schoolCapText = document.getElementById('manage-compendium-school-cap-text');
    if (schoolCapRow && schoolCapText) {
        if (schoolRestriction) {
            const rem = schoolRestriction.freeSlotsRemaining;
            const slotsTxt = schoolRestriction.isOverFreeLimit
                ? `<strong style="color:#f87171;">${schoolRestriction.freeSlotsUsed}/${schoolRestriction.freeSlotsMax} livres</strong>`
                : `<strong>${schoolRestriction.freeSlotsUsed}/${schoolRestriction.freeSlotsMax}</strong> livres${rem > 0 ? ` (${rem} disp.)` : ''}`;
            schoolCapText.innerHTML = showAllCompendiumSchools
                ? `Todas as escolas • <strong>${schoolRestriction.allowedSchools.join(' / ')}</strong> + ${slotsTxt}`
                : `Restrição (${schoolRestriction.subclassName}): <strong>${schoolRestriction.allowedSchools.join(' / ')}</strong> (Truques livres) • ${slotsTxt}`;
            schoolCapRow.classList.remove('hidden');
        } else {
            schoolCapRow.classList.add('hidden');
        }
    }

    const capTextEl = document.getElementById('manage-compendium-cap-text');
    if (capTextEl) {
        if (showAllCompendiumCircles) capTextEl.innerHTML = 'Exibindo <strong>todos os círculos (0º–9º)</strong>';
        else if (maxAvailableCircle === 0) capTextEl.innerHTML = 'Limitado ao nível atual: <strong>apenas Truques (0º)</strong>';
        else capTextEl.innerHTML = `Limitado aos espaços disponíveis: <strong>0º ao ${maxAvailableCircle}º círculo</strong>`;
    }

    const classLabel = document.getElementById('manage-spells-class-label');
    if (classLabel) classLabel.textContent = formatClassesSummary(c).toUpperCase();

    const cantripStatusEl = document.getElementById('manage-cantrips-status');
    if (cantripStatusEl) {
        const bonusTxt = bonusCantrips.length > 0 ? ` • +${bonusCantrips.length} Raça/Sub.` : '';
        if (cantripLimit > 0) {
            const colorStyle = isCantripsOver ? 'color:#ef4444;font-weight:700;' : (classCantrips.length >= cantripLimit ? 'color:#f59e0b;font-weight:600;' : '');
            cantripStatusEl.innerHTML = `<span style="${colorStyle}">TRUQUES DA CLASSE: <strong>${classCantrips.length} / ${cantripLimit}</strong></span>${bonusTxt}`;
        } else {
            cantripStatusEl.innerHTML = `TRUQUES DA CLASSE: ${classCantrips.length} / 0${bonusTxt}`;
        }
    }

    const summaryEl = document.getElementById('manage-slots-summary');
    if (summaryEl) {
        const parts = [];
        for (let lvl = 1; lvl <= MAX_SPELL_LEVEL; lvl++) {
            const max = sc.slots[lvl]?.max || 0;
            if (max > 0) parts.push(`${lvl}º: ${max}`);
        }
        if (profile.casterType === 'multiclass' && profile.pactSlots) {
            parts.push(`Pacto ${profile.pactSlots.level}º: ${profile.pactSlots.count}`);
        }
        summaryEl.textContent = parts.length === 0 ? 'Nenhum espaço de magia' : parts.join(' • ');
    }

    const modeInfoEl = document.getElementById('manage-slots-mode-info');
    if (modeInfoEl) modeInfoEl.textContent = sc.manualSlots ? 'Modo manual (editado)' : `Automático (${formatClassesSummary(c)})`;

    const slotsGrid = document.getElementById('manage-spell-slots-grid');
    if (slotsGrid) {
        slotsGrid.innerHTML = '';
        for (let lvl = 1; lvl <= MAX_SPELL_LEVEL; lvl++) {
            const cell = document.createElement('div');
            cell.className = 'manage-slot-cell';
            cell.innerHTML = `<span class="label-xs">${lvl}º CÍRC.</span><input type="number" min="0" max="9" value="${sc.slots[lvl]?.max || 0}">`;
            cell.querySelector('input').addEventListener('change', (e) => {
                const maxVal = Math.max(0, parseInt(e.target.value, 10) || 0);
                sc.manualSlots = true;
                sc.slots[lvl].max = maxVal;
                sc.slots[lvl].used = Math.min(sc.slots[lvl].used || 0, maxVal);
                updateAndSave();
            });
            slotsGrid.appendChild(cell);
        }
    }

    const searchTerm = normSearch(document.getElementById('manage-spell-search')?.value || '');
    const lvlFilter = document.getElementById('manage-spell-level-filter')?.value || 'all';

    const prepAcc = document.getElementById('manage-prepared-list')?.closest('.manage-accordion');
    const knownAcc = document.getElementById('manage-known-list')?.closest('.manage-accordion');
    const compAcc = document.getElementById('manage-compendium-list')?.closest('.manage-accordion');
    if (prepAcc) prepAcc.classList.toggle('hidden', activeManageSpellScope === 'compendium');
    if (knownAcc) knownAcc.classList.toggle('hidden', activeManageSpellScope === 'compendium');
    if (compAcc) compAcc.classList.toggle('hidden', activeManageSpellScope === 'sheet');

    document.querySelectorAll('#manage-spell-scope-bar [data-manage-scope]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.manageScope === activeManageSpellScope);
    });

    const lvlPillsWrap = document.getElementById('manage-compendium-level-pills');
    if (lvlPillsWrap) {
        const pillValues = ['all', '0'];
        for (let l = 1; l <= selectCapCircle; l++) pillValues.push(String(l));
        lvlPillsWrap.innerHTML = pillValues.map(val => {
            const label = val === 'all' ? 'TODOS' : (val === '0' ? 'TRUQUE' : `${val}º`);
            return `<button type="button" class="act-filter-btn ${String(lvlFilter) === val ? 'active' : ''}" data-comp-lvl="${val}">${label}</button>`;
        }).join('');
        lvlPillsWrap.querySelectorAll('[data-comp-lvl]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (lvlFilterEl) lvlFilterEl.value = btn.dataset.compLvl;
                renderManageSpellsDrawer(c);
            });
        });
    }

    const matchesManageFilter = (sp) => {
        if (lvlFilter !== 'all' && String(sp.level) !== String(lvlFilter)) return false;
        if (!searchTerm) return true;
        return normSearch(`${sp.name} ${sp.school || ''} ${sp.castingTime || ''} ${sp.effect || ''} ${sp.notes || ''} ${sp.desc || ''} ${sp.source || ''}`).includes(searchTerm);
    };

    const buildManageCard = (sp, idx, sectionType) => {
        const key = `${sectionType}_${sp.id}`;
        const isExpanded = expandedManageSpellIds.has(key);
        const lvlLabel = sp.level === 0 ? 'Truque' : `${sp.level}º Círculo`;
        const hitInfo = sp.hitType === 'attack' ? 'Ataque' : (sp.hitType === 'save' ? `CD ${sp.saveStat || 'DES'}` : '');
        const spSchool = sp.school || '';
        const spSchoolNorm = normSearch(spSchool);

        let schoolBadgeHtml = '';
        if (schoolRestriction && (parseInt(sp.level, 10) || 0) > 0 && sp.status !== 'always' && spSchoolNorm) {
            if (allowedSchoolSet.has(spSchoolNorm)) {
                schoolBadgeHtml = `<span class="spell-tag school-ok" title="Escola principal de ${schoolRestriction.subclassName}">★ ${spSchool}</span>`;
            } else if (sectionType === 'compendium') {
                const isFull = !schoolRestriction.hasOtherCasterClass && schoolRestriction.freeSlotsRemaining <= 0;
                schoolBadgeHtml = isFull
                    ? `<span class="spell-tag school-warn" title="Vagas livres de qualquer escola já ocupadas (${schoolRestriction.freeSlotsUsed}/${schoolRestriction.freeSlotsMax})">FORA • ${spSchool}</span>`
                    : `<span class="spell-tag school-free" title="Usa 1 vaga livre de qualquer escola (${schoolRestriction.freeSlotsRemaining} disponível)">VAGA LIVRE</span>`;
            } else {
                schoolBadgeHtml = `<span class="spell-tag school-free" title="Ocupa 1 vaga livre de qualquer escola">VAGA LIVRE</span>`;
            }
        }

        let actionBtnHtml = '';
        if (sectionType === 'compendium') {
            const alreadyInSheet = sc.spells.some(s => s.id === sp.id || s.name.toLowerCase() === sp.name.toLowerCase());
            if (alreadyInSheet) actionBtnHtml = `<span class="spell-tag always">NA FICHA</span>`;
            else if (sp.level === 0 && isCantripsFull) actionBtnHtml = `<button type="button" class="btn-prep add-comp" data-role="add-comp" style="opacity:0.45;">LIMITE</button>`;
            else actionBtnHtml = `<button type="button" class="btn-prep add-comp" data-role="add-comp">+ ADICIONAR</button>`;
        } else if (sectionType === 'prep') {
            actionBtnHtml = sp.status === 'always' ? `<span class="spell-tag always">SEMPRE PREP.</span>` : `<button type="button" class="btn-prep prepared" data-role="unprep">DESPREPARAR</button>`;
        } else if (sp.level === 0) {
            actionBtnHtml = sp.status === 'always' ? `<span class="spell-tag always">TRUQUE BÔNUS</span>` : `<span class="spell-tag">TRUQUE</span>`;
        } else if (sp.status === 'always') {
            actionBtnHtml = `<span class="spell-tag always">SEMPRE PREP.</span>`;
        } else if (sp.status === 'prepared') {
            actionBtnHtml = `<button type="button" class="btn-prep prepared" data-role="toggle-prep">DESPREPARAR</button>`;
        } else {
            actionBtnHtml = `<button type="button" class="btn-prep" data-role="toggle-prep" ${isPrepFull ? 'style="opacity:0.5;"' : ''}>PREPARAR</button>`;
        }

        const card = document.createElement('div');
        card.className = 'manage-spell-card';
        card.innerHTML = `
            <div class="manage-spell-item">
                <div class="manage-spell-info">
                    <span class="manage-spell-title">${sp.name}${sp.concentration ? ' ◆' : ''} ${schoolBadgeHtml}</span>
                    <span class="manage-spell-sub">${lvlLabel}${spSchool ? ` • ${spSchool}` : ''} • ${sp.castingTime || '1A'}${hitInfo ? ` • ${hitInfo}` : ''}${sp.effect ? ` • ${sp.effect}` : ''}${sp.source ? ` • ${sp.source}` : ''}</span>
                </div>
                <div class="manage-spell-btns">
                    ${actionBtnHtml}
                    <button type="button" class="btn-spell-expand" title="Detalhes">${isExpanded ? '▲' : '▼'}</button>
                    ${sectionType === 'known' ? `<button type="button" class="btn-del" title="Remover magia da ficha">×</button>` : ''}
                </div>
            </div>
            ${isExpanded ? `<div class="spell-expand-body">${sp.desc || 'Sem descrição cadastrada.'}${sp.notes ? `<br><span class="spell-sub-meta">${sp.notes}</span>` : ''}</div>` : ''}
        `;

        card.querySelector('[data-role="add-comp"]')?.addEventListener('click', () => {
            if (sp.level === 0) {
                if (classCantrips.length >= cantripLimit) {
                    showToast(`<strong>Limite de truques atingido (${classCantrips.length}/${cantripLimit})!</strong>`, 3600);
                    return;
                }
                sc.spells.push({ ...structuredClone(sp), source: `${sp.source || 'PHB'} • ${c.charClass || 'Classe'}`, status: 'known' });
                updateAndSave();
                return;
            }
            let initialStatus = 'prepared';
            if (prepLimit !== null && countedPrepared.length >= prepLimit) {
                initialStatus = 'known';
                showToast(`Limite de preparo (${prepLimit}) cheio: <strong>${sp.name}</strong> adicionada como Conhecida.`, 3200);
            } else if (schoolRestriction && !schoolRestriction.hasOtherCasterClass && spSchoolNorm && !allowedSchoolSet.has(spSchoolNorm)) {
                const nextUsed = schoolRestriction.freeSlotsUsed + 1;
                if (nextUsed > schoolRestriction.freeSlotsMax) {
                    showToast(`⚠️ <strong>${sp.name}</strong> (${spSchool}) adicionada — vagas livres de ${schoolRestriction.subclassName} excedidas (${nextUsed}/${schoolRestriction.freeSlotsMax}).`, 4200);
                } else {
                    showToast(`✨ <strong>${sp.name}</strong> (${spSchool}) adicionada usando 1 vaga livre (${nextUsed}/${schoolRestriction.freeSlotsMax}).`, 3600);
                }
            }
            sc.spells.push({ ...structuredClone(sp), status: initialStatus });
            updateAndSave();
        });

        card.querySelector('[data-role="unprep"]')?.addEventListener('click', () => {
            if (sc.concentration?.spellId === sp.id) sc.concentration = null;
            sp.status = 'known';
            updateAndSave();
        });

        card.querySelector('[data-role="toggle-prep"]')?.addEventListener('click', () => {
            const nextStatus = sp.status === 'prepared' ? 'known' : 'prepared';
            if (nextStatus === 'prepared' && prepLimit !== null && countedPrepared.length >= prepLimit) {
                showToast(`<strong>Limite atingido (${countedPrepared.length}/${prepLimit})!</strong> Desprepare outra magia primeiro.`, 3400);
                return;
            }
            if (nextStatus === 'known' && sc.concentration?.spellId === sp.id) sc.concentration = null;
            sp.status = nextStatus;
            updateAndSave();
        });

        card.querySelector('.btn-spell-expand').addEventListener('click', () => {
            if (expandedManageSpellIds.has(key)) expandedManageSpellIds.delete(key);
            else expandedManageSpellIds.add(key);
            renderManageSpellsDrawer(c);
        });

        card.querySelector('.btn-del')?.addEventListener('click', () => {
            if (sc.concentration?.spellId === sp.id) sc.concentration = null;
            sc.spells.splice(idx, 1);
            updateAndSave();
        });

        return card;
    };

    const allPrepared = sc.spells.filter(s => s.level > 0 && (s.status === 'prepared' || s.status === 'always'));
    const filteredPrepared = allPrepared.filter(matchesManageFilter);
    const prepTitle = document.getElementById('manage-prepared-title');
    if (prepTitle) {
        if (prepLimit !== null) {
            const alwaysTxt = alwaysPrepared.length > 0 ? ` • +${alwaysPrepared.length} Sempre` : '';
            prepTitle.textContent = `MAGIAS PREPARADAS (${countedPrepared.length}/${prepLimit}${alwaysTxt})`;
        } else {
            prepTitle.textContent = `MAGIAS PREPARADAS (${filteredPrepared.length})`;
        }
    }

    const prepList = document.getElementById('manage-prepared-list');
    if (prepList) {
        prepList.innerHTML = '';
        if (filteredPrepared.length === 0) prepList.innerHTML = `<span class="manage-spell-sub">Nenhuma magia preparada.</span>`;
        else filteredPrepared.forEach((sp, idx) => prepList.appendChild(buildManageCard(sp, idx, 'prep')));
    }

    const knownWithIdx = sc.spells.map((sp, idx) => ({ sp, idx })).filter(({ sp }) => matchesManageFilter(sp));
    const knownTitle = document.getElementById('manage-known-title');
    if (knownTitle) knownTitle.textContent = `MAGIAS CONHECIDAS (${knownWithIdx.length})`;

    const knownList = document.getElementById('manage-known-list');
    if (knownList) {
        knownList.innerHTML = '';
        if (knownWithIdx.length === 0) knownList.innerHTML = `<span class="manage-spell-sub">Nenhuma magia na ficha ainda.</span>`;
        else knownWithIdx.forEach(({ sp, idx }) => knownList.appendChild(buildManageCard(sp, idx, 'known')));
    }

    const classFilterWrap = document.getElementById('manage-compendium-classes');
    if (classFilterWrap) {
        classFilterWrap.innerHTML = '';
        SPELLCASTER_CLASSES.forEach(cls => {
            const isActive = selectedCompendiumClasses.has(cls.id);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `class-filter-pill ${isActive ? 'active' : ''}`;
            btn.innerHTML = `<span>${isActive ? '☑' : '☐'}</span> ${cls.label}`;
            btn.addEventListener('click', () => {
                if (selectedCompendiumClasses.has(cls.id)) selectedCompendiumClasses.delete(cls.id);
                else selectedCompendiumClasses.add(cls.id);
                renderManageSpellsDrawer(c);
            });
            classFilterWrap.appendChild(btn);
        });
    }

    const schoolFilterWrap = document.getElementById('manage-compendium-schools');
    if (schoolFilterWrap) {
        schoolFilterWrap.innerHTML = '';
        SPELL_SCHOOLS.forEach(schoolName => {
            const normKey = normSearch(schoolName);
            const isActive = selectedCompendiumSchools.has(normKey);
            const isAllowed = Boolean(allowedSchoolSet && allowedSchoolSet.has(normKey));
            const isRestrictedOut = Boolean(allowedSchoolSet && !isAllowed);

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `class-filter-pill school-filter-pill ${isActive ? 'active' : ''} ${isAllowed ? 'is-subclass-school' : ''} ${isRestrictedOut ? 'is-restricted-school' : ''}`;
            btn.title = isAllowed
                ? `Escola principal de ${schoolRestriction.subclassName}`
                : (isRestrictedOut ? `Fora das escolas principais de ${schoolRestriction.subclassName} (usa vaga livre para 1º+ círc.)` : `Filtrar por ${schoolName}`);
            btn.innerHTML = `<span>${isActive ? '☑' : '☐'}</span> ${schoolName}${isAllowed ? ' ★' : ''}`;
            btn.addEventListener('click', () => {
                if (selectedCompendiumSchools.has(normKey)) {
                    selectedCompendiumSchools.delete(normKey);
                } else {
                    selectedCompendiumSchools.add(normKey);
                    if (isRestrictedOut && !showAllCompendiumSchools) {
                        showAllCompendiumSchools = true;
                        const cb = document.getElementById('manage-compendium-show-all-schools');
                        if (cb) cb.checked = true;
                    }
                }
                renderManageSpellsDrawer(c);
            });
            schoolFilterWrap.appendChild(btn);
        });
    }

    const filteredCompendium = OFFICIAL_SPELLS
        .filter(sp => {
            const spLvl = parseInt(sp.level, 10) || 0;
            if (!showAllCompendiumCircles && spLvl > maxAvailableCircle) return false;
            if (!matchesManageFilter(sp)) return false;
            if (selectedCompendiumClasses.size === 0) return false;
            const classesForSpell = SPELL_CLASS_MAP[sp.id];
            if (classesForSpell && !classesForSpell.some(clsId => selectedCompendiumClasses.has(clsId))) return false;

            const spSchoolNorm = normSearch(sp.school || '');
            if (selectedCompendiumSchools.size > 0) {
                if (!selectedCompendiumSchools.has(spSchoolNorm)) return false;
            } else if (schoolRestriction && !showAllCompendiumSchools && spLvl > 0) {
                if (spSchoolNorm && !allowedSchoolSet.has(spSchoolNorm)) return false;
            }
            return true;
        })
        .sort((a, b) => ((parseInt(a.level, 10) || 0) - (parseInt(b.level, 10) || 0)) || String(a.name || '').localeCompare(String(b.name || ''), 'pt-BR'));

    const compTitle = document.getElementById('manage-compendium-title');
    if (compTitle) compTitle.textContent = `COMPÊNDIO DE MAGIAS (${filteredCompendium.length})`;

    const compList = document.getElementById('manage-compendium-list');
    if (compList) {
        compList.innerHTML = '';
        if (selectedCompendiumClasses.size === 0) compList.innerHTML = `<span class="manage-spell-sub">Marque uma ou mais classes acima para listar as magias.</span>`;
        else if (filteredCompendium.length === 0) compList.innerHTML = `<span class="manage-spell-sub">Nenhuma magia encontrada para os filtros.</span>`;
        else filteredCompendium.forEach((sp, idx) => compList.appendChild(buildManageCard(sp, idx, 'compendium')));
    }
}
function renderShortRestSpellRecovery(c) {
    const wrap = document.getElementById('short-rest-spell-recovery');
    if (!wrap) return;

    const options = getShortRestSpellRecoveryOptions(c);
    if (options.length === 0) {
        wrap.classList.add('hidden');
        wrap.innerHTML = '';
        return;
    }

    const { sc } = ensureSpellcastingState(c);
    wrap.classList.remove('hidden');
    wrap.innerHTML = '';

    options.forEach(opt => {
        if (!shortRestRecoveryPicks[opt.key]) {
            shortRestRecoveryPicks[opt.key] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        }
        const picks = shortRestRecoveryPicks[opt.key];

        // Garante que as seleções não ultrapassem espaços gastos atuais
        let usedBudget = 0;
        for (let lvl = 1; lvl <= opt.maxCircle; lvl++) {
            const spentCount = Math.max(0, parseInt(sc.slots[lvl]?.used, 10) || 0);
            picks[lvl] = Math.max(0, Math.min(spentCount, parseInt(picks[lvl], 10) || 0));
            usedBudget += lvl * picks[lvl];
        }
        if (usedBudget > opt.budget) {
            for (let lvl = opt.maxCircle; lvl >= 1; lvl--) picks[lvl] = 0;
            usedBudget = 0;
        }

        const block = document.createElement('div');
        block.className = 'sr-recovery-block';

        const icon = opt.key === 'arcane' ? '✨' : '🌿';
        const pillText = opt.used ? 'USADA (0/1)' : `${usedBudget} / ${opt.budget} NÍVEIS`;
        block.innerHTML = `
            <div class="rest-section-title">
                <span>${icon} ${escapeHtml(opt.name.toUpperCase())} (${escapeHtml(opt.className)})</span>
                <span class="rest-counter-pill ${opt.used ? 'is-used' : ''}">${pillText}</span>
            </div>
        `;

        if (opt.used) {
            const note = document.createElement('span');
            note.className = 'rest-drawer-desc';
            note.textContent = 'Já utilizada hoje — recarrega automaticamente no próximo Descanso Longo.';
            block.appendChild(note);
            wrap.appendChild(block);
            return;
        }

        const spentCircles = [];
        for (let lvl = 1; lvl <= opt.maxCircle; lvl++) {
            const usedCnt = Math.max(0, parseInt(sc.slots[lvl]?.used, 10) || 0);
            if (usedCnt > 0) spentCircles.push({ lvl, usedCnt });
        }

        if (spentCircles.length === 0) {
            const note = document.createElement('span');
            note.className = 'rest-drawer-desc';
            note.textContent = `Orçamento de até ${opt.budget} nível(is) de espaços (1º–5º círculo). Nenhum espaço gasto elegível no momento.`;
            block.appendChild(note);
            wrap.appendChild(block);
            return;
        }

        const desc = document.createElement('span');
        desc.className = 'rest-drawer-desc';
        desc.textContent = `Escolha espaços gastos do 1º ao 5º círculo cuja soma seja ≤ ${opt.budget} (1x por Descanso Longo).`;
        block.appendChild(desc);

        const listEl = document.createElement('div');
        listEl.className = 'sr-recovery-list';

        spentCircles.forEach(({ lvl, usedCnt }) => {
            const curPick = picks[lvl] || 0;
            const canInc = curPick < usedCnt && (usedBudget + lvl) <= opt.budget;
            const canDec = curPick > 0;
            const row = document.createElement('div');
            row.className = 'sr-recovery-row';
            row.innerHTML = `
                <div class="sr-recovery-info">
                    <strong>${lvl}º Círculo</strong>
                    <span>${usedCnt} gasto(s) • custo ${lvl}</span>
                </div>
                <div class="res-counter">
                    <button type="button" class="res-step-btn" data-step="-1" ${canDec ? '' : 'disabled'}>−</button>
                    <span>${curPick}/${usedCnt}</span>
                    <button type="button" class="res-step-btn" data-step="1" ${canInc ? '' : 'disabled'}>+</button>
                </div>
            `;
            row.querySelectorAll('.res-step-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const step = parseInt(btn.dataset.step, 10);
                    const nextVal = curPick + step;
                    if (nextVal < 0 || nextVal > usedCnt) return;
                    if (step > 0 && (usedBudget + lvl) > opt.budget) return;
                    picks[lvl] = nextVal;
                    renderShortRestSpellRecovery(c);
                });
            });
            listEl.appendChild(row);
        });
        block.appendChild(listEl);

        const confirmBtn = document.createElement('button');
        confirmBtn.type = 'button';
        confirmBtn.className = 'btn-small rest-full-btn';
        confirmBtn.disabled = usedBudget <= 0;
        confirmBtn.textContent = usedBudget > 0
            ? `${icon} RECUPERAR ESPAÇOS (${usedBudget}/${opt.budget} NÍVEIS)`
            : `SELECIONE ESPAÇOS (0/${opt.budget})`;
        confirmBtn.addEventListener('click', () => {
            const res = applyShortRestSpellRecovery(c, opt.key, picks);
            if (!res.ok) {
                showToast(`⚠️ ${res.reason}`, 3200);
                return;
            }
            shortRestRecoveryPicks[opt.key] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
            pendingSpellSyncReason = res.name;
            updateAndSave();
            const summary = res.recovered.map(r => `${r.count}× ${r.level}º`).join(', ');
            showToast(`${icon} <strong>${res.name}:</strong> recuperado(s) ${summary}!`, 3600);
        });
        block.appendChild(confirmBtn);
        wrap.appendChild(block);
    });
}

function renderDeathAndHitDice(c) {
    const { pools } = ensureCombatState(c);
    const { sc, profile } = ensureSpellcastingState(c);
    const isDown = (c.hpCurrent || 0) <= 0;

    document.getElementById('hp-normal-view')?.classList.toggle('hidden', isDown);
    document.getElementById('hp-death-view')?.classList.toggle('hidden', !isDown);

    if (isDown) {
        const renderPips = (elId, count, propKey, cssClass) => {
            const wrap = document.getElementById(elId);
            if (!wrap) return;
            wrap.innerHTML = '';
            for (let i = 1; i <= 3; i++) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `ds-pip ${cssClass} ${i <= count ? 'active' : ''}`;
                btn.addEventListener('click', () => {
                    c.deathSaves[propKey] = (i === count) ? i - 1 : i;
                    c.deathSaves.dead = c.deathSaves.failures >= 3;
                    if (c.deathSaves.failures < 3) c.deathSaves.instantDeath = false;
                    updateAndSave();
                });
                wrap.appendChild(btn);
            }
        };
        renderPips('ds-successes', c.deathSaves.successes, 'successes', 'success');
        renderPips('ds-failures', c.deathSaves.failures, 'failures', 'failure');

        const statusEl = document.getElementById('ds-status');
        if (statusEl) {
            if (c.deathSaves.instantDeath) { statusEl.textContent = '💀 MORTE INSTANTÂNEA'; statusEl.style.color = '#ef4444'; }
            else if (c.deathSaves.dead || c.deathSaves.failures >= 3) { statusEl.textContent = '💀 PERSONAGEM MORTO'; statusEl.style.color = '#f87171'; }
            else if (c.deathSaves.successes >= 3) { statusEl.textContent = '✦ ESTABILIZADO'; statusEl.style.color = '#34d399'; }
            else { statusEl.textContent = 'TESTES CONTRA A MORTE'; statusEl.style.color = ''; }
        }
    }

    if (!pools.some(p => p.die === selectedShortRestDie)) {
        selectedShortRestDie = pools[0]?.die || 8;
    }
    const activePool = pools.find(p => p.die === selectedShortRestDie) || pools[0] || { die: 8, max: 1, current: 1 };

    const poolsWrap = document.getElementById('hd-pools-select-wrap');
    const poolsSel = document.getElementById('hd-pools-select');
    if (poolsWrap && poolsSel) {
        if (pools.length > 1) {
            poolsWrap.classList.remove('hidden');
            poolsSel.innerHTML = pools.map(p => `<option value="${p.die}" ${p.die === activePool.die ? 'selected' : ''}>d${p.die} (${p.current}/${p.max} disponíveis)</option>`).join('');
        } else {
            poolsWrap.classList.add('hidden');
            poolsSel.innerHTML = '';
        }
    }

    const dieLabel = document.getElementById('hd-die-label');
    const counterEl = document.getElementById('hd-counter');
    if (dieLabel) dieLabel.textContent = `d${activePool.die}`;
    if (counterEl) counterEl.textContent = `${activePool.current}/${activePool.max}`;

    shortRestSpendQty = Math.max(1, Math.min(shortRestSpendQty, Math.max(1, activePool.current)));
    const qtyEl = document.getElementById('hd-spend-qty');
    if (qtyEl) qtyEl.textContent = String(shortRestSpendQty);

    const spendBtn = document.getElementById('btn-spend-hd');
    if (spendBtn) {
        const conMod = calcMod(c.scores?.con ?? 10);
        const totalCon = conMod * shortRestSpendQty;
        const modTxt = totalCon === 0 ? '' : fmtMod(totalCon);
        spendBtn.disabled = activePool.current <= 0;
        spendBtn.textContent = activePool.current <= 0
            ? `SEM DADOS d${activePool.die}`
            : `ROLAR ${shortRestSpendQty}d${activePool.die}${modTxt}`;
    }

    renderShortRestSpellRecovery(c);

    const resPreview = document.getElementById('short-rest-res-preview');
    if (resPreview) {
        const itemsHtml = [];
        (c.resources || []).filter(r => r.recovery === 'short').forEach(r => {
            const max = Math.max(0, parseInt(r.max, 10) || 0);
            const cur = Number.isNaN(parseInt(r.current, 10)) ? max : parseInt(r.current, 10);
            itemsHtml.push(`<div class="rest-res-item"><span>${r.name}</span><span>${cur}/${max} → ${max}/${max}</span></div>`);
        });
        if (profile.pactSlots && profile.pactSlots.count > 0) {
            const rem = Math.max(0, profile.pactSlots.count - (sc.pactUsed || 0));
            itemsHtml.push(`<div class="rest-res-item"><span>Espaços de Pacto (${profile.pactSlots.level}º)</span><span>${rem}/${profile.pactSlots.count} → ${profile.pactSlots.count}/${profile.pactSlots.count}</span></div>`);
        }
        resPreview.innerHTML = itemsHtml.length === 0 ? `<span>Nenhum recurso de descanso curto cadastrado.</span>` : itemsHtml.join('');
    }
}

function buildResourceUsesControl(res) {
    const max = Math.max(0, parseInt(res.max, 10) || 0);
    if (max === 0) return null;
    const parsedCurrent = parseInt(res.current, 10);
    const current = Math.max(0, Math.min(max, Number.isNaN(parsedCurrent) ? max : parsedCurrent));
    const wrap = document.createElement('div');

    if (max <= 10) {
        wrap.className = 'res-pips';
        for (let i = 1; i <= max; i++) {
            const isAvailable = i <= current;
            const pip = document.createElement('button');
            pip.type = 'button';
            pip.className = `res-pip ${isAvailable ? '' : 'used'}`;
            pip.title = isAvailable ? 'Clique para gastar' : 'Clique para recuperar';
            pip.addEventListener('click', () => { res.current = (i === current) ? i - 1 : i; updateAndSave(); });
            wrap.appendChild(pip);
        }
    } else {
        wrap.className = 'res-counter';
        wrap.innerHTML = `<button type="button" class="res-step-btn" data-step="-1">−</button><span>${current}/${max}</span><button type="button" class="res-step-btn" data-step="1">+</button>`;
        wrap.querySelectorAll('.res-step-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                res.current = Math.max(0, Math.min(max, current + parseInt(btn.dataset.step, 10)));
                updateAndSave();
            });
        });
    }
    return wrap;
}

function renderSubchoicesPanel(c) {
    const panel = document.getElementById('subchoices-panel');
    if (!panel) return;
    if (!c.choices) c.choices = { invocations: [], metamagic: [], maneuvers: [], infusions: [], elementalAdept: [] };

    const groupsToShow = [];
    if (getClassLevel(c, ['bruxo', 'warlock']) >= 2) {
        groupsToShow.push({ key: 'invocations', label: 'INVOCAÇÕES MÍSTICAS (BRUXO)', catalog: SUBCHOICE_CATALOGS.invocations });
    }
    if (getClassLevel(c, ['feiticeiro', 'sorcerer']) >= 3) {
        groupsToShow.push({ key: 'metamagic', label: 'METAMÁGICA (FEITICEIRO)', catalog: SUBCHOICE_CATALOGS.metamagic });
    }
    if ((getClassLevel(c, ['guerreiro', 'fighter']) >= 3 && (c.classes || []).some(e => normSearch(e.subclass).includes('batalha') || normSearch(e.subclassId).includes('battle'))) || hasFightingStyle(c, 'superior_technique')) {
        groupsToShow.push({ key: 'maneuvers', label: 'MANOBRAS (MESTRE DE BATALHA)', catalog: SUBCHOICE_CATALOGS.maneuvers });
    }
    if (getClassLevel(c, ['artifice', 'artificer']) >= 2) {
        groupsToShow.push({ key: 'infusions', label: 'INFUSÕES DE ARTÍFICE', catalog: SUBCHOICE_CATALOGS.infusions });
    }
    const isDraconic = getClassLevel(c, ['feiticeiro', 'sorcerer']) >= 1 && (c.classes || []).some(e => normSearch(e.subclass).includes('dracon'));
    const hasElAdept = (c.resources || []).some(r => r.featId === 'feat_elemental_adept');
    if (isDraconic || hasElAdept) {
        groupsToShow.push({ key: 'elementalAdept', label: 'ELEMENTO (DRACÔNICO / ADEPTO ELEMENTAL)', catalog: SUBCHOICE_CATALOGS.elements });
    }

    if (groupsToShow.length === 0) {
        panel.classList.add('hidden');
        panel.innerHTML = '';
        return;
    }

    panel.classList.remove('hidden');
    panel.innerHTML = '';

    groupsToShow.forEach(grp => {
        if (!Array.isArray(c.choices[grp.key])) c.choices[grp.key] = [];
        const ownedIds = c.choices[grp.key];

        const box = document.createElement('div');
        box.className = 'subchoice-group';
        box.innerHTML = `
            <div class="subchoice-head">
                <span class="label-xs">${grp.label}</span>
                <span class="rest-counter-pill">${ownedIds.length} escolhida(s)</span>
            </div>
            <div class="subchoice-picker-row">
                <select class="subchoice-select">
                    ${grp.catalog.map(item => `<option value="${item.id}">${item.name}</option>`).join('')}
                </select>
                <button type="button" class="btn-small btn-add-subchoice">+ ADICIONAR</button>
            </div>
            <div class="subchoice-tags">
                ${ownedIds.length === 0
                    ? `<span class="label-xs" style="opacity:0.55;">Nenhuma selecionada</span>`
                    : ownedIds.map(id => {
                        const obj = grp.catalog.find(x => x.id === id);
                        return `<span class="subchoice-pill" title="${escapeHtml(obj?.desc || '')}"><span>${escapeHtml(obj?.name || id)}</span><button type="button" data-del-id="${id}" title="Remover">×</button></span>`;
                    }).join('')}
            </div>
        `;

        box.querySelector('.btn-add-subchoice').addEventListener('click', () => {
            const val = box.querySelector('.subchoice-select').value;
            if (!val || ownedIds.includes(val)) return;
            ownedIds.push(val);
            const obj = grp.catalog.find(x => x.id === val);
            if (obj && grp.key !== 'elementalAdept') {
                c.resources.push({
                    id: 'res_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
                    subchoiceKey: `${grp.key}:${val}`,
                    name: obj.name,
                    category: 'class',
                    source: grp.label.split(' ')[0],
                    actionType: 'passive',
                    max: 0,
                    current: 0,
                    recovery: 'long',
                    desc: obj.desc
                });
            }
            updateAndSave();
        });

        box.querySelectorAll('[data-del-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const delId = btn.dataset.delId;
                c.choices[grp.key] = ownedIds.filter(x => x !== delId);
                c.resources = (c.resources || []).filter(r => r.subchoiceKey !== `${grp.key}:${delId}`);
                updateAndSave();
            });
        });

        panel.appendChild(box);
    });
}

function renderResources(c) {
    const list = document.getElementById('resources-list');
    if (!list) return;
    list.innerHTML = '';

    const resources = Array.isArray(c.resources) ? c.resources : [];
    const recLabels = { short: 'Descanso Curto', long: 'Descanso Longo', none: 'Manual' };
    const actLabels = { passive: '', action: '1 Ação', bonus: 'Ação Bônus', reaction: 'Reação', other: 'Outro' };

    const sections = [
        { key: 'class', heading: 'CARACTERÍSTICAS DE CLASSE' },
        { key: 'species', heading: 'TRAÇOS DE RAÇA' },
        { key: 'feat', heading: 'TALENTOS' }
    ];

    const visibleSections = sections.filter(s => activeFeatureFilter === 'all' || activeFeatureFilter === s.key);
    let anyRendered = false;

    visibleSections.forEach(sec => {
        const items = resources.map((res, idx) => ({ res, idx })).filter(({ res }) => (res.category || 'class') === sec.key);
        if (items.length === 0 && activeFeatureFilter === 'all') return;
        anyRendered = true;

        const block = document.createElement('div');
        block.className = 'feat-section-block';
        block.innerHTML = `<div class="feat-section-heading">${sec.heading}</div>`;

        if (items.length === 0) {
            block.innerHTML += `<p class="empty-msg" style="padding:10px 0;">Nenhum item nesta seção.</p>`;
            list.appendChild(block);
            return;
        }

        items.forEach(({ res, idx }) => {
            const max = Math.max(0, parseInt(res.max, 10) || 0);
            const entry = document.createElement('div');
            entry.className = 'feat-entry';
            const sourceHtml = res.source ? `<span class="feat-source">• ${escapeHtml(res.source)}</span>` : '';
            entry.innerHTML = `
                <div class="feat-entry-head">
                    <div class="feat-title-group">
                        <span class="feat-title">${escapeHtml(res.name)}</span>
                        ${sourceHtml}
                    </div>
                    <div class="resource-controls"><button type="button" class="btn-del" title="Remover">×</button></div>
                </div>
                ${res.desc ? `<div class="feat-desc">${escapeHtml(res.desc)}</div>` : ''}
            `;

            const controls = entry.querySelector('.resource-controls');
            if (res.roll) {
                const rollBtn = document.createElement('button');
                rollBtn.type = 'button'; rollBtn.className = 'roll-badge';
                rollBtn.textContent = res.roll; rollBtn.title = `Rolar ${res.name}`;
                rollBtn.addEventListener('click', () => rollDice(res.name, res.roll));
                controls.insertBefore(rollBtn, controls.firstChild);
            }

            if (res.detail) {
                const sub = document.createElement('div');
                sub.className = 'feat-subdetail';
                sub.textContent = res.detail;
                entry.appendChild(sub);
            }

            const actText = actLabels[res.actionType] || '';
            if (max > 0 || actText) {
                const usesBox = document.createElement('div');
                usesBox.className = 'feat-uses-box';
                if (actText) {
                    const actLine = document.createElement('div');
                    actLine.className = 'feat-uses-line';
                    actLine.innerHTML = `<strong>${escapeHtml(res.name)}:</strong> <span>${actText}</span>`;
                    usesBox.appendChild(actLine);
                }
                if (max > 0) {
                    const usesLine = document.createElement('div');
                    usesLine.className = 'feat-uses-line';
                    usesLine.innerHTML = `<span>Usos:</span>`;
                    const ctrl = buildResourceUsesControl(res);
                    if (ctrl) usesLine.appendChild(ctrl);
                    const recSpan = document.createElement('span');
                    recSpan.textContent = `/ ${recLabels[res.recovery] || 'Descanso Longo'}`;
                    usesLine.appendChild(recSpan);
                    usesBox.appendChild(usesLine);
                }
                entry.appendChild(usesBox);
            }

            entry.querySelector('.btn-del').addEventListener('click', () => {
                c.resources.splice(idx, 1);
                updateAndSave();
            });
            block.appendChild(entry);
        });

        list.appendChild(block);
    });

    if (!anyRendered) {
        list.innerHTML = `<p class="empty-msg" style="padding:14px 0;">Nenhuma característica ou traço cadastrado ainda.</p>`;
    }
}

function getActivePreparedSpells(c) {
    const { sc } = ensureSpellcastingState(c);
    return sc.spells.filter(sp => sp.level === 0 || sp.status === 'prepared' || sp.status === 'always');
}

function getSpellActionCategory(castingTime = '') {
    const ct = String(castingTime).trim().toLowerCase();
    if (ct.includes('ba') || ct.includes('bônus') || ct.includes('bonus')) return 'bonus';
    if (ct === '1r' || ct === 'r' || ct.includes('reaç') || ct.includes('reac')) return 'reaction';
    if (ct.startsWith('1a') || ct === 'a' || ct.includes('1 ação') || ct.includes('1 acao')) return 'action';
    return 'other';
}

const NON_OFFENSIVE_ACTION_SPELLS = new Set([
    'sp_enlarge_reduce', 'sp_bane', 'sp_bless', 'sp_guidance', 'sp_resistance',
    'sp_sleep', 'sp_color_spray', 'sp_false_life', 'sp_heroism', 'sp_aid',
    'sp_cure_wounds', 'sp_healing_word', 'sp_prayer_of_healing', 'sp_mass_cure_wounds',
    'sp_mass_healing_word', 'sp_regenerate', 'sp_heal', 'sp_mass_heal',
    'sp_heroes_feast', 'sp_create_or_destroy_water', 'sp_time_stop', 'sp_life_transference'
]);

function isOffensiveActionSpell(sp) {
    if (!sp || getSpellActionCategory(sp.castingTime) !== 'action') return false;
    if (NON_OFFENSIVE_ACTION_SPELLS.has(sp.id)) return false;
    if (sp.hitType === 'attack') return true;
    const eff = String(sp.effect || '').toLowerCase();
    if (!extractDiceFormula(eff)) return false;
    if (/(cura|pv temp|pv m[áa]x|pv sono|pv cego|buff|debuff|±|tam\.|desc\.|turnos)/i.test(eff)) return false;
    return true;
}

function getDefaultCastLevel(sc, sp) {
    if (sp.level <= 0) return 0;
    if ((sc.slots[sp.level]?.max || 0) > 0) return sp.level;
    for (let lvl = sp.level + 1; lvl <= MAX_SPELL_LEVEL; lvl++) {
        if ((sc.slots[lvl]?.max || 0) > 0) return lvl;
    }
    return sp.level;
}

function castSpellFromAction(c, sp, castLevel, atkBonus, attackKey) {
    closeRollMenu();
    const castReason = castLevel > sp.level ? `${sp.name} (${castLevel}º)` : sp.name;
    if (!spendSpellSlotIfNeeded(c, castLevel, castReason)) return;

    if (sp.concentration) {
        setActiveConcentration(c, sp, castLevel);
        updateAndSave();
    }
    if (sp.id === 'sp_mage_armor') {
        const hasArmor = (c.inventory || []).some(i => i.type === 'armor' && i.equipped);
        if (hasArmor) {
            showToast('✨ <strong>Armadura Arcana</strong> conjurada. Desequipe sua armadura para aplicar CA 13 + DES.', 3800);
        } else {
            setActiveEffect(c, { id: 'mage_armor', icon: '🛡️', name: 'Armadura Arcana', detail: 'CA 13 + DES (8h)', tone: 'buff' });
            updateAndSave();
            showToast('🛡️ <strong>Armadura Arcana</strong> ativa (CA 13 + DES)!', 3200);
        }
        return;
    }
    if (sp.id === 'sp_shield') {
        setActiveEffect(c, { id: 'shield_spell', icon: '🛡️', name: 'Escudo Arcano', detail: '+5 CA (até próx. turno)', tone: 'buff' });
        updateAndSave();
        showToast('🛡️ <strong>Escudo Arcano</strong> ativo (+5 CA)!', 3000);
        return;
    }
    if (sp.id === 'sp_armor_of_agathys') {
        const val = 5 * Math.max(1, castLevel);
        const res = applyTempHpRule(c, val);
        setActiveEffect(c, { id: 'agathys', icon: '❄️', name: 'Armadura de Agathys', detail: `${val} Frio ao sofrer atq corpo a corpo`, tone: 'buff' });
        updateAndSave();
        showToast(`❄️ <strong>Armadura de Agathys (${castLevel}º)</strong>: ${res.replaced ? `+${val} PV Temp` : `PV Temp mantidos em ${res.final}`}!`, 3600);
        return;
    }
    if (sp.id === 'sp_false_life') {
        const scaled = getScaledSpellEffect(sp, getTotalLevel(c), castLevel);
        const formula = extractDiceFormula(scaled) || '1d4+4';
        rollDice(`${sp.name}${castLevel > sp.level ? ` (${castLevel}º)` : ''}`, formula, 'normal', { isTempHp: true });
        return;
    }

    const stats = getSpellCombatStats(c, sp, castLevel, calcProfBonus(getTotalLevel(c)));
    if (stats.isConcAttackSpell) {
        showToast(`⚔️ <strong>${sp.name}</strong> conjurada (${castLevel}º círculo) — pronta em <strong>Ações de Ataque</strong>!`, 3400);
        return;
    }
    if (stats.skipRollOnCast) {
        showToast(`✨ <strong>${sp.name}</strong> ativada${stats.damageFormula ? ` (${stats.damageFormula} • Atq ${fmtMod(stats.hitBonus)})` : ''}.`, 3200);
        return;
    }

    const lvlSuffix = castLevel > sp.level ? ` (${castLevel}º)` : '';
    const spellCritThreshold = getCritThreshold(c, { isSpell: true, spellId: sp.id });

    if (stats.hitType === 'attack') {
        rollDice(`${sp.name}${lvlSuffix} (Atq)`, `1d20${fmtMod(atkBonus)}`, 'normal', { isAttack: true, attackKey, critThreshold: spellCritThreshold });
    } else if (stats.damageFormula) {
        rollDice(`${sp.name}${lvlSuffix}`, stats.damageFormula);
    } else {
        showToast(`✨ <strong>${sp.name}</strong> conjurada (${castLevel === 0 ? 'Truque' : `${castLevel}º círculo`})`, 3200);
    }
}

function createSpellTurnActionCard(c, sp, prof) {
    const { sc, profile } = ensureSpellcastingState(c);
    const { available: availableCastLevels, castLevel } = getSelectedCastLevel(sc, sp, profile);
    const isUpcast = sp.level > 0 && castLevel > sp.level;
    const stats = getSpellCombatStats(c, sp, castLevel, prof);
    const spellCritThreshold = getCritThreshold(c, { isSpell: true, spellId: sp.id });

    const attackKey = `spell_${sp.id}_lvl${castLevel}`;
    const isCrit = activeCrits.has(attackKey);
    const expandKey = `card_${sp.id}`;
    const isExpanded = expandedActionSpellIds.has(expandKey);
    const diceFormula = stats.damageFormula;
    const effectiveAtkBonus = stats.hitBonus;

    const slotInfo = castLevel > 0 ? (sc.slots[castLevel] || { max: 0, used: 0 }) : null;
    const regRem = slotInfo ? Math.max(0, slotInfo.max - slotInfo.used) : Infinity;
    const pactRem = (profile.pactSlots && profile.pactSlots.level === castLevel) ? Math.max(0, profile.pactSlots.count - (sc.pactUsed || 0)) : 0;
    const hasNoSlots = castLevel > 0 && regRem <= 0 && pactRem <= 0;

    const tags = [
        `<span class="spell-tag">${sp.level === 0 ? 'TRUQUE' : `${castLevel}º`}</span>`,
        sp.concentration ? `<span class="spell-tag" title="Concentração">C</span>` : '',
        sp.ritual ? `<span class="spell-tag" title="Ritual">R</span>` : '',
        stats.hitType === 'save' ? `<span class="spell-tag">CD ${stats.saveStat} ${stats.saveDc}</span>` : ''
    ].filter(Boolean).join('');

    const upcastSelectHtml = availableCastLevels.length > 1
        ? `<select class="spell-upcast-select ${isUpcast ? 'is-upcast' : ''}" title="Escolher círculo (Upcast)">
            ${availableCastLevels.map(l => `<option value="${l}" ${l === castLevel ? 'selected' : ''}>${l === sp.level ? `${l}º` : `▲ ${l}º`}</option>`).join('')}
           </select>`
        : '';

    const castDieTitle = castLevel === 0 ? 'Conjurar Truque' : (hasNoSlots ? `Sem espaços de ${castLevel}º círculo` : `Conjurar gastando 1 espaço de ${castLevel}º círculo`);

    const card = document.createElement('div');
    card.className = 'turn-action-card';
    card.innerHTML = `
        <div class="turn-action-top">
            <div class="turn-action-title" style="flex-wrap:wrap;">
                <button type="button" class="turn-action-title-btn" title="Ver detalhes"><span>${sp.name}</span><span class="atk-expand-chevron">${isExpanded ? '▲' : '▼'}</span></button>
                ${tags}
            </div>
            <div class="resource-controls"></div>
        </div>
        <div class="turn-action-desc">${sp.range || '30 ft.'}${stats.metaEffectTxt ? ` • ${stats.metaEffectTxt}` : ''}${sp.notes ? ` • ${sp.notes}` : ''}</div>
        ${isExpanded ? `<div class="spell-expand-body">${sp.desc || 'Sem descrição cadastrada.'}</div>` : ''}
    `;

    card.querySelector('.turn-action-title-btn').addEventListener('click', () => {
        if (expandedActionSpellIds.has(expandKey)) expandedActionSpellIds.delete(expandKey);
        else expandedActionSpellIds.add(expandKey);
        renderTurnActions(c);
    });

    const controls = card.querySelector('.resource-controls');
    if (upcastSelectHtml) {
        const tempWrap = document.createElement('div');
        tempWrap.innerHTML = upcastSelectHtml;
        const upSel = tempWrap.firstElementChild;
        upSel.addEventListener('change', (e) => { selectedSpellCastLevels.set(sp.id, parseInt(e.target.value, 10)); renderSheet(); });
        controls.appendChild(upSel);
    }

    if (stats.hitType === 'attack' && !stats.isConcAttackSpell) {
        const hitBtn = document.createElement('button');
        hitBtn.type = 'button'; hitBtn.className = 'roll-badge';
        hitBtn.textContent = fmtMod(effectiveAtkBonus); hitBtn.title = stats.hitTitle;
        bindRollButton(hitBtn, {
            label: `${sp.name}${isUpcast ? ` (${castLevel}º)` : ''} (Atq)`,
            formula: `1d20${fmtMod(effectiveAtkBonus)}`,
            options: { isAttack: true, attackKey, critThreshold: spellCritThreshold }
        });
        controls.appendChild(hitBtn);
    }

    const showCardDamageBtn = Boolean(diceFormula && !stats.isConcAttackSpell && (!NON_OFFENSIVE_ACTION_SPELLS.has(sp.id) || /(cura|pv temp)/i.test(String(sp.effect || ''))));
    if (showCardDamageBtn) {
        const rollBtn = document.createElement('button');
        rollBtn.type = 'button';
        rollBtn.className = `roll-badge ${isCrit ? 'is-crit' : ''}`;
        rollBtn.textContent = isCrit ? `★ ${doubleDamageDice(diceFormula)}` : diceFormula;
        rollBtn.addEventListener('click', () => {
            const suf = isUpcast ? ` (${castLevel}º)` : '';
            if (activeCrits.has(attackKey)) {
                activeCrits.delete(attackKey);
                rollDice(`${sp.name}${suf} (CRÍTICO)`, doubleDamageDice(diceFormula));
                renderSheet();
            } else {
                rollDice(`${sp.name}${suf}`, diceFormula);
            }
        });
        controls.appendChild(rollBtn);
    }

    const castWrap = document.createElement('div');
    castWrap.innerHTML = buildCastDieButtonHtml(hasNoSlots, castDieTitle);
    const castBtn = castWrap.firstElementChild;
    castBtn.addEventListener('click', () => castSpellFromAction(c, sp, castLevel, effectiveAtkBonus, attackKey));
    if (stats.hitType === 'attack' && !stats.skipRollOnCast) {
        castBtn.addEventListener('contextmenu', (e) => {
            openRollMenu(e, {
                label: `${sp.name}${isUpcast ? ` (${castLevel}º)` : ''} (Atq)`,
                formula: `1d20${fmtMod(effectiveAtkBonus)}`,
                options: { isAttack: true, attackKey, critThreshold: spellCritThreshold },
                onBeforeRoll: () => {
                    if (!spendSpellSlotIfNeeded(c, castLevel, castLevel > sp.level ? `${sp.name} (${castLevel}º)` : sp.name)) return false;
                    if (sp.concentration) { setActiveConcentration(c, sp, castLevel); updateAndSave(); }
                    return true;
                }
            });
        });
    }
    controls.appendChild(castBtn);
    return card;
}

function isDivineSmiteResource(res) {
    if (!res) return false;
    if (res.specialAction === 'divine_smite') return true;
    const n = normSearch(res.name || '');
    return (n.includes('destruicao divina') || n.includes('divine smite')) && !n.includes('aprimorada');
}

function buildDivineSmiteBar(c) {
    const { sc, profile } = ensureSpellcastingState(c);
    const slotLevels = [];
    for (let lvl = 1; lvl <= MAX_SPELL_LEVEL; lvl++) {
        const hasReg = (sc.slots[lvl]?.max || 0) > 0;
        const hasPact = profile.pactSlots?.level === lvl && profile.pactSlots.count > 0;
        if (hasReg || hasPact) slotLevels.push(lvl);
    }

    const bar = document.createElement('div');
    bar.className = 'smite-bar';
    if (slotLevels.length === 0) {
        bar.innerHTML = `<span class="label-xs">Nenhum espaço de magia disponível para Destruição Divina.</span>`;
        return bar;
    }

    if (!slotLevels.includes(smiteState.slotLevel)) {
        const firstAvailable = slotLevels.find(lvl => ((sc.slots[lvl]?.max || 0) - (sc.slots[lvl]?.used || 0)) > 0 || (profile.pactSlots?.level === lvl && (profile.pactSlots.count - (sc.pactUsed || 0)) > 0));
        smiteState.slotLevel = firstAvailable ?? slotLevels[0];
    }

    const chosenLvl = smiteState.slotLevel;
    const regRem = Math.max(0, (sc.slots[chosenLvl]?.max || 0) - (sc.slots[chosenLvl]?.used || 0));
    const pactRem = profile.pactSlots?.level === chosenLvl ? Math.max(0, profile.pactSlots.count - (sc.pactUsed || 0)) : 0;
    const remaining = regRem + pactRem;
    const baseDice = Math.min(5, 1 + chosenLvl);
    const totalDice = (baseDice + (smiteState.undeadOrFiend ? 1 : 0)) * (smiteState.isCrit ? 2 : 1);

    const optionsHtml = slotLevels.map(lvl => {
        const rRem = Math.max(0, (sc.slots[lvl]?.max || 0) - (sc.slots[lvl]?.used || 0));
        const pRem = profile.pactSlots?.level === lvl ? Math.max(0, profile.pactSlots.count - (sc.pactUsed || 0)) : 0;
        return `<option value="${lvl}" ${lvl === chosenLvl ? 'selected' : ''}>${lvl}º Círc. (${rRem + pRem} disp.) • ${Math.min(5, 1 + lvl)}d8</option>`;
    }).join('');

    bar.innerHTML = `
        <select class="smite-slot-select">${optionsHtml}</select>
        <button type="button" class="smite-toggle-btn ${smiteState.undeadOrFiend ? 'active' : ''}" data-role="smite-undead">☠ +1d8</button>
        <button type="button" class="smite-toggle-btn ${smiteState.isCrit ? 'active' : ''}" data-role="smite-crit">★ CRÍTICO</button>
        <button type="button" class="btn-smite-cast" data-role="smite-cast" ${remaining <= 0 ? 'disabled' : ''}>⚡ SMITE (${totalDice}d8)</button>
    `;

    bar.querySelector('.smite-slot-select').addEventListener('change', (e) => { smiteState.slotLevel = parseInt(e.target.value, 10); renderTurnActions(c); });
    bar.querySelector('[data-role="smite-undead"]').addEventListener('click', () => { smiteState.undeadOrFiend = !smiteState.undeadOrFiend; renderTurnActions(c); });
    bar.querySelector('[data-role="smite-crit"]').addEventListener('click', () => { smiteState.isCrit = !smiteState.isCrit; renderTurnActions(c); });
    bar.querySelector('[data-role="smite-cast"]').addEventListener('click', () => {
        if (!spendSpellSlotIfNeeded(c, chosenLvl, `Destruição Divina (${chosenLvl}º)`)) return;
        const extras = [];
        if (smiteState.undeadOrFiend) extras.push('Morto-Vivo/Corruptor');
        if (smiteState.isCrit) extras.push('CRÍTICO');
        rollDice(`Destruição Divina (${chosenLvl}º${extras.length ? ` • ${extras.join(' • ')}` : ''})`, `${totalDice}d8`);
        smiteState.isCrit = false;
        renderTurnActions(c);
    });
    return bar;
}

function renderTurnActions(c) {
    const badge = document.getElementById('attacks-per-action-badge');
    if (badge) {
        const numAttacks = getAttacksPerAction(c);
        badge.textContent = `• ATAQUES POR AÇÃO: ${numAttacks}`;
        badge.classList.toggle('hidden', numAttacks <= 1);
    }

    const attackGroup = document.querySelector('[data-action-group="attack"]');
    if (attackGroup) attackGroup.classList.toggle('hidden', !(activeActionFilter === 'all' || activeActionFilter === 'action'));

    const container = document.getElementById('turn-actions-container');
    if (!container) return;
    container.innerHTML = '';

    const prof = calcProfBonus(getTotalLevel(c));
    const resources = Array.isArray(c.resources) ? c.resources : [];
    const activeSpells = getActivePreparedSpells(c);
    const otherActionSpells = activeSpells.filter(sp => getSpellActionCategory(sp.castingTime) === 'action' && !isOffensiveActionSpell(sp));
    const bonusSpells = activeSpells.filter(sp => getSpellActionCategory(sp.castingTime) === 'bonus');
    const reactionSpells = activeSpells.filter(sp => getSpellActionCategory(sp.castingTime) === 'reaction');

    const groups = [
        { key: 'action', title: 'OUTRAS AÇÕES (BUFFS, UTILIDADES E HABILIDADES)', items: resources.filter(r => r.actionType === 'action'), spells: otherActionSpells },
        { key: 'bonus', title: 'AÇÕES BÔNUS', items: resources.filter(r => r.actionType === 'bonus'), spells: bonusSpells },
        { key: 'reaction', title: 'REAÇÕES', items: resources.filter(r => r.actionType === 'reaction'), spells: reactionSpells },
        { key: 'other', title: 'OUTRAS HABILIDADES / LIVRES', items: resources.filter(r => r.actionType === 'other'), spells: [] }
    ];

    if (activeActionFilter === 'limited') {
        const limitedItems = resources.filter(r => (parseInt(r.max, 10) || 0) > 0);
        const sec = document.createElement('div');
        sec.className = 'action-group';
        sec.innerHTML = `<div class="section-bar"><span class="section-title">HABILIDADES DE USO LIMITADO</span></div>`;
        if (limitedItems.length === 0) sec.innerHTML += `<p class="empty-msg" style="padding:10px 0;">Nenhum recurso com usos limitados cadastrado.</p>`;
        else limitedItems.forEach(res => sec.appendChild(createTurnActionCard(c, res)));
        container.appendChild(sec);
        return;
    }

    groups.forEach(grp => {
        if (activeActionFilter !== 'all' && activeActionFilter !== grp.key) return;
        const totalEntries = grp.items.length + grp.spells.length;
        if (totalEntries === 0 && activeActionFilter === 'all') return;

        const sec = document.createElement('div');
        sec.className = 'action-group';
        sec.innerHTML = `<div class="section-bar"><span class="section-title">${grp.title}</span></div>`;
        if (totalEntries === 0) sec.innerHTML += `<p class="empty-msg" style="padding:10px 0;">Nenhuma habilidade ou magia nesta categoria.</p>`;
        else {
            grp.items.forEach(res => sec.appendChild(createTurnActionCard(c, res)));
            grp.spells.forEach(sp => sec.appendChild(createSpellTurnActionCard(c, sp, prof)));
        }
        container.appendChild(sec);
    });
}

function isRageResource(res) { return Boolean(res && (res.scaleRule === 'barbarian_rage' || ['furia', 'rage'].includes(normSearch(res.name)))); }
function isRecklessResource(res) { return Boolean(res && (normSearch(res.name).includes('ataque descuidado') || normSearch(res.name).includes('reckless attack'))); }
function isBladesongResource(res) { return Boolean(res && (normSearch(res.name).includes('cancao da lamina') || normSearch(res.name).includes('bladesong'))); }
function isHexbladesCurseResource(res) { return Boolean(res && (normSearch(res.name).includes('maldicao da lamina maldita') || normSearch(res.name).includes('hexblade'))); }

function createTurnActionCard(c, res) {
    const isSmite = isDivineSmiteResource(res);
    const card = document.createElement('div');
    card.className = 'turn-action-card';
    card.innerHTML = `
        <div class="turn-action-top">
            <div class="turn-action-title"><span>${escapeHtml(res.name)}</span></div>
            <div class="resource-controls"></div>
        </div>
        ${res.desc ? `<div class="turn-action-desc">${escapeHtml(res.desc)}</div>` : ''}
    `;

    const controls = card.querySelector('.resource-controls');
    if (res.roll && !isSmite) {
        const rollBtn = document.createElement('button');
        rollBtn.type = 'button'; rollBtn.className = 'roll-badge';
        rollBtn.textContent = res.roll; rollBtn.title = `Rolar ${res.name}`;
        rollBtn.addEventListener('click', () => rollDice(res.name, res.roll));
        controls.appendChild(rollBtn);
    }

    const usesEl = buildResourceUsesControl(res);
    if (usesEl) controls.appendChild(usesEl);

    if (isRageResource(res)) {
        const active = hasActiveEffect(c, 'rage');
        const rageBtn = document.createElement('button');
        rageBtn.type = 'button';
        rageBtn.className = `btn-effect-toggle ${active ? 'is-rage-active' : ''}`;
        rageBtn.textContent = active ? '🔥 EM FÚRIA (ENCERRAR)' : '🔥 ENTRAR EM FÚRIA';
        rageBtn.addEventListener('click', () => {
            if (hasActiveEffect(c, 'rage')) { removeActiveEffect(c, 'rage'); updateAndSave(); return; }
            const heavyArmor = (c.inventory || []).some(i => i.type === 'armor' && i.equipped && i.armorType === 'heavy');
            if (heavyArmor) { showToast('⚠️ <strong>Armadura pesada equipada:</strong> Fúria não funciona com armadura pesada.', 3800); return; }
            const maxUses = Math.max(0, parseInt(res.max, 10) || 0);
            if (maxUses > 0) {
                const curUses = Number.isNaN(parseInt(res.current, 10)) ? maxUses : parseInt(res.current, 10);
                if (curUses <= 0) { showToast('<strong>Sem usos de Fúria</strong> restantes!', 2800); return; }
                res.current = curUses - 1;
            }
            if (c.spellcasting?.concentration?.spellName) c.spellcasting.concentration = null;
            const dmgBonus = getRageDamageBonus(getClassLevel(c, ['barbaro', 'barbarian']) || getTotalLevel(c));
            setActiveEffect(c, { id: 'rage', icon: '🔥', name: 'Fúria', detail: `+${dmgBonus} dano FOR • Vant. FOR • Resist. Físico`, tone: 'rage' });
            updateAndSave();
        });
        controls.insertBefore(rageBtn, controls.firstChild);
    }

    if (isRecklessResource(res)) {
        const active = hasActiveEffect(c, 'reckless');
        const reckBtn = document.createElement('button');
        reckBtn.type = 'button';
        reckBtn.className = `btn-effect-toggle ${active ? 'is-reckless-active' : ''}`;
        reckBtn.textContent = active ? '⚡ DESCUIDADO ATIVO' : '⚡ ATIVAR';
        reckBtn.addEventListener('click', () => {
            if (hasActiveEffect(c, 'reckless')) removeActiveEffect(c, 'reckless');
            else setActiveEffect(c, { id: 'reckless', icon: '⚡', name: 'Ataque Descuidado', detail: 'Vant. Atq FOR • Inimigos têm Vant. contra você', tone: 'warn' });
            updateAndSave();
        });
        controls.insertBefore(reckBtn, controls.firstChild);
    }

    if (isBladesongResource(res)) {
        const active = hasActiveEffect(c, 'bladesong');
        const bsBtn = document.createElement('button');
        bsBtn.type = 'button';
        bsBtn.className = `btn-effect-toggle ${active ? 'is-reckless-active' : ''}`;
        bsBtn.textContent = active ? '🎵 CANÇÃO ATIVA' : '🎵 ATIVAR CANÇÃO';
        bsBtn.addEventListener('click', () => {
            if (hasActiveEffect(c, 'bladesong')) { removeActiveEffect(c, 'bladesong'); updateAndSave(); return; }
            const intB = Math.max(1, calcMod(c.scores?.int));
            setActiveEffect(c, { id: 'bladesong', icon: '🎵', name: 'Canção da Lâmina', detail: `+${intB} CA/Conc. • +10 ft.`, tone: 'buff' });
            updateAndSave();
        });
        controls.insertBefore(bsBtn, controls.firstChild);
    }

    if (isHexbladesCurseResource(res)) {
        const active = hasActiveEffect(c, 'hexblades_curse');
        const hexBtn = document.createElement('button');
        hexBtn.type = 'button';
        hexBtn.className = `btn-effect-toggle ${active ? 'is-rage-active' : ''}`;
        hexBtn.textContent = active ? '☠ MALDIÇÃO ATIVA' : '☠ AMALDIÇOAR ALVO';
        hexBtn.addEventListener('click', () => {
            if (hasActiveEffect(c, 'hexblades_curse')) { removeActiveEffect(c, 'hexblades_curse'); updateAndSave(); return; }
            const p = calcProfBonus(getTotalLevel(c));
            setActiveEffect(c, { id: 'hexblades_curse', icon: '☠', name: 'Maldição da Lâmina Maldita', detail: `Crítico 19–20 • +${p} Dano`, tone: 'rage' });
            updateAndSave();
        });
        controls.insertBefore(hexBtn, controls.firstChild);
    }

    if (isSmite) card.appendChild(buildDivineSmiteBar(c));
    return card;
}

function renderConditionsBox(c) {
    const { conditions, exhaustion } = ensureConditionsState(c);
    const box = document.getElementById('btn-open-conditions');
    const tagsWrap = document.getElementById('conditions-summary-tags');
    const exhPill = document.getElementById('conditions-exhaustion-pill');
    if (!tagsWrap) return;

    const hasAny = conditions.length > 0 || exhaustion > 0 || Boolean(String(c.texts?.['char-conditions'] || '').trim());
    box?.classList.toggle('has-active', hasAny);

    if (exhPill) {
        if (exhaustion > 0) {
            exhPill.textContent = exhaustion >= 6 ? '💀 EXAUSTÃO 6' : `EXAUSTÃO ${exhaustion}`;
            exhPill.classList.remove('hidden');
        } else exhPill.classList.add('hidden');
    }

    const pills = conditions.map(id => {
        const def = CONDITIONS_5E.find(item => item.id === id);
        if (!def) return '';
        const toneCls = def.tone === 'danger' ? 'is-danger' : (def.tone === 'buff' ? 'is-buff' : '');
        return `<span class="cond-pill-tag ${toneCls}">${def.name}</span>`;
    }).filter(Boolean);

    const extraNote = String(c.texts?.['char-conditions'] || '').trim();
    if (extraNote) {
        const shortNote = extraNote.length > 26 ? `${extraNote.slice(0, 26)}…` : extraNote;
        pills.push(`<span class="cond-pill-tag" title="${escapeHtml(extraNote)}">✎ ${escapeHtml(shortNote)}</span>`);
    }

    if (pills.length === 0 && exhaustion === 0) tagsWrap.innerHTML = `<span class="cond-empty-hint">Adicionar condição...</span>`;
    else if (pills.length === 0 && exhaustion > 0) tagsWrap.innerHTML = `<span class="cond-pill-tag is-danger">${EXHAUSTION_LEVELS[exhaustion - 1]?.effect || `Exaustão ${exhaustion}`}</span>`;
    else tagsWrap.innerHTML = pills.join('');
}

function renderConditionsDrawer(c) {
    const { conditions, exhaustion } = ensureConditionsState(c);
    const exhBadge = document.getElementById('cond-drawer-exh-badge');
    if (exhBadge) exhBadge.textContent = exhaustion >= 6 ? '💀 Nível 6 (Morte)' : `Nível ${exhaustion}`;

    const exhBar = document.getElementById('exhaustion-levels-bar');
    if (exhBar) {
        exhBar.innerHTML = '';
        for (let lvl = 0; lvl <= 6; lvl++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `exh-btn ${lvl === exhaustion ? 'active' : (lvl > 0 && lvl < exhaustion ? 'is-reached' : '')}`;
            btn.textContent = String(lvl);
            btn.title = lvl === 0 ? 'Sem exaustão' : `Nível ${lvl}: ${EXHAUSTION_LEVELS[lvl - 1].effect}`;
            btn.addEventListener('click', () => {
                c.exhaustion = lvl;
                updateAndSave();
                if (lvl === 6) showToast('💀 <strong>Exaustão Nível 6:</strong> o personagem morre!', 3800);
            });
            exhBar.appendChild(btn);
        }
    }

    const exhEffects = document.getElementById('exhaustion-effects-box');
    if (exhEffects) {
        exhEffects.innerHTML = EXHAUSTION_LEVELS.map(item => `<div class="exh-effect-row ${exhaustion >= item.level ? 'is-active' : ''}"><strong>Nvl ${item.level}:</strong> ${item.effect}</div>`).join('');
    }

    const countEl = document.getElementById('cond-active-count');
    if (countEl) countEl.textContent = `${conditions.length} ${conditions.length === 1 ? 'ativa' : 'ativas'}`;

    const listEl = document.getElementById('conditions-drawer-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    CONDITIONS_5E.forEach(cond => {
        const isActive = conditions.includes(cond.id);
        const isExpanded = expandedConditionIds.has(cond.id) || isActive;
        const card = document.createElement('div');
        card.className = `cond-card ${isActive ? 'is-active' : ''}`;
        card.innerHTML = `
            <div class="cond-card-head">
                <label class="cond-card-toggle"><input type="checkbox" ${isActive ? 'checked' : ''}><span>${cond.name}</span></label>
                <button type="button" class="btn-spell-expand" title="Ver regras">${isExpanded ? '▲' : '▼'}</button>
            </div>
            ${isExpanded ? `<div class="cond-card-desc">${cond.desc}</div>` : ''}
        `;
        card.querySelector('input').addEventListener('change', (e) => {
            if (e.target.checked) {
                if (!c.conditions.includes(cond.id)) c.conditions.push(cond.id);
                if (cond.incapacitating && c.spellcasting?.concentration?.spellName) {
                    const oldSpell = c.spellcasting.concentration.spellName;
                    c.spellcasting.concentration = null;
                    showToast(`◆ Concentração em <strong>${oldSpell}</strong> encerrada (${cond.name}).`, 3400);
                }
            } else c.conditions = c.conditions.filter(id => id !== cond.id);
            updateAndSave();
        });
        card.querySelector('.btn-spell-expand').addEventListener('click', () => {
            if (expandedConditionIds.has(cond.id)) expandedConditionIds.delete(cond.id);
            else expandedConditionIds.add(cond.id);
            renderConditionsDrawer(c);
        });
        listEl.appendChild(card);
    });
}

function renderAbilities(c) {
    const container = document.getElementById('abilities-container');
    container.innerHTML = '';
    ABILITIES.forEach(ab => {
        const score = c.scores[ab.id] || 10;
        const mod = calcMod(score);
        const card = document.createElement('div');
        card.className = 'ability-card';
        card.innerHTML = `
            <span class="ability-title">${ab.short}</span>
            <button class="ability-mod-btn" title="Teste de ${ab.name}">${fmtMod(mod)}</button>
            <input type="number" class="ability-score-input" value="${score}" min="1" max="30">
        `;
        const isRageStr = ab.id === 'str' && hasActiveEffect(c, 'rage');
        bindRollButton(card.querySelector('.ability-mod-btn'), { label: ab.name, formula: `1d20${fmtMod(mod)}`, defaultMode: isRageStr ? 'adv' : 'normal' });
        card.querySelector('.ability-score-input').addEventListener('change', (e) => { c.scores[ab.id] = parseInt(e.target.value, 10) || 10; updateAndSave(); });
        container.appendChild(card);
    });
}

function renderSaves(c, prof) {
    const container = document.getElementById('saves-container');
    container.innerHTML = '';
    const auraBonus = getClassLevel(c, ['paladino', 'paladin']) >= 6 ? Math.max(1, calcMod(c.scores?.cha)) : 0;

    ABILITIES.forEach(ab => {
        const isProf = !!c.saveProfs[ab.id];
        const total = calculateSaveTotal(c, ab.id, prof);
        const saveCond = getSaveConditionState(c, ab.id);
        const condBadgeHtml = saveCond.state === 'autofail'
            ? `<span class="save-cond-flag is-autofail" title="${saveCond.tooltip}">✕</span>`
            : saveCond.state === 'adv'
                ? `<span class="adv-badge is-adv" style="width:15px;height:16px;font-size:9px;margin-left:2px;" title="${saveCond.tooltip}">V</span>`
                : saveCond.state === 'dis'
                    ? `<span class="adv-badge is-dis" style="width:15px;height:16px;font-size:9px;margin-left:2px;" title="${saveCond.tooltip}">D</span>`
                    : '';

        const row = document.createElement('div');
        row.className = 'save-row';
        row.innerHTML = `
            <div style="display:flex;align-items:center;gap:5px;">
                <span class="prof-dot ${isProf ? 'proficient' : ''}" title="Alternar proficiência"></span>
                <span class="skill-stat">${ab.short}</span>
                ${condBadgeHtml}
            </div>
            <button class="roll-badge" title="TR de ${ab.name}${auraBonus > 0 ? ` • Aura (+${auraBonus})` : ''}${saveCond.tooltip ? ` • ${saveCond.tooltip}` : ''}">${fmtMod(total)}</button>
        `;
        row.querySelector('.prof-dot').addEventListener('click', () => { c.saveProfs[ab.id] = !c.saveProfs[ab.id]; updateAndSave(); });
        bindRollButton(row.querySelector('.roll-badge'), {
            label: `TR ${ab.short}`,
            formula: `1d20${fmtMod(total)}`,
            defaultMode: saveCond.state === 'adv' ? 'adv' : (saveCond.state === 'dis' ? 'dis' : 'normal')
        });
        container.appendChild(row);
    });
}

function renderSkills(c, prof) {
    const container = document.getElementById('skills-container');
    container.innerHTML = '';
    SKILLS.forEach(sk => {
        const level = c.skillProfs[sk.id] || 0;
        const total = calculateSkillTotal(c, sk.id, sk.stat, prof);
        const dotClass = level === 2 ? 'expertise' : level === 1 ? 'proficient' : '';
        const advInfo = getSkillAdvDis(c, sk.id, sk.stat);
        const advBadgeHtml = advInfo.state === 'adv'
            ? `<span class="adv-badge is-adv" title="${advInfo.tooltip}">V</span>`
            : advInfo.state === 'dis'
                ? `<span class="adv-badge is-dis" title="${advInfo.tooltip}">D</span>`
                : '';
        const row = document.createElement('div');
        row.className = 'skill-row';
        row.innerHTML = `
            <span class="prof-dot ${dotClass}" title="Alternar Proficiência / Especialização"></span>
            <span class="skill-stat">${STAT_SHORT_PT[sk.stat]}</span>
            <span class="skill-name">${sk.name}${advBadgeHtml}</span>
            <button class="roll-badge">${fmtMod(total)}</button>
        `;
        row.querySelector('.prof-dot').addEventListener('click', () => { c.skillProfs[sk.id] = ((c.skillProfs[sk.id] || 0) + 1) % 3; updateAndSave(); });
        bindRollButton(row.querySelector('.roll-badge'), { label: sk.name, formula: `1d20${fmtMod(total)}`, defaultMode: advInfo.state });
        container.appendChild(row);
    });
}

function renderPassives(c, prof) {
    const passives = calculatePassives(c, prof);
    document.getElementById('passive-per').textContent = passives.per;
    document.getElementById('passive-inv').textContent = passives.inv;
    document.getElementById('passive-ins').textContent = passives.ins;
}
function renderAttacks(c) {
    const container = document.getElementById('attacks-list');
    container.innerHTML = '';

    const ammoBar = document.getElementById('ammo-recovery-bar');
    if (ammoBar) {
        const rules = ensureRulesState(c);
        const spentTotal = rules.trackAmmo ? getTotalSpentAmmo(c) : 0;
        ammoBar.classList.toggle('hidden', spentTotal <= 0);
        const txt = document.getElementById('ammo-recovery-text');
        if (txt && spentTotal > 0) {
            txt.textContent = `🏹 ${spentTotal} munição(ões) gasta(s) em combate (recupera ${Math.floor(spentTotal / 2)} ao finalizar)`;
        }
    }

    const { sc, profile } = ensureSpellcastingState(c);
    const prof = calcProfBonus(getTotalLevel(c));
    const atkCond = getAttackConditionAdvDis(c);

    const autoAttacks = getAutoAttacks(c);
    const attackSpells = getActivePreparedSpells(c).filter(isOffensiveActionSpell);
    const activeConcSpellId = sc.concentration?.spellId;
    const activeConcAttackSpell = CONC_ATTACK_SPELLS.has(activeConcSpellId)
        ? (sc.spells.find(s => s.id === activeConcSpellId) || OFFICIAL_SPELLS.find(s => s.id === activeConcSpellId) || null)
        : null;

    const hasCastCol = attackSpells.length > 0;
    const headEl = document.getElementById('attacks-table-head');
    const headCastEl = document.getElementById('attacks-head-cast');
    if (headEl) headEl.classList.toggle('has-cast-col', hasCastCol);
    if (headCastEl) headCastEl.textContent = hasCastCol ? 'CAST' : '';
    const castColClass = hasCastCol ? ' has-cast-col' : '';

    // 1. Armas equipadas, Mão Secundária e Golpe Desarmado
    autoAttacks.forEach((atk, idx) => {
        const attackKey = `auto_${idx}_${atk.name}`;
        const isCrit = activeCrits.has(attackKey);
        const critDmgFormula = buildCritDamageFormula(atk.damage, atk.extraCritDice || 0);
        const dmgLabel = isCrit ? `★ ${critDmgFormula}` : atk.damage;

        const dmgCellHtml = atk.hasDamageRoll === false
            ? `<span class="atk-range-txt" style="text-align:center;">—</span>`
            : `<button class="roll-badge btn-atk-dmg ${isCrit ? 'is-crit' : ''}" title="${isCrit ? `CRÍTICO! Clique para rolar ${critDmgFormula}` : 'Rolar dano'}">${dmgLabel}</button>`;

        const row = document.createElement('div');
        row.className = `attack-row auto-attack-row${castColClass}`;
        row.innerHTML = `
            <div>
                <div class="atk-auto-name">${escapeHtml(atk.name)} <span class="tag-source">${escapeHtml(atk.source)}</span></div>
                <div class="atk-auto-meta">${escapeHtml(atk.meta)}</div>
            </div>
            <span class="label-xs" style="text-align:center;" title="Gerado automaticamente">AUTO</span>
            <span class="atk-range-txt">${escapeHtml(atk.range)}</span>
            <button class="roll-badge btn-atk-hit">${escapeHtml(atk.hit)}</button>
            ${dmgCellHtml}
        `;

        const rules = ensureRulesState(c);
        const ammoInfo = (rules.trackAmmo && atk.weaponRef) ? getWeaponAmmoInfo(c, atk.weaponRef) : null;
        if (ammoInfo?.needsAmmo) {
            const metaEl = row.querySelector('.atk-auto-meta');
            if (metaEl) {
                const ammoTag = ammoInfo.repeating
                    ? ' • 🏹 Infinito (Tiro Repetitivo)'
                    : ` • 🏹 ${ammoInfo.totalQty} ${ammoInfo.ammoLabel}`;
                const span = document.createElement('span');
                span.className = (!ammoInfo.repeating && ammoInfo.totalQty <= 0) ? 'atk-ammo-empty' : 'atk-ammo-ok';
                span.textContent = ammoTag;
                metaEl.appendChild(span);
            }
        }

        const weaponAtkCond = getAttackConditionAdvDis(c, { isMeleeStr: atk.isMeleeStr, isHeavy: atk.isHeavy });
        const hitBtnEl = row.querySelector('.btn-atk-hit');
        const critHint = (atk.critThreshold && atk.critThreshold < 20) ? `Crítico ${atk.critThreshold}–20` : '';
        const titleParts = [weaponAtkCond.tooltip, critHint].filter(Boolean);
        if (hitBtnEl && titleParts.length) hitBtnEl.title = titleParts.join(' • ');

        const trySpendAmmo = () => {
            if (!rules.trackAmmo || !atk.weaponRef) return true;
            const res = consumeWeaponAmmo(c, atk.weaponRef, 1);
            if (!res.ok && res.empty) {
                showToast(`🏹 <strong>Sem ${res.ammoLabel}</strong> no inventário! Adicione munição ou desligue a regra em ⚙.`, 3600);
                return false;
            }
            if (!res.skipped) updateAndSave();
            return true;
        };

        hitBtnEl.addEventListener('click', () => {
            closeRollMenu();
            if (!trySpendAmmo()) return;
            rollDice(`${atk.name} (Atq)`, `1d20${atk.hit}`, weaponAtkCond.state, {
                isAttack: atk.hasDamageRoll !== false, attackKey, critThreshold: atk.critThreshold || 20
            });
        });
        hitBtnEl.addEventListener('contextmenu', (e) => {
            openRollMenu(e, {
                label: `${atk.name} (Atq)`,
                formula: `1d20${atk.hit}`,
                options: { isAttack: atk.hasDamageRoll !== false, attackKey, critThreshold: atk.critThreshold || 20 },
                onBeforeRoll: trySpendAmmo
            });
        });

        const dmgBtn = row.querySelector('.btn-atk-dmg');
        if (dmgBtn) {
            dmgBtn.addEventListener('click', () => {
                if (activeCrits.has(attackKey)) {
                    activeCrits.delete(attackKey);
                    rollDice(`${atk.name} (CRÍTICO)`, critDmgFormula);
                    renderAttacks(c);
                } else {
                    rollDice(`${atk.name} (Dano)`, atk.damage);
                }
            });
        }

        container.appendChild(row);
    });

    // 2. Magia de ataque ativa por Concentração
    if (activeConcAttackSpell) {
        const activeCastLevel = sc.concentration.castLevel || parseInt(activeConcAttackSpell.level, 10) || 2;
        const stats = getSpellCombatStats(c, activeConcAttackSpell, activeCastLevel, prof);
        const attackKey = `spell_${activeConcAttackSpell.id}_active_lvl${activeCastLevel}`;
        const isCrit = activeCrits.has(attackKey);
        const expandKey = `atk_${activeConcAttackSpell.id}_active`;
        const isExpanded = expandedActionSpellIds.has(expandKey);
        const dmgLabel = isCrit ? `★ ${doubleDamageDice(stats.damageFormula)}` : stats.damageFormula;
        const spellCritThreshold = getCritThreshold(c, { isSpell: true, spellId: activeConcAttackSpell.id });

        const hitCellHtml = stats.hitType === 'attack'
            ? `<button type="button" class="roll-badge btn-atk-hit" title="${stats.hitTitle}">${fmtMod(stats.hitBonus)}</button>`
            : `<span class="atk-range-txt" style="text-align:center;">CD ${stats.saveStat} ${stats.saveDc}</span>`;

        const row = document.createElement('div');
        row.className = `attack-row auto-attack-row${castColClass}`;
        row.innerHTML = `
            <div>
                <div class="atk-auto-name">
                    <button type="button" class="atk-spell-toggle" title="Ver detalhes da magia"><span>${activeConcAttackSpell.name} ◆</span><span class="atk-expand-chevron">${isExpanded ? '▲' : '▼'}</span></button>
                    <span class="spell-tag always">CONC. ${activeCastLevel}º</span>
                </div>
                <div class="atk-auto-meta">${stats.activeMeta}</div>
            </div>
            <span class="label-xs" style="text-align:center;color:var(--accent-green);">ATIVA</span>
            <span class="atk-range-txt">${stats.activeRange}</span>
            ${hitCellHtml}
            <button type="button" class="roll-badge btn-atk-dmg ${isCrit ? 'is-crit' : ''}">${dmgLabel}</button>
            ${isExpanded ? `<div class="attack-row-expand">${activeConcAttackSpell.desc || 'Sem descrição cadastrada.'}</div>` : ''}
        `;

        row.querySelector('.atk-spell-toggle').addEventListener('click', () => {
            if (expandedActionSpellIds.has(expandKey)) expandedActionSpellIds.delete(expandKey);
            else expandedActionSpellIds.add(expandKey);
            renderAttacks(c);
        });

        const hitBtn = row.querySelector('.btn-atk-hit');
        if (hitBtn) {
            bindRollButton(hitBtn, {
                label: `${activeConcAttackSpell.name} (Atq)`,
                formula: `1d20${fmtMod(stats.hitBonus)}`,
                defaultMode: atkCond.state,
                options: { isAttack: true, attackKey, critThreshold: spellCritThreshold }
            });
        }

        row.querySelector('.btn-atk-dmg').addEventListener('click', () => {
            if (activeCrits.has(attackKey)) {
                activeCrits.delete(attackKey);
                rollDice(`${activeConcAttackSpell.name} (CRÍTICO)`, doubleDamageDice(stats.damageFormula));
                renderAttacks(c);
            } else {
                rollDice(`${activeConcAttackSpell.name} (Dano)`, stats.damageFormula);
            }
        });

        container.appendChild(row);
    }

    // 3. Magias ofensivas de 1 Ação
    attackSpells.forEach(sp => {
        const { available: availableCastLevels, castLevel } = getSelectedCastLevel(sc, sp, profile);
        const isUpcast = sp.level > 0 && castLevel > sp.level;
        const stats = getSpellCombatStats(c, sp, castLevel, prof);
        const spellCritThreshold = getCritThreshold(c, { isSpell: true, spellId: sp.id });
        const attackKey = `spell_${sp.id}_lvl${castLevel}`;
        const isCrit = activeCrits.has(attackKey);
        const expandKey = `atk_${sp.id}`;
        const isExpanded = expandedActionSpellIds.has(expandKey);

        const diceFormula = stats.damageFormula;
        const dmgLabel = diceFormula
            ? (isCrit ? `★ ${doubleDamageDice(diceFormula)}` : diceFormula)
            : (stats.metaEffectTxt || '—');

        const slotInfo = castLevel > 0 ? (sc.slots[castLevel] || { max: 0, used: 0 }) : null;
        const regRem = slotInfo ? Math.max(0, slotInfo.max - slotInfo.used) : Infinity;
        const pactRem = (profile.pactSlots && profile.pactSlots.level === castLevel)
            ? Math.max(0, profile.pactSlots.count - (sc.pactUsed || 0))
            : 0;
        const hasNoSlots = castLevel > 0 && regRem <= 0 && pactRem <= 0;

        const upcastSelectHtml = availableCastLevels.length > 1
            ? `<select class="spell-upcast-select ${isUpcast ? 'is-upcast' : ''}" title="Escolher círculo (Upcast)">
                ${availableCastLevels.map(l => `<option value="${l}" ${l === castLevel ? 'selected' : ''}>${l === sp.level ? `${l}º` : `▲ ${l}º`}</option>`).join('')}
               </select>`
            : '';

        const castDieTitle = castLevel === 0 ? 'Conjurar Truque' : (hasNoSlots ? `Sem espaços de ${castLevel}º círculo` : `Conjurar gastando 1 espaço de ${castLevel}º círculo`);
        const hitCellHtml = stats.hitType === 'attack'
            ? `<button type="button" class="roll-badge btn-atk-hit" title="${stats.hitTitle}">${fmtMod(stats.hitBonus)}</button>`
            : (stats.hitType === 'save'
                ? `<span class="atk-range-txt" style="text-align:center;">CD ${stats.saveStat} ${stats.saveDc}</span>`
                : `<span class="atk-range-txt" style="text-align:center;">AUTO</span>`);

        const dmgCellHtml = diceFormula
            ? `<button type="button" class="roll-badge btn-atk-dmg ${isCrit ? 'is-crit' : ''}">${dmgLabel}</button>`
            : `<span class="atk-range-txt" style="text-align:center;">${stats.metaEffectTxt || '—'}</span>`;

        const row = document.createElement('div');
        row.className = `attack-row auto-attack-row${castColClass}`;
        row.innerHTML = `
            <div>
                <div class="atk-auto-name">
                    <button type="button" class="atk-spell-toggle" title="Ver detalhes da magia"><span>${sp.name}${sp.concentration ? ' ◆' : ''}</span><span class="atk-expand-chevron">${isExpanded ? '▲' : '▼'}</span></button>
                    <span class="tag-source">${sp.level === 0 ? 'TRUQUE' : `${castLevel}º`}</span>
                </div>
                <div class="atk-auto-meta">Magia • ${sp.castingTime || '1A'}${stats.metaEffectTxt ? ` • ${stats.metaEffectTxt}` : ''}</div>
            </div>
            <div class="atk-cast-cell">${upcastSelectHtml}${buildCastDieButtonHtml(hasNoSlots, castDieTitle)}</div>
            <span class="atk-range-txt">${sp.range || '30 ft.'}</span>
            ${hitCellHtml}
            ${dmgCellHtml}
            ${isExpanded ? `<div class="attack-row-expand">${sp.desc || 'Sem descrição cadastrada.'}</div>` : ''}
        `;

        row.querySelector('.atk-spell-toggle').addEventListener('click', () => {
            if (expandedActionSpellIds.has(expandKey)) expandedActionSpellIds.delete(expandKey);
            else expandedActionSpellIds.add(expandKey);
            renderAttacks(c);
        });

        row.querySelector('.spell-upcast-select')?.addEventListener('change', (e) => {
            selectedSpellCastLevels.set(sp.id, parseInt(e.target.value, 10));
            renderSheet();
        });

        const hitBtn = row.querySelector('.btn-atk-hit');
        if (hitBtn) {
            bindRollButton(hitBtn, {
                label: `${sp.name}${isUpcast ? ` (${castLevel}º)` : ''} (Atq)`,
                formula: `1d20${fmtMod(stats.hitBonus)}`,
                defaultMode: atkCond.state,
                options: { isAttack: true, attackKey, critThreshold: spellCritThreshold }
            });
        }

        const dmgBtn = row.querySelector('.btn-atk-dmg');
        if (dmgBtn && diceFormula) {
            dmgBtn.addEventListener('click', () => {
                const suf = isUpcast ? ` (${castLevel}º)` : '';
                if (activeCrits.has(attackKey)) {
                    activeCrits.delete(attackKey);
                    rollDice(`${sp.name}${suf} (CRÍTICO)`, doubleDamageDice(diceFormula));
                    renderSheet();
                } else {
                    rollDice(`${sp.name}${suf}`, diceFormula);
                }
            });
        }

        const castBtn = row.querySelector('.btn-cast-die');
        castBtn.addEventListener('click', () => castSpellFromAction(c, sp, castLevel, stats.hitBonus, attackKey));
        if (stats.hitType === 'attack') {
            castBtn.addEventListener('contextmenu', (e) => {
                openRollMenu(e, {
                    label: `${sp.name}${isUpcast ? ` (${castLevel}º)` : ''} (Atq)`,
                    formula: `1d20${fmtMod(stats.hitBonus)}`,
                    options: { isAttack: true, attackKey, critThreshold: spellCritThreshold },
                    onBeforeRoll: () => {
                        if (!spendSpellSlotIfNeeded(c, castLevel, castLevel > sp.level ? `${sp.name} (${castLevel}º)` : sp.name)) return false;
                        if (sp.concentration) { setActiveConcentration(c, sp, castLevel); updateAndSave(); }
                        return true;
                    }
                });
            });
        }

        container.appendChild(row);
    });

    // 4. Ataques manuais
    const MANUAL_DAMAGE_TYPES = [
        'Cortante', 'Perfurante', 'Concussão',
        'Ácido', 'Elétrico', 'Fogo', 'Força', 'Frio',
        'Necrótico', 'Psíquico', 'Radiante', 'Trovão', 'Veneno'
    ];

    const MANUAL_ATTACK_STYLES = [
        { id: 'melee', label: 'Corpo a Corpo' },
        { id: 'ranged', label: 'À Distância' },
        { id: 'thrown', label: 'Arremesso' },
        { id: 'spell', label: 'Ataque Mágico' }
    ];

    const equippedArmorManual = (c.inventory || []).find(i => i.type === 'armor' && i.equipped);
    const isRagingManual = hasActiveEffect(c, 'rage') && (!equippedArmorManual || equippedArmorManual.armorType !== 'heavy');
    const rageBonusManual = isRagingManual ? getRageDamageBonus(getClassLevel(c, ['barbaro', 'barbarian']) || getTotalLevel(c)) : 0;
    const hasArcheryManual = hasFightingStyle(c, 'archery');
    const hasThrownManual = hasFightingStyle(c, 'thrown_weapon');
    const hexCurseDmgManual = hasActiveEffect(c, 'hexblades_curse') ? prof : 0;

    (c.attacks || []).forEach((atk, idx) => {
        const attackKey = `manual_${idx}`;
        const isCrit = activeCrits.has(attackKey);
        const isEditing = editingManualAttackIdx === idx;

        const attackStyle = atk.attackStyle || 'melee';
        const styleObj = MANUAL_ATTACK_STYLES.find(s => s.id === attackStyle) || MANUAL_ATTACK_STYLES[0];
        const abilityId = atk.ability || '';
        const abMod = abilityId ? calcMod(c.scores?.[abilityId]) : 0;
        const addAbToDmg = Boolean(abilityId && atk.addAbilityToDamage);

        const rawHit = parseInt(String(atk.hit ?? '0').replace(/\s+/g, ''), 10);
        const extraHit = Number.isNaN(rawHit) ? 0 : rawHit;
        const isProf = Boolean(atk.proficient);
        const archeryBonus = (attackStyle === 'ranged' && hasArcheryManual) ? 2 : 0;
        const finalHit = extraHit + abMod + (isProf ? prof : 0) + archeryBonus;
        const hitStr = fmtMod(finalHit);

        const isMelee = attackStyle === 'melee';
        const isMeleeStr = isMelee && abilityId === 'str';
        const rageDmg = (isMeleeStr && isRagingManual) ? rageBonusManual : 0;
        const thrownDmg = (attackStyle === 'thrown' && hasThrownManual) ? 2 : 0;
        const totalDmgBonus = (addAbToDmg ? abMod : 0) + rageDmg + thrownDmg + hexCurseDmgManual;

        const cleanRawDmg = String(atk.damage || '').replace(/\s+/g, '');
        const finalDamage = (!cleanRawDmg || cleanRawDmg === '0' || cleanRawDmg === '—')
            ? '—'
            : (/^[+-]?\d+$/.test(cleanRawDmg) ? String(Math.max(1, (parseInt(cleanRawDmg, 10) || 0) + totalDmgBonus)) : applyBonusToDiceFormula(cleanRawDmg, totalDmgBonus));

        const hasDamageRoll = finalDamage !== '—';
        const manualCritThreshold = getCritThreshold(c, { isSpell: attackStyle === 'spell' });
        const manualExtraCrit = getExtraCritDiceCount(c, { isMelee });
        const critDmgFormula = buildCritDamageFormula(finalDamage, manualExtraCrit);
        const dmgLabel = hasDamageRoll ? (isCrit ? `★ ${critDmgFormula}` : finalDamage) : '—';

        const row = document.createElement('div');
        row.className = `attack-row auto-attack-row${castColClass}`;

        if (isEditing) {
            const curDmgType = String(atk.damageType || '').trim();
            const typeOptions = MANUAL_DAMAGE_TYPES.includes(curDmgType) || !curDmgType ? MANUAL_DAMAGE_TYPES : [curDmgType, ...MANUAL_DAMAGE_TYPES];

            row.innerHTML = `
                <input type="text" class="atk-inline-input atk-name" style="font-family:inherit;" value="${escapeHtml(atk.name)}" placeholder="Nome do ataque">
                <div class="atk-manual-actions">
                    <button type="button" class="btn-del btn-save-atk" style="color:var(--accent-green);" title="Salvar">✓</button>
                    <button type="button" class="btn-del btn-del-atk" title="Remover">×</button>
                </div>
                <input type="text" class="atk-inline-input atk-range" style="font-family:inherit;" value="${escapeHtml(atk.range)}" placeholder="5 ft.">
                <input type="text" class="atk-inline-input atk-hit-edit" style="font-family:inherit;" value="${escapeHtml(atk.hit)}" placeholder="+0">
                <input type="text" class="atk-inline-input atk-dmg-edit" style="font-family:inherit;" value="${escapeHtml(atk.damage)}" placeholder="1d8">
                <div style="grid-column:1 / -1;display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:6px 8px;padding-top:6px;margin-top:4px;border-top:1px solid rgba(255,255,255,0.06);">
                    <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:var(--text-muted,#9398a3);">
                        <span>CATEGORIA</span>
                        <select class="atk-inline-input atk-style-edit" style="font-family:inherit;width:100%;">
                            ${MANUAL_ATTACK_STYLES.map(s => `<option value="${s.id}" ${s.id === attackStyle ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('')}
                        </select>
                    </label>
                    <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:var(--text-muted,#9398a3);">
                        <span>ATRIBUTO</span>
                        <select class="atk-inline-input atk-ability-edit" style="font-family:inherit;width:100%;">
                            <option value="" ${!abilityId ? 'selected' : ''}>Nenhum</option>
                            ${ABILITIES.map(ab => `<option value="${ab.id}" ${ab.id === abilityId ? 'selected' : ''}>${ab.short} (${fmtMod(calcMod(c.scores?.[ab.id]))})</option>`).join('')}
                        </select>
                    </label>
                    <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:var(--text-muted,#9398a3);">
                        <span>TIPO DE DANO</span>
                        <select class="atk-inline-input atk-dmg-type-edit" style="font-family:inherit;width:100%;">
                            <option value="">Sem tipo</option>
                            ${typeOptions.map(t => `<option value="${escapeHtml(t)}" ${t === curDmgType ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}
                        </select>
                    </label>
                    <div style="grid-column:1 / -1;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding-top:2px;">
                        <label style="display:flex;align-items:center;gap:5px;font-size:11px;cursor:pointer;color:var(--text-main,#e2e5ec);white-space:nowrap;">
                            <input type="checkbox" class="atk-prof-edit" ${isProf ? 'checked' : ''}>
                            <span>Proficiente (${fmtMod(prof)})</span>
                        </label>
                        <label style="display:flex;align-items:center;gap:5px;font-size:11px;cursor:pointer;color:var(--text-main,#e2e5ec);white-space:nowrap;">
                            <input type="checkbox" class="atk-add-ab-dmg-edit" ${atk.addAbilityToDamage !== false && attackStyle !== 'spell' ? 'checked' : ''}>
                            <span>Somar atributo no dano</span>
                        </label>
                    </div>
                </div>
            `;

            row.querySelector('.atk-style-edit')?.addEventListener('change', (e) => {
                const dmgCb = row.querySelector('.atk-add-ab-dmg-edit');
                if (dmgCb) dmgCb.checked = e.target.value !== 'spell';
            });

            const commitManualEdit = () => {
                c.attacks[idx].name = row.querySelector('.atk-name').value.trim() || 'Ataque Manual';
                c.attacks[idx].range = row.querySelector('.atk-range').value.trim() || '5 ft.';
                c.attacks[idx].hit = row.querySelector('.atk-hit-edit').value.trim() || '+0';
                c.attacks[idx].damage = row.querySelector('.atk-dmg-edit').value.trim() || '1d4';
                c.attacks[idx].attackStyle = row.querySelector('.atk-style-edit').value || 'melee';
                c.attacks[idx].ability = row.querySelector('.atk-ability-edit').value || '';
                c.attacks[idx].damageType = row.querySelector('.atk-dmg-type-edit').value.trim();
                c.attacks[idx].proficient = Boolean(row.querySelector('.atk-prof-edit').checked);
                c.attacks[idx].addAbilityToDamage = Boolean(row.querySelector('.atk-add-ab-dmg-edit').checked);
                editingManualAttackIdx = null;
                updateAndSave();
            };

            row.querySelector('.btn-save-atk').addEventListener('click', commitManualEdit);
            row.querySelectorAll('input, select').forEach(inp => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') commitManualEdit(); }));
        } else {
            const metaParts = [styleObj.label];
            if (abilityId) metaParts.push(STAT_SHORT_PT[abilityId]);
            if (isProf) metaParts.push('Prof');
            if (archeryBonus) metaParts.push('Arquearia +2 Atq');
            if (rageDmg) metaParts.push(`Fúria +${rageDmg}`);
            if (thrownDmg) metaParts.push('Arremesso +2');
            if (hexCurseDmgManual) metaParts.push(`Maldição +${hexCurseDmgManual}`);
            if (atk.damageType) metaParts.push(atk.damageType);

            const manualAtkCond = getAttackConditionAdvDis(c, { isMeleeStr });
            const dmgCellHtml = !hasDamageRoll
                ? `<span class="atk-range-txt" style="text-align:center;">—</span>`
                : `<button type="button" class="roll-badge btn-atk-dmg ${isCrit ? 'is-crit' : ''}">${escapeHtml(dmgLabel)}</button>`;

            row.innerHTML = `
                <div>
                    <div class="atk-auto-name">${escapeHtml(atk.name)} <span class="tag-source">MANUAL</span></div>
                    <div class="atk-auto-meta">${escapeHtml(metaParts.join(' • '))}</div>
                </div>
                <div class="atk-manual-actions">
                    <button type="button" class="btn-del btn-edit-atk" title="Editar ataque">✎</button>
                    <button type="button" class="btn-del btn-del-atk" title="Remover">×</button>
                </div>
                <span class="atk-range-txt">${escapeHtml(atk.range || '5 ft.')}</span>
                <button type="button" class="roll-badge btn-atk-hit">${escapeHtml(hitStr)}</button>
                ${dmgCellHtml}
            `;

            bindRollButton(row.querySelector('.btn-atk-hit'), {
                label: `${atk.name} (Atq)`,
                formula: `1d20${hitStr}`,
                defaultMode: manualAtkCond.state,
                options: { isAttack: hasDamageRoll, attackKey, critThreshold: manualCritThreshold }
            });

            const dmgBtn = row.querySelector('.btn-atk-dmg');
            if (dmgBtn) {
                dmgBtn.addEventListener('click', () => {
                    if (activeCrits.has(attackKey)) {
                        activeCrits.delete(attackKey);
                        rollDice(`${atk.name} (CRÍTICO)`, critDmgFormula);
                        renderAttacks(c);
                    } else {
                        rollDice(`${atk.name} (Dano)`, finalDamage);
                    }
                });
            }

            row.querySelector('.btn-edit-atk').addEventListener('click', () => { editingManualAttackIdx = idx; renderAttacks(c); });
        }

        row.querySelector('.btn-del-atk').addEventListener('click', () => {
            if (editingManualAttackIdx === idx) editingManualAttackIdx = null;
            c.attacks.splice(idx, 1);
            updateAndSave();
        });

        container.appendChild(row);
    });

    if (autoAttacks.length === 0 && !activeConcAttackSpell && attackSpells.length === 0 && (!c.attacks || c.attacks.length === 0)) {
        container.innerHTML = `<p class="empty-msg" style="padding:16px 0;">Equipe uma arma na aba INVENTÁRIO ou prepare uma magia de ataque para exibir aqui.</p>`;
    }
}

function matchesCompendiumFilter(item, filterType) {
    if (filterType === 'all') return item.type !== 'trade_good';
    const sum = (item.summary || '').toLowerCase();
    const isMagic = item.source === 'DMG' || item.source === 'XGE' || item.source === 'TCE' || Boolean(item.attunement) || (parseInt(item.magicBonus, 10) || 0) > 0;
    const isTool = item.type === 'gear' && (sum.startsWith('ferramenta de artesão') || sum.startsWith('kit •') || sum.startsWith('jogo •') || sum.startsWith('instrumento musical') || item.id === 'phb_thieves_tools' || item.id === 'phb_healers_kit');
    const isMount = item.type === 'gear' && (sum.startsWith('montaria •') || sum.startsWith('veículo ') || sum.startsWith('armadura de montaria') || sum.startsWith('equipamento de montaria') || item.id === 'phb_stabling');

    if (filterType === 'magic') return isMagic;
    if (filterType === 'tools') return isTool;
    if (filterType === 'mounts') return isMount;
    if (filterType === 'consumable') return isConsumableItem(item);
    if (filterType === 'gear') return item.type === 'gear' && !isMagic && !isTool && !isMount;
    return item.type === filterType;
}

function populateCompendiumSelect(filterText = '', filterType = 'all') {
    const select = document.getElementById('compendium-select');
    const term = filterText.trim().toLowerCase();
    const items = getFullCompendium().filter(item => {
        if (!matchesCompendiumFilter(item, filterType)) return false;
        if (!term) return true;
        return item.name.toLowerCase().includes(term) || item.source.toLowerCase().includes(term);
    });
    select.innerHTML = '';
    items.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        const precisaSintonia = item.attunement || (item.summary && item.summary.includes('Sint.'));
        opt.textContent = `[${item.source}] ${item.name}${precisaSintonia ? ' (S)' : ''}`;
        select.appendChild(opt);
    });
}

function formatGoldValue(val) {
    return (Math.round((Number(val) || 0) * 100) / 100).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}

function renderCurrencyBar(c) {
    const cur = ensureCurrencyState(c);
    ['pl', 'po', 'pp', 'pc'].forEach(k => {
        const el = document.getElementById(`cur-bar-${k}`);
        if (el) el.textContent = String(cur[k]);
    });
    const totalEl = document.getElementById('cur-bar-total');
    if (totalEl) totalEl.textContent = `${formatGoldValue(getCurrencyTotalInGold(cur))} PO ✎`;
}

function renderCurrencyDrawer(c) {
    const cur = ensureCurrencyState(c);
    const totalEl = document.getElementById('currency-total-gp');
    if (totalEl) totalEl.textContent = `${formatGoldValue(getCurrencyTotalInGold(cur))} PO`;
    ['pl', 'po', 'pp', 'pc'].forEach(k => {
        const inp = document.getElementById(`cur-direct-${k}`);
        if (inp) inp.value = String(cur[k]);
    });
}

function buildItemChargesBar(item, containerId = null) {
    const max = parseInt(item.chargesMax, 10) || 0;
    if (max <= 0) return null;
    const cur = Math.max(0, Math.min(max, item.chargesCurrent ?? max));
    const recLabels = { dawn: 'Amanhecer', long: 'Desc. Longo', short: 'Desc. Curto', none: 'Finito' };

    const bar = document.createElement('div');
    bar.className = 'inv-charges-row';
    bar.innerHTML = `<span class="inv-charges-label">Cargas (${recLabels[item.chargesRecovery] || 'Amanhecer'}):</span>`;

    if (max <= 10) {
        const pips = document.createElement('div');
        pips.className = 'res-pips';
        for (let i = 1; i <= max; i++) {
            const pip = document.createElement('button');
            pip.type = 'button';
            pip.className = `res-pip ${i <= cur ? '' : 'used'}`;
            pip.title = i <= cur ? 'Gastar carga' : 'Recuperar carga';
            pip.addEventListener('click', () => {
                item.chargesCurrent = (i === cur) ? i - 1 : i;
                updateAndSave();
            });
            pips.appendChild(pip);
        }
        bar.appendChild(pips);
    } else {
        const ctr = document.createElement('div');
        ctr.className = 'res-counter';
        ctr.innerHTML = `<button type="button" class="res-step-btn" data-s="-1">−</button><span>${cur}/${max}</span><button type="button" class="res-step-btn" data-s="1">+</button>`;
        ctr.querySelectorAll('.res-step-btn').forEach(b => b.addEventListener('click', () => {
            item.chargesCurrent = Math.max(0, Math.min(max, cur + parseInt(b.dataset.s, 10)));
            updateAndSave();
        }));
        bar.appendChild(ctr);
    }

    if (item.chargesRecovery !== 'none' && cur < max) {
        const recBtn = document.createElement('button');
        recBtn.type = 'button';
        recBtn.className = 'btn-recharge';
        recBtn.textContent = item.chargesRoll ? `☀️ ${item.chargesRoll}` : '☀️ Recarregar';
        recBtn.title = item.chargesRoll ? `Rolar ${item.chargesRoll} para recarregar` : 'Restaurar todas as cargas';
        recBtn.addEventListener('click', () => {
            if (item.chargesRoll) {
                rollDice(`Recarga: ${item.name}`, item.chargesRoll, 'normal', {
                    isItemRecharge: true, itemInstanceId: item.instanceId, containerId
                });
            } else {
                item.chargesCurrent = max;
                updateAndSave();
                showToast(`☀️ <strong>${item.name}</strong> recarregado (${max}/${max}).`, 2600);
            }
        });
        bar.appendChild(recBtn);
    }
    return bar;
}

function renderAttunementPanel(c) {
    const attuneLimit = getAttunementLimit(c);
    const allEntries = getAllInventoryEntries(c);
    const attunable = allEntries.filter(e => !isConsumableItem(e.item) && (e.item.attunement || (e.item.summary && e.item.summary.includes('Sint.'))));
    const attuned = attunable.filter(e => e.item.attuned);

    const badge = document.getElementById('inv-attunement-counter');
    if (badge) {
        badge.textContent = `SINTONIA: ${attuned.length}/${attuneLimit}`;
        badge.style.color = attuned.length >= attuneLimit ? '#fbbf24' : '';
    }
    const panelCounter = document.getElementById('attunement-panel-counter');
    if (panelCounter) panelCounter.textContent = `${attuned.length} / ${attuneLimit}`;

    const slotsEl = document.getElementById('attuned-slots-list');
    if (slotsEl) {
        slotsEl.innerHTML = '';
        const typeIcons = { weapon: '⚔️', armor: '🛡️', shield: '🛡️', gear: '✨' };
        for (let i = 0; i < attuneLimit; i++) {
            const entry = attuned[i];
            const card = document.createElement('div');
            card.className = `attuned-slot-card ${entry ? 'is-filled' : 'is-empty'}`;
            if (entry) {
                const it = entry.item;
                card.innerHTML = `
                    <span class="attuned-slot-icon">${typeIcons[it.type] || '✨'}</span>
                    <div class="attuned-slot-info">
                        <div class="attuned-slot-name">${escapeHtml(it.name)}</div>
                        <div class="attuned-slot-sub">${escapeHtml(it.rarity || it.source || 'Item Mágico')}${entry.container ? ` • em ${escapeHtml(entry.container.name)}` : ''}</div>
                    </div>
                    <button type="button" class="btn-del" title="Dessintonizar">×</button>
                `;
                card.querySelector('.btn-del').addEventListener('click', () => { it.attuned = false; updateAndSave(); });
            } else {
                card.innerHTML = `<span class="attuned-slot-icon">◇</span><div class="attuned-slot-info"><div class="attuned-slot-empty-txt">Espaço de Sintonia Vazio</div></div>`;
            }
            slotsEl.appendChild(card);
        }
    }

    const listEl = document.getElementById('attunable-items-list');
    if (listEl) {
        listEl.innerHTML = '';
        if (attunable.length === 0) {
            listEl.innerHTML = `<span class="label-xs" style="opacity:0.6;">Nenhum item que exija sintonia no inventário.</span>`;
        } else {
            attunable.forEach(({ item, container }) => {
                const attCheck = checkAttunementEligibility(c, item);
                const reqBadgeHtml = !attCheck.eligible
                    ? `<span class="attune-req-warn" title="${escapeHtml(attCheck.reason)}">⚠ ${escapeHtml(attCheck.reason)}</span>`
                    : attCheck.bypassedByArtificer
                        ? `<span class="attune-req-bypass" title="${escapeHtml(attCheck.reason)}">★ Art. 14</span>`
                        : attCheck.isNarrativeOnly
                            ? `<span class="attune-req-note" title="${escapeHtml(attCheck.reason)}">ℹ ${escapeHtml(attCheck.reqText)}</span>`
                            : '';

                const row = document.createElement('label');
                row.className = `attunable-item-row ${item.attuned ? 'is-attuned' : ''} ${!attCheck.eligible ? 'is-req-warn' : ''}`;
                row.innerHTML = `
                    <input type="checkbox" ${item.attuned ? 'checked' : ''}>
                    <div class="attunable-item-info">
                        <div class="attunable-item-name">${escapeHtml(item.name)} <span class="tag-source">${escapeHtml(item.source || 'DMG')}</span> ${reqBadgeHtml}</div>
                        <div class="attunable-item-sub">${escapeHtml(item.rarity || 'Item Mágico')}${container ? ` • em ${escapeHtml(container.name)}` : ''}</div>
                    </div>
                `;
                row.querySelector('input').addEventListener('change', (e) => {
                    if (e.target.checked && attuned.length >= attuneLimit) {
                        e.target.checked = false;
                        showToast(`<strong>Limite de sintonia atingido (${attuned.length}/${attuneLimit})!</strong>`, 3000);
                        return;
                    }
                    item.attuned = e.target.checked;
                    if (e.target.checked && !attCheck.eligible) {
                        showToast(`⚠️ <strong>Requisito não cumprido (${escapeHtml(attCheck.reqText)})</strong> — sintonizado com permissão do Mestre.`, 4200);
                    } else if (e.target.checked && attCheck.isNarrativeOnly) {
                        showToast(`ℹ️ Lembrete de sintonia: <strong>${escapeHtml(attCheck.reqText)}</strong>.`, 3400);
                    }
                    updateAndSave();
                });
                listEl.appendChild(row);
            });
        }
    }

    const legacyWrap = document.getElementById('legacy-inv-notes-wrap');
    if (legacyWrap) legacyWrap.classList.toggle('hidden', !String(c.texts?.['notes-inventory'] || '').trim());
}

function renderRulesDrawer(c) {
    const rules = ensureRulesState(c);
    const wCb = document.getElementById('rule-track-weight');
    const vCb = document.getElementById('rule-variant-encumbrance');
    const vWrap = document.getElementById('rule-variant-wrap');
    const aCb = document.getElementById('rule-track-ammo');
    if (wCb) wCb.checked = rules.trackWeight;
    if (vCb) vCb.checked = rules.variantEncumbrance;
    if (vWrap) vWrap.classList.toggle('hidden', !rules.trackWeight);
    if (aCb) aCb.checked = rules.trackAmmo;
}

function renderWeightBar(c) {
    const bar = document.getElementById('inv-weight-bar');
    if (!bar) return;
    const carry = calculateCarryingCapacity(c);
    bar.classList.toggle('hidden', !carry.enabled);
    if (!carry.enabled) return;

    document.getElementById('inv-weight-val').textContent = fmtWeight(carry.totalWeight);
    document.getElementById('inv-weight-max').textContent = fmtWeight(carry.max);
    const fill = document.getElementById('inv-weight-fill');
    if (fill) fill.style.width = `${carry.percent}%`;
    const st = document.getElementById('inv-weight-status');
    if (st) st.textContent = carry.label;

    bar.classList.toggle('is-warn', carry.status === 'encumbered');
    bar.classList.toggle('is-danger', carry.status === 'heavy' || carry.status === 'over');
    bar.title = `Itens: ${fmtWeight(carry.itemsWeight)} lb. • Moedas: ${fmtWeight(carry.coinsWeight)} lb. • Limite: ${carry.max} lb.${carry.variant ? ` (Sobrecarregado >${carry.encumberedAt} | Muito >${carry.heavilyEncumberedAt})` : ''}`;
}

function moveDraggedInventoryItem(c, dragData, target) {
    if (!c || !dragData) return false;
    let movedItem = null;

    if (dragData.source === 'main') {
        if (target.kind === 'into' && target.idx === dragData.idx) return false;
        if (target.kind === 'main' && target.idx === dragData.idx) return false;
        movedItem = c.inventory[dragData.idx];
        if (!movedItem) return false;
        if ((target.kind === 'into' || target.kind === 'sub') && movedItem.isContainer) {
            showToast('⚠️ Não é possível guardar um contêiner dentro de outro contêiner.', 2800);
            return false;
        }
        c.inventory.splice(dragData.idx, 1);
        if (target.idx > dragData.idx) target.idx -= 1;
    } else if (dragData.source === 'sub') {
        const srcCont = c.inventory[dragData.idx];
        if (!srcCont?.contents?.[dragData.subIdx]) return false;
        if (target.kind === 'sub' && target.idx === dragData.idx && target.subIdx === dragData.subIdx) return false;
        [movedItem] = srcCont.contents.splice(dragData.subIdx, 1);
        if (target.kind === 'sub' && target.idx === dragData.idx && target.subIdx > dragData.subIdx) {
            target.subIdx -= 1;
        }
    }

    if (!movedItem) return false;

    if (target.kind === 'into') {
        const destCont = c.inventory[target.idx];
        if (!destCont || !destCont.isContainer) { c.inventory.push(movedItem); return true; }
        if (!Array.isArray(destCont.contents)) destCont.contents = [];
        movedItem.equipped = false;
        destCont.contents.push(movedItem);
        expandedContainerIds.add(destCont.instanceId);
        showToast(`🎒 <strong>${movedItem.name}</strong> guardado em <strong>${destCont.name}</strong>.`, 2200);
        return true;
    }

    if (target.kind === 'sub') {
        const destCont = c.inventory[target.idx];
        if (!destCont?.contents) { c.inventory.push(movedItem); return true; }
        movedItem.equipped = false;
        const insertAt = Math.max(0, Math.min(destCont.contents.length, target.subIdx + (target.after ? 1 : 0)));
        destCont.contents.splice(insertAt, 0, movedItem);
        return true;
    }

    const insertAt = Math.max(0, Math.min(c.inventory.length, target.idx + (target.after ? 1 : 0)));
    c.inventory.splice(insertAt, 0, movedItem);
    return true;
}

function renderInventory(c) {
    const list = document.getElementById('inventory-list');
    list.innerHTML = '';
    renderAttunementPanel(c);
    renderWeightBar(c);
    const showWeight = ensureRulesState(c).trackWeight;

    if (!c.inventory || c.inventory.length === 0) {
        list.innerHTML = `<p class="empty-msg" style="padding:14px 0;">Mochila vazia. Selecione um item acima para adicionar.</p>`;
        return;
    }

    const armorNames = { light: 'Leve', medium: 'Média', heavy: 'Pesada' };
    const attuneLimit = getAttunementLimit(c);

    c.inventory.forEach((item, idx) => {
        const consumable = isConsumableItem(item);
        const qty = Math.max(1, parseInt(item.qty, 10) || 1);
        const isContainer = Boolean(item.isContainer);
        const isExpanded = isContainer && expandedContainerIds.has(item.instanceId);

        const cardWrap = document.createElement('div');
        cardWrap.className = 'inv-card-wrap';

        const row = document.createElement('div');
        row.className = `inv-item ${!consumable && item.equipped ? 'equipped' : ''}`;

        const isVersatile = item.type === 'weapon' && (item.versatileDamage || (Array.isArray(item.properties) && item.properties.includes('versatile')));
        const activeDice = isVersatile && item.useTwoHands ? (item.versatileDamage || '1d10') : item.damage;
        const mainDmgLabel = item.damageType ? `${activeDice} ${item.damageType}` : activeDice;
        const extraDmgLabel = item.extraDamage ? ` + ${item.extraDamage}${item.extraDamageType ? ` ${item.extraDamageType}` : ''}` : '';

        const info = item.type === 'weapon'
            ? `${mainDmgLabel}${extraDmgLabel} • ${item.range}`
            : item.type === 'armor'
                ? `CA Base ${item.baseAC} (${armorNames[item.armorType] || item.armorType})${item.strReq ? ` • FOR ${item.strReq}` : ''}${item.stealthDisadv ? ' • Desv. Furtividade' : ''}${extraDmgLabel}`
                : item.type === 'shield'
                    ? `+${item.acBonus || 2} CA${extraDmgLabel}`
                    : `${item.summary || 'Item de equipamento'}${extraDmgLabel}`;

        const precisaSintonia = !consumable && (item.attunement || (item.summary && item.summary.includes('Sint.')));
        const attCheck = precisaSintonia ? checkAttunementEligibility(c, item) : { eligible: true, hasReq: false, reqText: '', isNarrativeOnly: false, bypassedByArtificer: false, reason: '' };
        const attReqBadge = (precisaSintonia && !attCheck.eligible)
            ? `<span class="attune-req-warn" title="${escapeHtml(attCheck.reason)}">⚠ ${escapeHtml(attCheck.reason)}</span>`
            : (precisaSintonia && attCheck.bypassedByArtificer)
                ? `<span class="attune-req-bypass" title="${escapeHtml(attCheck.reason)}">★ Art. 14</span>`
                : (precisaSintonia && attCheck.isNarrativeOnly)
                    ? `<span class="attune-req-note" title="${escapeHtml(attCheck.reason)}">ℹ ${escapeHtml(attCheck.reqText)}</span>`
                    : '';
        const sintoniaBtn = precisaSintonia
            ? `<button class="btn-sintonia ${item.attuned ? 'active' : ''} ${!attCheck.eligible ? 'is-req-warn' : ''}" title="Sintonizar item (máx. ${attuneLimit})${attCheck.reason ? ` • ${escapeHtml(attCheck.reason)}` : ''}">(S)<span class="sintonia-dot"></span></button>${attReqBadge}`
            : '';
        const containerBtn = isContainer
            ? `<button type="button" class="btn-equip btn-container-toggle ${isExpanded ? 'active' : ''}" data-role="toggle-container">${isExpanded ? '▲' : '▼'} ${(item.contents || []).length} it.</button>`
            : '';

        let weightMeta = '';
        if (showWeight) {
            if (isContainer) {
                const cInfo = getContainerWeightInfo(item);
                const capTxt = cInfo.capacity > 0 ? `/${fmtWeight(cInfo.capacity)} lb.` : ' lb.';
                weightMeta = cInfo.isExtradimensional
                    ? ` • ${fmtWeight(cInfo.selfWeight)} lb. fixo (Interno: ${fmtWeight(cInfo.contentsWeight)}${capTxt})`
                    : ` • ${fmtWeight(cInfo.carriedContribution)} lb. (Dentro: ${fmtWeight(cInfo.contentsWeight)}${capTxt})`;
            } else {
                const totalW = getItemUnitWeight(item) * qty;
                weightMeta = ` • ${fmtWeight(totalW)} lb.`;
            }
        }

        row.innerHTML = `
            <span class="inv-drag-handle" title="Arraste para reordenar ou soltar dentro de uma mochila">⋮⋮</span>
            ${consumable
                ? `<button class="btn-equip btn-consume" title="Usar 1 unidade">USAR</button>`
                : `<button class="btn-equip ${item.equipped ? 'active' : ''}">${item.equipped ? 'EQUIPADO' : 'EQUIPAR'}</button>`}
            <div class="inv-info">
                <div class="inv-name">${escapeHtml(item.name)} <span class="tag-source">${escapeHtml(item.source || 'PHB')}</span>${sintoniaBtn}</div>
                <div class="inv-meta">${escapeHtml(info)}${item.magicBonus ? ` • +${item.magicBonus} Mágico` : ''}${escapeHtml(weightMeta)}</div>
            </div>
            <div class="inv-qty-ctrl" title="Quantidade">
                <button type="button" class="res-step-btn" data-qty="-1">−</button>
                <span>${qty}</span>
                <button type="button" class="res-step-btn" data-qty="1">+</button>
            </div>
            ${containerBtn}
            ${isVersatile ? `<button class="btn-equip ${item.useTwoHands ? 'active' : ''}" data-role="versatile-toggle">${item.useTwoHands ? '2 MÃOS' : '1 MÃO'}</button>` : ''}
            ${item.extraDamage ? `<button class="btn-equip" data-role="roll-extra">DANO EXTRA</button>` : ''}
            <button class="btn-equip" data-role="edit-item">EDITAR</button>
            <button class="btn-del" title="Remover item">×</button>
        `;

        const chargesBar = buildItemChargesBar(item, null);
        if (chargesBar) row.querySelector('.inv-info').appendChild(chargesBar);

        row.querySelectorAll('[data-qty]').forEach(btn => btn.addEventListener('click', () => {
            const next = qty + parseInt(btn.dataset.qty, 10);
            if (next <= 0) {
                if (confirm(`Remover "${item.name}" do inventário?`)) c.inventory.splice(idx, 1);
                else return;
            } else item.qty = next;
            updateAndSave();
        }));

        if (consumable) {
            row.querySelector('.btn-consume').addEventListener('click', () => {
                const formula = extractDiceFormula(item.summary);
                if (formula) rollDice(item.name, formula);
                else showToast(`🧪 <strong>${item.name}</strong> utilizado.`, 3000);
                if (qty > 1) item.qty = qty - 1;
                else c.inventory.splice(idx, 1);
                updateAndSave();
            });
        } else {
            row.querySelector('.btn-equip').addEventListener('click', () => {
                const novoEstado = !item.equipped;
                if (novoEstado && (item.type === 'armor' || item.type === 'shield')) {
                    c.inventory.forEach(i => { if (i.type === item.type) i.equipped = false; });
                }
                item.equipped = novoEstado;
                if (novoEstado && item.type === 'armor' && hasActiveEffect(c, 'mage_armor')) {
                    removeActiveEffect(c, 'mage_armor');
                    showToast('🛡️ Armadura Arcana encerrada ao equipar armadura.', 2800);
                }
                updateAndSave();
            });
        }

        row.querySelector('[data-role="toggle-container"]')?.addEventListener('click', () => {
            if (expandedContainerIds.has(item.instanceId)) expandedContainerIds.delete(item.instanceId);
            else expandedContainerIds.add(item.instanceId);
            renderInventory(c);
        });
        row.querySelector('[data-role="versatile-toggle"]')?.addEventListener('click', () => { item.useTwoHands = !item.useTwoHands; updateAndSave(); });
        row.querySelector('[data-role="roll-extra"]')?.addEventListener('click', () => rollDice(item.extraDamageType ? `${item.name} (${item.extraDamageType})` : `${item.name} (Extra)`, item.extraDamage));
        row.querySelector('[data-role="edit-item"]')?.addEventListener('click', () => openEditInventoryItem(idx, null));
        row.querySelector('.btn-sintonia')?.addEventListener('click', () => {
            const totalSint = getAllInventoryEntries(c).filter(e => e.item.attuned).length;
            if (!item.attuned && totalSint >= attuneLimit) {
                showToast(`<strong>Limite de sintonia atingido (${totalSint}/${attuneLimit})!</strong>`, 3000);
                return;
            }
            item.attuned = !item.attuned;
            if (item.attuned && !attCheck.eligible) {
                showToast(`⚠️ <strong>Requisito não cumprido (${escapeHtml(attCheck.reqText)})</strong> — sintonizado com permissão do Mestre.`, 4200);
            } else if (item.attuned && attCheck.isNarrativeOnly) {
                showToast(`ℹ️ Lembrete de sintonia: <strong>${escapeHtml(attCheck.reqText)}</strong>.`, 3400);
            }
            updateAndSave();
        });
        row.querySelector('.btn-del').addEventListener('click', () => {
            if (editingInvIndex !== null) { resetHomebrewForm(); document.getElementById('homebrew-form')?.classList.add('hidden'); }
            c.inventory.splice(idx, 1);
            updateAndSave();
        });

        row.draggable = true;
        row.addEventListener('dragstart', (e) => {
            if (e.target.closest('button, input, select')) { e.preventDefault(); return; }
            draggedInvData = { source: 'main', idx, isContainer };
            row.classList.add('is-dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(idx));
        });
        row.addEventListener('dragend', () => {
            draggedInvData = null;
            document.querySelectorAll('.is-dragging, .is-drop-before, .is-drop-after, .is-drop-into').forEach(el =>
                el.classList.remove('is-dragging', 'is-drop-before', 'is-drop-after', 'is-drop-into')
            );
        });
        row.addEventListener('dragover', (e) => {
            if (!draggedInvData) return;
            e.preventDefault();
            const rect = row.getBoundingClientRect();
            const ratio = (e.clientY - rect.top) / Math.max(1, rect.height);
            row.classList.remove('is-drop-before', 'is-drop-after', 'is-drop-into');
            if (isContainer && !draggedInvData.isContainer && ratio > 0.25 && ratio < 0.75) {
                row.classList.add('is-drop-into');
            } else if (ratio < 0.5) {
                row.classList.add('is-drop-before');
            } else {
                row.classList.add('is-drop-after');
            }
        });
        row.addEventListener('dragleave', () => row.classList.remove('is-drop-before', 'is-drop-after', 'is-drop-into'));
        row.addEventListener('drop', (e) => {
            if (!draggedInvData) return;
            e.preventDefault();
            const isInto = row.classList.contains('is-drop-into');
            const isAfter = row.classList.contains('is-drop-after');
            row.classList.remove('is-drop-before', 'is-drop-after', 'is-drop-into');
            const target = isInto ? { kind: 'into', idx } : { kind: 'main', idx, after: isAfter };
            if (moveDraggedInventoryItem(c, draggedInvData, target)) updateAndSave();
            draggedInvData = null;
        });

        cardWrap.appendChild(row);

        // Conteúdo interno do Contêiner (Pacote / Mochila)
        if (isContainer && isExpanded) {
            const body = document.createElement('div');
            body.className = 'inv-container-body';
            const contents = Array.isArray(item.contents) ? item.contents : [];
            if (contents.length === 0) {
                body.innerHTML = `<span class="label-xs" style="opacity:0.6;">Contêiner vazio.</span>`;
            } else {
                contents.forEach((sub, subIdx) => {
                    const subCons = isConsumableItem(sub);
                    const subQty = Math.max(1, parseInt(sub.qty, 10) || 1);
                    const subWeightTxt = showWeight ? `${sub.summary ? ' • ' : ''}${fmtWeight(getItemUnitWeight(sub) * subQty)} lb.` : '';
                    const subRow = document.createElement('div');
                    subRow.className = 'inv-sub-item';
                    subRow.innerHTML = `
                        <span class="inv-drag-handle" title="Arraste para reordenar ou tirar do contêiner">⋮⋮</span>
                        ${subCons ? `<button type="button" class="btn-equip btn-consume" style="min-width:52px;padding:3px 6px;">USAR</button>` : `<span class="inv-sub-bullet">•</span>`}
                        <div class="inv-info">
                            <div class="inv-name">${escapeHtml(sub.name)}</div>
                            <div class="inv-meta">${escapeHtml(sub.summary || '')}${escapeHtml(subWeightTxt)}</div>
                        </div>
                        <div class="inv-qty-ctrl">
                            <button type="button" class="res-step-btn" data-sq="-1">−</button>
                            <span>${subQty}</span>
                            <button type="button" class="res-step-btn" data-sq="1">+</button>
                        </div>
                        <button type="button" class="btn-equip" data-role="sub-out" title="Tirar para a mochila principal">↗</button>
                        <button type="button" class="btn-equip" data-role="sub-edit">✎</button>
                        <button type="button" class="btn-del" data-role="sub-del" title="Remover">×</button>
                    `;
                    const subCharges = buildItemChargesBar(sub, item.instanceId);
                    if (subCharges) subRow.querySelector('.inv-info').appendChild(subCharges);

                    subRow.querySelectorAll('[data-sq]').forEach(b => b.addEventListener('click', () => {
                        const nxt = subQty + parseInt(b.dataset.sq, 10);
                        if (nxt <= 0) contents.splice(subIdx, 1);
                        else sub.qty = nxt;
                        updateAndSave();
                    }));
                    subRow.querySelector('.btn-consume')?.addEventListener('click', () => {
                        const f = extractDiceFormula(sub.summary);
                        if (f) rollDice(sub.name, f);
                        else showToast(`🧪 <strong>${sub.name}</strong> utilizado.`, 2800);
                        if (subQty > 1) sub.qty = subQty - 1;
                        else contents.splice(subIdx, 1);
                        updateAndSave();
                    });
                    subRow.querySelector('[data-role="sub-out"]').addEventListener('click', () => {
                        const [moved] = contents.splice(subIdx, 1);
                        if (moved) c.inventory.push(moved);
                        updateAndSave();
                    });
                    subRow.querySelector('[data-role="sub-edit"]').addEventListener('click', () => openEditInventoryItem(idx, subIdx));
                    subRow.querySelector('[data-role="sub-del"]').addEventListener('click', () => { contents.splice(subIdx, 1); updateAndSave(); });

                    subRow.draggable = true;
                    subRow.addEventListener('dragstart', (e) => {
                        if (e.target.closest('button, input, select')) { e.preventDefault(); return; }
                        e.stopPropagation();
                        draggedInvData = { source: 'sub', idx, subIdx, isContainer: false };
                        subRow.classList.add('is-dragging');
                        e.dataTransfer.effectAllowed = 'move';
                        e.dataTransfer.setData('text/plain', `${idx}:${subIdx}`);
                    });
                    subRow.addEventListener('dragend', () => {
                        draggedInvData = null;
                        document.querySelectorAll('.is-dragging, .is-drop-before, .is-drop-after, .is-drop-into').forEach(el =>
                            el.classList.remove('is-dragging', 'is-drop-before', 'is-drop-after', 'is-drop-into')
                        );
                    });
                    subRow.addEventListener('dragover', (e) => {
                        if (!draggedInvData || draggedInvData.isContainer) return;
                        e.preventDefault();
                        e.stopPropagation();
                        const rect = subRow.getBoundingClientRect();
                        const isAfter = (e.clientY - rect.top) > rect.height / 2;
                        subRow.classList.toggle('is-drop-before', !isAfter);
                        subRow.classList.toggle('is-drop-after', isAfter);
                    });
                    subRow.addEventListener('dragleave', () => subRow.classList.remove('is-drop-before', 'is-drop-after'));
                    subRow.addEventListener('drop', (e) => {
                        if (!draggedInvData || draggedInvData.isContainer) return;
                        e.preventDefault();
                        e.stopPropagation();
                        const isAfter = subRow.classList.contains('is-drop-after');
                        subRow.classList.remove('is-drop-before', 'is-drop-after');
                        if (moveDraggedInventoryItem(c, draggedInvData, { kind: 'sub', idx, subIdx, after: isAfter })) updateAndSave();
                        draggedInvData = null;
                    });

                    body.appendChild(subRow);
                });
            }
            body.addEventListener('dragover', (e) => {
                if (!draggedInvData || draggedInvData.isContainer) return;
                if (e.target.closest('.inv-sub-item')) return;
                e.preventDefault();
                body.classList.add('is-drop-into');
            });
            body.addEventListener('dragleave', () => body.classList.remove('is-drop-into'));
            body.addEventListener('drop', (e) => {
                if (!draggedInvData || draggedInvData.isContainer) return;
                if (e.target.closest('.inv-sub-item')) return;
                e.preventDefault();
                body.classList.remove('is-drop-into');
                if (moveDraggedInventoryItem(c, draggedInvData, { kind: 'into', idx })) updateAndSave();
                draggedInvData = null;
            });
            cardWrap.appendChild(body);
        }

        list.appendChild(cardWrap);
    });
}
function bindAccordionToggle(btnId, bodyId, chevronSelector = '.manage-chevron') {
    const btn = document.getElementById(btnId);
    const body = document.getElementById(bodyId);
    if (!btn || !body) return;
    btn.addEventListener('click', () => {
        const willBeHidden = !body.classList.contains('hidden');
        body.classList.toggle('hidden', willBeHidden);
        const chev = btn.querySelector(chevronSelector);
        if (chev) chev.textContent = willBeHidden ? '▼' : '▲';
    });
}

function renderXpHeaderAndDrawer(c) {
    const prog = getXpProgress(c);
    const curLvlEl = document.getElementById('header-xp-lvl-cur');
    const nextLvlEl = document.getElementById('header-xp-lvl-next');
    const headerFillEl = document.getElementById('header-xp-fill');
    const headerTextEl = document.getElementById('header-xp-text');

    if (curLvlEl) curLvlEl.textContent = `NVL ${prog.level}`;
    if (nextLvlEl) nextLvlEl.textContent = prog.isMaxLevel ? 'MÁX' : `NVL ${prog.nextLevel}`;
    if (headerFillEl) headerFillEl.style.width = `${prog.percent}%`;
    if (headerTextEl) headerTextEl.textContent = prog.isMaxLevel ? `${prog.xp.toLocaleString('pt-BR')} XP (NÍVEL MÁXIMO)` : `${prog.xp.toLocaleString('pt-BR')} / ${prog.nextThreshold.toLocaleString('pt-BR')} XP`;

    const luBtn = document.getElementById('btn-open-levelup');
    if (luBtn) luBtn.classList.toggle('hidden', !prog.canLevelUp);

    const lvlLabel = document.getElementById('xp-level-label');
    if (lvlLabel) lvlLabel.textContent = prog.isMaxLevel ? 'NÍVEL 20 (MÁXIMO)' : `NÍVEL ${prog.level} → ${prog.nextLevel}`;
    const ratioLabel = document.getElementById('xp-ratio-label');
    if (ratioLabel) ratioLabel.textContent = prog.isMaxLevel ? `${prog.xp.toLocaleString('pt-BR')} XP` : `${prog.xp.toLocaleString('pt-BR')} / ${prog.nextThreshold.toLocaleString('pt-BR')} XP`;
    const fillEl = document.getElementById('xp-progress-fill');
    if (fillEl) fillEl.style.width = `${prog.percent}%`;

    const remEl = document.getElementById('xp-remaining-text');
    if (remEl) {
        if (prog.isMaxLevel) remEl.textContent = 'Nível máximo (20) alcançado!';
        else if (prog.canLevelUp) remEl.textContent = `XP suficiente! Você já pode subir para o nível ${prog.nextLevel}.`;
        else remEl.textContent = `Faltam ${prog.remaining.toLocaleString('pt-BR')} XP para o nível ${prog.nextLevel}.`;
    }

    const tableList = document.getElementById('xp-table-list');
    if (tableList) {
        tableList.innerHTML = XP_TABLE.map((reqXp, idx) => {
            const lvl = idx + 1;
            const cls = lvl === prog.level ? 'is-current' : (lvl < prog.level ? 'is-reached' : '');
            return `<div class="xp-table-row ${cls}"><span>Nível ${lvl}</span><span>${reqXp.toLocaleString('pt-BR')} XP</span></div>`;
        }).join('');
    }

    const triggerBtn = document.getElementById('btn-xp-trigger-levelup');
    if (triggerBtn) {
        triggerBtn.disabled = prog.isMaxLevel;
        triggerBtn.textContent = prog.isMaxLevel
            ? 'NÍVEL MÁXIMO (20)'
            : (prog.canLevelUp ? `★ SUBIR PARA O NÍVEL ${prog.nextLevel}` : `★ SUBIR PARA O NÍVEL ${prog.nextLevel} (MARCO)`);
    }
}

function openLevelUpDrawer(c) {
    if (!c) return;
    if (getTotalLevel(c) >= 20) {
        showToast('<strong>Nível máximo (20)</strong> já alcançado!', 2800);
        return;
    }

    const list = ensureClassesState(c);
    const defaultClassId = list[0]?.classId || OFFICIAL_CLASSES[0]?.id || 'fighter';
    const initialPreview = getLevelUpPreview(c, OFFICIAL_CLASSES, null, defaultClassId);
    const firstUpgradable = ABILITIES.find(ab => (c.scores?.[ab.id] || 10) < 20)?.id || 'str';
    const firstFeat = OFFICIAL_FEATS[0] || null;
    const firstExtra = getFeatExtraOptions(firstFeat);

    levelUpState = {
        targetClassId: defaultClassId,
        hpMode: 'fixed',
        rolledDie: null,
        asiMode: 'asi',
        asiAb1: firstUpgradable,
        asiAb2: firstUpgradable,
        featId: firstFeat?.id || '__custom__',
        featAbility: firstFeat?.abilityIncrease?.options?.[0] || '',
        featExtra: firstExtra?.options?.[0]?.id || '',
        subclassId: initialPreview.availableSubclasses[0]?.id || '',
        selectedCantrips: [],
        fightingStyleId: initialPreview.fightingStyleOptions?.[0]?.id || '',
        expertisePicks: []
    };

    const rolledInput = document.getElementById('lu-hp-rolled-input');
    if (rolledInput) rolledInput.value = '';
    const customName = document.getElementById('lu-feat-custom-name');
    const customDesc = document.getElementById('lu-feat-custom-desc');
    if (customName) customName.value = '';
    if (customDesc) customDesc.value = '';

    closeDrawers();
    renderLevelUpDrawer(c);
    document.getElementById('levelup-drawer')?.classList.remove('hidden');
    document.getElementById('levelup-backdrop')?.classList.remove('hidden');
    const drawerBody = document.querySelector('#levelup-drawer .rest-drawer-body');
    if (drawerBody) drawerBody.scrollTop = 0;
}

function getExpertiseGrantForLevel(clsId, classNextLvl) {
    if (clsId === 'rogue' && (classNextLvl === 1 || classNextLvl === 6)) return 2;
    if (clsId === 'bard' && (classNextLvl === 3 || classNextLvl === 10)) return 2;
    return 0;
}

function renderLevelUpDrawer(c) {
    const list = ensureClassesState(c);
    const preview = getLevelUpPreview(c, OFFICIAL_CLASSES, levelUpState.subclassId, levelUpState.targetClassId);

    const headerTitle = document.getElementById('levelup-header-title');
    if (headerTitle) headerTitle.textContent = `SUBIR PARA O NÍVEL ${preview.nextLevel}`;

    // Seletor de Classe / Multiclasse
    const clsSel = document.getElementById('lu-class-select');
    const clsPill = document.getElementById('lu-class-mode-pill');
    const mcWarn = document.getElementById('lu-multiclass-warn');
    if (clsSel) {
        const ownedIds = new Set(list.map(e => e.classId));
        const ownedOpts = list.map(e => `<option value="${e.classId}" ${e.classId === levelUpState.targetClassId ? 'selected' : ''}>${e.name} (Nvl ${e.level} → ${e.level + 1})</option>`).join('');
        const newOpts = OFFICIAL_CLASSES.filter(cl => !ownedIds.has(cl.id)).map(cl => {
            const elig = checkMulticlassEligibility(c, cl.id);
            const tag = elig.ok ? '' : ' [Requisito 13+ não cumprido]';
            return `<option value="${cl.id}" ${cl.id === levelUpState.targetClassId ? 'selected' : ''}>+ Multiclasse: ${cl.name} (Nvl 1)${tag}</option>`;
        }).join('');
        clsSel.innerHTML = `<optgroup label="Suas Classes">${ownedOpts}</optgroup><optgroup label="Nova Classe (Multiclasse)">${newOpts}</optgroup>`;
        clsSel.value = levelUpState.targetClassId;
    }

    const eligCheck = checkMulticlassEligibility(c, levelUpState.targetClassId);
    if (clsPill) clsPill.textContent = preview.isNewMulticlass ? 'MULTICLASSE' : `${preview.targetClassName.toUpperCase()} NVL ${preview.classNextLvl}`;
    if (mcWarn) {
        if (preview.isNewMulticlass && !eligCheck.ok) {
            mcWarn.classList.remove('hidden');
            mcWarn.innerHTML = `⚠️ <strong>Pré-requisito 5e não cumprido:</strong> ${eligCheck.missing.join(' • ')}. (Você ainda pode confirmar se o Mestre permitir.)`;
        } else {
            mcWarn.classList.add('hidden');
            mcWarn.innerHTML = '';
        }
    }

    const summaryMeta = document.getElementById('levelup-summary-meta');
    if (summaryMeta) {
        const subName = preview.activeSubclass?.name || '';
        summaryMeta.innerHTML = [
            `<span class="spell-tag">${preview.targetClassName} Nvl ${preview.classNextLvl}${subName ? ` • ${subName}` : ''}</span>`,
            `<span class="spell-tag always">TOTAL ${preview.oldLevel} → ${preview.nextLevel}</span>`,
            `<span class="spell-tag">DV d${preview.hitDie}</span>`,
            preview.profIncreased
                ? `<span class="spell-tag upcast">PROF ${fmtMod(preview.oldProf)} → ${fmtMod(preview.newProf)}</span>`
                : `<span class="spell-tag">PROF ${fmtMod(preview.newProf)}</span>`
        ].join(' ');
    }

    const hdPill = document.getElementById('lu-hitdie-pill');
    if (hdPill) hdPill.textContent = `d${preview.hitDie}`;
    const rolledInput = document.getElementById('lu-hp-rolled-input');
    if (rolledInput) rolledInput.max = String(preview.hitDie);

    let projConScore = parseInt(c.scores?.con, 10) || 10;
    let pickedToughNow = false;
    const alreadyHadTough = (c.resources || []).some(r => ['robusto', 'tough'].includes(normSearch(r?.name)) || r?.featId === 'feat_tough');

    if (preview.grantsAsi) {
        if (levelUpState.asiMode === 'asi') {
            if (levelUpState.asiAb1 === 'con') projConScore = Math.min(20, projConScore + 1);
            if (levelUpState.asiAb2 === 'con') projConScore = Math.min(20, projConScore + 1);
        } else {
            const selFeat = OFFICIAL_FEATS.find(f => f.id === levelUpState.featId);
            if (!alreadyHadTough && (selFeat?.id === 'feat_tough' || selFeat?.bonuses?.hpPerLevel === 2)) pickedToughNow = true;
            const featOpts = selFeat?.abilityIncrease?.options || [];
            if (featOpts.length > 0) {
                if (!featOpts.includes(levelUpState.featAbility)) levelUpState.featAbility = featOpts[0];
                if (levelUpState.featAbility === 'con') projConScore = Math.min(20, projConScore + (selFeat.abilityIncrease.amount || 1));
            }
        }
    }
    if (preview.newClassFeatures.some(f => f.primalChampion)) projConScore = Math.min(24, projConScore + 4);

    const projConMod = calcMod(projConScore);
    const conRetro = (projConMod - preview.conMod) * preview.oldLevel;
    const toughRetro = pickedToughNow ? (2 * preview.nextLevel) : 0;
    const subRetro = (preview.needsSubclass && preview.activeSubclass?.hpPerLevelBonus) ? (preview.activeSubclass.hpPerLevelBonus * preview.oldLevel) : 0;

    const formatHpCalc = (dieVal, labelTag) => {
        const levelGain = Math.max(1, dieVal + projConMod) + preview.extraPerLevel;
        const totalGain = Math.max(1, levelGain + conRetro + toughRetro + subRetro);
        const parts = [`<strong>${dieVal}</strong> (${labelTag})`, `<strong>${fmtMod(projConMod)}</strong> (CON)`];
        if (preview.extraPerLevel > 0) parts.push(`<strong>+${preview.extraPerLevel}</strong> (Raça/Sub/Talento)`);
        if (conRetro > 0) parts.push(`<strong>+${conRetro}</strong> (CON retro.)`);
        if (toughRetro > 0) parts.push(`<strong>+${toughRetro}</strong> (Robusto)`);
        if (subRetro > 0) parts.push(`<strong>+${subRetro}</strong> (Sub. retro.)`);
        return `${parts.join(' + ')} = <strong style="color:#34d399;">+${totalGain} PV Máx</strong> <span style="opacity:0.75;">(${c.hpMax} → ${c.hpMax + totalGain})</span>`;
    };

    document.querySelectorAll('[data-lu-hp-mode]').forEach(btn => btn.classList.toggle('active', btn.dataset.luHpMode === levelUpState.hpMode));
    document.getElementById('lu-hp-fixed-box')?.classList.toggle('hidden', levelUpState.hpMode !== 'fixed');
    document.getElementById('lu-hp-roll-box')?.classList.toggle('hidden', levelUpState.hpMode !== 'roll');

    const fixedBox = document.getElementById('lu-hp-fixed-box');
    if (fixedBox) fixedBox.innerHTML = formatHpCalc(preview.fixedDieVal, `média d${preview.hitDie}`);
    const rollCalc = document.getElementById('lu-hp-roll-calc');
    if (rollCalc) {
        if (levelUpState.rolledDie !== null && levelUpState.rolledDie >= 1) {
            rollCalc.innerHTML = formatHpCalc(Math.max(1, Math.min(preview.hitDie, levelUpState.rolledDie)), `rolado d${preview.hitDie}`);
        } else {
            rollCalc.textContent = `Clique em "ROLAR DADO DE VIDA" (1d${preview.hitDie}) ou digite o resultado ao lado.`;
        }
    }

    // Subclasse
    const subSec = document.getElementById('lu-subclass-section');
    if (subSec) {
        subSec.classList.toggle('hidden', !preview.needsSubclass);
        const subProgEl = document.getElementById('lu-subclass-progression');
        if (preview.needsSubclass) {
            const subTitle = document.getElementById('lu-subclass-title');
            if (subTitle) subTitle.textContent = (preview.subclassLabel || 'ESCOLHER SUBCLASSE').toUpperCase();
            const subSel = document.getElementById('lu-subclass-select');
            if (subSel) {
                if (!preview.availableSubclasses.some(s => s.id === levelUpState.subclassId)) levelUpState.subclassId = preview.availableSubclasses[0]?.id || '';
                subSel.innerHTML = preview.availableSubclasses.map(s => `<option value="${s.id}">${s.name}${s.source ? ` (${s.source})` : ''}</option>`).join('');
                subSel.value = levelUpState.subclassId;
            }
            const chosenSub = preview.availableSubclasses.find(s => s.id === levelUpState.subclassId) || null;
            const subDesc = document.getElementById('lu-subclass-desc');
            if (subDesc) subDesc.textContent = chosenSub?.desc || '';
            if (subProgEl) subProgEl.innerHTML = buildSubclassProgressionHtml(chosenSub, preview.classNextLvl);
        } else if (subProgEl) subProgEl.innerHTML = '';
    }

    // Estilo de Luta
    const fsSec = document.getElementById('lu-fighting-style-section');
    if (fsSec) {
        fsSec.classList.toggle('hidden', !preview.needsFightingStyle);
        if (preview.needsFightingStyle) {
            if (!preview.fightingStyleOptions.some(opt => opt.id === levelUpState.fightingStyleId)) levelUpState.fightingStyleId = preview.fightingStyleOptions[0]?.id || '';
            const chosenFs = preview.fightingStyleOptions.find(opt => opt.id === levelUpState.fightingStyleId) || preview.fightingStyleOptions[0];
            fsSec.innerHTML = `
                <div class="rest-section-title"><span>${escapeHtml(preview.fightingStyleLabel.toUpperCase())}</span><span class="rest-counter-pill">ESCOLHA</span></div>
                <select class="wiz-select" id="lu-fighting-style-select">
                    ${preview.fightingStyleOptions.map(opt => `<option value="${opt.id}" ${opt.id === levelUpState.fightingStyleId ? 'selected' : ''}>${escapeHtml(opt.name)} (${escapeHtml(opt.source)})</option>`).join('')}
                </select>
                ${chosenFs ? `<span class="rest-drawer-desc">${escapeHtml(chosenFs.desc)}</span>` : ''}
            `;
            fsSec.querySelector('#lu-fighting-style-select')?.addEventListener('change', (e) => { levelUpState.fightingStyleId = e.target.value; renderLevelUpDrawer(c); });
        } else {
            levelUpState.fightingStyleId = '';
            fsSec.innerHTML = '';
        }
    }

    // Especialização guiada (Ladino / Bardo)
    const expSec = document.getElementById('lu-expertise-section');
    const expCount = getExpertiseGrantForLevel(preview.targetClassId, preview.classNextLvl);
    if (expSec) {
        const eligibleSkills = SKILLS.filter(sk => (c.skillProfs?.[sk.id] || 0) === 1);
        const showExp = expCount > 0 && eligibleSkills.length > 0;
        expSec.classList.toggle('hidden', !showExp);
        if (showExp) {
            levelUpState.expertisePicks = levelUpState.expertisePicks.filter(id => eligibleSkills.some(s => s.id === id)).slice(0, expCount);
            expSec.innerHTML = `
                <div class="rest-section-title"><span>ESPECIALIZAÇÃO (DOBRO DE PROFICIÊNCIA)</span><span class="rest-counter-pill">${levelUpState.expertisePicks.length}/${expCount}</span></div>
                <div class="lu-expertise-grid">
                    ${eligibleSkills.map(sk => {
                        const checked = levelUpState.expertisePicks.includes(sk.id);
                        return `<label class="lu-exp-item ${checked ? 'is-checked' : ''}"><input type="checkbox" value="${sk.id}" ${checked ? 'checked' : ''}><span>${sk.name}</span></label>`;
                    }).join('')}
                </div>
            `;
            expSec.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                cb.addEventListener('change', (e) => {
                    const id = e.target.value;
                    if (e.target.checked) {
                        if (levelUpState.expertisePicks.length < expCount) levelUpState.expertisePicks.push(id);
                    } else {
                        levelUpState.expertisePicks = levelUpState.expertisePicks.filter(x => x !== id);
                    }
                    renderLevelUpDrawer(c);
                });
            });
        } else {
            levelUpState.expertisePicks = [];
            expSec.innerHTML = '';
        }
    }

    // ASI / Talento
    const asiSec = document.getElementById('lu-asi-section');
    if (asiSec) {
        asiSec.classList.toggle('hidden', !preview.grantsAsi);
        if (preview.grantsAsi) {
            document.querySelectorAll('[data-lu-asi-mode]').forEach(btn => btn.classList.toggle('active', btn.dataset.luAsiMode === levelUpState.asiMode));
            document.getElementById('lu-asi-picks')?.classList.toggle('hidden', levelUpState.asiMode !== 'asi');
            document.getElementById('lu-asi-preview')?.classList.toggle('hidden', levelUpState.asiMode !== 'asi');
            document.getElementById('lu-feat-picks')?.classList.toggle('hidden', levelUpState.asiMode !== 'feat');

            const ab1El = document.getElementById('lu-asi-ab1');
            const ab2El = document.getElementById('lu-asi-ab2');
            const abOptionsHtml = ABILITIES.map(ab => `<option value="${ab.id}">${ab.name} (${parseInt(c.scores?.[ab.id], 10) || 10})</option>`).join('');
            if (ab1El) { ab1El.innerHTML = abOptionsHtml; ab1El.value = levelUpState.asiAb1; }
            if (ab2El) { ab2El.innerHTML = abOptionsHtml; ab2El.value = levelUpState.asiAb2; }

            const asiPrevEl = document.getElementById('lu-asi-preview');
            if (asiPrevEl) {
                const counts = {};
                [levelUpState.asiAb1, levelUpState.asiAb2].forEach(id => { if (id) counts[id] = (counts[id] || 0) + 1; });
                asiPrevEl.innerHTML = Object.entries(counts).map(([id, add]) => {
                    const ab = ABILITIES.find(a => a.id === id);
                    const cur = parseInt(c.scores?.[id], 10) || 10;
                    const next = Math.min(20, cur + add);
                    return `<strong>${ab?.short || id.toUpperCase()}</strong>: ${cur} → ${next} (${fmtMod(calcMod(next))})`;
                }).join(' • ');
            }

            const featSel = document.getElementById('lu-feat-select');
            if (featSel) {
                const opts = OFFICIAL_FEATS.map(f => `<option value="${f.id}">${f.name}${f.source ? ` (${f.source})` : ''}${f.abilityIncrease ? ' • +1' : ''}</option>`);
                opts.push(`<option value="__custom__">+ Talento Personalizado (Homebrew)</option>`);
                featSel.innerHTML = opts.join('');
                if (!levelUpState.featId || (!OFFICIAL_FEATS.some(f => f.id === levelUpState.featId) && levelUpState.featId !== '__custom__')) levelUpState.featId = OFFICIAL_FEATS[0]?.id || '__custom__';
                featSel.value = levelUpState.featId;
            }

            const isCustomFeat = levelUpState.featId === '__custom__';
            const selectedFeat = !isCustomFeat ? OFFICIAL_FEATS.find(item => item.id === levelUpState.featId) : null;

            const featAbWrap = document.getElementById('lu-feat-ability-wrap');
            const featAbSel = document.getElementById('lu-feat-ability-select');
            const featAbOpts = selectedFeat?.abilityIncrease?.options || [];
            if (featAbWrap && featAbSel) {
                if (featAbOpts.length > 0) {
                    if (!featAbOpts.includes(levelUpState.featAbility)) levelUpState.featAbility = featAbOpts[0];
                    const amt = selectedFeat.abilityIncrease.amount || 1;
                    featAbSel.innerHTML = featAbOpts.map(abId => {
                        const ab = ABILITIES.find(a => a.id === abId);
                        const cur = parseInt(c.scores?.[abId], 10) || 10;
                        return `<option value="${abId}">${ab?.name || abId.toUpperCase()} (${cur} → ${Math.min(20, cur + amt)})</option>`;
                    }).join('');
                    featAbSel.value = levelUpState.featAbility;
                    featAbWrap.classList.remove('hidden');
                } else { featAbWrap.classList.add('hidden'); featAbSel.innerHTML = ''; }
            }

            const featExtraWrap = document.getElementById('lu-feat-extra-wrap');
            const featExtraLabel = document.getElementById('lu-feat-extra-label');
            const featExtraSel = document.getElementById('lu-feat-extra-select');
            const extraCfg = getFeatExtraOptions(selectedFeat);
            if (featExtraWrap && featExtraSel) {
                if (extraCfg) {
                    if (!extraCfg.options.some(o => o.id === levelUpState.featExtra)) levelUpState.featExtra = extraCfg.options[0]?.id || '';
                    if (featExtraLabel) featExtraLabel.textContent = extraCfg.label.toUpperCase();
                    featExtraSel.innerHTML = extraCfg.options.map(o => `<option value="${o.id}">${o.label}</option>`).join('');
                    featExtraSel.value = levelUpState.featExtra;
                    featExtraWrap.classList.remove('hidden');
                } else { featExtraWrap.classList.add('hidden'); featExtraSel.innerHTML = ''; }
            }

            document.getElementById('lu-feat-custom-wrap')?.classList.toggle('hidden', !isCustomFeat);
            const featDescEl = document.getElementById('lu-feat-desc');
            if (featDescEl) featDescEl.textContent = isCustomFeat ? 'Preencha o nome e resumo do talento abaixo.' : (selectedFeat?.desc || '');
        }
    }

    // Novos truques
    const cantripSec = document.getElementById('lu-cantrips-section');
    const cantripPill = document.getElementById('lu-cantrips-pill');
    const cantripPicks = document.getElementById('lu-cantrips-picks');
    if (cantripSec && cantripPicks) {
        const showCantrips = preview.newCantripsCount > 0 && Boolean(preview.cantripSpellListId);
        cantripSec.classList.toggle('hidden', !showCantrips);
        if (showCantrips) {
            const { sc } = ensureSpellcastingState(c);
            const ownedIds = new Set([
                ...sc.spells.map(sp => sp.id),
                ...(preview.newSubclassSpells || [])
            ]);
            const eligibleCantrips = OFFICIAL_SPELLS.filter(sp => sp.level === 0 && !ownedIds.has(sp.id) && (SPELL_CLASS_MAP[sp.id] || []).includes(preview.cantripSpellListId))
                .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'pt-BR'));

            const validIds = new Set(eligibleCantrips.map(sp => sp.id));
            levelUpState.selectedCantrips = Array.from(new Set((levelUpState.selectedCantrips || []).filter(id => validIds.has(id)))).slice(0, preview.newCantripsCount);
            while (levelUpState.selectedCantrips.length < preview.newCantripsCount) {
                const nextPick = eligibleCantrips.find(sp => !levelUpState.selectedCantrips.includes(sp.id));
                if (!nextPick) break;
                levelUpState.selectedCantrips.push(nextPick.id);
            }
            if (cantripPill) cantripPill.textContent = `+${preview.newCantripsCount}`;

            cantripPicks.innerHTML = Array.from({ length: preview.newCantripsCount }, (_, idx) => {
                const selectedId = levelUpState.selectedCantrips[idx] || '';
                return `
                    <div class="wiz-field">
                        <label class="label-xs">NOVO TRUQUE #${idx + 1}</label>
                        <select class="wiz-select lu-cantrip-select" data-lu-cantrip-idx="${idx}">
                            ${eligibleCantrips.map(sp => `<option value="${sp.id}" ${sp.id === selectedId ? 'selected' : ''}>${sp.name}${sp.effect ? ` (${sp.effect})` : ''}</option>`).join('')}
                        </select>
                    </div>
                `;
            }).join('');

            cantripPicks.querySelectorAll('.lu-cantrip-select').forEach(sel => {
                sel.addEventListener('change', (e) => {
                    const idx = parseInt(e.target.dataset.luCantripIdx, 10);
                    const chosenId = e.target.value;
                    const conflictIdx = levelUpState.selectedCantrips.findIndex((id, i) => i !== idx && id === chosenId);
                    if (conflictIdx !== -1) levelUpState.selectedCantrips[conflictIdx] = levelUpState.selectedCantrips[idx];
                    levelUpState.selectedCantrips[idx] = chosenId;
                    renderLevelUpDrawer(c);
                });
            });
        } else { levelUpState.selectedCantrips = []; cantripPicks.innerHTML = ''; }
    }

    // Resumo das novidades
    const gainsList = document.getElementById('lu-gains-list');
    if (gainsList) {
        const items = [`<div class="lu-gain-item"><strong>Dado de Vida:</strong> +1d${preview.hitDie} (${preview.targetClassName})</div>`];
        if (preview.isNewMulticlass) {
            const mcP = [...(preview.multiclassProfs?.armor || []), ...(preview.multiclassProfs?.weapons || [])].map(formatProfTag);
            if (mcP.length) items.push(`<div class="lu-gain-item"><strong>Proficiências de Multiclasse:</strong> ${mcP.join(', ')}</div>`);
        }
        if (preview.profIncreased) items.push(`<div class="lu-gain-item"><strong>Bônus de Proficiência:</strong> ${fmtMod(preview.oldProf)} → <strong>${fmtMod(preview.newProf)}</strong></div>`);
        if (preview.extraAttackNote) items.push(`<div class="lu-gain-item"><strong>Combate:</strong> ${preview.extraAttackNote}</div>`);
        if (preview.slotChanges.length > 0) items.push(`<div class="lu-gain-item"><strong>Espaços de Magia:</strong> ${preview.slotChanges.map(s => `${s.circle}º: ${s.from} → <strong>${s.to}</strong>`).join(' • ')}</div>`);
        preview.newClassFeatures.forEach(feat => items.push(`<div class="lu-gain-item"><strong>${feat.name}:</strong> ${feat.desc || ''}</div>`));
        const subTag = preview.activeSubclass?.name ? ` (${preview.activeSubclass.name})` : '';
        preview.newSubclassFeatures.forEach(feat => items.push(`<div class="lu-gain-item"><strong>${feat.name}${subTag}:</strong> ${feat.desc || ''}</div>`));
        gainsList.innerHTML = items.join('');
    }

    const confirmBtn = document.getElementById('btn-confirm-levelup');
    if (confirmBtn) {
        const hasMore = preview.nextLevel < 20 && (parseInt(c.xp, 10) || 0) >= XP_TABLE[preview.nextLevel];
        confirmBtn.textContent = hasMore
            ? `★ CONFIRMAR NVL ${preview.nextLevel} → PRÓXIMO (NVL ${preview.nextLevel + 1})`
            : `★ CONFIRMAR LEVEL UP (NVL ${preview.nextLevel})`;
    }
}

function bindEvents() {
    populateFeatCompendiumBar('');

    const importCharInput = document.getElementById('import-char-file');
    document.getElementById('btn-import-char')?.addEventListener('click', () => {
        if (importCharInput) importCharInput.value = '';
        importCharInput?.click();
    });

    importCharInput?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const parsed = JSON.parse(String(ev.target?.result || ''));
                const targetData = parsed && typeof parsed === 'object' && parsed.character ? parsed.character : parsed;
                const imported = importCharacterData(targetData);
                if (!imported || imported.length === 0) { showToast('<strong>JSON inválido.</strong>', 3500); return; }
                renderLobby();
                showToast(`📥 ${imported.length === 1 ? `Ficha <strong>${imported[0].name}</strong>` : `<strong>${imported.length}</strong> fichas`} importada(s)!`, 3200);
            } catch { showToast('<strong>Erro ao ler JSON.</strong>', 3500); }
        };
        reader.readAsText(file);
    });

    document.getElementById('btn-new-char').addEventListener('click', () => {
        const novo = createBlankCharacter('Novo Personagem');
        saveCharacter(novo);
        openCharacter(novo.id);
        const nameInput = document.getElementById('char-name');
        if (nameInput) { nameInput.focus(); nameInput.select(); }
    });

    initWizard({ onFinish: (char) => openCharacter(char.id), onCancel: () => showLobby() });
    document.getElementById('btn-open-wizard')?.addEventListener('click', () => openWizard());
    document.getElementById('btn-back-lobby').addEventListener('click', showLobby);

    const bindField = (id, key, isNum = false) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('change', (e) => {
            if (!currentChar) return;
            currentChar[key] = isNum ? (parseInt(e.target.value, 10) || 0) : e.target.value;
            if (key === 'level' && Array.isArray(currentChar.classes) && currentChar.classes.length === 1) {
                currentChar.classes[0].level = Math.max(1, Math.min(20, currentChar.level));
            }
            updateAndSave();
        });
    };

    bindField('char-name', 'name');
    bindField('char-race', 'race');
    bindField('char-level', 'level', true);
    bindField('hp-current', 'hpCurrent', true);
    bindField('hp-max', 'hpMax', true);
    bindField('hp-temp', 'hpTemp', true);

    document.getElementById('char-race')?.addEventListener('input', (e) => autoSizeHeaderControl(e.target, e.target.value || 'Raça', { min: 48, max: 220, extra: 10 }));

    document.getElementById('char-speed')?.addEventListener('change', (e) => {
        if (!currentChar) return;
        const speedInfo = calculateSpeed(currentChar);
        currentChar.speed = Math.max(0, (parseInt(e.target.value, 10) || 0) - speedInfo.bonus);
        updateAndSave();
    });

    document.getElementById('char-class')?.addEventListener('change', (e) => {
        if (!currentChar) return;
        const nextClass = e.target.value;
        if (nextClass === currentChar.charClass) return;
        const matched = OFFICIAL_CLASSES.find(cl => cl.name === nextClass);
        currentChar.charClass = nextClass;
        currentChar.subclass = '';
        currentChar.subclassId = '';
        currentChar.classes = [{
            classId: matched?.id || nextClass.toLowerCase(),
            name: nextClass,
            level: getTotalLevel(currentChar),
            subclassId: '',
            subclass: '',
            hitDie: matched?.hitDie || getHitDieSize(nextClass)
        }];
        if (currentChar.spellcasting) { currentChar.spellcasting.manualAbility = false; currentChar.spellcasting.manualSlots = false; }
        updateAndSave();
        showToast(`⚔️ Classe alterada para <strong>${nextClass}</strong>.`, 2600);
    });

    document.getElementById('char-subclass')?.addEventListener('change', (e) => {
        if (!currentChar) return;
        const val = e.target.value;
        if (!val) { currentChar.subclass = ''; currentChar.subclassId = ''; if (currentChar.classes?.[0]) { currentChar.classes[0].subclass = ''; currentChar.classes[0].subclassId = ''; } updateAndSave(); return; }
        if (val.startsWith('__custom__:')) return;
        const applied = applySubclassToCharacter(currentChar, val, OFFICIAL_CLASSES, OFFICIAL_SPELLS);
        updateAndSave();
        if (applied) showToast(`★ Subclasse <strong>${applied.name}</strong> aplicada!`, 3200);
    });

    document.getElementById('btn-add-prof-armor')?.addEventListener('click', () => {
        if (!currentChar) return;
        const val = document.getElementById('prof-armor-select')?.value;
        if (val && !currentChar.proficiencies.armor.includes(val)) { currentChar.proficiencies.armor.push(val); updateAndSave(); }
    });

    document.getElementById('btn-add-prof-weapon')?.addEventListener('click', () => {
        if (!currentChar) return;
        const val = document.getElementById('prof-weapon-select')?.value;
        if (val && !currentChar.proficiencies.weapons.includes(val)) { currentChar.proficiencies.weapons.push(val); updateAndSave(); }
    });

    ['senses-extra', 'prof-lang', 'char-defenses', 'char-conditions', 'notes-spells', 'notes-inventory', 'notes-features', 'notes-general'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', (e) => { if (!currentChar) return; currentChar.texts[id] = e.target.value; saveCharacter(currentChar); });
    });

    document.getElementById('btn-inspiration').addEventListener('click', () => { if (!currentChar) return; currentChar.inspiration = !currentChar.inspiration; updateAndSave(); });

    const btnInit = document.getElementById('btn-initiative');
    btnInit.addEventListener('click', () => {
        if (!currentChar) return;
        closeRollMenu();
        rollDice(`${currentChar.name} • Iniciativa`, `1d20${fmtMod(calculateInitiative(currentChar).total)}`);
    });
    btnInit.addEventListener('contextmenu', (e) => {
        if (!currentChar) return;
        openRollMenu(e, {
            label: `${currentChar.name} • Iniciativa`,
            formula: `1d20${fmtMod(calculateInitiative(currentChar).total)}`
        });
    });

    document.getElementById('btn-heal').addEventListener('click', () => {
        if (!currentChar) return;
        const delta = parseInt(document.getElementById('hp-delta').value, 10) || 0;
        if (delta > 0) {
            const effMax = getEffectiveMaxHp(currentChar);
            currentChar.hpCurrent = Math.min(effMax, currentChar.hpCurrent + delta);
            if (currentChar.hpCurrent > 0) currentChar.deathSaves = { successes: 0, failures: 0, dead: false, instantDeath: false };
            document.getElementById('hp-delta').value = '';
            updateAndSave();
        }
    });

    document.getElementById('btn-damage').addEventListener('click', () => {
        if (!currentChar) return;
        ensureCombatState(currentChar);
        const { sc } = ensureSpellcastingState(currentChar);
        const rawDamage = parseInt(document.getElementById('hp-delta').value, 10) || 0;
        let delta = rawDamage;
        if (delta > 0) {
            if (currentChar.hpTemp > 0) { const abs = Math.min(currentChar.hpTemp, delta); currentChar.hpTemp -= abs; delta -= abs; }
            const leftover = delta - currentChar.hpCurrent;
            currentChar.hpCurrent = Math.max(0, currentChar.hpCurrent - delta);
            if (leftover >= getEffectiveMaxHp(currentChar) && currentChar.hpMax > 0) {
                currentChar.deathSaves = { successes: 0, failures: 3, dead: true, instantDeath: true };
            }
            document.getElementById('hp-delta').value = '';

            if (sc.concentration && sc.concentration.spellName) {
                if (currentChar.hpCurrent <= 0) {
                    sc.concentration = null;
                    updateAndSave();
                    showToast('◆ Concentração encerrada (0 PV).', 3200);
                } else {
                    const concInfo = getConcentrationSaveInfo(currentChar, rawDamage);
                    const extraTxt = concInfo.reasons.length ? ` • ${concInfo.reasons.join(', ')}` : '';
                    updateAndSave();
                    rollDice(
                        `Concentração (${sc.concentration.spellName} • CD ${concInfo.dc}${extraTxt})`,
                        `1d20${fmtMod(concInfo.mod)}`,
                        concInfo.mode,
                        { isConcentrationSave: true, dc: concInfo.dc, spellName: sc.concentration.spellName }
                    );
                }
            } else {
                updateAndSave();
            }
        }
    });

    document.getElementById('btn-long-rest').addEventListener('click', () => {
        if (!currentChar) return;
        const { pools } = ensureCombatState(currentChar);
        const { sc } = ensureSpellcastingState(currentChar);
        let toRecover = Math.max(1, Math.floor(getTotalLevel(currentChar) / 2));
        // Recupera dos maiores Dados de Vida para os menores
        [...pools].sort((a, b) => b.die - a.die).forEach(p => {
            if (toRecover <= 0) return;
            const missing = p.max - p.current;
            const add = Math.min(missing, toRecover);
            p.current += add;
            toRecover -= add;
        });

        let exhMsg = '';
        if ((currentChar.exhaustion || 0) > 0 && currentChar.exhaustion < 6) {
            currentChar.exhaustion -= 1;
            exhMsg = ` Exaustão reduzida para ${currentChar.exhaustion}.`;
        }
        currentChar.hpCurrent = getEffectiveMaxHp(currentChar);
        currentChar.hpTemp = 0;
        currentChar.deathSaves = { successes: 0, failures: 0, dead: false, instantDeath: false };
        sc.concentration = null;
        sc.pactUsed = 0;
        currentChar.activeEffects = [];
        (currentChar.resources || []).forEach(res => { if (res.recovery === 'short' || res.recovery === 'long') res.current = res.max; });
        getAllInventoryEntries(currentChar).forEach(({ item }) => {
            if (item.chargesMax > 0 && (item.chargesRecovery === 'short' || item.chargesRecovery === 'long')) {
                item.chargesCurrent = item.chargesMax;
            }
        });
        for (let lvl = 1; lvl <= MAX_SPELL_LEVEL; lvl++) { if (sc.slots[lvl]) sc.slots[lvl].used = 0; }
        resetShortRestSpellRecovery(currentChar);
        shortRestRecoveryPicks = {};
        pendingSpellSyncReason = 'Descanso Longo';
        updateAndSave();
        showToast(`🌙 <strong>Descanso Longo concluído!</strong> PV, recursos e espaços restaurados.${exhMsg}`, 3200);
    });

    document.getElementById('btn-short-rest')?.addEventListener('click', () => {
        if (!currentChar) return;
        ensureCombatState(currentChar);
        shortRestRecoveryPicks = {};
        closeDrawers();
        document.getElementById('short-rest-panel')?.classList.remove('hidden');
        document.getElementById('short-rest-backdrop')?.classList.remove('hidden');
        renderDeathAndHitDice(currentChar);
    });

    document.getElementById('hd-pools-select')?.addEventListener('change', (e) => {
        selectedShortRestDie = parseInt(e.target.value, 10) || null;
        shortRestSpendQty = 1;
        if (currentChar) renderDeathAndHitDice(currentChar);
    });

    document.getElementById('btn-close-short-rest')?.addEventListener('click', closeDrawers);
    document.getElementById('short-rest-backdrop')?.addEventListener('click', closeDrawers);

    const openConditionsDrawer = () => {
        if (!currentChar) return;
        closeDrawers();
        renderConditionsDrawer(currentChar);
        document.getElementById('conditions-drawer')?.classList.remove('hidden');
        document.getElementById('conditions-backdrop')?.classList.remove('hidden');
    };
    document.getElementById('btn-open-conditions')?.addEventListener('click', openConditionsDrawer);
    document.getElementById('btn-close-conditions')?.addEventListener('click', closeDrawers);
    document.getElementById('conditions-backdrop')?.addEventListener('click', closeDrawers);
    document.getElementById('btn-clear-conditions')?.addEventListener('click', () => {
        if (!currentChar) return;
        currentChar.conditions = [];
        currentChar.exhaustion = 0;
        updateAndSave();
    });

    const openCurrencyDrawer = () => {
        if (!currentChar) return;
        closeDrawers();
        renderCurrencyDrawer(currentChar);
        document.getElementById('currency-drawer')?.classList.remove('hidden');
        document.getElementById('currency-backdrop')?.classList.remove('hidden');
    };
    document.getElementById('btn-open-currency')?.addEventListener('click', openCurrencyDrawer);
    document.getElementById('btn-close-currency')?.addEventListener('click', closeDrawers);
    document.getElementById('currency-backdrop')?.addEventListener('click', closeDrawers);

    ['pl', 'po', 'pp', 'pc'].forEach(k => {
        document.getElementById(`cur-direct-${k}`)?.addEventListener('change', (e) => {
            if (!currentChar) return;
            ensureCurrencyState(currentChar)[k] = Math.max(0, Math.floor(parseInt(e.target.value, 10) || 0));
            updateAndSave();
        });
    });

    const runCurrencyAdjust = (mode) => {
        if (!currentChar) return;
        const delta = {};
        ['pl', 'po', 'pp', 'pc'].forEach(k => { delta[k] = Math.max(0, Math.floor(parseInt(document.getElementById(`cur-adj-${k}`)?.value, 10) || 0)); });
        const res = adjustCurrency(currentChar, delta, mode);
        if (res.empty) return;
        if (res.insufficient) { showToast('<strong>Saldo insuficiente</strong> na carteira.', 3200); return; }
        ['pl', 'po', 'pp', 'pc'].forEach(k => { const inp = document.getElementById(`cur-adj-${k}`); if (inp) inp.value = ''; });
        updateAndSave();
    };
    document.getElementById('btn-cur-add')?.addEventListener('click', () => runCurrencyAdjust('add'));
    document.getElementById('btn-cur-sub')?.addEventListener('click', () => runCurrencyAdjust('sub'));

    document.getElementById('btn-open-rules')?.addEventListener('click', () => {
        if (!currentChar) return;
        closeDrawers();
        switchSettingsDrawerTab(activeSettingsTab);
        document.getElementById('rules-drawer')?.classList.remove('hidden');
        document.getElementById('rules-backdrop')?.classList.remove('hidden');
    });

    document.querySelectorAll('#settings-drawer-tabs [data-settings-tab]').forEach(btn => {
        btn.addEventListener('click', () => switchSettingsDrawerTab(btn.dataset.settingsTab));
    });

    document.querySelectorAll('#app-scope-segmented [data-app-scope]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.dataset.appScope === 'character' && !currentChar) return;
            activeAppearanceScope = btn.dataset.appScope;
            renderAppearanceDrawer();
        });
    });

    document.getElementById('app-avatar-url')?.addEventListener('change', (e) => {
        const next = getScopeAppearanceTarget();
        next.avatarUrl = e.target.value.trim();
        saveScopeAppearanceTarget(next);
        renderAppearanceDrawer();
    });

    const appAvatarFile = document.getElementById('app-avatar-file');
    document.getElementById('btn-app-avatar-upload')?.addEventListener('click', () => {
        if (appAvatarFile) appAvatarFile.value = '';
        appAvatarFile?.click();
    });

    appAvatarFile?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const compressed = await compressImageFileToDataUrl(file, 256);
            const next = getScopeAppearanceTarget();
            next.avatarUrl = compressed;
            saveScopeAppearanceTarget(next);
            renderAppearanceDrawer();
            showToast('🖼️ Avatar atualizado e comprimido!', 2600);
        } catch {
            showToast('<strong>Erro</strong> ao processar a imagem.', 3000);
        }
    });

    document.getElementById('btn-app-avatar-reset')?.addEventListener('click', () => {
        const next = getScopeAppearanceTarget();
        next.avatarUrl = '';
        saveScopeAppearanceTarget(next);
        renderAppearanceDrawer();
    });

    document.querySelectorAll('#app-font-size-row [data-font-size]').forEach(btn => {
        btn.addEventListener('click', () => {
            const next = getScopeAppearanceTarget();
            next.fontSize = btn.dataset.fontSize || 'md';
            saveScopeAppearanceTarget(next);
            renderAppearanceDrawer();
        });
    });

    document.getElementById('app-font-preset-select')?.addEventListener('change', (e) => {
        const next = getScopeAppearanceTarget();
        next.fontPreset = e.target.value;
        next.customFont = '';
        saveScopeAppearanceTarget(next);
        renderAppearanceDrawer();
    });

    document.getElementById('app-font-custom-input')?.addEventListener('change', (e) => {
        const next = getScopeAppearanceTarget();
        next.customFont = e.target.value.trim();
        saveScopeAppearanceTarget(next);
        renderAppearanceDrawer();
    });

    document.getElementById('btn-app-font-clear')?.addEventListener('click', () => {
        const next = getScopeAppearanceTarget();
        next.customFont = '';
        saveScopeAppearanceTarget(next);
        renderAppearanceDrawer();
    });

    document.getElementById('btn-app-reset-scope')?.addEventListener('click', () => {
        if (activeAppearanceScope === 'global') {
            saveGlobalAppearance(null);
            applyAppearanceToDom(currentChar);
            if (currentChar) renderSheet();
            else renderLobby();
            renderAppearanceDrawer();
            showToast('↺ Aparência <strong>Global</strong> restaurada para o padrão.', 2800);
        } else if (currentChar) {
            delete currentChar.appearance;
            updateAndSave();
            renderAppearanceDrawer();
            showToast('↺ Aparência <strong>desta ficha</strong> restaurada.', 2800);
        }
    });
    document.getElementById('btn-close-rules')?.addEventListener('click', closeDrawers);
    document.getElementById('rules-backdrop')?.addEventListener('click', closeDrawers);

    document.getElementById('rule-track-weight')?.addEventListener('change', (e) => {
        if (!currentChar) return;
        const r = ensureRulesState(currentChar);
        r.trackWeight = Boolean(e.target.checked);
        if (!r.trackWeight) r.variantEncumbrance = false;
        updateAndSave();
    });
    document.getElementById('rule-variant-encumbrance')?.addEventListener('change', (e) => {
        if (!currentChar) return;
        ensureRulesState(currentChar).variantEncumbrance = Boolean(e.target.checked);
        updateAndSave();
    });
    document.getElementById('rule-track-ammo')?.addEventListener('change', (e) => {
        if (!currentChar) return;
        ensureRulesState(currentChar).trackAmmo = Boolean(e.target.checked);
        updateAndSave();
    });
    document.getElementById('btn-recover-ammo')?.addEventListener('click', () => {
        if (!currentChar) return;
        const rec = recoverSpentAmmo(currentChar, OFFICIAL_ITEMS);
        updateAndSave();
        if (rec.length > 0) {
            showToast(`♻ Recuperado: ${rec.map(x => `<strong>+${x.gain} ${x.label}</strong>`).join(', ')}.`, 3400);
        } else {
            showToast('♻ Menos de 2 munições gastas — nenhuma unidade recuperável (arredonda para baixo).', 3200);
        }
    });

    document.getElementById('btn-recover-short-res')?.addEventListener('click', () => {
        if (!currentChar) return;
        const { sc, profile } = ensureSpellcastingState(currentChar);
        (currentChar.resources || []).forEach(res => { if (res.recovery === 'short') res.current = res.max; });
        getAllInventoryEntries(currentChar).forEach(({ item }) => {
            if (item.chargesMax > 0 && item.chargesRecovery === 'short') {
                item.chargesCurrent = item.chargesMax;
            }
        });
        if (profile.pactSlots) {
            sc.pactUsed = 0;
            if (profile.casterType === 'pact' && sc.slots[profile.pactSlots.level]) sc.slots[profile.pactSlots.level].used = 0;
        }
        pendingSpellSyncReason = 'Descanso Curto';
        updateAndSave();
        closeDrawers();
        showToast('⛺ <strong>Descanso Curto concluído!</strong>', 2800);
    });

    bindAccordionToggle('btn-toggle-slots-edit', 'manage-slots-body', '#slots-chevron');
    bindAccordionToggle('btn-toggle-prepared-sec', 'manage-prepared-body');
    bindAccordionToggle('btn-toggle-known-sec', 'manage-known-body');
    bindAccordionToggle('btn-toggle-compendium-sec', 'manage-compendium-body');

    document.getElementById('btn-open-manage-spells')?.addEventListener('click', () => {
        if (!currentChar) return;
        closeDrawers();
        syncDefaultCompendiumClass(currentChar);
        renderManageSpellsDrawer(currentChar);
        document.getElementById('manage-spells-drawer')?.classList.remove('hidden');
        document.getElementById('manage-spells-backdrop')?.classList.remove('hidden');
    });
    document.getElementById('btn-close-manage-spells')?.addEventListener('click', closeDrawers);
    document.getElementById('manage-spells-backdrop')?.addEventListener('click', closeDrawers);
    document.getElementById('manage-compendium-show-all')?.addEventListener('change', (e) => { showAllCompendiumCircles = Boolean(e.target.checked); if (currentChar) renderManageSpellsDrawer(currentChar); });
    document.getElementById('manage-compendium-show-all-schools')?.addEventListener('change', (e) => {
        showAllCompendiumSchools = Boolean(e.target.checked);
        if (!showAllCompendiumSchools && currentChar) {
            const rest = getSpellSchoolRestriction(currentChar);
            if (rest) {
                const allowed = new Set(rest.allowedSchools.map(normSearch));
                Array.from(selectedCompendiumSchools).forEach(k => {
                    if (!allowed.has(k)) selectedCompendiumSchools.delete(k);
                });
            }
        }
        if (currentChar) renderManageSpellsDrawer(currentChar);
    });
    document.getElementById('btn-reset-slots-auto')?.addEventListener('click', () => { if (!currentChar) return; const { sc } = ensureSpellcastingState(currentChar); sc.manualSlots = false; sc.manualAbility = false; updateAndSave(); });
    document.getElementById('btn-toggle-new-spell')?.addEventListener('click', () => document.getElementById('new-spell-form')?.classList.toggle('hidden'));
    document.getElementById('btn-cancel-new-spell')?.addEventListener('click', () => document.getElementById('new-spell-form')?.classList.add('hidden'));
    document.getElementById('manage-spell-search')?.addEventListener('input', () => { if (currentChar) renderManageSpellsDrawer(currentChar); });
    document.getElementById('manage-spell-level-filter')?.addEventListener('change', () => { if (currentChar) renderManageSpellsDrawer(currentChar); });

    document.querySelectorAll('#manage-spell-scope-bar [data-manage-scope]').forEach(btn => {
        btn.addEventListener('click', () => { activeManageSpellScope = btn.dataset.manageScope || 'all'; if (currentChar) renderManageSpellsDrawer(currentChar); });
    });

    document.getElementById('spell-ability-select')?.addEventListener('change', (e) => {
        if (!currentChar) return;
        const { sc } = ensureSpellcastingState(currentChar);
        sc.ability = e.target.value; sc.manualAbility = true;
        updateAndSave();
    });

    document.getElementById('spell-search-input')?.addEventListener('input', () => { if (currentChar) renderSpellsTab(currentChar, calcProfBonus(getTotalLevel(currentChar))); });
    document.getElementById('btn-clear-spell-search')?.addEventListener('click', () => { const i = document.getElementById('spell-search-input'); if (i) i.value = ''; if (currentChar) renderSpellsTab(currentChar, calcProfBonus(getTotalLevel(currentChar))); });

    document.querySelectorAll('[data-spell-level]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-spell-level]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeSpellLevelFilter = btn.dataset.spellLevel || 'all';
            if (currentChar) renderSpellsTab(currentChar, calcProfBonus(getTotalLevel(currentChar)));
        });
    });

    document.getElementById('new-spell-hit-type')?.addEventListener('change', (e) => document.getElementById('new-spell-save-stat')?.classList.toggle('hidden', e.target.value !== 'save'));

    document.getElementById('btn-add-spell-entry')?.addEventListener('click', () => {
        if (!currentChar) return;
        const { sc } = ensureSpellcastingState(currentChar);
        const nameEl = document.getElementById('new-spell-name');
        const name = nameEl?.value.trim();
        if (!name) return;

        const level = parseInt(document.getElementById('new-spell-level')?.value, 10) || 0;
        const hitType = document.getElementById('new-spell-hit-type')?.value || 'none';
        const mode = document.getElementById('new-spell-mode')?.value || 'prepared';

        sc.spells.push({
            id: 'sp_' + Date.now(), name, level,
            castingTime: document.getElementById('new-spell-time')?.value.trim() || '1A',
            range: document.getElementById('new-spell-range')?.value.trim() || '30 ft.',
            hitType, saveStat: hitType === 'save' ? (document.getElementById('new-spell-save-stat')?.value || 'DES') : '',
            effect: document.getElementById('new-spell-effect')?.value.trim() || '',
            notes: document.getElementById('new-spell-notes')?.value.trim() || '',
            desc: document.getElementById('new-spell-desc')?.value.trim() || '',
            concentration: Boolean(document.getElementById('new-spell-conc')?.checked),
            ritual: Boolean(document.getElementById('new-spell-ritual')?.checked),
            upcast: level > 0 && Boolean(document.getElementById('new-spell-upcast')?.checked),
            source: 'HB', isBonusCantrip: level === 0 && mode === 'always',
            status: level === 0 ? (mode === 'always' ? 'always' : 'known') : mode
        });

        nameEl.value = '';
        document.getElementById('new-spell-effect').value = '';
        document.getElementById('new-spell-notes').value = '';
        document.getElementById('new-spell-desc').value = '';
        document.getElementById('new-spell-form')?.classList.add('hidden');
        updateAndSave();
    });

    document.getElementById('btn-hd-manual-sub')?.addEventListener('click', () => {
        if (!currentChar) return;
        const { pools } = ensureCombatState(currentChar);
        const p = pools.find(x => x.die === selectedShortRestDie) || pools[0];
        if (p) p.current = Math.max(0, p.current - 1);
        updateAndSave();
    });

    document.getElementById('btn-hd-manual-add')?.addEventListener('click', () => {
        if (!currentChar) return;
        const { pools } = ensureCombatState(currentChar);
        const p = pools.find(x => x.die === selectedShortRestDie) || pools[0];
        if (p) p.current = Math.min(p.max, p.current + 1);
        updateAndSave();
    });

    document.getElementById('btn-hd-qty-sub')?.addEventListener('click', () => { if (!currentChar) return; shortRestSpendQty = Math.max(1, shortRestSpendQty - 1); renderDeathAndHitDice(currentChar); });
    document.getElementById('btn-hd-qty-add')?.addEventListener('click', () => {
        if (!currentChar) return;
        const { pools } = ensureCombatState(currentChar);
        const p = pools.find(x => x.die === selectedShortRestDie) || pools[0];
        shortRestSpendQty = Math.min(Math.max(1, p?.current || 1), shortRestSpendQty + 1);
        renderDeathAndHitDice(currentChar);
    });

    document.getElementById('btn-spend-hd')?.addEventListener('click', () => {
        if (!currentChar) return;
        const { pools } = ensureCombatState(currentChar);
        const p = pools.find(x => x.die === selectedShortRestDie) || pools[0];
        if (!p || p.current <= 0) return;
        const qty = Math.max(1, Math.min(shortRestSpendQty, p.current));
        const totalCon = calcMod(currentChar.scores?.con ?? 10) * qty;
        const formula = totalCon === 0 ? `${qty}d${p.die}` : `${qty}d${p.die}${fmtMod(totalCon)}`;
        rollDice(`Dado de Vida (${qty}× d${p.die})`, formula, 'normal', { isHitDie: true, hitDiceCount: qty, hitDieSize: p.die });
    });

    document.getElementById('btn-roll-ds')?.addEventListener('click', () => { if (currentChar) rollDice('Teste contra a Morte', '1d20', 'normal', { isDeathSave: true }); });
    document.getElementById('btn-death-heal')?.addEventListener('click', () => {
        if (!currentChar) return;
        const val = parseInt(document.getElementById('hp-death-heal-val')?.value, 10) || 1;
        currentChar.hpCurrent = Math.min(getEffectiveMaxHp(currentChar), val);
        currentChar.deathSaves = { successes: 0, failures: 0, dead: false, instantDeath: false };
        updateAndSave();
    });
    document.getElementById('btn-death-damage')?.addEventListener('click', () => {
        if (!currentChar) return;
        ensureCombatState(currentChar);
        const val = parseInt(document.getElementById('hp-death-heal-val')?.value, 10) || 1;
        const ds = currentChar.deathSaves;
        if (val >= getEffectiveMaxHp(currentChar) && currentChar.hpMax > 0) { ds.failures = 3; ds.dead = true; ds.instantDeath = true; }
        else { ds.failures = Math.min(3, (ds.failures || 0) + 1); if (ds.failures >= 3) ds.dead = true; }
        updateAndSave();
    });

    document.getElementById('feat-compendium-search')?.addEventListener('input', (e) => populateFeatCompendiumBar(e.target.value));
    document.getElementById('feat-compendium-select')?.addEventListener('change', () => syncFeatCompendiumPreview());
    document.getElementById('btn-add-feat-compendium')?.addEventListener('click', () => {
        if (!currentChar) return;
        const feat = OFFICIAL_FEATS.find(f => f.id === document.getElementById('feat-compendium-select')?.value);
        if (!feat) return;
        const chosenAb = feat.abilityIncrease ? (document.getElementById('feat-compendium-ability')?.value || feat.abilityIncrease.options?.[0] || null) : null;
        const extraVal = document.getElementById('feat-compendium-extra')?.value || '';
        const res = applyFeatToCharacter(currentChar, feat, chosenAb);
        if (res.duplicate) { showToast(`<strong>${feat.name}</strong> já foi adicionado.`, 3000); return; }
        applyFeatExtraSelection(currentChar, feat, extraVal);
        updateAndSave();
        showToast(`★ Talento <strong>${feat.name}</strong> adicionado!`, 3000);
    });

    document.getElementById('btn-toggle-resource')?.addEventListener('click', () => document.getElementById('resource-form')?.classList.toggle('hidden'));
    document.getElementById('btn-cancel-resource')?.addEventListener('click', () => document.getElementById('resource-form')?.classList.add('hidden'));

    document.querySelectorAll('[data-act-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-act-filter]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeActionFilter = btn.dataset.actFilter || 'all';
            if (currentChar) renderTurnActions(currentChar);
        });
    });

    document.querySelectorAll('[data-feat-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-feat-filter]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFeatureFilter = btn.dataset.featFilter || 'all';
            if (currentChar) renderResources(currentChar);
        });
    });

    document.getElementById('btn-save-resource')?.addEventListener('click', () => {
        if (!currentChar) return;
        const nameEl = document.getElementById('res-name');
        const name = nameEl?.value.trim();
        if (!name) return;
        const max = Math.max(0, parseInt(document.getElementById('res-max')?.value, 10) || 0);
        currentChar.resources.push({
            id: 'res_' + Date.now(), name,
            category: document.getElementById('res-category')?.value || 'class',
            source: document.getElementById('res-source')?.value.trim() || '',
            actionType: document.getElementById('res-action-type')?.value || 'passive',
            max, current: max,
            recovery: document.getElementById('res-recovery')?.value || 'long',
            roll: document.getElementById('res-roll')?.value.trim() || '',
            detail: document.getElementById('res-detail')?.value.trim() || '',
            desc: document.getElementById('res-desc')?.value.trim() || ''
        });
        nameEl.value = '';
        document.getElementById('res-max').value = '0';
        document.getElementById('resource-form')?.classList.add('hidden');
        updateAndSave();
    });

    document.getElementById('btn-add-attack').addEventListener('click', () => {
        if (!currentChar) return;
        currentChar.attacks.push({
            name: 'Ataque Manual', attackStyle: 'melee', ability: 'str',
            addAbilityToDamage: true, range: '5 ft.', hit: '+0',
            damage: '1d4', damageType: 'Cortante', proficient: true
        });
        editingManualAttackIdx = currentChar.attacks.length - 1;
        updateAndSave();
    });

    document.getElementById('compendium-type-filter')?.addEventListener('change', () => populateCompendiumSelect(getSearchText(), getFilterType()));
    document.getElementById('compendium-search').addEventListener('input', () => populateCompendiumSelect(getSearchText(), getFilterType()));

    document.getElementById('btn-add-item').addEventListener('click', () => {
        if (!currentChar) return;
        const found = getFullCompendium().find(i => i.id === document.getElementById('compendium-select').value);
        if (!found) return;
        const addQty = Math.max(1, parseInt(found.defaultQty, 10) || 1);
        const existingStack = isConsumableItem(found) ? currentChar.inventory.find(i => i.id === found.id) : null;
        if (existingStack) {
            existingStack.qty = (parseInt(existingStack.qty, 10) || 1) + addQty;
        } else {
            const inst = hydrateInventoryItem({
                ...structuredClone(found),
                instanceId: 'inst_' + Date.now(),
                qty: addQty, equipped: false, attuned: false, proficient: true
            }, new Map(OFFICIAL_ITEMS.map(x => [x.id, x])));
            currentChar.inventory.push(inst);
        }
        updateAndSave();
    });

    document.getElementById('btn-toggle-hb').addEventListener('click', () => {
        const form = document.getElementById('homebrew-form');
        if (editingInvIndex !== null) { resetHomebrewForm(); form.classList.remove('hidden'); return; }
        form.classList.toggle('hidden');
    });
    document.getElementById('btn-cancel-hb')?.addEventListener('click', () => { resetHomebrewForm(); document.getElementById('homebrew-form').classList.add('hidden'); });
    document.getElementById('hb-type').addEventListener('change', (e) => updateHbFieldsVisibility(e.target.value));
    document.getElementById('hb-versatile').addEventListener('change', updateVersatileVisibility);
    document.getElementById('hb-attunement')?.addEventListener('change', updateAttunementReqVisibility);

    document.getElementById('btn-save-hb').addEventListener('click', () => {
        if (!currentChar) return;
        const name = document.getElementById('hb-name').value.trim();
        if (!name) return;
        const isEditing = editingInvIndex !== null && Boolean(currentChar.inventory[editingInvIndex]);
        const existing = isEditing
            ? (editingSubIndex !== null ? currentChar.inventory[editingInvIndex].contents?.[editingSubIndex] : currentChar.inventory[editingInvIndex])
            : null;
        const type = document.getElementById('hb-type').value;
        const builtItem = {
            id: existing ? existing.id : 'hb_' + Date.now(), name, type,
            source: existing ? (existing.source || 'HB') : 'HB',
            magicBonus: parseInt(document.getElementById('hb-magic').value, 10) || 0,
            attunement: document.getElementById('hb-attunement').checked,
            attunementReq: document.getElementById('hb-attunement').checked
                ? (document.getElementById('hb-attunement-req')?.value?.trim() || '')
                : '',
            consumable: type === 'consumable',
            summary: document.getElementById('hb-summary').value.trim()
        };

        builtItem.qty = Math.max(1, parseInt(document.getElementById('hb-qty')?.value, 10) || 1);
        const cMax = Math.max(0, parseInt(document.getElementById('hb-charges-max')?.value, 10) || 0);
        if (cMax > 0) {
            builtItem.chargesMax = cMax;
            builtItem.chargesCurrent = existing ? Math.min(cMax, existing.chargesCurrent ?? cMax) : cMax;
            builtItem.chargesRecovery = document.getElementById('hb-charges-recovery')?.value || 'dawn';
            builtItem.chargesRoll = document.getElementById('hb-charges-roll')?.value.trim() || '';
        }
        builtItem.isContainer = Boolean(document.getElementById('hb-container')?.checked);
        if (builtItem.isContainer) builtItem.contents = Array.isArray(existing?.contents) ? existing.contents : [];

        const rawWeight = document.getElementById('hb-weight')?.value?.trim();
        if (rawWeight !== '' && rawWeight !== undefined && !Number.isNaN(Number(rawWeight))) {
            builtItem.weight = Math.max(0, Number(rawWeight));
        }
        const rawCap = document.getElementById('hb-container-cap')?.value?.trim();
        if (builtItem.isContainer) {
            if (rawCap !== '' && rawCap !== undefined && !Number.isNaN(Number(rawCap))) {
                builtItem.containerCapacity = Math.max(0, Number(rawCap));
            }
            builtItem.isExtradimensional = Boolean(document.getElementById('hb-extradimensional')?.checked);
        }

        if (type === 'weapon') {
            builtItem.weaponCategory = document.getElementById('hb-weapon-category')?.value || 'simple';
            builtItem.damage = document.getElementById('hb-damage').value.trim() || '1d8';
            builtItem.damageType = document.getElementById('hb-damage-type').value.trim();
            builtItem.range = document.getElementById('hb-range').value.trim() || '5 ft.';
            builtItem.properties = [];
            if (document.getElementById('hb-finesse').checked) builtItem.properties.push('finesse');
            if (document.getElementById('hb-ranged').checked) builtItem.properties.push('ranged');
            if (document.getElementById('hb-light').checked) builtItem.properties.push('light');
            if (document.getElementById('hb-twohanded').checked) builtItem.properties.push('two-handed');
            if (document.getElementById('hb-versatile').checked) {
                builtItem.properties.push('versatile');
                builtItem.versatileDamage = document.getElementById('hb-versatile-damage').value.trim() || '1d10';
                builtItem.useTwoHands = existing ? Boolean(existing.useTwoHands) : false;
            }
            const extraDice = document.getElementById('hb-extra-damage').value.trim();
            if (extraDice) { builtItem.extraDamage = extraDice; builtItem.extraDamageType = document.getElementById('hb-extra-damage-type').value.trim(); }
        } else if (type === 'armor') {
            builtItem.baseAC = parseInt(document.getElementById('hb-ac').value, 10) || 12;
            builtItem.armorType = document.getElementById('hb-armor-type').value;
            builtItem.maxDex = builtItem.armorType === 'medium' ? 2 : builtItem.armorType === 'heavy' ? 0 : null;
            builtItem.stealthDisadv = document.getElementById('hb-stealth-disadv').checked;
        } else if (type === 'shield') {
            builtItem.acBonus = parseInt(document.getElementById('hb-shield-ac').value, 10) || 2;
        } else if (type === 'consumable') {
            const healDice = document.getElementById('hb-heal-dice').value.trim();
            if (healDice && !builtItem.summary) builtItem.summary = `Cura ${healDice} PV (Ação)`;
            else if (!builtItem.summary) builtItem.summary = 'Item consumível (Ação)';
        } else if (!builtItem.summary) {
            builtItem.summary = builtItem.attunement ? 'Item Mágico (Sint.)' : 'Item geral';
        }

        if (type !== 'weapon' && type !== 'consumable') {
            const gearExtra = document.getElementById('hb-gear-extra-damage').value.trim();
            if (gearExtra) { builtItem.extraDamage = gearExtra; builtItem.extraDamageType = document.getElementById('hb-gear-extra-damage-type').value.trim(); }
        }

        if (isEditing) {
            const updated = { ...builtItem, instanceId: existing.instanceId || ('inst_' + Date.now()), equipped: type === 'consumable' ? false : Boolean(existing.equipped), attuned: type === 'consumable' ? false : Boolean(existing.attuned), proficient: existing.proficient !== false };
            if (editingSubIndex !== null && currentChar.inventory[editingInvIndex]?.contents) {
                currentChar.inventory[editingInvIndex].contents[editingSubIndex] = updated;
            } else {
                currentChar.inventory[editingInvIndex] = updated;
            }
        } else {
            saveHomebrewItem(builtItem);
            populateCompendiumSelect(getSearchText(), getFilterType());
            populateProficiencySelects();
            currentChar.inventory.push({ ...structuredClone(builtItem), instanceId: 'inst_' + Date.now(), equipped: type === 'weapon' || type === 'armor' || type === 'shield', attuned: false, proficient: true });
        }
        resetHomebrewForm();
        document.getElementById('homebrew-form').classList.add('hidden');
        updateAndSave();
    });

    document.getElementById('btn-toggle-import').addEventListener('click', () => { document.getElementById('import-json-panel').classList.toggle('hidden'); document.getElementById('import-status').textContent = ''; });
    document.getElementById('btn-json-example').addEventListener('click', () => {
        document.getElementById('import-json-text').value = JSON.stringify([{ name: 'Espada Solar', type: 'weapon', weaponCategory: 'martial', source: 'XGE', damage: '1d8', damageType: 'Radiante', range: '5 ft.', properties: ['finesse', 'versatile'], versatileDamage: '1d10', magicBonus: 2, attunement: true }], null, 2);
    });
    document.getElementById('import-json-file').addEventListener('change', (e) => {
        const file = e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => { document.getElementById('import-json-text').value = ev.target.result; };
        reader.readAsText(file);
    });
    document.getElementById('btn-run-import').addEventListener('click', () => {
        const raw = document.getElementById('import-json-text').value.trim();
        const statusEl = document.getElementById('import-status');
        if (!raw) return;
        try {
            const parsed = JSON.parse(raw);
            const rawList = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.item) ? parsed.item : [parsed]);
            const normalized = rawList.filter(it => it && it.name).map((it, idx) => ({
                id: it.id || `imp_${Date.now()}_${idx}`, name: String(it.name),
                type: ['weapon', 'armor', 'shield', 'gear', 'consumable'].includes(it.type) ? it.type : 'gear',
                weaponCategory: it.weaponCategory || 'simple', source: it.source ? String(it.source).toUpperCase() : 'IMP',
                damage: it.damage || '1d4', damageType: it.damageType || '', versatileDamage: it.versatileDamage || '',
                extraDamage: it.extraDamage || '', extraDamageType: it.extraDamageType || '', range: it.range || '5 ft.',
                properties: Array.isArray(it.properties) ? it.properties : [], armorType: it.armorType || 'light',
                baseAC: parseInt(it.baseAC, 10) || 10, maxDex: it.maxDex !== undefined ? it.maxDex : (it.armorType === 'medium' ? 2 : it.armorType === 'heavy' ? 0 : null),
                acBonus: parseInt(it.acBonus, 10) || 2, magicBonus: parseInt(it.magicBonus, 10) || 0,
                attunement: !!it.attunement, attunementReq: it.attunementReq ? String(it.attunementReq).trim() : '', consumable: !!it.consumable, summary: it.summary || ''
            }));
            const result = saveHomebrewItemsBatch(normalized);
            populateCompendiumSelect(getSearchText(), getFilterType());
            populateProficiencySelects();
            statusEl.style.color = 'var(--accent-green)';
            statusEl.textContent = `${result.total} item(ns) importado(s)!`;
            document.getElementById('import-json-text').value = '';
        } catch { statusEl.style.color = 'var(--accent-red)'; statusEl.textContent = 'Erro no formato JSON.'; }
    });

    bindAccordionToggle('btn-toggle-xp-table', 'xp-table-body', '#xp-table-chevron');
    const openXpDrawer = () => {
        if (!currentChar) return;
        closeDrawers();
        renderXpHeaderAndDrawer(currentChar);
        document.getElementById('xp-drawer')?.classList.remove('hidden');
        document.getElementById('xp-backdrop')?.classList.remove('hidden');
    };
    document.getElementById('btn-open-xp')?.addEventListener('click', openXpDrawer);
    document.getElementById('btn-close-xp')?.addEventListener('click', closeDrawers);
    document.getElementById('xp-backdrop')?.addEventListener('click', closeDrawers);

    const adjustXp = (mode) => {
        if (!currentChar) return;
        const input = document.getElementById('xp-amount-input');
        const val = parseInt(input?.value, 10);
        if (Number.isNaN(val) || val < 0) return;
        ensureXpState(currentChar);
        if (mode === 'add') currentChar.xp += val;
        else if (mode === 'sub') currentChar.xp = Math.max(0, currentChar.xp - val);
        else if (mode === 'set') currentChar.xp = Math.max(0, val);
        if (input) input.value = '';
        updateAndSave();
        const prog = getXpProgress(currentChar);
        if (prog.canLevelUp) showToast(`★ <strong>XP suficiente</strong> para o Nível ${prog.nextLevel}!`, 3600);
    };
    document.getElementById('btn-xp-add')?.addEventListener('click', () => adjustXp('add'));
    document.getElementById('btn-xp-sub')?.addEventListener('click', () => adjustXp('sub'));
    document.getElementById('btn-xp-set')?.addEventListener('click', () => adjustXp('set'));

    document.getElementById('btn-open-levelup')?.addEventListener('click', () => openLevelUpDrawer(currentChar));
    document.getElementById('btn-xp-trigger-levelup')?.addEventListener('click', () => openLevelUpDrawer(currentChar));
    document.getElementById('btn-close-levelup')?.addEventListener('click', closeDrawers);
    document.getElementById('levelup-backdrop')?.addEventListener('click', closeDrawers);

    document.getElementById('lu-class-select')?.addEventListener('change', (e) => {
        levelUpState.targetClassId = e.target.value;
        levelUpState.subclassId = '';
        levelUpState.selectedCantrips = [];
        levelUpState.fightingStyleId = '';
        levelUpState.expertisePicks = [];
        levelUpState.rolledDie = null;
        if (currentChar) renderLevelUpDrawer(currentChar);
    });

    document.querySelectorAll('[data-lu-hp-mode]').forEach(btn => btn.addEventListener('click', () => { levelUpState.hpMode = btn.dataset.luHpMode || 'fixed'; if (currentChar) renderLevelUpDrawer(currentChar); }));
    document.getElementById('btn-lu-roll-hp')?.addEventListener('click', () => {
        if (!currentChar) return;
        const preview = getLevelUpPreview(currentChar, OFFICIAL_CLASSES, levelUpState.subclassId, levelUpState.targetClassId);
        rollDice(`PV Nível ${preview.nextLevel} (1d${preview.hitDie})`, `1d${preview.hitDie}`, 'normal', { isLevelUpHp: true });
    });
    document.getElementById('lu-hp-rolled-input')?.addEventListener('input', (e) => { const v = parseInt(e.target.value, 10); levelUpState.rolledDie = Number.isNaN(v) ? null : v; if (currentChar) renderLevelUpDrawer(currentChar); });
    document.getElementById('lu-subclass-select')?.addEventListener('change', (e) => { levelUpState.subclassId = e.target.value; levelUpState.selectedCantrips = []; levelUpState.fightingStyleId = ''; if (currentChar) renderLevelUpDrawer(currentChar); });
    document.querySelectorAll('[data-lu-asi-mode]').forEach(btn => btn.addEventListener('click', () => { levelUpState.asiMode = btn.dataset.luAsiMode || 'asi'; if (currentChar) renderLevelUpDrawer(currentChar); }));
    document.getElementById('lu-asi-ab1')?.addEventListener('change', (e) => { levelUpState.asiAb1 = e.target.value; if (currentChar) renderLevelUpDrawer(currentChar); });
    document.getElementById('lu-asi-ab2')?.addEventListener('change', (e) => { levelUpState.asiAb2 = e.target.value; if (currentChar) renderLevelUpDrawer(currentChar); });
    document.getElementById('lu-feat-select')?.addEventListener('change', (e) => {
        levelUpState.featId = e.target.value;
        const f = OFFICIAL_FEATS.find(item => item.id === levelUpState.featId);
        levelUpState.featAbility = f?.abilityIncrease?.options?.[0] || '';
        levelUpState.featExtra = getFeatExtraOptions(f)?.options?.[0]?.id || '';
        if (currentChar) renderLevelUpDrawer(currentChar);
    });
    document.getElementById('lu-feat-ability-select')?.addEventListener('change', (e) => { levelUpState.featAbility = e.target.value; if (currentChar) renderLevelUpDrawer(currentChar); });
    document.getElementById('lu-feat-extra-select')?.addEventListener('change', (e) => { levelUpState.featExtra = e.target.value; });

    document.getElementById('btn-confirm-levelup')?.addEventListener('click', () => {
        if (!currentChar) return;
        const preview = getLevelUpPreview(currentChar, OFFICIAL_CLASSES, levelUpState.subclassId, levelUpState.targetClassId);

        if (levelUpState.hpMode === 'roll' && (!levelUpState.rolledDie || levelUpState.rolledDie < 1)) {
            showToast(`<strong>Role o Dado de Vida (1d${preview.hitDie})</strong> ou digite o valor antes de confirmar.`, 3400);
            return;
        }

        let asiChoice = null;
        let chosenFeatObj = null;
        if (preview.grantsAsi) {
            if (levelUpState.asiMode === 'asi') {
                asiChoice = { type: 'asi', abilities: [levelUpState.asiAb1, levelUpState.asiAb2] };
            } else {
                if (levelUpState.featId === '__custom__') {
                    const cName = document.getElementById('lu-feat-custom-name')?.value.trim();
                    if (!cName) { showToast('<strong>Informe o nome</strong> do talento personalizado.', 3000); return; }
                    chosenFeatObj = { name: cName, desc: document.getElementById('lu-feat-custom-desc')?.value.trim() || '', source: 'HB' };
                } else {
                    chosenFeatObj = OFFICIAL_FEATS.find(f => f.id === levelUpState.featId) || null;
                }
                asiChoice = { type: 'feat', feat: chosenFeatObj, ability: chosenFeatObj?.abilityIncrease ? levelUpState.featAbility : null };
            }
        }

        const result = applyLevelUp(currentChar, {
            targetClassId: levelUpState.targetClassId,
            hpMode: levelUpState.hpMode,
            rolledDie: levelUpState.rolledDie,
            asiChoice,
            subclassId: preview.needsSubclass ? levelUpState.subclassId : null,
            selectedCantrips: preview.newCantripsCount > 0 ? levelUpState.selectedCantrips : [],
            fightingStyleId: preview.needsFightingStyle ? levelUpState.fightingStyleId : ''
        }, OFFICIAL_CLASSES, OFFICIAL_SPELLS);

        if (chosenFeatObj && levelUpState.featExtra) {
            applyFeatExtraSelection(currentChar, chosenFeatObj, levelUpState.featExtra);
        }

        (levelUpState.expertisePicks || []).forEach(skId => {
            if (!currentChar.skillProfs) currentChar.skillProfs = {};
            currentChar.skillProfs[skId] = 2;
        });

        updateAndSave();

        const nextProg = getXpProgress(currentChar);
        if (nextProg.canLevelUp) {
            openLevelUpDrawer(currentChar);
            showToast(`★ <strong>${currentChar.name}</strong> subiu para o <strong>Nível ${result.newLevel}</strong> (${result.className}, +${result.totalHpGain} PV Máx)!`, 4000);
        } else {
            closeDrawers();
            showToast(`★ <strong>${currentChar.name}</strong> subiu para o <strong>Nível ${result.newLevel}</strong> (${result.className}, +${result.totalHpGain} PV Máx)!`, 4200);
        }
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
        });
    });
}

bindEvents();

window.addEventListener('ts:storageHydrated', () => {
    applyAppearanceToDom(currentChar);
    if (!currentChar && !document.getElementById('view-lobby')?.classList.contains('hidden')) {
        renderLobby();
    } else if (currentChar) {
        populateCompendiumSelect(getSearchText(), getFilterType());
        populateProficiencySelects();
        renderSheet();
    }
});

initStorage().finally(() => {
    showLobby();
});