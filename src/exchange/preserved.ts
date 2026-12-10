// Rules shared by the import, the scoped merge, the allocation after an import and the export for preserved import
// entries (`exchange.ext.preservedImports`). Pure: no storage, no DOM.

import { StoredTradeRoute, Supplier, TradeImport, TradeRestore } from "./types";
import * as keys from "./keys";

// A supplier naming a governor and no island.
export function isGovernorSupplier(s: Supplier): boolean {
    return typeof s.governor === "number" && s.island === undefined;
}

export function amountOf(s: Supplier): number {
    return typeof s.amount === "number" && Number.isFinite(s.amount) && s.amount > 0 ? s.amount : 0;
}

export function maximumOf(s: Supplier): number {
    return typeof s.maximum === "number" && Number.isFinite(s.maximum) && s.maximum >= 0 ? s.maximum : Infinity;
}

// A governor supplier without an amount that supplies from its harbour rate (R6).
export function suppliesFromHarbour(entry: TradeImport, s: Supplier): boolean {
    return isGovernorSupplier(s) && amountOf(s) === 0 && (entry.basis === "measured" || s.mode === "surplus" || s.default === true);
}

// A supplier of an entry built from the routes, completed with what the file states about the same supplier: the routes
// own `island`, `share`, `default` and `amount`, the file contributes `maximum`, `mode` and unknown fields.
export function mergeSupplier(fromRoutes: Supplier, file: Supplier | undefined): Supplier {
    if (!file) return fromRoutes;
    const rest: Supplier = { ...file };
    delete rest.share;
    delete rest.default;
    delete rest.amount;
    return { ...rest, ...fromRoutes };
}

// What the stored state says about one receiving island and product (CD10): `restore` of a preserved entry.
export function restoreSnapshot(
    routes: readonly StoredTradeRoute[],
    item: (key: string) => unknown,
    receiver: string,
    product: number,
): Pick<TradeRestore, "routes" | "defaultSupplier" | "passiveUserSetAmount"> {
    const type = item(keys.defaultSupplierType(product));
    const id = item(keys.defaultSupplierId(product));
    const passive = Number(item("passiveTrade.userSetAmount"));
    return {
        routes: routes
            .filter((r) => r.productGUID === product && r.to === receiver)
            .map((r) => ({ from: r.from, to: r.to, userSetAmount: r.userSetAmount, isDefaultSupplier: r.isDefaultSupplier })),
        defaultSupplier: type !== undefined && type !== null && id !== undefined && id !== null ? { type: String(type), id: String(id) } : null,
        passiveUserSetAmount: Number.isFinite(passive) ? passive : 0,
    };
}

// Whether the stored state still equals the snapshot of an entry, whatever the order of the routes.
export function matchesSnapshot(restore: TradeRestore, now: ReturnType<typeof restoreSnapshot>): boolean {
    const norm = (s: ReturnType<typeof restoreSnapshot>): string =>
        JSON.stringify([s.routes.map((r) => JSON.stringify([r.from, r.userSetAmount, r.isDefaultSupplier])).sort(), s.defaultSupplier?.type, s.defaultSupplier?.id, s.passiveUserSetAmount]);
    return norm(restore) === norm(now);
}

// Rates of the governors per product (t/min), summed over all harbour entries of a governor (R6). A harbour whose
// `goods` have another shape supplies nothing.
export function governorRates(harbours: readonly unknown[] | undefined): Map<string, number> {
    const out = new Map<string, number>();
    for (const h of harbours ?? []) {
        if (typeof h !== "object" || h === null) continue;
        const { governor, goods } = h as { governor?: unknown; goods?: unknown };
        if (typeof governor !== "number" || !Array.isArray(goods)) continue;
        for (const g of goods) {
            const product = (g as { product?: unknown } | null)?.product;
            const rate = (g as { rate?: unknown } | null)?.rate;
            if (typeof product !== "number" || typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) continue;
            const key = rateKey(governor, product);
            out.set(key, (out.get(key) ?? 0) + rate);
        }
    }
    return out;
}

export function rateKey(governor: number, product: number): string {
    return `${governor}|${product}`;
}
