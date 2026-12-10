import { test, expect, Page } from '@playwright/test';
import { appReady, exportDoc, fileOf, importText, openApp, settle, validateSchema } from '../helpers/exchange';

const selection = {
    islands: false, residences: false, production: false, trade: false, modifiers: false,
    keepIslands: false, keepRoutes: false, recalcRoutes: false,
};
const document = (factory: Record<string, unknown>, extra = 2.5) => fileOf([{
    id: 'roma', name: 'Roma', session: 3245,
    factories: { '3174': factory }, extraDemand: { '2137': extra },
}]);

async function values(page: Page): Promise<{ manual: number; extra: number }> {
    return page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Roma');
        return { manual: island.assetsMap.get(3174).manualProductivity(), extra: island.assetsMap.get(2137).extraDemand() };
    });
}

test.beforeEach(async ({ page }) => { await openApp(page); });

test('signed decimals round-trip with unknown factory fields', async ({ page }) => {
    expect((await importText(page, document({ manualProductivity: -12.5, foreignSetting: 'kept' }))).ok).toBe(true);
    expect(await values(page)).toEqual({ manual: -12.5, extra: 2.5 });
    const exported = (await exportDoc(page)).document;
    expect(validateSchema(exported), JSON.stringify(validateSchema.errors)).toBe(true);
    const island = exported.islands.find((i: { name: string }) => i.name === 'Roma');
    expect(island.factories['3174']).toMatchObject({ manualProductivity: -12.5, foreignSetting: 'kept' });
    expect(island.extraDemand['2137']).toBe(2.5);
});

test('scope selection preserves excluded values and applies zero resets', async ({ page }) => {
    expect((await importText(page, document({ manualProductivity: -12.5 }))).ok).toBe(true);
    expect((await importText(page, document({ manualProductivity: 0 }, 0), { ...selection, trade: true })).ok).toBe(true);
    expect(await values(page)).toEqual({ manual: -12.5, extra: 0 });
    expect((await importText(page, document({ manualProductivity: 0 }, 8), { ...selection, modifiers: true })).ok).toBe(true);
    expect(await values(page)).toEqual({ manual: 0, extra: 0 });
    const island = (await exportDoc(page)).document.islands.find((i: { name: string }) => i.name === 'Roma');
    expect(island.factories?.['3174']?.manualProductivity).toBeUndefined();
    expect(island.extraDemand?.['2137']).toBeUndefined();
});

test('an explicitly imported factory with no optional modifier resets it', async ({ page }) => {
    expect((await importText(page, document({ manualProductivity: 23.75 }))).ok).toBe(true);
    expect((await importText(page, document({}), { ...selection, modifiers: true })).ok).toBe(true);
    expect((await values(page)).manual).toBe(0);
});

test('a stale captured modifier does not return after editing the model to zero', async ({ page }) => {
    expect((await importText(page, document({ manualProductivity: 12.5, foreignSetting: 'kept' }))).ok).toBe(true);
    await settle(page);
    await page.evaluate(() => {
        const store = JSON.parse(localStorage.getItem('Roma')!);
        store['exchange.ext'].captured.push({ pointer: '/factories/3174/manualProductivity', kind: 'unmodelled', value: -7.5 });
        localStorage.setItem('Roma', JSON.stringify(store));
    });
    await page.reload();
    await appReady(page);
    await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Roma');
        island.assetsMap.get(3174).manualProductivity(0);
    });
    const island = (await exportDoc(page)).document.islands.find((i: { name: string }) => i.name === 'Roma');
    expect(island.factories['3174'].manualProductivity).toBeUndefined();
    expect(island.factories['3174'].foreignSetting).toBe('kept');
});
