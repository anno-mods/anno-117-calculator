import { test, expect, Page } from '@playwright/test';
import { appReady, exportDoc, fileOf, Json, openApp, settle, validateSchema } from '../helpers/exchange';

// Supplier attributes (R1-R3), discoveries (R4), extra demand (R5), governor supply from harbour rates (R6, R7),
// producer fallback (R9), volcano setting (R10) and string instance ids (R8). The import runs with the flag of a real
// file import, so the allocation after the import runs when the page reloads.

const LATIUM = 3245;
const BREAD = 2137;
const WINE = 2138;
const BAKERY = 3174;
// Product 31697 has two factory types of the Roman region.
const TWO_TYPES = 31697;
const FIRST_TYPE = 31753;
const SECOND_TYPE = 50280;
const GOVERNOR = 31104;

const island = (id: string, extra: Json = {}): Json => ({ id, name: id.toUpperCase(), session: LATIUM, ...extra });
const bakeries = (built: number): Json => ({ buildings: { [BAKERY]: { built } } });
const harbour = (rate: number, governor = GOVERNOR): Json => ({ governor, goods: [{ product: BREAD, rate }] });
const entry = (receiver: string, suppliers: Json[], extra: Json = {}): Json => ({ island: receiver, product: BREAD, suppliers, ...extra });

async function importFile(page: Page, text: string, selection?: Json): Promise<Json> {
    await settle(page);
    const res = await page.evaluate(({ t, s }) => {
        const ex = window.exchange;
        const plan = (s ? ex.planScopedImport(t, s as never) : ex.planImport(t)) as any;
        if ('error' in plan) throw new Error(plan.error);
        const r = ex.applyImport(plan, { reload: false, markImported: true } as never);
        if (!r.ok) throw new Error(r.error);
        return plan.report;
    }, { t: text, s: selection });
    await page.reload();
    await appReady(page);
    await settle(page);
    return res;
}

const routes = (page: Page): Promise<Json[]> =>
    page.evaluate(() =>
        window.view.tradeManager.routes().map((r: any) => ({ from: r.from.name(), to: r.to.name(), floor: r.userSetAmount(), def: r.isDefaultSupplier(), production: r.currentProduction() })),
    );

const product = (page: Page, name: string, guid = BREAD): Promise<Json> =>
    page.evaluate(
        ({ n, g }) => {
            const p = window.view.islands().find((i: any) => i.name() === n).assetsMap.get(g);
            return { governor: p.governorSupply(), extra: p.extraDemand(), demand: p.totalDemand(), def: p.defaultSupplier()?.guid ?? p.defaultSupplier()?.type ?? null };
        },
        { n: name, g: guid },
    );

const setFloor = (page: Page, from: string, to: string, floor: number) =>
    page.evaluate(
        ({ f, t, v }) => {
            const r = window.view.tradeManager.routes().find((x: any) => x.from.name() === f && x.to.name() === t);
            r.userSetAmount(v);
        },
        { f: from, t: to, v: floor },
    );

const entryOf = (doc: Json, receiver: string): Json => (doc.trade.imports as Json[]).find((e) => e.island === receiver && e.product === BREAD) as Json;
const supplier = (e: Json, id: string | number): Json => (e.suppliers as Json[]).find((s) => s.island === id || s.governor === id) as Json;

async function exportValid(page: Page): Promise<Json> {
    const { document } = await exportDoc(page);
    expect(validateSchema(document), JSON.stringify(validateSchema.errors?.slice(0, 3))).toBe(true);
    return document;
}

test.beforeEach(async ({ page }) => {
    await openApp(page);
});

