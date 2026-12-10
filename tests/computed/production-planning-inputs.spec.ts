import { test, expect } from '@playwright/test';
import { openApp, importText, fileOf, exportDoc, validateSchema } from '../helpers/exchange';

test('granaries block smaller levels on one target and restore selected levels', async ({ page }) => {
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'egypt', name: 'Egypt', session: 149679 }]))).ok).toBe(true);
    const result = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Egypt');
        const factory = island.assetsMap.get(151993);
        const other = island.assetsMap.get(151994);
        const effects = [158334, 158336, 158337].map(g => island.assetsMap.get(g));
        const baseline = factory.boost();
        effects.forEach(e => e.slotStates.get(factory)(1));
        effects[0].slotStates.get(other)(1);
        const all = factory.boost() / baseline;
        const selections = effects.map(e => e.slotStates.get(factory)());
        const small = factory.buffs().find((b: any) => b.buff.guid === 158335);
        const blocked = small.isBlocked();
        effects[2].slotStates.get(factory)(0);
        const medium = factory.boost() / baseline;
        effects[1].slotStates.get(factory)(0);
        return { all, medium, small: factory.boost() / baseline, blocked, selections,
            otherSelected: effects[0].slotStates.get(other)(), restored: small.effectiveScaling() };
    });
    expect(result.all).toBeCloseTo(1.35);
    expect(result.medium).toBeCloseTo(1.25);
    expect(result.small).toBeCloseTo(1.15);
    expect(result.blocked).toBe(true);
    expect(result.selections).toEqual([1, 1, 1]);
    expect(result.otherSelected).toBe(1);
    expect(result.restored).toBe(1);
});

test('signed manual productivity is additive, persistent and modeled by exchange', async ({ page }) => {
    await openApp(page);
    const imported = await importText(page, fileOf([{ id: 'roma', name: 'Roma', session: 3245,
        factories: { '3174': { manualProductivity: -10 } } }]));
    expect(imported.ok).toBe(true);
    const result = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Roma');
        const factory = island.assetsMap.get(3174);
        return { value: factory.manualProductivity(), boost: factory.boost(),
            total: factory.boostSources.breakdown().total };
    });
    expect(result.value).toBe(-10);
    expect(result.boost).toBeCloseTo(0.9);
    expect(result.total).toBeCloseTo(result.boost);
    const exported = (await exportDoc(page)).document;
    expect(exported.islands.find((i: any) => i.name === 'Roma').factories['3174'].manualProductivity).toBe(-10);
    expect(validateSchema(exported), JSON.stringify(validateSchema.errors)).toBe(true);
    await page.reload();
    await page.waitForFunction(() => window.view?.island());
    expect(await page.evaluate(() => window.view.islands().find((i: any) => i.name() === 'Roma')
        .assetsMap.get(3174).manualProductivity())).toBe(-10);
});

test('extra demand can be entered below consumption from zero without a route', async ({ page }) => {
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'roma', name: 'Roma', session: 3245 }]))).ok).toBe(true);
    await page.evaluate(() => {
        window.view.island(window.view.islands().find((i: any) => i.name() === 'Roma'));
        window.view.selectedProduct(window.view.presenter.productByGuid.get(2137));
        window.$('#product-config-dialog').modal('show');
    });
    await page.locator('legend[data-target="#product-config-consumption"]').click();
    const input = page.locator('#product-config-consumption #extra-demand-input-2137');
    await expect(input).toBeVisible();
    await input.fill('2.5');
    await input.press('Tab');
    await expect.poll(() => page.evaluate(() => window.view.island().assetsMap.get(2137).totalDemand())).toBeCloseTo(2.5);
    await input.fill('0');
    await input.press('Tab');
    await expect(input).toBeVisible();
    await expect.poll(() => page.evaluate(() => window.view.island().assetsMap.get(2137).totalDemand())).toBeCloseTo(0);
});

