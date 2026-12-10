/**
 * Detects base-game assets that js/params.js locks behind a DLC.
 *
 * Product.available and Need.available are "at least one listed DLC is checked", so a stray
 * dlcUnlocks on a base-game product or need removes it (and the consumption it drives) for every
 * player without that DLC. Used by scripts/check-base-product-dlc-locks.js (build gate) and
 * tests/computed/base-products-not-dlc-locked.spec.ts.
 *
 * Every finding is `{ type, guid, name, dlcs: [{ guid, id }] }`, `type` being the params array
 * the asset lives in (`products`, `needs`, `items`, ...).
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const JS_DIR = path.resolve(__dirname, '../../js');

/** Parses a params file (`if(window.params == null)window.params={...}`) in an isolated VM context. */
function loadParams(fileName) {
    const src = fs.readFileSync(path.join(JS_DIR, fileName), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(src, sandbox);
    return sandbox.window.params;
}

const hasDlc = (asset) => (asset.dlcUnlocks || []).length > 0;

/** Top-level params arrays whose elements are assets with a guid. */
function assetTypes(params) {
    return Object.keys(params).filter((key) => {
        const value = params[key];
        return Array.isArray(value) && value.length > 0 && value[0] && typeof value[0] === 'object' && 'guid' in value[0];
    });
}

function describeLock(type, asset, params) {
    const dlcNames = new Map((params.dlcs || []).map((d) => [d.guid, d.id || d.name]));
    return {
        type,
        guid: asset.guid,
        name: (asset.locaText && asset.locaText.english) || asset.name,
        dlcs: asset.dlcUnlocks.map((guid) => ({ guid, id: dlcNames.get(guid) || String(guid) })),
    };
}

/** Assets without dlcUnlocks in the base-game dump that carry dlcUnlocks in the current params. */
function findLockedComparedToBase(base, current) {
    const locks = [];
    for (const type of assetTypes(base)) {
        const currentByGuid = new Map((current[type] || []).map((a) => [a.guid, a]));
        for (const baseAsset of base[type]) {
            const asset = currentByGuid.get(baseAsset.guid);
            if (!hasDlc(baseAsset) && asset && hasDlc(asset)) locks.push(describeLock(type, asset, current));
        }
    }
    return locks;
}

/** Products with at least one factory without dlcUnlocks that still carry dlcUnlocks themselves. */
function findLockedWithBaseFactory(current) {
    const baseFactoryOutputs = new Set();
    for (const factory of current.factories) {
        if (hasDlc(factory)) continue;
        for (const output of factory.outputs || []) baseFactoryOutputs.add(output.product);
    }
    return current.products
        .filter((p) => baseFactoryOutputs.has(p.guid) && hasDlc(p))
        .map((p) => describeLock('products', p, current));
}

/** Union of all detections, one entry per asset, ordered by type and guid. */
function findDlcLockedBaseAssets() {
    const current = loadParams('params.js');
    const found = findLockedWithBaseFactory(current);
    if (fs.existsSync(path.join(JS_DIR, 'params-base.js'))) {
        found.push(...findLockedComparedToBase(loadParams('params-base.js'), current));
    }
    const byKey = new Map(found.map((lock) => [`${lock.type}:${lock.guid}`, lock]));
    return [...byKey.values()].sort((a, b) => a.type.localeCompare(b.type) || a.guid - b.guid);
}

/** One line per lock: `guid english_name dlc_it_locks`. */
function formatLock(lock) {
    return `${lock.guid} ${lock.name} ${lock.dlcs.map((d) => `${d.id}(${d.guid})`).join(', ')}`;
}

module.exports = {
    loadParams,
    findLockedComparedToBase,
    findLockedWithBaseFactory,
    findDlcLockedBaseAssets,
    formatLock,
};
