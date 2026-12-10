import { ALL_ISLANDS, createFloatInput, ko } from './util';
import { Island } from './world';
import { Supplier } from './suppliers';
import { Product } from './production';
import { RouteAnalysis, RouteIndicators, computeIndicators, readExchangeData } from './route-analysis';



declare const $: any;
declare const view: any;

let analysisCache: RouteAnalysis | null = null;

/** Evidence of the imported game routes, built on first use from the stored exchange data (KTD2). */
export function getRouteAnalysis(): RouteAnalysis {
    if (!analysisCache) {
        const stored = view.islands()
            .filter((i: Island) => !i.isAllIslands())
            .map((i: Island) => ({
                name: i.name(),
                item: (key: string) => i.storage.getItem(key),
                builds: (product: number) => ((i.assetsMap.get(product) as Product | undefined)?.factories ?? []).some((f) => f.buildings.constructed.peek() > 0),
            }));
        analysisCache = new RouteAnalysis(readExchangeData(localStorage.getItem('exchange.ext'), stored));
    }
    return analysisCache;
}

/** Drops the evidence; the next read rebuilds it (island deleted or renamed). */
export function resetRouteAnalysis(): void {
    analysisCache = null;
}

export function exchangeIdOf(island: Island): string | undefined {
    const id = island.storage.getItem('exchange.islandId');
    return typeof id === 'string' && id ? id : undefined;
}

interface ITradeList {
    island: Island;
    product: Product;
    routes: KnockoutObservableArray<TradeRoute>;
    inputAmount: KnockoutComputed<number>;
    outputAmount: KnockoutComputed<number>;
    amount: KnockoutComputed<number>;
    visible: KnockoutComputed<boolean>;
}

/**
 * Represents a trade route between two islands
 * Manages the transportation of goods between factories on different islands
 * Implements Supplier interface for the receiving island
 */
export class TradeRoute implements Supplier {
    // === SUPPLIER INTERFACE ===
    public readonly type: 'trade_route' = 'trade_route';
    public readonly product: Product;

    // === TRADE ROUTE PROPERTIES ===
    public readonly from: Island;
    public readonly to: Island;
    public readonly fromIslandProduct: Product; 
    public readonly toIslandProduct: Product; 
    private amount: KnockoutObservable<number>;
    public userSetAmount: KnockoutObservable<number>; // User-set minimum amount

    public readonly active: KnockoutObservable<boolean>; // when trade route is destructed, active makes canSupply return false and thus trigger unregistering as default supplier

    /** Required offload, utilization and warnings; lazy, so only rows that are read cost anything (R6). */
    public readonly indicators: KnockoutComputed<RouteIndicators>;

    /**
     * Creates a trade route, or returns null (and logs a warning) if the product
     * does not exist on both islands.
     */
    static tryCreate(productGUID: number, from: Island, to: Island, userSetAmount: number = 0): TradeRoute | null {
        if (!from?.assetsMap.get(productGUID) || !to?.assetsMap.get(productGUID)) {
            console.warn(`TradeRoute not created: product ${productGUID} is missing on island "${from?.name()}" or "${to?.name()}"`);
            return null;
        }
        return new TradeRoute(productGUID, from, to, userSetAmount);
    }

