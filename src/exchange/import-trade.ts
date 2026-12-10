// Import plan for trade and suppliers (U6): `trade.imports` -> `tradeRoutes` entries and default supplier keys,
// governor amounts (`<product>.governorSupply`), extra demand, preserved parts (routes, visits, governor suppliers, harbours, minimum stock, original import entries) and report
// lines. Pure: no storage, no DOM (KTD1). Runs after planIslands, because `from`/`to` are the final unique island names.
//
// Stored route shape (src/trade.ts TradeRouteConfig): {productGUID, from, to, userSetAmount, isDefaultSupplier},
// `from` supplies `to`. The residual-supplier contract is KTD9 / R54, the local producer rule R51, the degradation
// of suppliers the calculator does not model R52, the precedence of `imports` over `routes` R49.

import * as keys from "./keys";
import {
    AbsentGuidEntry,
    ImportContext,
    IslandPlan,
    IslandsPlan,
    PreservedImport,
    PreservedImportReason,
    ReadOk,
    ReportEntry,
    ReportKind,
    StoredTradeRoute,
    Supplier,
    Trade,
    TradeImport,
    TradePlan,
    TradeRoute,
} from "./types";
import { deriveImports, flagGhostCargo, hasShipRoutes, ProducerAt } from "./derive-routes";
import { builtIn, factoriesByProduct, fallbackProducer } from "./producers";
import { amountOf, governorRates, mergeSupplier, rateKey, restoreSnapshot, suppliesFromHarbour } from "./preserved";

type SupplierKind = "island" | "governor" | "unavailable" | "self";

interface Classified {
    s: Supplier;
    kind: SupplierKind;
}

// Value the default supplier keys hold for a degraded (non-player) supplier: world.ts:1138.
const PASSIVE_TYPE = "passive_trade";
const PASSIVE_ID = "passive";

