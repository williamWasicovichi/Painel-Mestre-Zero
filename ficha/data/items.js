import { PHB_WEAPONS } from './weapons.js';
import { PHB_ARMORS } from './armors.js';
import { GEAR_AND_MAGIC_ITEMS } from './magic_items.js';
import { DMG_MAGIC_ITEMS } from './dmg_items.js';

// Itens do PHB usados nos Pacotes de Equipamento que não estavam em magic_items.js
const PHB_EXTRA_ITEMS = [
    { id: 'phb_backpack', name: 'Mochila', type: 'gear', isContainer: true, source: 'PHB', summary: 'Contêiner • 30 lb. de capacidade • 5 lb. vazia' },
    { id: 'phb_ball_bearings', name: 'Esferas de Aço (1.000)', type: 'consumable', consumable: true, source: 'PHB', summary: 'Cobre área 10×10 ft. • TR DES CD 10 ou cai no chão • 2 lb.' },
    { id: 'phb_string_10ft', name: 'Fio / Barbante (10 ft.)', type: 'gear', source: 'PHB', summary: 'Útil para armadilhas e amarrações • 0 lb.' },
    { id: 'phb_crowbar', name: 'Pé de Cabra', type: 'gear', source: 'PHB', summary: 'Vantagem em testes de FOR com alavanca • 5 lb.' },
    { id: 'phb_lantern_hooded', name: 'Lanterna Furta-Fogo', type: 'gear', source: 'PHB', summary: 'Luz 30 ft. (+30 ft. penumbra) por 6h com 1 frasco de óleo • 2 lb.' },
    { id: 'phb_oil_flask', name: 'Óleo (frasco)', type: 'consumable', consumable: true, source: 'PHB', summary: 'Combustível de lanterna ou arremesso (+5 fogo se aceso) • 1 lb.' },
    { id: 'phb_alms_box', name: 'Caixa de Esmolas', type: 'gear', source: 'PHB', summary: 'Pequena caixa para doações e oferendas' },
    { id: 'phb_incense', name: 'Incenso (bloco)', type: 'consumable', consumable: true, source: 'PHB', summary: 'Usado em rituais e cerimônias religiosas' },
    { id: 'phb_censer', name: 'Incensário', type: 'gear', source: 'PHB', summary: 'Recipiente para queimar incenso' },
    { id: 'phb_sand_bag', name: 'Saquinho com Areia', type: 'gear', source: 'PHB', summary: 'Para secar tinta em pergaminhos' },
    { id: 'phb_small_knife', name: 'Pequena Faca', type: 'gear', source: 'PHB', summary: 'Para aparar penas e cortar pergaminho' }
];

// Conteúdo real dos 7 Pacotes do PHB (cada pacote vira um contêiner expansível)
export const PACK_CONTENTS = {
    phb_burglars_pack: [
        { id: 'phb_ball_bearings', qty: 1 },
        { id: 'phb_string_10ft', qty: 1 },
        { id: 'phb_bell', qty: 1 },
        { id: 'phb_candle', qty: 5 },
        { id: 'phb_crowbar', qty: 1 },
        { id: 'phb_hammer', qty: 1 },
        { id: 'phb_piton', qty: 10 },
        { id: 'phb_lantern_hooded', qty: 1 },
        { id: 'phb_oil_flask', qty: 2 },
        { id: 'phb_rations_1day', qty: 5 },
        { id: 'phb_tinderbox', qty: 1 },
        { id: 'phb_waterskin', qty: 1 },
        { id: 'phb_rope_hempen_50ft', qty: 1 }
    ],
    phb_diplomats_pack: [
        { id: 'phb_case_map_scroll', qty: 2 },
        { id: 'phb_clothes_fine', qty: 1 },
        { id: 'phb_ink_bottle', qty: 1 },
        { id: 'phb_ink_pen', qty: 1 },
        { id: 'phb_lamp', qty: 1 },
        { id: 'phb_oil_flask', qty: 2 },
        { id: 'phb_paper', qty: 5 },
        { id: 'phb_perfume', qty: 1 },
        { id: 'phb_sealing_wax', qty: 1 },
        { id: 'phb_soap', qty: 1 }
    ],
    phb_dungeoneers_pack: [
        { id: 'phb_crowbar', qty: 1 },
        { id: 'phb_hammer', qty: 1 },
        { id: 'phb_piton', qty: 10 },
        { id: 'phb_torch', qty: 10 },
        { id: 'phb_tinderbox', qty: 1 },
        { id: 'phb_rations_1day', qty: 10 },
        { id: 'phb_waterskin', qty: 1 },
        { id: 'phb_rope_hempen_50ft', qty: 1 }
    ],
    phb_entertainers_pack: [
        { id: 'phb_bedroll', qty: 1 },
        { id: 'phb_clothes_costume', qty: 2 },
        { id: 'phb_candle', qty: 5 },
        { id: 'phb_rations_1day', qty: 5 },
        { id: 'phb_waterskin', qty: 1 },
        { id: 'phb_disguise_kit', qty: 1 }
    ],
    phb_explorers_pack: [
        { id: 'phb_bedroll', qty: 1 },
        { id: 'phb_mess_kit', qty: 1 },
        { id: 'phb_tinderbox', qty: 1 },
        { id: 'phb_torch', qty: 10 },
        { id: 'phb_rations_1day', qty: 10 },
        { id: 'phb_waterskin', qty: 1 },
        { id: 'phb_rope_hempen_50ft', qty: 1 }
    ],
    phb_priests_pack: [
        { id: 'phb_blanket', qty: 1 },
        { id: 'phb_candle', qty: 10 },
        { id: 'phb_tinderbox', qty: 1 },
        { id: 'phb_alms_box', qty: 1 },
        { id: 'phb_incense', qty: 2 },
        { id: 'phb_censer', qty: 1 },
        { id: 'phb_robes', qty: 1 },
        { id: 'phb_rations_1day', qty: 2 },
        { id: 'phb_waterskin', qty: 1 }
    ],
    phb_scholars_pack: [
        { id: 'phb_book', qty: 1 },
        { id: 'phb_ink_bottle', qty: 1 },
        { id: 'phb_ink_pen', qty: 1 },
        { id: 'phb_parchment', qty: 10 },
        { id: 'phb_sand_bag', qty: 1 },
        { id: 'phb_small_knife', qty: 1 }
    ]
};

