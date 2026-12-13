import { getDmState, saveDmState } from './storage.js';
import { showToast } from './talespire.js';
import { OFFICIAL_ITEMS } from '../data/items.js';
import { PHB_TRADE_GOODS } from '../data/trade_goods.js';

const SHOP_TYPES = {
    blacksmith:  { label: 'Ferreiro / Armeiro',  desc: 'Armas, armaduras e escudos' },
    general:     { label: 'Empório Geral',       desc: 'Equipamentos, ferramentas e mercadorias' },
    alchemist:   { label: 'Alquimista / Boticário', desc: 'Poções, venenos, kits e reagentes' },
    arcane:      { label: 'Empório Arcano',      desc: 'Itens mágicos e focos de conjuração' },
    tavern:      { label: 'Taverna / Estalagem', desc: 'Bebidas, refeições, quartos e rumores' },
    blackmarket: { label: 'Mercado Negro',       desc: 'Itens raros, venenos e contrabando' }
};

const SETTLEMENT_SIZES = {
    vila:      { label: 'Vila',      count: [5, 7],  maxRarity: 1 },
    cidade:    { label: 'Cidade',    count: [8, 11], maxRarity: 2 },
    metropole: { label: 'Metrópole', count: [11, 15], maxRarity: 3 }
};

const ECONOMY_MODS = [
    { val: 0.8, label: '-20% (Liquidação)' },
    { val: 1.0, label: 'Normal (100%)' },
    { val: 1.2, label: '+20% (Escassez)' },
    { val: 1.5, label: '+50% (Inflacionado)' }
];

const SHOP_NAMES = {
    blacksmith:  ['Bigorna de Ferro', 'Forja do Dragão', 'Aço & Brasa', 'Martelo Rubro', 'Lâmina Firme', 'Escudo Quebrado'],
    general:     ['Empório do Viajante', 'Bazar das Estradas', 'Armazém Central', 'Saco Sem Fundo', 'Mercadorias & Cia', 'Posto da Caravana'],
    alchemist:   ['Frasco Fumegante', 'Elixir Dourado', 'Boticário da Lua', 'Ervas & Essências', 'Caldeirão Verde', 'Destilaria Arcana'],
    arcane:      ['Torre dos Sigilos', 'Curiosidades Astrais', 'Grimório Dourado', 'Orbe & Pergaminho', 'Relíquias do Éter', 'Bazar Místico'],
    tavern:      ['Javali Bêbado', 'Caneca Rachada', 'Pousada do Grifo', 'Lareira Quente', 'Corvo Sorridente', 'Âncora de Ouro'],
    blackmarket: ['Beco das Sombras', 'O Corretor', 'Porão Silencioso', 'Moeda Falsa', 'Mãos Leves', 'Doca Sem Nome']
};

const MERCHANT_NAMES = ['Bram', 'Elara', 'Thokk', 'Mira', 'Garrick', 'Sera', 'Dorian', 'Nyx', 'Orik', 'Vesper', 'Kaelen', 'Berta', 'Fenn', 'Yara'];
const MERCHANT_RACES = ['Humano', 'Anão', 'Elfo', 'Halfling', 'Gnomo', 'Meio-Orc', 'Tiefling', 'Draconato', 'Meio-Elfo'];
const MERCHANT_TRAITS = [
    'Fala rápido e tenta empurrar combos',
    'Desconfiado, examina cada moeda no dente',
    'Acolhedor, oferece chá ou cerveja grátis',
    'Obsessivo por organização e limpeza',
    'Antigo aventureiro com cicatriz visível',
    'Sussurra como se tudo fosse segredo',
    'Gosta de pechinchar e respeita quem negocia bem',
    'Sempre acompanhado de um gato ou corvo'
];
const MERCHANT_HOOKS = [
    'Procura alguém para recuperar uma carga roubada na estrada.',
    'Sabe de um comprador secreto interessado em relíquias antigas.',
    'Está sendo extorquido por uma guilda local.',
    'Vendeu um item estranho ontem e se arrependeu.',
    'Conhece uma passagem discreta fora dos portões da cidade.',
    'Precisa de ingredientes raros encontrados em ruínas próximas.'
];