    /**
     * Creates a new TradeRoute instance
     * @param config - Configuration object for the trade route
     */
    constructor(productGUID: number, from: Island, to: Island, userSetAmount: number = 0) {
        // Validate required parameters
        if (!from) {
            throw new Error('TradeRoute from is required');
        }
        if (!to) {
            throw new Error('TradeRoute to is required');
        }

        // Explicit assignments
        this.from = from;
        this.to = to;


        var toIslandProduct = this.to.assetsMap.get(productGUID) as Product
        var fromIslandProduct = this.from.assetsMap.get(productGUID) as Product

        if (!toIslandProduct || !fromIslandProduct)
            throw new Error('TradeRoute product is required');

        this.fromIslandProduct = fromIslandProduct;
        this.toIslandProduct = toIslandProduct;

        // Supplier interface properties
        this.product = toIslandProduct;

        this.userSetAmount = createFloatInput(userSetAmount, 0);
        this.amount = ko.observable(0);

        this.active = ko.observable(true);

        this.indicators = ko.pureComputed(() => {
            const analysis = getRouteAnalysis();
            const siblings = window.view.tradeManager.routes()
                .filter((r: TradeRoute) => r !== this && r.from === this.from && r.product.guid === this.product.guid)
                .map((r: TradeRoute) => ({ label: `${r.from.name()} → ${r.to.name()}`, rate: r.currentProduction() }));
            const destRates = window.view.tradeManager.routes()
                .filter((r: TradeRoute) => r.to === this.to && r.product.guid === this.product.guid)
                .map((r: TradeRoute) => r.currentProduction());
            return computeIndicators({
                analysis,
                destRates,
                source: exchangeIdOf(this.from),
                dest: exchangeIdOf(this.to),
                product: this.product.guid,
                rate: this.currentProduction(),
                siblings,
            });
        });
    }

    /**
     * Gets the opposite island in this trade route
     * @param list - The trade list to check against
     * @returns The opposite island
     */
    getOpposite(list: ITradeList): Island {
        if (list.island == this.from)
            return this.to;
        else
            return this.from;
    }

    /**
     * Gets the product for the opposite island in this trade route
     * @param product - The product to check against
     * @returns The opposite product
     */
        getOppositeFactory(product: Product): Product {
            if (this.fromIslandProduct == product)
                return this.toIslandProduct;
            else
                return this.fromIslandProduct;
        }

    /**
     * Checks if this route is an export from the given list's island
     * @param list - The trade list to check
     * @returns True if this is an export route
     */
    isExport(list: ITradeList): boolean {
        return list.island == this.from;
    }

    /**
     * Deletes this trade route
     */
    delete(): void {
        if(!this.active())
            return;

        this.active(false);
        window.view.tradeManager.remove(this);        
    }

    // === SUPPLIER INTERFACE IMPLEMENTATION ===

    currentProduction(): number {
        return Math.max(this.userSetAmount(), this.amount());
    }

    /**
     * Trade routes can always supply (as long as they exist) (Supplier interface)
     * But they need to check that they do not create a cycle in the suppliers graph
     */
    canSupply(): boolean {
        if(!this.active())
            return false;

        return !this.fromIslandProduct.isSuppliedFrom(this.toIslandProduct);
    }

    isDefaultSupplier(): boolean {
        return this.product.defaultSupplier() === this;
    }

    setAsDefaultSupplier(): void {
        if (!this.canSupply())
            return;

        this.product.updateDefaultSupplier(this);
    }

    /**
     * Sets the trade route amount, respecting userSetAmount floor (Supplier interface)
     * @param amount - Requested import amount
     */
    setDemand(amount: number): void {
        this.amount(amount);
    }

    /**
     * Reset to userSetAmount or delete trade route
     */
    unsetAsDefaultSupplier(): void {
        if (this.userSetAmount() > 0)
            this.amount(this.userSetAmount());
        else
            this.delete();
    }

    /**
     * Checks if this trade route should be highlighted as missing buildings
     * Delegates to the source island's product to check factory capacity
     */
    isHighlightedAsMissing(): boolean {
        // Check if setting is enabled
        if (!window.view.settings.missingBuildingsHighlight ||
            !window.view.settings.missingBuildingsHighlight.checked())
            return false;

        // Only highlight if this route is the default supplier
        if (!this.isDefaultSupplier())
            return false;

        // Delegate to source island's product to check its factory capacity
        return this.fromIslandProduct.isHighlightedAsMissing();
    }
}


/**
 * Handles the creation and management of trade routes for a product
 */
export class TradeList {
    public island: Island;
    public product: Product;
    public routes: KnockoutObservableArray<TradeRoute>;
    public inputAmount: KnockoutComputed<number>;
    public outputAmount: KnockoutComputed<number>;
    public amount: KnockoutComputed<number>;
    public visible: KnockoutComputed<boolean>;

