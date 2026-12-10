import { test, expect } from '@playwright/test';
import { deriveImports, flagGhostCargo, ProducerAt } from '../../src/exchange/derive-routes';
import { RouteAnalysis, readExchangeData } from '../../src/route-analysis';
import type { TradeRoute } from '../../src/exchange/types';
import { appReady, exportDoc, fileOf, importText, Json, openApp } from '../helpers/exchange';

// Ghost cargo (R11) and recorded visits with integer ids (R12). The pure functions run in node.

const BREAD = 2137;
const DATES = 151680;
const BAKERY = 3174;

const slot = (product: number, mode: 'load' | 'unload', i = 0, extra: Json = {}) => ({ product, mode, slot: i, amount: 10, ...extra });
const ships = [{ type: 1001, slots: 4, count: 1 }];

// A loads bread (which it never has) and dates for B.
const route = (extra: Json = {}, bread: Json = {}): TradeRoute =>
    ({
        id: 'r1',
        ships,
        stations: [
            { island: 'a', slots: [slot(DATES, 'load'), slot(BREAD, 'load', 1, bread)] },
            { island: 'b', slots: [slot(DATES, 'unload'), slot(BREAD, 'unload', 1)] },
        ],
        ...extra,
    }) as TradeRoute;
const moves = (id: string | number = 'r1') => [
    { route: id, island: 'a', goods: { [DATES]: -10 } },
    { route: id, island: 'b', goods: { [DATES]: 10 } },
];
const nothingBuilt: ProducerAt = () => false;

const flows = (routes: TradeRoute[], visits: Json[], producerAt: ProducerAt = nothingBuilt) =>
    deriveImports(flagGhostCargo(routes, visits, producerAt), visits)
        .map((e) => `${e.island}|${e.product}|${(e.suppliers ?? []).map((s) => s.island).join()}`)
        .sort();

test.describe('ghost cargo derivation (R11)', () => {
    const both = [`b|${DATES}|a`, `b|${BREAD}|a`].sort();

    test('a good the loading island never has, while the visits move another one, gets no supply', () => {
        expect(flows([route()], moves())).toEqual([`b|${DATES}|a`]);
    });

    test('the good is supplied when A builds a factory of it', () => {
        expect(flows([route()], moves(), (_i, p) => p === BREAD)).toEqual(both);
    });

    test('the good is supplied when a route unloads it at A', () => {
        const other = { id: 'r2', ships, stations: [{ island: 'c', slots: [slot(BREAD, 'load')] }, { island: 'a', slots: [slot(BREAD, 'unload')] }] } as TradeRoute;
        expect(flows([route(), other], moves(), (i) => i === 'c')).toContain(`b|${BREAD}|a`);
    });

    test('the good is supplied without recorded movement', () => {
        expect(flows([route()], [])).toEqual(both);
    });

    test('the good is supplied when a loading station is on a non-player area', () => {
        const r = route();
        r.stations!.push({ slots: [slot(BREAD, 'load', 1)] });
        expect(flows([r], moves())).toEqual(both);
        expect(flows([route()], moves(), () => undefined)).toEqual(both);
    });

    test('a good no loading island builds or receives stays supplied when the visits move it', () => {
        const visits = [...moves(), { route: 'r1', island: 'b', goods: { [BREAD]: 4 } }];
        expect(flows([route()], visits)).toEqual(both);
    });

    test('one slot flagged ghost gives no pair on the route, whatever the conditions say', () => {
        expect(flows([route({}, { ghost: true })], [], () => true)).toEqual([`b|${DATES}|a`]);
    });

    test('the routes passed in stay unchanged', () => {
        const r = route();
        const copy = JSON.stringify(r);
        flagGhostCargo([r], moves(), nothingBuilt);
        expect(JSON.stringify(r)).toBe(copy);
    });

    test('a hop with a zero net in visits with integer ids gets no entry (R12)', () => {
        const r = {
            id: 7,
            ships,
            stations: [
                { island: 'a', slots: [slot(DATES, 'load')] },
                { island: 'h', slots: [slot(DATES, 'unload'), slot(DATES, 'load')] },
                { island: 'b', slots: [slot(DATES, 'unload')] },
            ],
        } as TradeRoute;
        const visits = [
            { route: 7, island: 'h', goods: {} },
            { route: 7, island: 'b', goods: { [DATES]: 10 } },
        ];
        expect(flows([r], visits, () => true)).toEqual([`b|${DATES}|a`]);
    });

    test('a ghost good adds no capacity to the route evidence of the destination', () => {
        const evidence = (builds: boolean) => {
            const data = readExchangeData(JSON.stringify({ trade: { routes: [route()], visits: moves() } }), [
                { name: 'A', item: (k) => (k === 'exchange.islandId' ? 'a' : undefined), builds: () => builds },
            ]);
            return new RouteAnalysis(data).evidenceToDest('b', BREAD).length;
        };
        expect(evidence(true)).toBe(1);
        expect(evidence(false)).toBe(0);
    });
});

test.describe('ghost cargo at import (R11)', () => {
    const island = (id: string) => ({ id, name: id.toUpperCase(), session: 3245 });

    test('no import is expected for the ghost good, no disagreement is reported and the routes export unchanged', async ({ page }) => {
        await openApp(page);
        const routes = [route()];
        const text = fileOf([island('a'), { ...island('b'), buildings: { [BAKERY]: { built: 0 } } }], {
            trade: { routes, visits: moves(), imports: [{ island: 'b', product: DATES, suppliers: [{ island: 'a' }] }] },
        });
        const res = await importText(page, text);
        expect(res.ok).toBe(true);
        const codes = Object.values(res.plan!.report as Record<string, Json[]>)
            .flatMap((v) => (Array.isArray(v) ? v : []))
            .map((e) => e.code);
        expect(codes).not.toContain('routes-imports-disagree');
        await appReady(page);
        const { document } = await exportDoc(page);
        expect(document.trade.routes).toEqual(routes);
    });
});