const TAVERN_MENU_BASE = [
    { name: 'Cerveja da Casa (caneca)', gp: 0.04, qty: 30, desc: 'Bebida comum' },
    { name: 'Vinho Comum (jarra)', gp: 0.2, qty: 15, desc: 'Bebida comum' },
    { name: 'Vinho Fino (garrafa)', gp: 10, qty: 4, desc: 'Safra importada' },
    { name: 'Hidromel Especial (caneca)', gp: 0.5, qty: 10, desc: 'Doce e forte' },
    { name: 'Ensopado com Pão', gp: 0.3, qty: 20, desc: 'Refeição modesta' },
    { name: 'Assado de Javali com Ervas', gp: 0.8, qty: 10, desc: 'Refeição confortável' },
    { name: 'Banquete da Casa', gp: 2, qty: 4, desc: 'Refeição rica' },
    { name: 'Quarto Comum (noite)', gp: 0.5, qty: 8, desc: 'Cama simples no salão' },
    { name: 'Quarto Privado (noite)', gp: 2, qty: 4, desc: 'Confortável, com tranca' },
    { name: 'Suíte Nobre (noite)', gp: 4, qty: 2, desc: 'Banho quente e refeição inclusa' }
];

const TAVERN_RUMORS = [
    'Caravanas têm desaparecido na estrada norte após o anoitecer.',
    'Um nobre local oferece recompensa discreta por um anel perdido.',
    'Luzes estranhas foram vistas no topo da torre abandonada.',
    'A guarda dobrou a patrulha no porto sem explicar o motivo.',
    'Um caçador jurou ter visto pegadas enormes perto da floresta.',
    'Dizem que o ferreiro da praça guarda uma lâmina antiga no porão.',
    'Um barco chegou sem tripulação na madrugada de ontem.',
    'Alguém está pagando o dobro por mapas antigos da região.'
];

