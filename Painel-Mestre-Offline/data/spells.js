import { OFFICIAL_SPELLS as LEGACY_SPELLS } from './spells/legacy.js';
import { SPELLS_LVL_0 } from './spells/level0.js';
import { SPELLS_LVL_1 } from './spells/level1.js';
import { SPELLS_LVL_2 } from './spells/level2.js';
import { SPELLS_LVL_3 } from './spells/level3.js';
import { SPELLS_LVL_4 } from './spells/level4.js';
import { SPELLS_LVL_5 } from './spells/level5.js';
import { SPELLS_LVL_6 } from './spells/level6.js';
import { SPELLS_LVL_7 } from './spells/level7.js';
import { SPELLS_LVL_8 } from './spells/level8.js';
import { SPELLS_LVL_9 } from './spells/level9.js';

const rawSpells = [
    ...LEGACY_SPELLS,
    ...SPELLS_LVL_0,
    ...SPELLS_LVL_1,
    ...SPELLS_LVL_2,
    ...SPELLS_LVL_3,
    ...SPELLS_LVL_4,
    ...SPELLS_LVL_5,
    ...SPELLS_LVL_6,
    ...SPELLS_LVL_7,
    ...SPELLS_LVL_8,
    ...SPELLS_LVL_9,
];

const uniqueById = new Map();
rawSpells.forEach(spell => {
    if (spell && spell.id) {
        uniqueById.set(spell.id, spell);
    }
});

export const OFFICIAL_SPELLS = Array.from(uniqueById.values());