test('residence granaries suppress population and resume when blocker coverage is zero', async ({ page }) => {
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'egypt', name: 'Egypt', session: 149679 }]))).ok).toBe(true);
    const values = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Egypt');
        const residence = island.assetsMap.get(149684);
        const effects = [184285, 184286, 184287].map(g => island.assetsMap.get(g));
        effects.forEach(e => {
            island.areaEffectCoverage(residence.populationLevel.guid, e.guid)(100);
            e.scaling(1);
        });
        const applications = residence.buffs().filter((b: any) => effects.includes(b.parent));
        const sum = () => applications.reduce((total: number, b: any) => total + b.populationBonus(), 0);
        const all = sum();
        island.areaEffectCoverage(residence.populationLevel.guid, effects[2].guid)(0);
        const withoutLarge = sum();
        effects[1].scaling(0);
        return { all, withoutLarge, small: sum(), selected: effects[0].scaling() };
    });
    expect(values).toEqual({ all: 3, withoutLarge: 2, small: 1, selected: 1 });
});

test('a partly covering granary blocks the smaller one only for the residences it reaches', async ({ page }) => {
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'egypt', name: 'Egypt', session: 149679 }]))).ok).toBe(true);
    const values = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Egypt');
        const residence = island.assetsMap.get(149684);
        const [small, large] = [184285, 184287].map(g => island.assetsMap.get(g));
        const coverage = (e: any) => island.areaEffectCoverage(residence.populationLevel.guid, e.guid);
        [small, large].forEach(e => { coverage(e)(100); e.scaling(1); });
        coverage(large)(50);
        const app = (e: any) => residence.buffs().find((b: any) => b.parent === e);
        const read = () => ({ small: app(small).populationBonus(), large: app(large).populationBonus(),
            blocked: app(small).isBlocked(), partly: app(small).isPartiallyBlocked() });
        const half = read();
        coverage(small)(50);
        const hidden = read();
        coverage(small)(100);
        residence.buildings.constructed(100);
        window.view.island(island);
        window.view.presenter.residence.update(residence.populationLevel);
        const rows = window.view.presenter.residence.populationBuffs();
        const totals = [small, large].map(e => {
            const row = rows.find((r: any) => r.appliedBuff.parent === e);
            return [row.totalPopulation(), row.attributeTotal('Population')];
        });
        (window as any).$('#population-level-config-dialog').modal('show');
        return { half, hidden, totals };
    });
    expect(values.half).toEqual({ small: 0.5, large: 1.5, blocked: false, partly: true });
    expect(values.hidden).toEqual({ small: 0, large: 1.5, blocked: true, partly: false });
    expect(values.totals).toEqual([[50, 50], [150, 150]]);
    await expect(page.locator('#population-level-config-dialog .buff-blocked-status')).toHaveText(/^Partly blocked by /);
});

test('blocked sources stay visible, manual input changes totals, and chain shows river marker', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/js/params.js', async route => {
        const response = await route.fetch();
        await route.fulfill({ response, body: await response.text()
            + ';window.params.factories.find(f => f.guid === 151993).isRiverEmbankment = true;' });
    });
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'egypt', name: 'Egypt', session: 149679 }]))).ok).toBe(true);
    await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Egypt');
        window.view.island(island);
        const factory = island.assetsMap.get(151993);
        const product = island.assetsMap.get(2093);
        island.assetsMap.get(158334).slotStates.get(factory)(1);
        island.assetsMap.get(158336).slotStates.get(factory)(1);
        product.defaultSupplier(factory);
        product.extraDemand(1);
        window.view.selectedProduct(window.view.presenter.productByGuid.get(2093));
        window.$('#product-config-dialog').modal('show');
    });
    const section = page.locator('#factories-tab-151993 .factory-config-section');
    await section.locator('legend[data-target="#factory-config-boost-sources"]').click();
    await expect(section.locator('.buff-blocked-status')).toContainText('Blocked by');
    await expect(section.locator('.buff-blocked-status').locator('..').locator('.buff-list')).toHaveCSS('opacity', '0.45');
    const input = section.locator('#manual-productivity-151993');
    await input.fill('-10');
    await input.press('Tab');
    await expect.poll(() => page.evaluate(() => window.view.island().assetsMap.get(151993).boost())).toBeCloseTo(1.15);
    await expect(section.locator('.tree .river-embankment-icon').first()).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(input).toBeVisible();
    await page.evaluate(() => document.body.classList.add('bg-dark'));
    await expect(section.locator('.buff-blocked-status')).toBeVisible();
    expect(errors).toEqual([]);
});