test.describe('supplier attributes (R1, R2, R3)', () => {
    // A receives 6 t/min bread from B (default) and C.
    const measured = (b: Json = {}, c: Json = {}, extra: Json = {}) =>
        fileOf([island('a', { extraDemand: { [BREAD]: 6 } }), island('b', bakeries(4)), island('c', bakeries(2)), island('d', bakeries(1))], {
            trade: {
                imports: [entry('a', [{ island: 'b', default: true, ...b }, { island: 'c', ...c }], { basis: 'measured', ...extra })],
            },
        });

    test('an unedited measured entry exports its basis and no amount although the allocation set a floor', async ({ page }) => {
        await importFile(page, measured());
        expect((await routes(page)).find((r) => r.from === 'C')!.floor).toBeGreaterThan(0);
        const e = entryOf(await exportValid(page), 'a');
        expect(e.basis).toBe('measured');
        expect(e.suppliers.every((s: Json) => s.amount === undefined)).toBe(true);
    });

    test('a floor the user types makes the entry entered; maximum, mode and unknown keys of the other supplier return', async ({ page }) => {
        await importFile(page, measured({ maximum: 5, mode: 'surplus', custom: { k: 1 } }));
        await setFloor(page, 'C', 'A', 1.25);
        await settle(page);
        const e = entryOf(await exportValid(page), 'a');
        expect(e.basis).toBe('entered');
        expect(supplier(e, 'c').amount).toBe(1.25);
        expect(supplier(e, 'b')).toEqual({ island: 'b', default: true, maximum: 5, mode: 'surplus', custom: { k: 1 } });
    });

    test('an entered entry keeps the amount of the supplier the user did not change', async ({ page }) => {
        const text = fileOf([island('a', { extraDemand: { [BREAD]: 6 } }), island('b', bakeries(4)), island('c', bakeries(2))], {
            trade: { imports: [entry('a', [{ island: 'b', amount: 2 }, { island: 'c', amount: 1 }], { basis: 'entered' })] },
        });
        await importFile(page, text);
        await setFloor(page, 'C', 'A', 1.5);
        await settle(page);
        const e = entryOf(await exportValid(page), 'a');
        expect(e.basis).toBe('entered');
        expect(supplier(e, 'b').amount).toBe(2);
        expect(supplier(e, 'c').amount).toBe(1.5);
    });

    test('supplier and entry fields stay with their own entry when the export orders the entries differently', async ({ page }) => {
        const text = fileOf([island('a', { extraDemand: { [BREAD]: 6, [WINE]: 6 } }), island('b', bakeries(4)), island('c', bakeries(2))], {
            trade: {
                imports: [
                    { island: 'c', product: WINE, suppliers: [{ island: 'b' }] },
                    entry('a', [{ island: 'b', default: true, mode: 'surplus', custom: 1 }], { note: 'bread' }),
                    { island: 'a', product: WINE, suppliers: [{ island: 'c' }] },
                ],
            },
        });
        await importFile(page, text);
        const doc = await exportValid(page);
        expect(entryOf(doc, 'a')).toEqual({ island: 'a', product: BREAD, suppliers: [{ island: 'b', default: true, mode: 'surplus', custom: 1 }], note: 'bread' });
        const others = (doc.trade.imports as Json[]).filter((e) => e.product === WINE);
        expect(others.map((e) => e.suppliers)).toEqual(expect.arrayContaining([[{ island: 'b' }], [{ island: 'c' }]]));
        expect(others.some((e) => 'note' in e)).toBe(false);

        await setFloor(page, 'B', 'A', 2);
        await settle(page);
        const edited = entryOf(await exportValid(page), 'a');
        expect(edited.note).toBe('bread');
        expect(edited.suppliers).toEqual([{ island: 'b', default: true, mode: 'surplus', custom: 1, amount: 2 }]);
    });

    test('a later import of other islands leaves an entry the user changed as changed', async ({ page }) => {
        await importFile(page, measured());
        await setFloor(page, 'C', 'A', 1.25);
        await settle(page);
        // A partial import of another island: Trade only, the calculator's other islands and routes stay.
        const other = fileOf([island('d')], { trade: { imports: [] } });
        await importFile(page, other, { islands: true, residences: true, production: true, trade: true, modifiers: true, keepIslands: true, keepRoutes: true, recalcRoutes: false });
        const e = entryOf(await exportValid(page), 'a');
        expect(e.basis).toBe('entered');
        expect(supplier(e, 'c').amount).toBe(1.25);
    });

    test('removing a supplier keeps the fields of the others and drops the measured basis', async ({ page }) => {
        await importFile(page, measured({ mode: 'surplus' }));
        await page.evaluate(() => window.view.tradeManager.routes().find((r: any) => r.from.name() === 'C').delete());
        await settle(page);
        const e = entryOf(await exportValid(page), 'a');
        expect(e.basis).toBeUndefined();
        expect(e.suppliers).toEqual([{ island: 'b', default: true, mode: 'surplus' }]);
    });

    test('adding a supplier keeps the fields of the others and drops the measured basis', async ({ page }) => {
        await importFile(page, measured({ mode: 'surplus' }));
        await page.evaluate(() => {
            const stored = JSON.parse(localStorage.getItem('tradeRoutes') as string);
            stored.push({ productGUID: 2137, from: 'D', to: 'A', userSetAmount: 0.5, isDefaultSupplier: false });
            localStorage.setItem('tradeRoutes', JSON.stringify(stored));
        });
        await page.reload();
        await appReady(page);
        const e = entryOf(await exportValid(page), 'a');
        expect(e.basis).toBe('entered');
        expect(supplier(e, 'b').mode).toBe('surplus');
        expect(supplier(e, 'c').amount).toBeUndefined();
        expect(supplier(e, 'd').amount).toBe(0.5);
    });

    test('a renamed supplier island keeps its fields; a deleted one takes them along', async ({ page }) => {
        await importFile(page, measured({}, { custom: 7 }));
        await page.evaluate(() => {
            const stored = JSON.parse(localStorage.getItem('tradeRoutes') as string);
            for (const r of stored) if (r.from === 'C') r.from = 'Renamed';
            localStorage.setItem('tradeRoutes', JSON.stringify(stored));
            localStorage.setItem('Renamed', localStorage.getItem('C') as string);
            localStorage.removeItem('C');
            const names = JSON.parse(localStorage.getItem('islandNames') as string).map((n: string) => (n === 'C' ? 'Renamed' : n));
            localStorage.setItem('islandNames', JSON.stringify(names));
        });
        await page.reload();
        await appReady(page);
        const renamed = entryOf(await exportValid(page), 'a');
        expect(renamed.basis).toBe('measured');
        expect(supplier(renamed, 'c').custom).toBe(7);

        await page.evaluate(() => window.view.islandManager.delete(window.view.islands().find((i: any) => i.name() === 'Renamed')));
        await settle(page);
        const deleted = entryOf(await exportValid(page), 'a');
        expect((deleted.suppliers as Json[]).map((s) => s.island)).toEqual(['b']);
        expect(JSON.stringify(deleted)).not.toContain('custom');
    });

    test('floors of the "Recompute shares" button export as entered amounts', async ({ page }) => {
        await importFile(page, measured());
        await page.evaluate(() => {
            window.view.islands().find((i: any) => i.name() === 'C').assetsMap.get(3174).buildings.constructed(6);
            window.view.tradeRoutes.recomputeShares(false, true);
        });
        await settle(page);
        const e = entryOf(await exportValid(page), 'a');
        expect(e.basis).toBe('entered');
        expect(supplier(e, 'c').amount).toBeGreaterThan(0);
    });

    test('a default governor loses the flag when an island becomes the default supplier', async ({ page }) => {
        const text = fileOf([island('a', { extraDemand: { [BREAD]: 6 } }), island('b', bakeries(1))], {
            trade: { imports: [entry('a', [{ governor: GOVERNOR, default: true }, { island: 'b' }], { basis: 'planned' })], governorHarbours: [harbour(5)] },
        });
        await importFile(page, text);
        await page.evaluate(() => window.view.tradeManager.routes()[0].setAsDefaultSupplier());
        await settle(page);
        const e = entryOf(await exportValid(page), 'a');
        expect(supplier(e, GOVERNOR).default).toBeUndefined();
        expect(supplier(e, 'b').default).toBe(true);
    });
});

