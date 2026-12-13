export const PHB_WEAPONS = [
    // ARMAS SIMPLES CORPO A CORPO
    { id: 'phb_dagger', name: 'Adaga', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d4', damageType: 'Perfuração', range: '20/60 ft.', properties: ['finesse', 'light', 'thrown'], magicBonus: 0 },
    { id: 'phb_javelin', name: 'Azagaia', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d6', damageType: 'Perfuração', range: '30/120 ft.', properties: ['thrown'], magicBonus: 0 },
    { id: 'phb_quarterstaff', name: 'Bordão', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d6', versatileDamage: '1d8', damageType: 'Concussão', range: '5 ft.', properties: ['versatile'], magicBonus: 0 },
    { id: 'phb_club', name: 'Clava', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d4', damageType: 'Concussão', range: '5 ft.', properties: ['light'], magicBonus: 0 },
    { id: 'phb_greatclub', name: 'Clava Grande', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d8', damageType: 'Concussão', range: '5 ft.', properties: ['two-handed'], magicBonus: 0 },
    { id: 'phb_sickle', name: 'Foice Curta', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d4', damageType: 'Corte', range: '5 ft.', properties: ['light'], magicBonus: 0 },
    { id: 'phb_spear', name: 'Lança', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d6', versatileDamage: '1d8', damageType: 'Perfuração', range: '20/60 ft.', properties: ['thrown', 'versatile'], magicBonus: 0 },
    { id: 'phb_mace', name: 'Maça', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d6', damageType: 'Concussão', range: '5 ft.', properties: [], magicBonus: 0 },
    { id: 'phb_handaxe', name: 'Machadinha', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d6', damageType: 'Corte', range: '20/60 ft.', properties: ['light', 'thrown'], magicBonus: 0 },
    { id: 'phb_light_hammer', name: 'Martelo Leve', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d4', damageType: 'Concussão', range: '20/60 ft.', properties: ['light', 'thrown'], magicBonus: 0 },

    // ARMAS SIMPLES À DISTÂNCIA
    { id: 'phb_shortbow', name: 'Arco Curto', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d6', damageType: 'Perfuração', range: '80/320 ft.', properties: ['ranged', 'two-handed'], magicBonus: 0 },
    { id: 'phb_light_crossbow', name: 'Besta Leve', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d8', damageType: 'Perfuração', range: '80/320 ft.', properties: ['ranged', 'loading', 'two-handed'], magicBonus: 0 },
    { id: 'phb_dart', name: 'Dardo', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d4', damageType: 'Perfuração', range: '20/60 ft.', properties: ['finesse', 'ranged', 'thrown'], magicBonus: 0 },
    { id: 'phb_sling', name: 'Funda', type: 'weapon', weaponCategory: 'simple', source: 'PHB', damage: '1d4', damageType: 'Concussão', range: '30/120 ft.', properties: ['ranged'], magicBonus: 0 },

    // ARMAS MARCIAIS CORPO A CORPO
    { id: 'phb_halberd', name: 'Alabarda', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d10', damageType: 'Corte', range: '10 ft.', properties: ['heavy', 'reach', 'two-handed'], magicBonus: 0 },
    { id: 'phb_whip', name: 'Chicote', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d4', damageType: 'Corte', range: '10 ft.', properties: ['finesse', 'reach'], magicBonus: 0 },
    { id: 'phb_scimitar', name: 'Cimitarra', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d6', damageType: 'Corte', range: '5 ft.', properties: ['finesse', 'light'], magicBonus: 0 },
    { id: 'phb_shortsword', name: 'Espada Curta', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d6', damageType: 'Perfuração', range: '5 ft.', properties: ['finesse', 'light'], magicBonus: 0 },
    { id: 'phb_greatsword', name: 'Espada Grande', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '2d6', damageType: 'Corte', range: '5 ft.', properties: ['heavy', 'two-handed'], magicBonus: 0 },
    { id: 'phb_longsword', name: 'Espada Longa', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', versatileDamage: '1d10', damageType: 'Corte', range: '5 ft.', properties: ['versatile'], magicBonus: 0 },
    { id: 'phb_glaive', name: 'Glaive', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d10', damageType: 'Corte', range: '10 ft.', properties: ['heavy', 'reach', 'two-handed'], magicBonus: 0 },
    { id: 'phb_lance', name: 'Lança de Montaria', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d12', damageType: 'Perfuração', range: '10 ft.', properties: ['reach', 'special'], magicBonus: 0 },
    { id: 'phb_morningstar', name: 'Maça-Estrela', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', damageType: 'Perfuração', range: '5 ft.', properties: [], magicBonus: 0 },
    { id: 'phb_battleaxe', name: 'Machado de Batalha', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', versatileDamage: '1d10', damageType: 'Corte', range: '5 ft.', properties: ['versatile'], magicBonus: 0 },
    { id: 'phb_greataxe', name: 'Machado Grande', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d12', damageType: 'Corte', range: '5 ft.', properties: ['heavy', 'two-handed'], magicBonus: 0 },
    { id: 'phb_maul', name: 'Malho', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '2d6', damageType: 'Concussão', range: '5 ft.', properties: ['heavy', 'two-handed'], magicBonus: 0 },
    { id: 'phb_flail', name: 'Mangual', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', damageType: 'Concussão', range: '5 ft.', properties: [], magicBonus: 0 },
    { id: 'phb_warhammer', name: 'Martelo de Guerra', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', versatileDamage: '1d10', damageType: 'Concussão', range: '5 ft.', properties: ['versatile'], magicBonus: 0 },
    { id: 'phb_war_pick', name: 'Picareta de Guerra', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', damageType: 'Perfuração', range: '5 ft.', properties: [], magicBonus: 0 },
    { id: 'phb_pike', name: 'Pique', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d10', damageType: 'Perfuração', range: '10 ft.', properties: ['heavy', 'reach', 'two-handed'], magicBonus: 0 },
    { id: 'phb_rapier', name: 'Rapieira', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', damageType: 'Perfuração', range: '5 ft.', properties: ['finesse'], magicBonus: 0 },
    { id: 'phb_trident', name: 'Tridente', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d6', versatileDamage: '1d8', damageType: 'Perfuração', range: '20/60 ft.', properties: ['thrown', 'versatile'], magicBonus: 0 },

    // ARMAS MARCIAIS À DISTÂNCIA
    { id: 'phb_longbow', name: 'Arco Longo', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d8', damageType: 'Perfuração', range: '150/600 ft.', properties: ['ranged', 'heavy', 'two-handed'], magicBonus: 0 },
    { id: 'phb_hand_crossbow', name: 'Besta de Mão', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d6', damageType: 'Perfuração', range: '30/120 ft.', properties: ['ranged', 'light', 'loading'], magicBonus: 0 },
    { id: 'phb_heavy_crossbow', name: 'Besta Pesada', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1d10', damageType: 'Perfuração', range: '100/400 ft.', properties: ['ranged', 'heavy', 'loading', 'two-handed'], magicBonus: 0 },
    { id: 'phb_net', name: 'Rede', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '0', damageType: 'Especial (Impede)', range: '5/15 ft.', properties: ['ranged', 'special', 'thrown'], magicBonus: 0 },
    { id: 'phb_blowgun', name: 'Zarabatana', type: 'weapon', weaponCategory: 'martial', source: 'PHB', damage: '1', damageType: 'Perfuração', range: '25/100 ft.', properties: ['ranged', 'loading'], magicBonus: 0 }
];