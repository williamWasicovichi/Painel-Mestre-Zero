import { PHB_WEAPONS } from './weapons.js';
import { PHB_ARMORS } from './armors.js';
import { GEAR_AND_MAGIC_ITEMS } from './magic_items.js';
import { DMG_MAGIC_ITEMS } from './dmg_items.js';

const rawItems = [
    ...PHB_WEAPONS,
    ...PHB_ARMORS,
    ...GEAR_AND_MAGIC_ITEMS,
    ...DMG_MAGIC_ITEMS
];

const uniqueById = new Map();
rawItems.forEach(item => {
    if (item && item.id) {
        uniqueById.set(item.id, item);
    }
});

export const OFFICIAL_ITEMS = Array.from(uniqueById.values());