test.describe('discoveries leave effects.global (R4)', () => {
    const PLAIN_TECH = 38708;
    const PLAIN_EFFECT = 71202;
    const BEDROCK_TECH = 37870;
    const BEDROCK_EFFECT = 82017;
    const DOUBLE_TECH = 28285;
    const DOUBLE_EFFECTS = [38441, 185454];

    test('researched discoveries are listed without effect entries; differing values keep the effects', async ({ page }) => {
        await page.evaluate(
            ({ values }) => {
                localStorage.setItem('globalEffects', JSON.stringify(values));
            },
            { values: { [`${PLAIN_EFFECT}.scaling`]: 1, [`${BEDROCK_EFFECT}.scaling`]: 5, [`${DOUBLE_EFFECTS[0]}.scaling`]: 1, [`${DOUBLE_EFFECTS[1]}.scaling`]: 0 } },
        );
        await page.reload();
        await appReady(page);
        const doc = await exportValid(page);
        expect(doc.research.researched).toEqual(expect.arrayContaining([PLAIN_TECH, BEDROCK_TECH]));
        expect(doc.research.researched).not.toContain(DOUBLE_TECH);
        expect(doc.research.counts[String(BEDROCK_TECH)]).toBe(5);
        expect(doc.effects.global[String(PLAIN_EFFECT)]).toBeUndefined();
        expect(doc.effects.global[String(BEDROCK_EFFECT)]).toBeUndefined();
        expect(doc.effects.global[String(DOUBLE_EFFECTS[0])]).toBe(1);
        expect(doc.effects.global[String(DOUBLE_EFFECTS[1])]).toBe(0);

        const scales = () => page.evaluate(() => JSON.parse(localStorage.getItem('globalEffects') as string));
        await importFile(page, JSON.stringify(doc));
        const after = await scales();
        expect(after[`${PLAIN_EFFECT}.scaling`]).toBe(1);
        expect(after[`${BEDROCK_EFFECT}.scaling`]).toBe(5);
        expect(after[`${DOUBLE_EFFECTS[0]}.scaling`]).toBe(1);
        expect(after[`${DOUBLE_EFFECTS[1]}.scaling`]).toBe(0);
    });
});

