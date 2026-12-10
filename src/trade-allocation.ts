// Allocation of one destination's demand across several supplying islands (one-shot after an import, and on request).
//
// An imported game route that collects a good at several islands yields one calculator route per source. Only one of
// them can be the default supplier (it covers whatever the others do not); the others need fixed amounts (floors,
// `TradeRoute.userSetAmount`). The floors come from what each source can give:
//   surplus = max(0, built capacity of the product on the source - the source's own demand without routes)
// - supply covers demand (sum of surplus >= demand): every non-default source gets demand * surplus / sum of surplus,
//   the default (largest surplus) is the residual and carries its own share;
// - demand exceeds supply: every non-default source gets its full surplus, the default (largest surplus) absorbs the
//   shortfall, which the source-production indicator then shows.
// Ties in the surplus keep the current default, then go to the alphabetically first island name; a source that would
// close a cycle of default suppliers is skipped as default. The surplus does not depend on the export routes, so the allocation does not feed
// back into itself.
//
// `allocateAfterImport` is the one-shot step after an exchange import: governors without an amount supply from their
// harbour rates, the shares above are computed, and the preserved import entries learn the resulting state.

import { amountOf, governorRates, isGovernorSupplier, matchesSnapshot, maximumOf, rateKey, restoreSnapshot, suppliesFromHarbour } from './exchange/preserved';
import type { PreservedImport, StoredTradeRoute } from './exchange/types';
import { readExchangeData } from './route-analysis';
import type { Factory } from './factories';
import type { Product } from './production';
import type { TradeRoute } from './trade';
import type { Island } from './world';

export interface ShareSource {
    key: string;
    /** Tons per minute the source can give to this destination. */
    surplus: number;
}

export interface ShareResult {
    key: string;
    /** Fixed amount (t/min) of a non-default route; 0 for the default. */
    floor: number;
    isDefault: boolean;
}

const EPS = 1e-9;

