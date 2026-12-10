// Factory types of a product and the building counts the exchange rules read: the producer fallback of the
// specification (R9) and the "island builds a factory of the good" test of the ghost cargo rule (R11). Pure.

import { Guid } from "./types";

export function factoriesByProduct(factories: readonly { guid: Guid; outputs: { product: Guid }[] }[]): Map<Guid, Guid[]> {
    const out = new Map<Guid, Guid[]>();
    for (const f of factories) {
        for (const o of f.outputs) {
            const list = out.get(o.product) ?? [];
            if (!list.includes(f.guid)) list.push(f.guid);
            out.set(o.product, list);
        }
    }
    return out;
}

// Buildings of a factory type on an island of an exchange file (`buildings[f].built`).
export function builtIn(island: { buildings?: Record<string, { built?: number }> }, factory: Guid): number {
    const n = island.buildings?.[String(factory)]?.built;
    return typeof n === "number" && n > 0 ? n : 0;
}

// The factory type with the most buildings, the lower GUID on a tie; undefined when none is built.
export function fallbackProducer(factories: readonly Guid[], built: (factory: Guid) => number): Guid | undefined {
    let best: Guid | undefined;
    let most = 0;
    for (const f of factories) {
        const n = built(f);
        if (n > most || (n === most && n > 0 && best !== undefined && f < best)) {
            best = f;
            most = n;
        }
    }
    return best;
}