test.describe('extra demand (R5)', () => {
    test('round trip keeps the values and a leaf of an unknown product', async ({ page }) => {
        const extraDemand = { [BREAD]: 2.5, '999999': 4 };
        await importFile(page, fileOf([island('a', { extraDemand })]));
        expect((await product(page, 'A')).extra).toBe(2.5);
        const doc = await exportValid(page);
        expect(doc.islands[0].extraDemand).toEqual(extraDemand);
        expect(doc.islands[0].ext?.calculator?.store?.[`${BREAD}.extraDemand`]).toBeUndefined();
    });

    test('the allocation leaves a source with extra demand that much less surplus', async ({ page }) => {
        const file = (extra: number) =>
            fileOf([island('a', { extraDemand: { [BREAD]: 20 } }), island('b', bakeries(4)), island('c', { ...bakeries(4), extraDemand: { [BREAD]: extra } })], {
                trade: { imports: [entry('a', [{ island: 'b', default: true }, { island: 'c' }])] },
            });
        await importFile(page, file(0));
        const full = (await routes(page)).find((r) => r.from === 'C')!.floor;
        await importFile(page, file(1));
        expect((await routes(page)).find((r) => r.from === 'C')!.floor).toBeCloseTo(full - 1, 6);
    });
});

test.describe('governor supply from harbour rates (R6, R7)', () => {
    const governor = (extra: Json = {}) => ({ governor: GOVERNOR, ...extra });
    const file = (demands: number[], suppliers: Json[], opts: { harbours?: Json[]; basis?: string; islands?: Json[] } = {}) => {
        const receivers = demands.map((d, i) => island(`r${i}`, { extraDemand: { [BREAD]: d } }));
        return fileOf([...receivers, ...(opts.islands ?? [])], {
            trade: {
                imports: demands.map((_d, i) => entry(`r${i}`, suppliers, { basis: opts.basis ?? 'measured' })),
                governorHarbours: opts.harbours ?? [harbour(4)],
            },
        });
    };

    for (const [demand, expected] of [[6, 4], [1, 1]]) {
        test(`rate 4 and open demand ${demand} supply ${expected}`, async ({ page }) => {
            await importFile(page, file([demand], [governor()]));
            expect((await product(page, 'R0')).governor).toBeCloseTo(expected, 6);
        });
    }

    test('two receivers share the rate in island order', async ({ page }) => {
        await importFile(page, file([3, 3], [governor()]));
        expect((await product(page, 'R0')).governor).toBeCloseTo(3, 6);
        expect((await product(page, 'R1')).governor).toBeCloseTo(1, 6);
    });

    test('maximum limits a receiver', async ({ page }) => {
        await importFile(page, file([6], [governor({ maximum: 2 })]));
        expect((await product(page, 'R0')).governor).toBeCloseTo(2, 6);
    });

    test('an amount of the file counts against the shared rate', async ({ page }) => {
        const text = fileOf([island('a', { extraDemand: { [BREAD]: 5 } }), island('b', { extraDemand: { [BREAD]: 5 } })], {
            trade: {
                imports: [entry('a', [governor({ amount: 3 })]), entry('b', [governor({ default: true })])],
                governorHarbours: [harbour(4)],
            },
        });
        await importFile(page, text);
        expect((await product(page, 'A')).governor).toBeCloseTo(3, 6);
        expect((await product(page, 'B')).governor).toBeCloseTo(1, 6);
    });

    test('the rates of all harbours of a governor add up', async ({ page }) => {
        await importFile(page, file([9], [governor()], { harbours: [harbour(1), harbour(3)] }));
        expect((await product(page, 'R0')).governor).toBeCloseTo(4, 6);
    });

    test('a default governor covers what the island supplier cannot; the island floor is no amount of the export', async ({ page }) => {
        // One bakery gives 1 t/min.
        const text = file([6], [governor({ default: true, custom: 1 }), { island: 'b', mode: 'surplus' }], { basis: 'planned', harbours: [harbour(5.5)], islands: [island('b', bakeries(4))] });
        await importFile(page, text);
        const route = (await routes(page))[0];
        expect(route.floor).toBeGreaterThan(0);
        expect((await product(page, 'R0')).governor).toBeCloseTo(6 - route.floor, 6);
        const e = entryOf(await exportValid(page), 'r0');
        expect(e.basis).toBe('planned');
        expect(supplier(e, 'b')).toEqual({ island: 'b', mode: 'surplus' });
        expect(supplier(e, GOVERNOR)).toEqual({ governor: GOVERNOR, default: true, custom: 1 });
    });

    // A default governor of A next to a game route from B, imported with the routes re-calculated.
    const recalculated = (harbours: Json[]) => {
        const doc = JSON.parse(file([6], [governor({ default: true })], { basis: 'planned', harbours, islands: [island('b', bakeries(4))] }));
        const slot = (mode: string) => [{ product: BREAD, mode, slot: 0, amount: 10 }];
        doc.trade.routes = [{ id: 'r1', stations: [{ island: 'b', slots: slot('load') }, { island: 'r0', slots: slot('unload') }], ships: [{ type: 1001, slots: 4, count: 1 }] }];
        return JSON.stringify(doc);
    };
    const recalc = { islands: true, residences: true, production: true, trade: true, modifiers: true, keepIslands: false, keepRoutes: false, recalcRoutes: true };

    for (const [name, harbours, supplied] of [
        ['with a harbour rate', [harbour(5.5)], true],
        ['without a harbour rate', [], false],
    ] as const) {
        test(`re-calculated routes: a default governor ${name} covers what the derived route cannot`, async ({ page }) => {
            await importFile(page, recalculated([...harbours]), recalc);
            const route = (await routes(page))[0];
            expect(route.def).toBe(false);
            expect(route.floor).toBeGreaterThan(0);
            expect(route.floor).toBeLessThan(6);
            expect((await product(page, 'R0')).governor).toBeCloseTo(supplied ? 6 - route.floor : 0, 6);
        });
    }

    test('a governor without amount in a planned entry, neither surplus nor default, supplies nothing', async ({ page }) => {
        await importFile(page, file([6], [governor()], { basis: 'planned' }));
        expect((await product(page, 'R0')).governor).toBe(0);
    });

    test('a governor without a harbour rate supplies nothing and is reported', async ({ page }) => {
        const report = await importFile(page, file([6], [governor()], { harbours: [{ governor: GOVERNOR, goods: [{ product: WINE, rate: 3 }] }] }));
        expect((await product(page, 'R0')).governor).toBe(0);
        expect(report.notMapped.filter((r: Json) => r.code === 'governor-rate-missing')).toHaveLength(1);
    });

    test('the export has no amount and keeps mode and unknown fields; a reload and an import without Trade keep a user value', async ({ page }) => {
        const text = file([6], [governor({ mode: 'surplus', custom: 2 })]);
        await importFile(page, text);
        const e = entryOf(await exportValid(page), 'r0');
        expect(e.basis).toBe('measured');
        expect(e.suppliers).toEqual([{ governor: GOVERNOR, mode: 'surplus', custom: 2 }]);

        await page.evaluate(() => {
            window.view.islands().find((i: any) => i.name() === 'R0').assetsMap.get(2137).governorSupply(1.5);
        });
        await settle(page);
        await page.reload();
        await appReady(page);
        expect((await product(page, 'R0')).governor).toBe(1.5);

        await importFile(page, text, { islands: true, residences: true, production: true, trade: false, modifiers: true, keepIslands: false, keepRoutes: false, recalcRoutes: false });
        expect((await product(page, 'R0')).governor).toBe(1.5);
    });
});

