import { test, expect } from '@playwright/test';

// Regression guard for the asset extractor's DLC tagging. Product.available and Need.available are
// "at least one listed DLC is checked", so a base-game product or need carrying dlcUnlocks
// disappears for every player without that DLC, even though a base-game factory still produces the
// product or a base-game residence still consumes the need (release 4.0 locked Wine, Grapes,
// Lavender, Honeycombs, Lard and Soap, and the Wine and Soap needs, behind DLC03 this way). A DLC
// factory that adds supply for a base-game good must not gate the good itself. The comparison with
// params-base.js covers every asset type (items, effects, needs, ...); whether a need belongs to the
// base game cannot be derived from the residences, because DLC residences carry no dlcUnlocks either.
//
// The detection lives in scripts/lib/dlc-locked-products.js, shared with the build gate
// (npm run check-base-product-dlc-locks, run by prebuild). Findings are listed as
// `guid english_name dlc_it_locks`.
const {
    loadParams, findLockedComparedToBase, findLockedWithBaseFactory, formatLock,
} = require('../../scripts/lib/dlc-locked-products');

test.describe('Base-game assets are never DLC-locked', () => {
    test('no asset ungated in params-base.js carries dlcUnlocks in params.js', () => {
        const base = loadParams('params-base.js');
        expect(base.products.filter((p: any) => !(p.dlcUnlocks || []).length).length).toBeGreaterThan(0);

        const locked = findLockedComparedToBase(base, loadParams('params.js')).map((l: any) => `${l.type}: ${formatLock(l)}`);
        expect(locked).toEqual([]);
    });

    test('a product with at least one base-game factory has no dlcUnlocks', () => {
        const current = loadParams('params.js');
        expect(current.factories.some((f: any) => !(f.dlcUnlocks || []).length)).toBe(true);

        expect(findLockedWithBaseFactory(current).map(formatLock)).toEqual([]);
    });
});