const CONTAINER_IDS = new Set([
    'phb_backpack', 'phb_chest', 'phb_barrel', 'phb_basket', 'phb_pouch',
    'phb_sack', 'phb_quiver', 'phb_case_crossbow_bolt', 'phb_case_map_scroll',
    ...Object.keys(PACK_CONTENTS)
]);

const CONSUMABLE_OVERRIDES = {
    phb_torch: { consumable: true },
    phb_rations_1day: { consumable: true },
    phb_candle: { consumable: true },
    phb_chalk: { consumable: true },
    phb_paper: { consumable: true },
    phb_parchment: { consumable: true },
    phb_feed: { consumable: true },
    phb_crossbow_bolts_20: { consumable: true, defaultQty: 20 },
    phb_arrows_20: { consumable: true, defaultQty: 20 },
    phb_blowgun_needles_50: { consumable: true, defaultQty: 50 },
    phb_sling_bullets_20: { consumable: true, defaultQty: 20 },
    phb_spikes_iron_10: { defaultQty: 10 }
};

const EXPLICIT_CHARGES = {
    phb_healers_kit: { chargesMax: 10, chargesRecovery: 'none' },
    tce_shadowfell_brand_tattoo: { chargesMax: 1, chargesRecovery: 'dawn', advSkills: ['stealth'] }
};

function enrichItem(raw) {
    if (!raw || !raw.id) return raw;
    const item = { ...raw };

    if (CONTAINER_IDS.has(item.id)) item.isContainer = true;
    if (PACK_CONTENTS[item.id]) item.packContents = PACK_CONTENTS[item.id];
    if (CONSUMABLE_OVERRIDES[item.id]) Object.assign(item, CONSUMABLE_OVERRIDES[item.id]);
    if (EXPLICIT_CHARGES[item.id]) Object.assign(item, EXPLICIT_CHARGES[item.id]);

    // Auto-detecta cargas descritas em itens XGE/TCE (ex.: "3 cargas/dia", "1x/dia")
    if (!item.chargesMax && item.summary && item.type !== 'consumable') {
        const sum = String(item.summary);
        const mCharges = sum.match(/(\d+)\s*cargas\s*\/\s*dia/i);
        if (mCharges) {
            item.chargesMax = parseInt(mCharges[1], 10);
            item.chargesRecovery = 'dawn';
            if (item.chargesMax === 3) item.chargesRoll = '1d3';
            else if (item.chargesMax === 7) item.chargesRoll = '1d6+1';
            else if (item.chargesMax === 10) item.chargesRoll = '1d6+4';
        } else if (/\b1x\s*\/\s*dia\b/i.test(sum)) {
            item.chargesMax = 1;
            item.chargesRecovery = 'dawn';
        }
    }

    return item;
}

const rawItems = [
    ...PHB_WEAPONS,
    ...PHB_ARMORS,
    ...GEAR_AND_MAGIC_ITEMS,
    ...PHB_EXTRA_ITEMS,
    ...DMG_MAGIC_ITEMS
];

const uniqueById = new Map();
rawItems.forEach(item => {
    if (item && item.id) {
        uniqueById.set(item.id, enrichItem(item));
    }
});

export const OFFICIAL_ITEMS = Array.from(uniqueById.values());