test.describe('producer fallback (R9)', () => {
    const types = (first: number, second: number, extra: Json = {}) => island('a', { buildings: { [FIRST_TYPE]: { built: first }, [SECOND_TYPE]: { built: second } }, ...extra });

    for (const [name, first, second, expected] of [
        ['the type with the most buildings', 3, 8, SECOND_TYPE],
        ['the lower GUID on equal counts', 4, 4, FIRST_TYPE],
    ] as const) {
        test(`without producer the default is ${name}`, async ({ page }) => {
            await importFile(page, fileOf([types(first, second)]));
            expect((await product(page, 'A', TWO_TYPES)).def).toBe(expected);
        });
    }

    test('with nothing built no default is written and the calculator picks its own', async ({ page }) => {
        await importFile(page, fileOf([types(0, 0)]));
        const stored = await page.evaluate((g) => JSON.parse(localStorage.getItem('A') as string)[`${g}.defaultSupplier.type`] ?? null, TWO_TYPES);
        expect(stored).toBeNull();
    });

    test('a producer of the file wins over the counts and round trips', async ({ page }) => {
        await importFile(page, fileOf([types(3, 8, { products: { [TWO_TYPES]: { producer: FIRST_TYPE } } })]));
        expect((await product(page, 'A', TWO_TYPES)).def).toBe(FIRST_TYPE);
        const doc = await exportValid(page);
        expect(doc.islands[0].products[String(TWO_TYPES)].producer).toBe(FIRST_TYPE);
    });

    test('a default the calculator never stored is stated where it differs from the fallback, and a round trip keeps it', async ({ page }) => {
        await page.evaluate(
            ({ first, second }) => {
                localStorage.setItem('A', JSON.stringify({ session: 3245, [`${first}.buildings.constructed`]: 3, [`${second}.buildings.constructed`]: 8 }));
                localStorage.setItem('islandNames', JSON.stringify(['A']));
                localStorage.setItem('islandName', 'A');
            },
            { first: FIRST_TYPE, second: SECOND_TYPE },
        );
        await page.reload();
        await appReady(page);
        const before = (await product(page, 'A', TWO_TYPES)).def;
        const doc = await exportValid(page);
        const a = (doc.islands as Json[]).find((i) => i.name === 'A') as Json;
        // The calculator's own choice differs from the fallback (the type with 8 buildings), so the file states it.
        expect(before).not.toBe(SECOND_TYPE);
        expect(a.products[String(TWO_TYPES)].producer).toBe(before);
        await importFile(page, JSON.stringify(doc));
        expect((await product(page, 'A', TWO_TYPES)).def).toBe(before);
    });
});