    /**
     * Creates a new TradeList instance
     * @param island - The island this trade list belongs to
     * @param product - The product this trade list manages
     */
    constructor(island: Island, product: Product) {
        // Validate required parameters
        if (!island) {
            throw new Error('TradeList island is required');
        }
        if (!product) {
            throw new Error('TradeList product is required');
        }

        // Explicit assignments
        this.island = island;
        this.product = product;

        this.routes = ko.observableArray();


        this.inputAmount = ko.pureComputed(() => {
            var amount = 0;
            for (var route of this.routes())
                if(route.isExport(this))
                    amount += route.currentProduction();

            return amount;
        });

        this.outputAmount = ko.pureComputed(() => {
            var amount = 0;

            for (var route of this.routes())
                if (!route.isExport(this))
                    amount += route.currentProduction();

            return amount;
        });

        this.amount = ko.pureComputed(() => this.outputAmount() - this.inputAmount() );

        this.visible = ko.pureComputed(() => {
            return view.islands().length >= 2;
        });
    }




}

interface TradeRouteConfig {
    productGUID: number,
    from: string,
    to: string,
    userSetAmount: number,
    isDefaultSupplier: boolean
}

/**
 * Manages all trade routes in the application
 * Handles persistence and global trade route management
 */
export class TradeManager {
    public key: string;
    public routes: KnockoutObservableArray<TradeRoute>;
    public persistenceSubscription?: KnockoutComputed<void>;

    /**
     * Creates a new TradeManager instance
     */
    constructor() {
        this.key = "tradeRoutes";
        this.routes = ko.observableArray();

        if (localStorage) {
            // trade routes
            var islands = new Map<string, Island>();
            for (var i of view.islands())
                if (!i.isAllIslands())
                    islands.set(i.name(), i);

            var resolve = (name: string) => name == ALL_ISLANDS ? (view.islandManager.allIslands as Island) : islands.get(name);

            var text = localStorage.getItem(this.key);
            var json = text ? JSON.parse(text) : [];
            for (var r of json as TradeRouteConfig[]) {
                const productGUID = r.productGUID;
                const from = resolve(r.from);
                const to = resolve(r.to);
                const userSetAmount = r.userSetAmount;
                const isDefaultSupplier = r.isDefaultSupplier;

                if (!from || !to)
                    continue;


                var route = TradeRoute.tryCreate(productGUID, from, to, userSetAmount);
                if (!route)
                    continue;
                this.routes.push(route);
                route.fromIslandProduct.tradeList.routes.push(route);
                route.toIslandProduct.tradeList.routes.push(route);

                if (isDefaultSupplier)
                    route.setAsDefaultSupplier();
            }

            this.persistenceSubscription = ko.computed(() => {
                var json : TradeRouteConfig[] = [];

                for (var r of this.routes()) {
                    json.push({
                        productGUID: r.product.guid,
                        from: r.from.isAllIslands() ? ALL_ISLANDS : r.from.name(),
                        to: r.to.isAllIslands() ? ALL_ISLANDS : r.to.name(),
                        userSetAmount: r.userSetAmount(),
                        isDefaultSupplier: r.isDefaultSupplier()
                    });
                }

                localStorage.setItem(this.key, JSON.stringify(json, null, 4));

                return json;
            });
            // Note: NPC trade routes persistence removed - use PassiveTradeSupplier instead
        }
    }

    /**
     * Adds a route to the trade manager
     * @param route - The route to add
     */
    add(route: TradeRoute): void {
        this.routes.push(route);
    }

    /**
     * Removes a route from the trade manager
     * @param route - The route to remove
     */
    remove(route: TradeRoute): void {
        route.fromIslandProduct.tradeList.routes.remove(route);
        route.toIslandProduct.tradeList.routes.remove(route);
        this.routes.remove(route);
    }

    /**
     * Handles island deletion by removing related routes
     * @param island - The island being deleted
     */
    islandDeleted(island: Island): void {
        resetRouteAnalysis();
        var deletedRoutes = this.routes().filter((r: TradeRoute) => r.to === island || r.from === island);
        deletedRoutes.forEach((r: TradeRoute) => this.remove(r));
    }
}