/** `canBeDefault` excludes sources that must not become the default supplier (a cycle); the first allowed source wins. */
export function allocateShares(
    demand: number,
    sources: ShareSource[],
    canBeDefault: (key: string) => boolean = () => true,
    preferred?: string,
    keepPreferred = false,
): ShareResult[] {
    // Equal surplus keeps the preferred (current) default, then the alphabetically first island.
    const rank = (k: string): number => (k === preferred ? 0 : 1);
    const sorted = [...sources].sort((a, b) => b.surplus - a.surplus || rank(a.key) - rank(b.key) || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    const total = sorted.reduce((sum, s) => sum + Math.max(0, s.surplus), 0);
    const need = Math.max(0, demand);
    // keepPreferred: the default supplier stays where the user put it; only the floors of the others follow the surplus.
    const kept = keepPreferred ? sorted.find((s) => s.key === preferred && canBeDefault(s.key)) : undefined;
    const top = kept ?? sorted.find((s) => canBeDefault(s.key)) ?? sorted[0];
    return sorted.map((s) => {
        if (s === top) return { key: s.key, floor: 0, isDefault: true };
        const surplus = Math.max(0, s.surplus);
        const floor = total <= EPS ? 0 : total >= need ? (need * surplus) / total : surplus;
        return { key: s.key, floor, isDefault: false };
    });
}

/**
 * What an island can supply of the product in t/min without any trade: the built capacity of its factories
 * (constructed buildings, boost and extra-good factor) plus the output of its extra-good suppliers. Demand plays no part.
 */
export function builtCapacity(product: Product): number {
    let sum = 0;
    for (const f of product.factories as Factory[]) {
        if (!f.available()) continue;
        sum += (f.buildings.constructed() * f.boost() * 60 * f.extraGoodFactor()) / f.cycleTime;
    }
    for (const s of product.availableSuppliers()) if (s.type === 'extra_good') sum += s.currentProduction();
    return sum;
}

/** What a source can give to a destination: its built capacity beyond its own demand without routes. */
export function surplusOf(source: Product): number {
    return Math.max(0, builtCapacity(source) - source.totalDemandNoRoutes());
}

/** Demand of a destination that neither its built capacity, the fixed route floors nor its governor supply cover. */
export function openDemand(dest: Product, routes: TradeRoute[]): number {
    const floors = routes.filter((r) => r.toIslandProduct === dest).reduce((sum, r) => sum + r.userSetAmount(), 0);
    return Math.max(0, dest.totalDemand() - builtCapacity(dest) - floors - dest.governorSupply());
}

export interface SharesOptions {
    /** Leave groups alone that carry a floor set by hand (a group is untouched while every route floor is 0). */
    untouchedOnly: boolean;
    /** Keep the current default supplier of every group and update only the floors of the other routes. */
    keepDefault?: boolean;
    /** Destinations whose floors are set already. */
    exclude?: Set<Product>;
}

/** Groups of two or more island routes into one destination and product, keyed by the destination's product. */
function groupsOf(routes: TradeRoute[], minSize = 2): Map<Product, TradeRoute[]> {
    const groups = new Map<Product, TradeRoute[]>();
    for (const r of routes) {
        if (!r.active() || r.from.isAllIslands() || r.to.isAllIslands()) continue;
        const list = groups.get(r.toIslandProduct) ?? [];
        list.push(r);
        groups.set(r.toIslandProduct, list);
    }
    for (const [p, list] of groups) if (list.length < minSize) groups.delete(p);
    return groups;
}

/**
 * The default supplier is a built factory of the destination: the routes only cover what its built capacity cannot, as
 * fixed amounts split by the surplus of their sources. Returns whether a group was touched.
 */
function setFactoryFloors(dest: Product, group: TradeRoute[], factory: Factory, options: SharesOptions): boolean {
    if (factory.buildings.constructed() <= 0) return false;
    if (options.untouchedOnly && group.some((r) => r.userSetAmount() > 0)) return false;
    const capacity = (factory.buildings.constructed() * factory.boost() * 60 * factory.extraGoodFactor()) / factory.cycleTime;
    const others = dest.totalCurrentProduction() - factory.currentProduction() - group.reduce((sum, r) => sum + r.currentProduction(), 0);
    const need = Math.max(0, dest.totalDemand() - others - capacity);
    const surplus = group.map((r) => surplusOf(r.fromIslandProduct));
    const total = surplus.reduce((a, b) => a + b, 0);
    group.forEach((r, i) => {
        const floor = total <= EPS ? 0 : total <= need ? surplus[i] : (need * surplus[i]) / total;
        r.userSetAmount(floor);
        r.setDemand(floor);
    });
    return true;
}

/**
 * Sets the floors and the default supplier of every multi-source group whose default supplier is one of its routes.
 * Returns the number of groups changed. A group whose default supplier is a factory or passive trade is a hand-made
 * structure and stays as it is.
 */
export function recomputeShares(routes: TradeRoute[], options: SharesOptions): number {
    let changed = 0;
    for (const [dest, group] of groupsOf(routes, 1)) {
        if (options.exclude?.has(dest)) continue;
        const supplier = dest.defaultSupplier();
        if (supplier && supplier.type === 'factory') {
            if (setFactoryFloors(dest, group, supplier as Factory, options)) changed++;
            continue;
        }
        const current = supplier as TradeRoute | null;
        if (group.length < 2 || !current || !group.includes(current)) continue;
        if (options.untouchedOnly && group.some((r) => r.userSetAmount() > 0)) continue;

        const others = dest.totalCurrentProduction() - group.reduce((sum, r) => sum + r.currentProduction(), 0);
        const demand = Math.max(0, dest.totalDemand() - others);
        const byName = new Map(group.map((r) => [r.from.name(), r]));
        const sources = group.map((r) => ({
            key: r.from.name(),
            surplus: surplusOf(r.fromIslandProduct),
        }));
        const result = allocateShares(demand, sources, (key) => !(byName.get(key) as TradeRoute).fromIslandProduct.isSuppliedFrom(dest), current.from.name(), options.keepDefault === true);
        const next = byName.get(result.find((x) => x.isDefault)?.key as string) as TradeRoute;

        if (next !== current) {
            // The previous default is deleted when it loses the role with floor 0; a floor keeps it for the swap.
            const keep = current.userSetAmount();
            current.userSetAmount(keep > 0 ? keep : 1);
            next.setAsDefaultSupplier();
        }
        for (const x of result) {
            const route = byName.get(x.key) as TradeRoute;
            route.userSetAmount(x.floor);
            if (!x.isDefault) route.setDemand(x.floor);
        }
        changed++;
    }
    return changed;
}

// ---- the step after an import ----

interface IslandEntries {
    island: Island;
    ext: Record<string, unknown>;
    preserved: PreservedImport[];
}

function preservedOf(island: Island): IslandEntries | undefined {
    const raw: unknown = island.storage.getItem('exchange.ext');
    const ext = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!ext || !Array.isArray(ext.preservedImports) || !ext.preservedImports.length) return undefined;
    return { island, ext, preserved: ext.preservedImports as PreservedImport[] };
}

const storedRoute = (r: TradeRoute): StoredTradeRoute => ({
    productGUID: r.product.guid,
    from: r.from.name(),
    to: r.to.name(),
    userSetAmount: r.userSetAmount(),
    isDefaultSupplier: r.isDefaultSupplier(),
});

/**
 * Governor supply from harbour rates (R6): the marked entries are served in island order, then in the island's entry
 * order; each receiver gets what is left of the governor's rate, as far as its demand is open and the supplier's
 * `maximum` allows. A governor that is the default supplier covers what the island suppliers of the entry cannot; their
 * surplus is written as the floors of those routes. Returns the destinations whose floors are set that way.
 */