function seg(key: string): string {
    return key.replace(/~/g, "~0").replace(/\//g, "~1");
}

// Supplier members the routes hold; everything else is kept with the preserved entry.
const ROUTE_MEMBERS = new Set(["island", "share", "default", "amount"]);

class TradePlanner {
    private readonly byId = new Map<string, IslandPlan>();
    private readonly products = new Set<number>();
    private readonly factoriesOf: Map<number, number[]>;
    // `trade.governorHarbours` rates per governor and product.
    private readonly rates: Map<string, number>;
    // The routes of the file with `ghost: true` on the slots of ghost cargo (R11); the preserved routes stay as read.
    private readonly flagged: TradeRoute[];
    private readonly routes: StoredTradeRoute[] = [];
    private readonly routeKeys = new Set<string>();
    // product -> receiving island key -> supplying island key, for default routes only
    private readonly defaults = new Map<number, Map<string, string>>();
    private readonly result: TradePlan = { tradeRoutes: this.routes, islands: {}, document: { preservedImports: [] }, report: [] };
    private readonly pending: { island: IslandPlan; kept: PreservedImport }[] = [];
    private readonly utilized = new Set<string>();
    // `product|receiving island key` pairs whose governor amounts an entry already applied (a repeated entry adds none).
    private readonly governorPairs = new Set<string>();
    // Scoped import: the island may hold the factory without the file saying so (Production unticked); the merge writes
    // the setting only where the resulting island store has the factory built (R17).
    private readonly scoped: boolean;
    // Re-calculation toggle (R18) and the stored routes that stay (R21); the derivation runs only for a file with ships on its routes.
    private readonly recalc: boolean;
    private readonly keptInput: StoredTradeRoute[];
    private derivedActive = false;

    constructor(
        private readonly plan: IslandsPlan,
        private readonly read: ReadOk,
        ctx: ImportContext,
    ) {
        this.scoped = ctx.scope !== undefined;
        this.recalc = ctx.recalcRoutes === true;
        this.keptInput = ctx.keptRoutes ?? [];
        for (const isl of plan.islands) {
            this.byId.set(isl.id, isl);
            this.result.islands[isl.key] = { store: {}, ext: { preservedImports: [], guids: [] } };
        }
        for (const p of ctx.params.products) this.products.add(p.guid);
        this.factoriesOf = factoriesByProduct(ctx.params.factories);
        this.rates = governorRates(read.doc.trade?.governorHarbours);
        const fileIslands = new Map(read.doc.islands.map((i) => [i.id, i]));
        const producerAt: ProducerAt = (island, product) => {
            const file = fileIslands.get(island);
            return file ? (this.factoriesOf.get(product) ?? []).some((f) => builtIn(file, f) > 0) : undefined;
        };
        this.flagged = flagGhostCargo(read.doc.trade?.routes ?? [], read.doc.trade?.visits ?? [], producerAt);
    }

    private add(kind: ReportKind, code: string, message: string, island?: string, detail?: Record<string, unknown>): void {
        const e: ReportEntry = { kind, code, message };
        if (island !== undefined) e.island = island;
        if (detail) e.detail = detail;
        this.result.report.push(e);
    }

    run(): TradePlan {
        for (const isl of this.plan.islands) this.minimumStock(isl);
        for (const isl of this.plan.islands) {
            this.products_(isl);
            this.extraDemand(isl);
        }
        this.derivedActive = this.recalc && hasShipRoutes(this.read.doc);
        const imports = this.derivedActive ? this.effectiveImports() : (this.read.doc.trade?.imports ?? []);
        this.seedKeptRoutes(imports);
        imports.forEach((e) => this.processImport(e));
        for (const isl of this.plan.islands) this.producerFallback(isl);
        this.routeReport();
        this.finish();
        return this.result;
    }

    // ---- island-scope parts ----

    private minimumStock(isl: IslandPlan): void {
        const stock = isl.file.minimumStock;
        if (stock === undefined) return;
        this.result.islands[isl.key].ext.minimumStock = stock;
        const n = Object.keys(stock).length;
        if (n > 0) this.add("carried-through", "minimum-stock", `Minimum stock of ${n} goods is kept unchanged; the calculator does not apply it.`, isl.id, { goods: n });
    }

    // extraDemand[p] -> `<p>.extraDemand` (R5); other leaves are kept and written back on export.
    private extraDemand(isl: IslandPlan): void {
        const out = this.result.islands[isl.key];
        const map: unknown = isl.file.extraDemand;
        if (typeof map !== "object" || map === null || Array.isArray(map)) return;
        for (const [key, value] of Object.entries(map)) {
            const g = /^\d+$/.test(key) ? parseInt(key, 10) : NaN;
            if (this.products.has(g) && typeof value === "number" && Number.isFinite(value) && value >= 0) {
                out.store[keys.extraDemand(g)] = value;
                continue;
            }
            const pointer = `/extraDemand/${seg(key)}`;
            out.ext.guids.push({ pointer, value });
            this.add("carried-through", "unknown-guid", `Extra demand ${key} is not a quantity of a product in the calculator's data; kept and written back on export.`, isl.id, { pointer });
        }
    }

    // products[p].producer -> `<p>.defaultSupplier.type/.id` (KTD13), notes -> `<p>.notes`.
    private products_(isl: IslandPlan): void {
        const out = this.result.islands[isl.key];
        const entries = isl.file.products ?? {};
        for (const key of Object.keys(entries)) {
            const g = parseInt(key, 10);
            const entry = entries[key];
            if (!this.products.has(g)) {
                const kept: AbsentGuidEntry = { pointer: `/products/${seg(key)}`, value: entry };
                out.ext.guids.push(kept);
                this.add("carried-through", "unknown-guid", `Product ${g} is not in the calculator's data; kept and written back on export.`, isl.id, { pointer: kept.pointer, guid: g });
                continue;
            }
            if (entry.notes !== undefined) out.store[keys.productNotes(g)] = entry.notes;
            const producer = entry.producer;
            if (producer === undefined) continue;
            if (producer === "none") {
                out.store[keys.defaultSupplierType(g)] = "null";
                out.store[keys.defaultSupplierId(g)] = "null";
            } else if ((this.factoriesOf.get(g) ?? []).includes(producer)) {
                out.store[keys.defaultSupplierType(g)] = "factory";
                out.store[keys.defaultSupplierId(g)] = String(producer);
            } else {
                const pointer = `/products/${seg(key)}/producer`;
                out.ext.guids.push({ pointer, value: producer });
                this.add("carried-through", "unknown-guid", `Producer ${producer} of product ${g} is not a factory of that product in the calculator's data; kept and written back on export.`, isl.id, {
                    pointer,
                    guid: producer,
                });
            }
        }
    }

    // The calculator keys of `islands[].ext.calculator.store`, which the import restores unless a core key states them.
    private ownStore(isl: IslandPlan): Record<string, unknown> {
        return (isl.file.ext?.calculator as { store?: Record<string, unknown> } | undefined)?.store ?? {};
    }

    // R9: a product without `producer` gets the specification's fallback, the factory type with the most buildings of the
    // good on the island, unless a route or another default of the file applies. With nothing built nothing is written and
    // the calculator picks its own default.
    private producerFallback(isl: IslandPlan): void {
        const store = this.result.islands[isl.key].store;
        const own = this.ownStore(isl);
        for (const [product, factories] of this.factoriesOf) {
            if (!this.products.has(product) || isl.file.products?.[String(product)]?.producer !== undefined) continue;
            const key = keys.defaultSupplierType(product);
            if (store[key] !== undefined || own[key] !== undefined || this.defaults.get(product)?.has(isl.key)) continue;
            const factory = fallbackProducer(factories, (f) => builtIn(isl.file, f));
            if (factory === undefined) continue;
            store[key] = "factory";
            store[keys.defaultSupplierId(product)] = String(factory);
        }
    }

    // ---- effective imports and kept routes ----

    // R18, R20: with the derivation active the island suppliers, the residual and the entered floors come from the routes;
    // governor, non-player and passive suppliers of the file's entries for the same island and product stay as listed.
    private effectiveImports(): TradeImport[] {
        const trade = this.read.doc.trade as Trade;
        const derived = deriveImports(this.flagged, trade.visits ?? []);
        const byPair = new Map<string, TradeImport[]>();
        for (const e of trade.imports ?? []) {
            const key = `${e.island}|${e.product}`;
            const list = byPair.get(key) ?? [];
            list.push(e);
            byPair.set(key, list);
        }
        const nonIsland = (list: TradeImport[]): Supplier[] => list.flatMap((e) => (Array.isArray(e.suppliers) ? e.suppliers : [])).filter((s) => typeof s.island !== "string");

        const out: TradeImport[] = [];
        const used = new Set<string>();
        for (const d of derived) {
            const key = `${d.island}|${d.product}`;
            used.add(key);
            const file = byPair.get(key) ?? [];
            // Island suppliers of an entry with basis "entered" carry their amount as a floor (R18).
            const entered = new Map<string, number>();
            for (const e of file) {
                if (e.basis !== "entered") continue;
                for (const s of Array.isArray(e.suppliers) ? e.suppliers : []) if (typeof s.island === "string" && amountOf(s) > 0) entered.set(s.island, amountOf(s));
            }
            const listed = file.flatMap((e) => (Array.isArray(e.suppliers) ? e.suppliers : []));
            const suppliers: Supplier[] = (d.suppliers ?? []).map((s) => {
                const amount = typeof s.island === "string" ? entered.get(s.island) : undefined;
                return mergeSupplier(
                    amount === undefined ? s : { ...s, amount },
                    listed.find((f) => f.island === s.island),
                );
            });
            // A governor the file flags default stays the default: the derived routes are then ordinary routes. Any other
            // non-island default yields to the derived residual.
            const extras = nonIsland(file);
            const governorDefault = extras.some((s) => typeof s.governor === "number" && s.default === true);
            const unflag = (list: Supplier[], keep: (s: Supplier) => boolean): Supplier[] =>
                list.map((s) => {
                    if (s.default !== true || keep(s)) return s;
                    const copy: Supplier = { ...s };
                    delete copy.default;
                    return copy;
                });
            const hasDefault = suppliers.some((s) => s.default === true);
            const islands = governorDefault ? unflag(suppliers, () => false) : suppliers;
            const others = unflag(extras, (s) => (governorDefault ? typeof s.governor === "number" : !hasDefault));
            out.push({ island: d.island, product: d.product, basis: entered.size > 0 ? "entered" : "planned", suppliers: [...islands, ...others] });
        }
        for (const [key, list] of byPair) {
            if (used.has(key)) continue;
            const extras = nonIsland(list);
            if (extras.length === 0) continue;
            const first = list[0];
            const entry: TradeImport = { island: first.island, product: first.product, suppliers: extras };
            if (first.basis !== undefined) entry.basis = first.basis;
            out.push(entry);
        }
        return out;
    }

    // R21, R14: stored routes that survive the import seed the duplicate and cycle checks. A (product, receiver) pair the
    // file produces a route set for loses its stored routes, so only pairs the file does not mention remain.
    private seedKeptRoutes(imports: TradeImport[]): void {
        if (this.keptInput.length === 0) return;
        const produced = new Set<string>();
        for (const e of imports) {
            const receiver = this.byId.get(e.island);
            if (!receiver || !this.products.has(e.product)) continue;
            const suppliers = Array.isArray(e.suppliers) ? e.suppliers : [];
            if (suppliers.some((s) => this.classify(receiver, s).kind === "island")) produced.add(`${e.product}|${receiver.key}`);
        }
        const keyOf = new Map<string, string>();
        for (const isl of this.plan.islands) if (isl.matchedTo !== undefined) keyOf.set(isl.matchedTo, isl.key);
        for (const r of this.keptInput) {
            const from = keyOf.get(r.from) ?? r.from;
            const to = keyOf.get(r.to) ?? r.to;
            if (produced.has(`${r.productGUID}|${to}`)) continue;
            this.routeKeys.add(`${r.productGUID}|${from}|${to}`);
            // A built producer the file names takes the default from the kept route (src/exchange/merge.ts).
            const receiver = this.plan.islands.find((i) => i.key === to);
            if (r.isDefaultSupplier && !(receiver && this.builtProducerIsDefault(receiver, r.productGUID))) this.setDefault(r.productGUID, from, to);
        }
    }

    // ---- imports ----

    private preserve(receiver: IslandPlan | undefined, entry: TradeImport, reasons: PreservedImportReason[], preserved: Supplier[]): PreservedImport {
        const kept: PreservedImport = {
            reasons,
            entry,
            preserved,
            restore: {
                island: receiver ? receiver.key : entry.island,
                product: entry.product,
                routes: [],
                defaultSupplier: null,
                passiveUserSetAmount: 0,
                governorSupply: 0,
            },
        };
        if (receiver) {
            kept.pendingRestore = true;
            this.result.islands[receiver.key].ext.preservedImports.push(kept);
            this.pending.push({ island: receiver, kept });
        } else {
            this.result.document.preservedImports.push(kept);
        }
        return kept;
    }

    private classify(receiver: IslandPlan, s: Supplier): Classified {
        if (typeof s.governor === "number" && s.island === undefined) return { s, kind: "governor" };
        if (typeof s.island !== "string") return { s, kind: "unavailable" };
        if (s.island === receiver.id) return { s, kind: "self" };
        return { s, kind: this.byId.has(s.island) ? "island" : "unavailable" };
    }

    private processImport(e: TradeImport): void {
        const receiver = this.byId.get(e.island);
        if (!this.products.has(e.product)) {
            this.preserve(receiver, e, ["unknown-product"], []);
            this.add("carried-through", "unknown-guid", `Product ${e.product} of an import entry is not in the calculator's data; the entry is kept.`, e.island, { product: e.product });
            return;
        }
        if (!receiver) {
            this.preserve(undefined, e, ["receiver-unavailable"], []);
            this.add("not-mapped", "import-receiver-unavailable", `Island ${e.island} has no store in the calculator; its import of product ${e.product} is kept and written back on export.`, e.island, {
                product: e.product,
            });
            return;
        }
        const suppliers = Array.isArray(e.suppliers) ? e.suppliers : [];
        if (suppliers.length === 0) return;

        const cls = suppliers.map((s) => this.classify(receiver, s));
        const flagged = cls.filter((c) => c.s.default === true);
        if (flagged.length > 1) {
            this.preserve(receiver, e, ["ambiguous-default"], []);
            this.add("not-mapped", "ambiguous-default", `More than one supplier of product ${e.product} on ${receiver.name} is flagged default; the entry is kept and nothing is written.`, receiver.id, {
                product: e.product,
                suppliers: flagged.map((c) => c.s),
            });
            return;
        }

        const residual = this.residual(cls, flagged);
        const reasons: PreservedImportReason[] = [];
        const preserved = cls.filter((c) => c.kind !== "island").map((c) => c.s);
        const governors = cls.filter((c) => c.kind === "governor");
        const unavailable = cls.filter((c) => c.kind === "unavailable");
        const selfs = cls.filter((c) => c.kind === "self");
        const islandSuppliers = cls.filter((c) => c.kind === "island");

        let governorSum = 0;
        let pendingGovernor = false;
        if (governors.length) {
            reasons.push("governor-supplier");
            const supplying = governors.filter((c) => amountOf(c.s) > 0);
            const harbour = governors.filter((c) => suppliesFromHarbour(e, c.s));
            const idle = governors.filter((c) => amountOf(c.s) === 0 && !suppliesFromHarbour(e, c.s));
            // A default governor leaves the island suppliers without a default route: the allocation after the import
            // writes their floors, with or without a harbour rate.
            if (islandSuppliers.length && harbour.some((c) => c.s.default === true)) pendingGovernor = true;
            for (const c of harbour) {
                const rate = this.rates.get(rateKey(c.s.governor as number, e.product));
                if (rate === undefined) {
                    this.add("not-mapped", "governor-rate-missing", `Governor ${c.s.governor} has no harbour rate for product ${e.product}; it supplies nothing to ${receiver.name}.`, receiver.id, {
                        governor: c.s.governor,
                        product: e.product,
                    });
                    continue;
                }
                pendingGovernor = true;
                this.add("approximated", "governor-supply-computed", `Governor ${c.s.governor} supplies product ${e.product} to ${receiver.name} from its harbour rate of ${rate} t/min, as far as the demand is open; the supply is computed after the import.`, receiver.id, {
                    governor: c.s.governor,
                    product: e.product,
                    island: receiver.name,
                    rate,
                });
            }
            const pair = `${e.product}|${receiver.key}`;
            if (supplying.length && this.governorPairs.has(pair)) {
                this.add("not-mapped", "duplicate-import-entry", `Product ${e.product} on ${receiver.name} already has governor supply from an earlier entry; the repeated governor amounts are ignored.`, receiver.id, {
                    product: e.product,
                    governors: supplying.map((c) => c.s.governor),
                });
            } else if (supplying.length) {
                this.governorPairs.add(pair);
                for (const c of supplying) {
                    const amount = amountOf(c.s);
                    governorSum += amount;
                    this.add("approximated", "governor-supply-applied", `Governor ${c.s.governor} supplies ${amount} t/min of product ${e.product} to ${receiver.name}; it is applied as additional supply, not as a route.`, receiver.id, {
                        governor: c.s.governor,
                        product: e.product,
                        island: receiver.name,
                        amount,
                    });
                }
                this.result.islands[receiver.key].store[keys.governorSupply(e.product)] = governorSum;
            }
            if (idle.length) {
                this.add("not-mapped", "governor-supplier", `${idle.length} governor supplier(s) of product ${e.product} on ${receiver.name} carry no amount, are not the default or surplus supplier and the entry is not measured; they are kept and supply nothing.`, receiver.id, {
                    product: e.product,
                    governors: idle.map((c) => c.s.governor),
                });
            }
        }
        if (residual && residual.kind === "governor") {
            this.add("not-mapped", "governor-default", `The residual supplier of product ${e.product} on ${receiver.name} is a governor; no default route is written. The governor covers what the island suppliers cannot, as far as it has an amount or a harbour rate.`, receiver.id, {
                product: e.product,
                governor: residual.s.governor,
            });
        } else if (residual && residual.kind !== "island") {
            this.add("not-mapped", "residual-not-modelled", `The residual supplier of product ${e.product} on ${receiver.name} is not an island of the file; no default route is written and the product's default supplier is left as it is.`, receiver.id, {
                product: e.product,
                supplier: residual.s,
            });
        }
        if (selfs.length) {
            reasons.push("self-supplier");
            this.add("not-mapped", "self-supplier", `${receiver.name} is listed as its own supplier of product ${e.product}; the supplier is kept and not applied.`, receiver.id, { product: e.product });
        }

        let written = 0;
        let cycle = false;
        const amountKept: string[] = [];
        for (const c of islandSuppliers) {
            const from = this.byId.get(c.s.island as string) as IslandPlan;
            const routeKey = `${e.product}|${from.key}|${receiver.key}`;
            if (this.routeKeys.has(routeKey)) {
                this.add("not-mapped", "duplicate-import-entry", `${from.name} already supplies product ${e.product} to ${receiver.name}; the repeated supplier is ignored.`, receiver.id, { product: e.product, from: from.id });
                continue;
            }
            let isDefault = residual === c;
            // A producer named in the file keeps the default supplier: an own factory that is not the default would not run, and
            // with it its extra goods. The route is written as an ordinary route (floor 0 unless entered).
            if (isDefault && this.builtProducerIsDefault(receiver, e.product)) {
                isDefault = false;
                this.add("approximated", "factory-default-kept", `Product ${e.product} on ${receiver.name} keeps its factory as default supplier; ${from.name} is written as an ordinary route.`, receiver.id, {
                    product: e.product,
                    from: from.id,
                });
            }
            if (isDefault) {
                const demand = this.defaultBlocked(e.product, from.key, receiver.key);
                if (demand === "duplicate") {
                    isDefault = false;
                    this.add("not-mapped", "duplicate-import-entry", `Product ${e.product} on ${receiver.name} already has a default route; ${from.name} is written as an ordinary route.`, receiver.id, {
                        product: e.product,
                        from: from.id,
                    });
                } else if (demand === "cycle") {
                    isDefault = false;
                    cycle = true;
                    this.add("approximated", "default-cycle", `Making ${from.name} the default supplier of product ${e.product} on ${receiver.name} would close a cycle of default routes; it is written as an ordinary route with its amount.`, receiver.id, {
                        product: e.product,
                        from: from.id,
                    });
                }
            }
            this.routeKeys.add(routeKey);
            // R19a: only the island suppliers of an entry with basis "entered" are floors; every other amount is a planner
            // cap or share and stays in the preserved entry.
            const entered = e.basis === "entered";
            if (!entered && amountOf(c.s) > 0) amountKept.push(from.id);
            this.routes.push({ productGUID: e.product, from: from.key, to: receiver.key, userSetAmount: entered ? amountOf(c.s) : 0, isDefaultSupplier: isDefault });
            if (isDefault) this.setDefault(e.product, from.key, receiver.key);
            written++;
        }
        if (cycle) reasons.push("cycle");
        if (amountKept.length) {
            reasons.push("amount-kept");
            this.add("carried-through", "import-amount-kept", `The planned amounts of ${amountKept.length} supplier(s) of product ${e.product} on ${receiver.name} are written as floor 0 and kept in the entry (R19a).`, receiver.id, {
                product: e.product,
                suppliers: amountKept,
            });
        }

        // Non-player and unknown/orphan islands: passive-trade default when no island supplier remains (R52).
        const out = this.result.islands[receiver.key];
        let degraded = false;
        if (unavailable.length) {
            reasons.push("non-player-supplier");
            if (islandSuppliers.length === 0 && !(residual && residual.kind === "governor")) {
                degraded = true;
                out.store[keys.defaultSupplierType(e.product)] = PASSIVE_TYPE;
                out.store[keys.defaultSupplierId(e.product)] = PASSIVE_ID;
                this.add("approximated", "non-player-passive", `The supplier of product ${e.product} on ${receiver.name} is not an island of the calculator; it becomes the passive-trade default and the original supplier is kept.`, receiver.id, {
                    product: e.product,
                    suppliers: unavailable.map((c) => c.s),
                });
            } else {
                this.add("not-mapped", "non-player-kept", `A supplier of product ${e.product} on ${receiver.name} is not an island of the calculator; it is kept and not applied.`, receiver.id, {
                    product: e.product,
                    suppliers: unavailable.map((c) => c.s),
                });
            }
        }

        if (written > 0 || degraded) this.localProducer(receiver, e.product);
        // The entry is also kept for what the routes cannot hold: its basis, supplier fields and the floors written now
        // (the allocation after the import sets others, which must not read as floors the user entered).
        if (!reasons.length && (written > 0 || e.basis !== undefined || suppliers.some((s) => Object.keys(s).some((k) => !ROUTE_MEMBERS.has(k))))) reasons.push("supplier-attributes");
        if (!reasons.length) return;
        const kept = this.preserve(receiver, e, reasons, preserved);
        kept.restore.governorSupply = governorSum;
        if (pendingGovernor) kept.pendingGovernor = true;
    }

    // The residual supplier of KTD9 / R54.
    private residual(cls: Classified[], flagged: Classified[]): Classified | undefined {
        if (flagged.length === 1) return flagged[0];
        const shared = cls.filter((c) => c.kind !== "governor" && typeof c.s.island === "string" && typeof c.s.share === "number");
        if (shared.length === 0) return undefined;
        shared.sort((a, b) => (b.s.share as number) - (a.s.share as number) || ((a.s.island as string) < (b.s.island as string) ? -1 : (a.s.island as string) > (b.s.island as string) ? 1 : 0));
        return shared[0];
    }

    // Checks whether `from` may become the default supplier of `to` for the product (Product.isSuppliedFrom).
    private defaultBlocked(product: number, from: string, to: string): "ok" | "duplicate" | "cycle" {
        const map = this.defaults.get(product);
        if (map?.has(to)) return "duplicate";
        let cur = from;
        for (let n = 0; n < 1000 && map; n++) {
            const next = map.get(cur);
            if (next === undefined) break;
            if (next === to) return "cycle";
            cur = next;
        }
        return "ok";
    }

    private setDefault(product: number, from: string, to: string): void {
        let map = this.defaults.get(product);
        if (!map) this.defaults.set(product, (map = new Map()));
        map.set(to, from);
    }

    // The file names a producer of the product and the island has built it.
    private builtProducerIsDefault(receiver: IslandPlan, product: number): boolean {
        // Only the core field (products[].producer) names a producer. A factory key in ext.calculator.store is the choice
        // a default trade route displaced (the exporter leaves it there) and must not take the default from that route.
        const store = this.result.islands[receiver.key].store;
        if (store[keys.defaultSupplierType(product)] !== "factory") return false;
        const built = receiver.file.buildings?.[String(store[keys.defaultSupplierId(product)])]?.built;
        return typeof built === "number" && built > 0;
    }

    // R51: a built local producer of the product is fully utilized unless the file states otherwise.
    private localProducer(receiver: IslandPlan, product: number): void {
        const buildings = receiver.file.buildings ?? {};
        for (const f of this.factoriesOf.get(product) ?? []) {
            const entry = buildings[String(f)];
            const builtInFile = !!entry && typeof entry.built === "number" && entry.built > 0;
            if (entry?.fullyUtilize === false || (!builtInFile && !this.scoped)) continue;
            this.result.islands[receiver.key].store[keys.buildingsFullyUtilize(f)] = "1";
            if (!builtInFile) continue;
            const id = `${receiver.key}|${f}`;
            if (this.utilized.has(id)) continue;
            this.utilized.add(id);
            this.add("approximated", "local-producer-utilized", `${receiver.name} builds factory ${f} for product ${product}; it is fully utilized and the import covers the rest of the demand.`, receiver.id, {
                factory: f,
                product,
            });
        }
    }

    // ---- routes, visits, harbours ----

    private routeReport(): void {
        const trade = this.read.doc.trade;
        if (!trade) return;
        const preserved: NonNullable<TradePlan["document"]["trade"]> = {};
        if (trade.routes !== undefined) preserved.routes = trade.routes;
        if (trade.visits !== undefined) preserved.visits = trade.visits;
        if (trade.governorHarbours !== undefined) preserved.governorHarbours = trade.governorHarbours;
        if (Object.keys(preserved).length) this.result.document.trade = preserved;

        const routes = trade.routes ?? [];
        const visits = trade.visits ?? [];
        const harbours = trade.governorHarbours ?? [];
        const harbourReport = (): void => {
            if (!harbours.length) return;
            this.add("carried-through", "governor-harbours", `${harbours.length} governor harbours are kept unchanged; their rates supply the governors that state no amount.`, undefined, { harbours: harbours.length });
        };
        if (this.derivedActive) {
            this.add("approximated", "routes-derived", `The supplier sets, residual suppliers and floors of ${routes.length} routes are derived from the route data; governor, non-player and passive suppliers come from the imports (R18, R20).`, undefined, {
                routes: routes.length,
                visits: visits.length,
            });
            harbourReport();
            return;
        }
        if (routes.length || visits.length) {
            this.add("carried-through", "routes-preserved", `${routes.length} routes and ${visits.length} visits are kept unchanged; the calculator derives no imports from them.`, undefined, {
                routes: routes.length,
                visits: visits.length,
            });
        }
        harbourReport();
        if (routes.length === 0) return;

        for (const r of routes) {
            const stations = r.stations ?? [];
            if (!Array.isArray(r.ships) || r.ships.length === 0) {
                this.add("not-mapped", "route-without-ships", `Route ${r.id} has no ships and moves no goods; it produces no import.`, undefined, { route: r.id });
            } else if (!stations.some((s) => typeof s.island === "string")) {
                this.add("not-mapped", "route-non-player-only", `Route ${r.id} serves no island of the file; it produces no import.`, undefined, { route: r.id });
            }
        }
        if (trade.imports === undefined) {
            this.add("not-mapped", "routes-not-derived", `The file has routes and no imports; the calculator does not derive imports from routes, so no route is written.`, undefined, { routes: routes.length });
            return;
        }
        this.disagreement(this.flagged, trade.imports);
    }

    // R49: imports is the plan input. The topology of the routes is compared with the imports only for roles that
    // follow unambiguously from the slot modes (islands that only load or only unload a product on a route).
    private disagreement(routes: TradeRoute[], imports: TradeImport[]): void {
        const importPairs = new Set<string>();
        for (const i of imports) for (const s of i.suppliers ?? []) if (typeof s.island === "string") importPairs.add(`${i.product}|${s.island}|${i.island}`);

        const derived = new Set<string>();
        const touched = new Set<string>(); // product|island served by a route with ships
        const onRoute = new Map<string, Set<string>>(); // product|route index -> islands handling the product
        routes.forEach((r, ri) => {
            if (!Array.isArray(r.ships) || r.ships.length === 0) return;
            const loads = new Map<number, Set<string>>();
            const unloads = new Map<number, Set<string>>();
            for (const st of r.stations ?? []) {
                if (typeof st.island !== "string") continue;
                for (const sl of st.slots ?? []) {
                    const target = sl.mode === "load" ? loads : sl.mode === "unload" ? unloads : undefined;
                    if (!target) continue;
                    const set = target.get(sl.product) ?? new Set<string>();
                    // Ghost cargo expects no import (R11).
                    if (sl.ghost !== true) set.add(st.island);
                    target.set(sl.product, set);
                    touched.add(`${sl.product}|${st.island}`);
                    const k = `${sl.product}|${ri}`;
                    const handled = onRoute.get(k) ?? new Set<string>();
                    handled.add(st.island);
                    onRoute.set(k, handled);
                }
            }
            for (const [product, loaders] of loads) {
                const sinks = unloads.get(product) ?? new Set<string>();
                for (const a of loaders) if (!sinks.has(a)) for (const b of sinks) if (!loaders.has(b)) derived.add(`${product}|${a}|${b}`);
            }
        });

        const unconnected: string[] = [];
        for (const pair of importPairs) {
            const [product, supplier, receiver] = pair.split("|");
            let connected = false;
            for (const [k, islands] of onRoute) if (k.startsWith(product + "|") && islands.has(supplier) && islands.has(receiver)) connected = true;
            if (!connected) unconnected.push(pair);
        }
        const missing = [...derived].filter((p) => !importPairs.has(p));
        if (unconnected.length || missing.length) {
            this.add("not-mapped", "routes-imports-disagree", `The routes and the imports of the file disagree; the imports are used (R49).`, undefined, {
                importsWithoutRoute: unconnected,
                routeFlowsWithoutImport: missing,
            });
        }
    }

    // Final route set per preserved entry (CD10) and the default keys that stand after all entries.
    private finish(): void {
        const all = [...this.pending.map((p) => p.kept), ...this.result.document.preservedImports];
        const receivers = new Map<PreservedImport, IslandPlan | undefined>();
        for (const p of this.pending) receivers.set(p.kept, p.island);
        for (const kept of all) {
            const island = receivers.get(kept);
            if (!island) continue;
            const store = this.result.islands[island.key].store;
            const own = this.ownStore(island);
            Object.assign(kept.restore, restoreSnapshot(this.routes, (k) => store[k] ?? own[k], island.key, kept.restore.product));
        }
    }
}

export function planTrade(islands: IslandsPlan, read: ReadOk, ctx: ImportContext): TradePlan {
    return new TradePlanner(islands, read, ctx).run();
}