test.describe('volcano setting of a calculator file (R10)', () => {
    const exportWith = async (page: Page, session: Json): Promise<Json | undefined> => {
        await page.evaluate((s) => localStorage.setItem('sessionSettings', JSON.stringify(s)), session);
        await page.reload();
        await appReady(page);
        return (await exportValid(page)).settings?.volcano;
    };

    test('a level above 0 states enabled and the dormant phase', async ({ page }) => {
        expect(await exportWith(page, { 'session.3245.effect.145095.scaling': 3 })).toEqual({ enabled: true, phase: 145352, level: 3, effects: [145095] });
    });

    test('a switched-off volcano with an unlocked set has no phase', async ({ page }) => {
        expect(await exportWith(page, { 'volcano.unlocked': [145095] })).toEqual({ enabled: false, effects: [145095] });
    });

    test('an imported setting keeps its phase and durations', async ({ page }) => {
        await importFile(page, fileOf([island('a')], { settings: { volcano: { enabled: true, level: 2, effects: [145095], phase: null, durations: { '1': 4 } } } }));
        const volcano = await page.evaluate(() => {
            const s = JSON.parse(localStorage.getItem('sessionSettings') as string);
            s['session.3245.effect.145095.scaling'] = 4;
            s['session.37135.effect.145095.scaling'] = 4;
            localStorage.setItem('sessionSettings', JSON.stringify(s));
            return window.exchange.exportDocument().document.settings?.volcano;
        });
        expect(volcano).toEqual({ enabled: true, level: 4, effects: [145095], phase: null, durations: { '1': 4 } });
    });
});

test.describe('string instance ids (R8)', () => {
    test('64-bit string ids import, a repeated id is reported and the strings export unchanged', async ({ page }) => {
        const id = '18446744073709551615';
        const record = { item: 51316, instance: id };
        const text = fileOf([
            island('a', {
                itemHolders: [{ guid: 3174, instance: '9223372036854775808', items: [record] }],
                itemStorage: [record],
                moduleAttachments: [{ building: 2786, instance: '9223372036854775809', module: 77954, moduleInstance: '9223372036854775810' }],
            }),
        ]);
        expect(validateSchema(JSON.parse(text))).toBe(true);
        const problems = await page.evaluate((t) => (window.exchange.readExchange(t) as any).problems, text);
        expect(problems.map((p: Json) => p.code)).toEqual(['duplicate-instance']);
        await importFile(page, text);
        const a = (await exportValid(page)).islands[0] as Json;
        expect(a.itemHolders[0].instance).toBe('9223372036854775808');
        expect(a.itemStorage[0].instance).toBe(id);
        expect(a.moduleAttachments[0].moduleInstance).toBe('9223372036854775810');
    });
});