let shopUi = {
    mode: 'saved', // 'saved' | 'generator'
    cityFilter: 'all',
    activeShopId: null,
    draft: null,
    genType: 'blacksmith',
    genSize: 'cidade',
    genEconomy: 1.0,
    genCityId: ''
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
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function ensureShopsState() {
    const state = getDmState();
    if (!Array.isArray(state.shops)) state.shops = [];
    if (!Array.isArray(state.maps)) state.maps = [];
    return state;
}

// ==========================================
// ESTIMATIVA DE PREÇO E RARIDADE DOS ITENS
// ==========================================

function detectRarityLevel(item) {
    const s = norm(item.summary || '');
    if (s.startsWith('artefato')) return 5;
    if (s.startsWith('lendari')) return 4;
    if (s.startsWith('muito rar')) return 3;
    if (s.startsWith('rar')) return 2;
    if (s.startsWith('incomum')) return 1;
    if (s.startsWith('comum')) return 0;
    return -1;
}

function estimateBaseGp(item) {
    const s = String(item.summary || '');
    const m = s.match(/(\d+(?:[.,]\d+)?)\s*(po|pp|pc)\b/i);
    if (m) {
        const val = parseFloat(m[1].replace(',', '.')) || 1;
        const unit = m[2].toLowerCase();
        if (unit === 'pc') return val / 100;
        if (unit === 'pp') return val / 10;
        return val;
    }

    const rarity = detectRarityLevel(item);
    if (rarity === 0) return 75;
    if (rarity === 1) return 350;
    if (rarity === 2) return 2500;
    if (rarity === 3) return 15000;
    if (rarity >= 4) return 50000;

    if (item.type === 'shield') return 10;
    if (item.type === 'armor') {
        const ac = Number(item.baseAC) || 12;
        if (item.armorType === 'heavy') return ac >= 18 ? 1500 : ac >= 17 ? 200 : ac >= 16 ? 75 : 30;
        if (item.armorType === 'medium') return ac >= 15 ? 750 : ac >= 14 ? 50 : 10;
        return ac >= 12 ? 45 : 10;
    }
    if (item.type === 'weapon') {
        return item.weaponCategory === 'martial' ? 20 : 5;
    }
    if (item.type === 'consumable') {
        if (norm(item.name).includes('pocao de cura')) return 50;
        if (norm(item.name).includes('veneno')) return 100;
        return 35;
    }
    return 5;
}

function formatPrice(gpVal) {
    const gp = Math.max(0.01, Number(gpVal) || 0.01);
    if (gp >= 1) {
        const rounded = gp >= 10 ? Math.round(gp) : Math.round(gp * 10) / 10;
        return `${rounded.toLocaleString('pt-BR')} po`;
    }
    if (gp >= 0.1) return `${Math.round(gp * 10)} pp`;
    return `${Math.max(1, Math.round(gp * 100))} pc`;
}

function buildStockForShop(type, sizeKey, economy) {
    const sizeCfg = SETTLEMENT_SIZES[sizeKey] || SETTLEMENT_SIZES.cidade;
    const targetCount = randInt(sizeCfg.count[0], sizeCfg.count[1]);
    const mult = Number(economy) || 1;

    if (type === 'tavern') {
        return TAVERN_MENU_BASE.map(it => ({
            id: `st_${Math.random().toString(36).slice(2, 7)}`,
            name: it.name,
            qty: it.qty,
            baseGp: it.gp,
            priceGp: Math.max(0.01, it.gp * mult),
            desc: it.desc
        }));
    }

    const all = [...(OFFICIAL_ITEMS || []), ...(PHB_TRADE_GOODS || [])];
    let pool = [];

    if (type === 'blacksmith') {
        pool = all.filter(i => (i.type === 'weapon' || i.type === 'armor' || i.type === 'shield') && detectRarityLevel(i) <= (sizeKey === 'metropole' ? 1 : 0));
    } else if (type === 'general') {
        pool = all.filter(i => (i.type === 'gear' || i.type === 'trade_good') && detectRarityLevel(i) === -1);
    } else if (type === 'alchemist') {
        pool = all.filter(i =>
            i.type === 'consumable' ||
            norm(i.name).includes('alquim') ||
            norm(i.name).includes('herbal') ||
            norm(i.name).includes('veneno') ||
            norm(i.name).includes('curandeiro')
        );
    } else if (type === 'arcane') {
        pool = all.filter(i => {
            const r = detectRarityLevel(i);
            const isFocus = norm(i.name).includes('foco') || norm(i.name).includes('componentes') || norm(i.name).includes('simbolo');
            return isFocus || (r >= 0 && r <= sizeCfg.maxRarity);
        });
    } else if (type === 'blackmarket') {
        pool = all.filter(i => {
            const r = detectRarityLevel(i);
            const n = norm(i.name);
            return n.includes('veneno') || n.includes('ladrao') || n.includes('disfarce') || n.includes('falsific') || (r >= 1 && r <= sizeCfg.maxRarity);
        });
    }

    if (pool.length === 0) pool = all;
    const chosen = shuffle(pool).slice(0, targetCount);

    return chosen.map(item => {
        const baseGp = estimateBaseGp(item);
        const rarity = detectRarityLevel(item);
        const qty = rarity >= 1 ? 1 : (item.type === 'consumable' ? randInt(1, 5) : randInt(1, 4));
        return {
            id: `st_${Math.random().toString(36).slice(2, 7)}`,
            name: item.name,
            qty,
            baseGp,
            priceGp: Math.max(0.01, baseGp * mult),
            desc: item.summary || ''
        };
    });
}

function generateShopObject(type, sizeKey, economy, cityId = '') {
    const names = SHOP_NAMES[type] || SHOP_NAMES.general;
    return {
        id: `shop_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        name: pick(names),
        type,
        size: sizeKey,
        economy: Number(economy) || 1,
        cityId: cityId || '',
        merchant: {
            name: pick(MERCHANT_NAMES),
            race: pick(MERCHANT_RACES),
            trait: pick(MERCHANT_TRAITS),
            hook: pick(MERCHANT_HOOKS)
        },
        rumors: type === 'tavern' ? shuffle(TAVERN_RUMORS).slice(0, 3) : [],
        stock: buildStockForShop(type, sizeKey, economy),
        notes: ''
    };
}

// ==========================================
// API PARA ABRIR LOJA A PARTIR DA ABA MAPAS
// ==========================================

export function setShopUiTarget({ shopId = null, cityId = '' } = {}) {
    const state = ensureShopsState();
    if (shopId && state.shops.some(s => s.id === shopId)) {
        shopUi.mode = 'saved';
        shopUi.activeShopId = shopId;
        shopUi.cityFilter = 'all';
    } else if (cityId) {
        shopUi.mode = 'generator';
        shopUi.genCityId = cityId;
        shopUi.draft = generateShopObject(shopUi.genType, shopUi.genSize, shopUi.genEconomy, cityId);
    }
}

// ==========================================
// RENDERIZAÇÃO DA SUB-ABA LOJAS
// ==========================================

export function renderShopsSubtab(container) {
    if (!container) return;
    const state = ensureShopsState();
    const cities = state.maps || [];
    const cityNameById = new Map(cities.map(c => [c.id, c.name]));

    const activeSaved = shopUi.activeShopId
        ? state.shops.find(s => s.id === shopUi.activeShopId) || null
        : null;

    container.innerHTML = `
        <div class="ddb-box dm-lookup-card dm-shop-wrap">
            <div class="dm-lookup-mode-btns" style="margin-bottom:8px;">
                <button type="button" class="dm-seg-btn ${shopUi.mode === 'saved' ? 'active' : ''}" data-shop-mode="saved">
                    SALVAS (${state.shops.length})
                </button>
                <button type="button" class="dm-seg-btn ${shopUi.mode === 'generator' ? 'active' : ''}" data-shop-mode="generator">
                    + GERADOR DE LOJA
                </button>
            </div>

            ${shopUi.mode === 'generator'
                ? renderGeneratorView(cities)
                : (activeSaved
                    ? renderShopDetailView(activeSaved, cities, false)
                    : renderSavedShopsList(state.shops, cities, cityNameById))
            }
        </div>
    `;

    bindShopEvents(container, state, cities);
}

function renderGeneratorView(cities) {
    return `
        <div class="dm-shop-gen-controls">
            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>TIPO</span>
                    <select id="shop-gen-type" class="dm-campaign-select">
                        ${Object.entries(SHOP_TYPES).map(([k, v]) =>
                            `<option value="${k}" ${shopUi.genType === k ? 'selected' : ''}>${esc(v.label)}</option>`
                        ).join('')}
                    </select>
                </label>
                <label class="dm-hb-field">
                    <span>PORTE</span>
                    <select id="shop-gen-size" class="dm-campaign-select">
                        ${Object.entries(SETTLEMENT_SIZES).map(([k, v]) =>
                            `<option value="${k}" ${shopUi.genSize === k ? 'selected' : ''}>${esc(v.label)}</option>`
                        ).join('')}
                    </select>
                </label>
            </div>

            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>ECONOMIA</span>
                    <select id="shop-gen-eco" class="dm-campaign-select">
                        ${ECONOMY_MODS.map(e =>
                            `<option value="${e.val}" ${Number(shopUi.genEconomy) === e.val ? 'selected' : ''}>${esc(e.label)}</option>`
                        ).join('')}
                    </select>
                </label>
                <label class="dm-hb-field">
                    <span>CIDADE (OPCIONAL)</span>
                    <select id="shop-gen-city" class="dm-campaign-select">
                        <option value="">Sem cidade</option>
                        ${cities.map(c =>
                            `<option value="${esc(c.id)}" ${shopUi.genCityId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`
                        ).join('')}
                    </select>
                </label>
            </div>

            <button type="button" class="btn-small" id="btn-shop-roll" style="width:100%;">GERAR LOJA ALEATÓRIA</button>
        </div>

        ${shopUi.draft ? renderShopDetailView(shopUi.draft, cities, true) : '<p class="empty-msg">Escolha o tipo, porte e clique em <strong>GERAR LOJA ALEATÓRIA</strong>.</p>'}
    `;
}

function renderSavedShopsList(shops, cities, cityNameById) {
    const filtered = shops.filter(s => {
        if (shopUi.cityFilter === 'all') return true;
        if (shopUi.cityFilter === 'none') return !s.cityId;
        return s.cityId === shopUi.cityFilter;
    });

    return `
        <div class="dm-lookup-filter-row" style="margin-bottom:8px;">
            <select id="shop-city-filter" class="dm-campaign-select">
                <option value="all" ${shopUi.cityFilter === 'all' ? 'selected' : ''}>Todas as Cidades (${shops.length})</option>
                <option value="none" ${shopUi.cityFilter === 'none' ? 'selected' : ''}>Sem cidade</option>
                ${cities.map(c => {
                    const cnt = shops.filter(s => s.cityId === c.id).length;
                    return `<option value="${esc(c.id)}" ${shopUi.cityFilter === c.id ? 'selected' : ''}>${esc(c.name)} (${cnt})</option>`;
                }).join('')}
            </select>
        </div>

        <div class="dm-shop-list">
            ${filtered.length === 0
                ? '<p class="empty-msg">Nenhuma loja salva ainda.<br>Use <strong>+ GERADOR DE LOJA</strong> para criar e vincular a uma cidade.</p>'
                : filtered.map(s => {
                    const cityName = s.cityId ? cityNameById.get(s.cityId) : '';
                    const typeLabel = SHOP_TYPES[s.type]?.label || s.type;
                    return `
                        <div class="dm-shop-card" data-open-shop="${esc(s.id)}">
                            <div class="dm-shop-card-top">
                                <strong>${esc(s.name)}</strong>
                                <span class="dm-mini-pill">${esc(typeLabel)}</span>
                            </div>
                            <div class="dm-shop-card-sub">
                                <span>${esc(s.merchant?.name || 'Mercador')} (${esc(s.merchant?.race || '')}) • ${s.stock?.length || 0} itens</span>
                                ${cityName ? `<span class="dm-map-realm-tag">${esc(cityName)}</span>` : ''}
                            </div>
                        </div>
                    `;
                }).join('')
            }
        </div>
    `;
}

function renderShopDetailView(shop, cities, isDraft) {
    const typeLabel = SHOP_TYPES[shop.type]?.label || shop.type;
    return `
        <div class="dm-shop-detail">
            ${!isDraft ? '<button type="button" class="btn-outline" id="btn-shop-back" style="align-self:flex-start;">← VOLTAR À LISTA</button>' : ''}

            <div class="dm-hb-form-grid-2">
                <label class="dm-hb-field">
                    <span>NOME DA LOJA</span>
                    <input type="text" id="shop-ed-name" class="dm-campaign-input" value="${esc(shop.name)}">
                </label>
                <label class="dm-hb-field">
                    <span>CIDADE VINCULADA</span>
                    <select id="shop-ed-city" class="dm-campaign-select">
                        <option value="">Sem cidade</option>
                        ${cities.map(c =>
                            `<option value="${esc(c.id)}" ${shop.cityId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`
                        ).join('')}
                    </select>
                </label>
            </div>

            <div class="dm-shop-merchant-box">
                <div class="dm-shop-card-top">
                    <strong>${esc(shop.merchant?.name)} (${esc(shop.merchant?.race)})</strong>
                    <span class="dm-mini-pill">${esc(typeLabel)}</span>
                </div>
                <div class="label-xs">${esc(shop.merchant?.trait)}</div>
                <div class="dm-shop-hook">Gancho: ${esc(shop.merchant?.hook)}</div>
            </div>

            ${shop.rumors?.length ? `
                <div class="dm-shop-rumors">
                    <span class="label-xs">RUMORES DA TAVERNA</span>
                    ${shop.rumors.map(r => `<div class="dm-shop-rumor-line">• ${esc(r)}</div>`).join('')}
                </div>
            ` : ''}

            <div class="dm-session-entries-head">
                <span class="label-xs">ESTOQUE (${shop.stock.length})</span>
                <button type="button" class="btn-outline" id="btn-shop-reroll-stock">ROLAR ESTOQUE</button>
            </div>

            <div class="dm-shop-stock-list">
                ${shop.stock.map((it, idx) => `
                    <div class="dm-shop-stock-row">
                        <div class="dm-shop-stock-info">
                            <strong>${esc(it.name)}</strong>
                            <span class="label-xs">${esc(formatPrice(it.priceGp))}${it.desc ? ` • ${esc(it.desc)}` : ''}</span>
                        </div>
                        <div class="dm-shop-stock-ctrl">
                            <button type="button" class="btn-outline dm-shop-qty-btn" data-st-dec="${idx}">-</button>
                            <span class="dm-shop-qty">${it.qty}</span>
                            <button type="button" class="btn-outline dm-shop-qty-btn" data-st-inc="${idx}">+</button>
                            <button type="button" class="btn-del" data-st-del="${idx}" title="Remover item">×</button>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="dm-shop-add-manual">
                <input type="text" id="shop-add-name" class="dm-campaign-input" placeholder="Adicionar item manual...">
                <input type="number" id="shop-add-gp" class="dm-campaign-input" style="width:72px;" min="0" step="0.1" placeholder="po">
                <button type="button" class="btn-outline" id="btn-shop-add-item">+</button>
            </div>

            <div class="dm-shop-footer-actions">
                ${isDraft
                    ? '<button type="button" class="btn-small" id="btn-shop-save" style="flex:1;">SALVAR LOJA NA CAMPANHA</button>'
                    : '<button type="button" class="btn-outline dm-hb-del-btn" id="btn-shop-delete">EXCLUIR LOJA</button>'
                }
            </div>
        </div>
    `;
}

function bindShopEvents(container, state, cities) {
    container.querySelectorAll('[data-shop-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
            shopUi.mode = btn.dataset.shopMode;
            if (shopUi.mode === 'saved') shopUi.activeShopId = null;
            renderShopsSubtab(container);
        });
    });

    container.querySelector('#shop-gen-type')?.addEventListener('change', (e) => { shopUi.genType = e.target.value; });
    container.querySelector('#shop-gen-size')?.addEventListener('change', (e) => { shopUi.genSize = e.target.value; });
    container.querySelector('#shop-gen-eco')?.addEventListener('change', (e) => { shopUi.genEconomy = parseFloat(e.target.value) || 1; });
    container.querySelector('#shop-gen-city')?.addEventListener('change', (e) => { shopUi.genCityId = e.target.value; });

    container.querySelector('#btn-shop-roll')?.addEventListener('click', () => {
        shopUi.draft = generateShopObject(shopUi.genType, shopUi.genSize, shopUi.genEconomy, shopUi.genCityId);
        renderShopsSubtab(container);
    });

    container.querySelector('#shop-city-filter')?.addEventListener('change', (e) => {
        shopUi.cityFilter = e.target.value;
        renderShopsSubtab(container);
    });

    container.querySelectorAll('[data-open-shop]').forEach(card => {
        card.addEventListener('click', () => {
            shopUi.activeShopId = card.dataset.openShop;
            renderShopsSubtab(container);
        });
    });

    const targetShop = shopUi.mode === 'generator'
        ? shopUi.draft
        : state.shops.find(s => s.id === shopUi.activeShopId);

    if (!targetShop) return;

    const persistIfSaved = () => {
        if (shopUi.mode !== 'generator') saveDmState(true);
    };

    container.querySelector('#btn-shop-back')?.addEventListener('click', () => {
        shopUi.activeShopId = null;
        renderShopsSubtab(container);
    });

    container.querySelector('#shop-ed-name')?.addEventListener('change', (e) => {
        targetShop.name = e.target.value.trim() || 'Loja';
        persistIfSaved();
    });

    container.querySelector('#shop-ed-city')?.addEventListener('change', (e) => {
        targetShop.cityId = e.target.value;
        persistIfSaved();
        window.dispatchEvent(new CustomEvent('ts:shopsChanged'));
    });

    container.querySelector('#btn-shop-reroll-stock')?.addEventListener('click', () => {
        targetShop.stock = buildStockForShop(targetShop.type, targetShop.size || 'cidade', targetShop.economy || 1);
        persistIfSaved();
        renderShopsSubtab(container);
    });

    container.querySelectorAll('[data-st-dec]').forEach(btn => {
        btn.addEventListener('click', () => {
            const it = targetShop.stock[parseInt(btn.dataset.stDec, 10)];
            if (it && it.qty > 0) {
                it.qty--;
                persistIfSaved();
                renderShopsSubtab(container);
            }
        });
    });

    container.querySelectorAll('[data-st-inc]').forEach(btn => {
        btn.addEventListener('click', () => {
            const it = targetShop.stock[parseInt(btn.dataset.stInc, 10)];
            if (it) {
                it.qty++;
                persistIfSaved();
                renderShopsSubtab(container);
            }
        });
    });

    container.querySelectorAll('[data-st-del]').forEach(btn => {
        btn.addEventListener('click', () => {
            targetShop.stock.splice(parseInt(btn.dataset.stDel, 10), 1);
            persistIfSaved();
            renderShopsSubtab(container);
        });
    });

    container.querySelector('#btn-shop-add-item')?.addEventListener('click', () => {
        const name = container.querySelector('#shop-add-name')?.value.trim();
        const gp = parseFloat(container.querySelector('#shop-add-gp')?.value) || 1;
        if (!name) return;
        targetShop.stock.unshift({
            id: `st_${Date.now()}`,
            name,
            qty: 1,
            baseGp: gp,
            priceGp: gp,
            desc: 'Item manual'
        });
        persistIfSaved();
        renderShopsSubtab(container);
    });

    container.querySelector('#btn-shop-save')?.addEventListener('click', () => {
        state.shops.unshift(structuredClone(targetShop));
        saveDmState(true);
        shopUi.activeShopId = targetShop.id;
        shopUi.draft = null;
        shopUi.mode = 'saved';
        window.dispatchEvent(new CustomEvent('ts:shopsChanged'));
        renderShopsSubtab(container);
        showToast(`Loja <strong>${esc(targetShop.name)}</strong> salva na campanha!`, 2600);
    });

    container.querySelector('#btn-shop-delete')?.addEventListener('click', () => {
        state.shops = state.shops.filter(s => s.id !== targetShop.id);
        shopUi.activeShopId = null;
        saveDmState(true);
        window.dispatchEvent(new CustomEvent('ts:shopsChanged'));
        renderShopsSubtab(container);
        showToast(`Loja <strong>${esc(targetShop.name)}</strong> excluída.`, 2400);
    });
}