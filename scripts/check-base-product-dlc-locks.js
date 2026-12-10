#!/usr/bin/env node

/**
 * Build gate: fails when js/params.js locks a base-game asset (product, need, item, ...) behind a DLC.
 * Prints the findings grouped by asset type, one line per asset: `guid english_name dlc_it_locks`.
 */

const { findDlcLockedBaseAssets, formatLock } = require('./lib/dlc-locked-products');

const locks = findDlcLockedBaseAssets();

if (locks.length > 0) {
    console.error(`js/params.js locks ${locks.length} base-game asset(s) behind a DLC (guid english_name dlc_it_locks):`);
    for (const type of [...new Set(locks.map((lock) => lock.type))]) {
        console.error(`${type}:`);
        for (const lock of locks.filter((l) => l.type === type)) console.error(`  ${formatLock(lock)}`);
    }
    console.error('An asset that is ungated in js/params-base.js, and a product with a base-game factory, must have no dlcUnlocks. Fix the asset extractor and regenerate js/params.js.');
    process.exit(1);
}

console.log('check-base-product-dlc-locks: no base-game asset is DLC-locked.');
