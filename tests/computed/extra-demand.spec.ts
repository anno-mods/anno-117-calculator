import { test, expect, Page } from '@playwright/test';
import { ConfigLoader } from '../helpers/config-loader';

/**
 * Extra demand (Product.extraDemand, t/min): demand without a consumer. It adds to the demand of the product, drives
 * the default supplier, is persisted per island and sums over the islands while aggregating.
 */

const LATIUM = 3245;
const BREAD = 2137;

async function load(page: Page, islands: { name: string; session: number; data?: Record<string, any> }[], active: string, settings: Record<string, string> = {}) {
    const cl = new ConfigLoader();
    await cl.loadConfigObject(page, cl.createFullConfig(islands, settings, active));
    await page.goto('/');
    await page.waitForFunction(() => (window as any).view && (window as any).view.island());
    await page.waitForTimeout(300);
}

test.describe('extra demand (R5)', () => {
    test('adds to the demand and drives the default factory', async ({ page }) => {
        await load(page, [{ name: 'Roma', session: LATIUM, data: { [`${BREAD}.extraDemand`]: 10 } }], 'Roma');
        const read = () =>
            page.evaluate((guid) => {
                const p = (window as any).view.island().assetsMap.get(guid);
                return { demand: p.totalDemand(), noRoutes: p.totalDemandNoRoutes(), supplier: p.defaultSupplier().currentProduction(), type: p.defaultSupplier().type };
            }, BREAD);
        const before = await read();
        expect(before.type).toBe('factory');
        expect(before.demand).toBeCloseTo(10, 6);
        await page.evaluate((guid) => {
            (window as any).view.island().assetsMap.get(guid).extraDemand(12);
        }, BREAD);
        const after = await read();
        expect(after.demand).toBeCloseTo(12, 6);
        expect(after.noRoutes).toBeCloseTo(12, 6);
        expect(after.supplier).toBeCloseTo(12, 6);
        const stored = await page.evaluate((guid) => (window as any).view.island().storage.getItem(`${guid}.extraDemand`), BREAD);
        expect(Number(stored)).toBe(12);
    });

    test('a product without a consumer appears and is produced', async ({ page }) => {
        await load(page, [{ name: 'Roma', session: LATIUM }], 'Roma', { 'settings.showAllProducts': '0' });
        const visible = () => page.evaluate((guid) => Boolean((window as any).view.presenter.productByGuid.get(guid).visible()), BREAD);
        expect(await visible()).toBe(false);
        await page.evaluate((guid) => {
            (window as any).view.island().assetsMap.get(guid).extraDemand(2);
        }, BREAD);
        expect(await visible()).toBe(true);
        const production = await page.evaluate((guid) => (window as any).view.presenter.productByGuid.get(guid).totalProduction(), BREAD);
        expect(production).toBeCloseTo(2, 6);
    });

    test('All Islands sums the extra demand of the islands', async ({ page }) => {
        await load(
            page,
            [
                { name: 'Roma', session: LATIUM, data: { [`${BREAD}.extraDemand`]: 2 } },
                { name: 'Ostia', session: LATIUM, data: { [`${BREAD}.extraDemand`]: 3 } },
            ],
            'All Islands',
            { 'settings.aggregateAllIslands': '1' },
        );
        const sums = await page.evaluate((guid) => {
            const p = (window as any).view.presenter.productByGuid.get(guid);
            return { extra: p.extraDemand(), demand: p.totalDemand() };
        }, BREAD);
        expect(sums.extra).toBeCloseTo(5, 6);
        expect(sums.demand).toBeCloseTo(5, 6);
    });
});