function allocateGovernors(owners: IslandEntries[], routes: TradeRoute[], settle: () => void): Set<Product> {
    const rates = governorRates(readExchangeData(localStorage.getItem('exchange.ext'), []).governorHarbours);
    // Amounts the file states count against the rate of their governor.
    const counted = new Set<string>();
    for (const o of owners) {
        for (const kept of o.preserved) {
            const pair = `${o.island.name()}|${kept.restore.product}`;
            if (!(kept.restore.governorSupply ?? 0) || counted.has(pair)) continue;
            for (const s of kept.entry.suppliers ?? []) {
                if (!isGovernorSupplier(s) || !amountOf(s)) continue;
                counted.add(pair);
                const key = rateKey(s.governor as number, kept.restore.product);
                const left = rates.get(key);
                if (left !== undefined) rates.set(key, Math.max(0, left - amountOf(s)));
            }
        }
    }

    const done = new Set<Product>();
    for (const o of owners) {
        const supplied = new Set<number>();
        for (const kept of o.preserved) {
            if (!kept.pendingGovernor) continue;
            delete kept.pendingGovernor;
            const dest = o.island.assetsMap.get(kept.restore.product) as Product | undefined;
            if (!dest) continue;
            const suppliers = kept.entry.suppliers ?? [];
            for (const s of suppliers) {
                if (!suppliesFromHarbour(kept.entry, s)) continue;
                const key = rateKey(s.governor as number, kept.restore.product);
                const left = rates.get(key) ?? 0;
                settle();
                let open = openDemand(dest, routes);
                if (s.default === true) {
                    // The island suppliers of the entry deliver first; no default route would make them.
                    const ids = new Set(suppliers.map((x) => x.island));
                    const group = routes.filter((r) => r.toIslandProduct === dest && !r.userSetAmount() && ids.has(r.from.storage.getItem('exchange.islandId')));
                    const limits = group.map((r) => {
                        const file = suppliers.find((x) => x.island === r.from.storage.getItem('exchange.islandId'));
                        return Math.min(surplusOf(r.fromIslandProduct), file ? maximumOf(file) : Infinity);
                    });
                    const total = limits.reduce((a, b) => a + b, 0);
                    group.forEach((r, i) => {
                        const floor = total <= open ? limits[i] : (open * limits[i]) / total;
                        if (floor <= EPS) return;
                        r.userSetAmount(floor);
                        r.setDemand(floor);
                    });
                    open = Math.max(0, open - total);
                    if (group.length) done.add(dest);
                }
                const amount = Math.min(left, open, maximumOf(s));
                if (amount <= EPS) continue;
                rates.set(key, left - amount);
                dest.governorSupply(dest.governorSupply() + amount);
                supplied.add(kept.restore.product);
            }
        }
        for (const kept of o.preserved) if (supplied.has(kept.restore.product)) kept.restore.governorSupply = (o.island.assetsMap.get(kept.restore.product) as Product).governorSupply();
    }
    return done;
}

/**
 * The one-shot step after an import: governor supply, then the floors of the multi-source routes, then the `restore`
 * snapshot of the preserved import entries, so that what the import computed does not read as a user's change (R3).
 * The snapshot is rewritten for the entries the import wrote and for older entries that matched theirs before this step;
 * an entry the user changed since an earlier import stays as it is.
 * `settle` runs the pending Knockout updates, so that each step reads the demand the previous one left.
 */
export function allocateAfterImport(islands: Island[], routes: () => TradeRoute[], options: SharesOptions, settle: () => void): void {
    const owners = islands.filter((i) => !i.isAllIslands()).map(preservedOf).filter((o): o is IslandEntries => !!o);
    const snapshotOf = (stored: StoredTradeRoute[], o: IslandEntries, product: number) => restoreSnapshot(stored, (k) => o.island.storage.getItem(k), o.island.name(), product);
    settle();
    const before = routes().map(storedRoute);
    const refresh = new Set(owners.flatMap((o) => o.preserved.filter((kept) => kept.pendingRestore || matchesSnapshot(kept.restore, snapshotOf(before, o, kept.restore.product)))));
    const exclude = allocateGovernors(owners, routes(), settle);
    settle();
    recomputeShares(routes(), { ...options, exclude });
    settle();
    const stored = routes().map(storedRoute);
    for (const o of owners) {
        for (const kept of o.preserved) {
            delete kept.pendingRestore;
            if (!refresh.has(kept)) continue;
            const governorSupply = kept.restore.governorSupply;
            Object.assign(kept.restore, snapshotOf(stored, o, kept.restore.product), { governorSupply });
        }
        // Through the island's Storage: a direct write would be overwritten by its in-memory JSON.
        o.island.storage.setItem('exchange.ext', o.ext);
    }
}
