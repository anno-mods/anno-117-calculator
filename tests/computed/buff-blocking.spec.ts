import { test, expect } from '@playwright/test';
import { openApp, importText, fileOf } from '../helpers/exchange';

test('blocking one buff removes its extra goods while another buff on the same effect remains active', async ({ page }) => {
    await page.route('**/js/params.js', async route => {
        const response = await route.fetch();
        await route.fulfill({ response, body: await response.text() + `;
            (() => {
                const base = window.params.buildingBuffs.find(b => b.guid === 158335);
                base.additionalOutputs = [
                    { product: 0, forceProductSameAsFactoryOutput: true, amount: 1, additionalOutputCycle: 2 },
                    { product: 2077, forceProductSameAsFactoryOutput: false, amount: 1, additionalOutputCycle: 4 }
                ];
                window.params.buildingBuffs.push({ ...base, guid: 990000001, productivityUpgrade: 20,
                    additionalOutputs: [], blocksBuffs: [] });
                window.params.effects.find(e => e.guid === 158334).buffs.push(990000001);
            })();` });
    });
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'egypt', name: 'Egypt', session: 149679 }]))).ok).toBe(true);
    const result = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Egypt');
        const factory = island.assetsMap.get(151993);
        factory.buildings.fullyUtilizeConstructed(true);
        factory.buildings.constructed(10);
        const small = island.assetsMap.get(158334).slotStates.get(factory);
        const medium = island.assetsMap.get(158336).slotStates.get(factory);
        const supplier = island.assetsMap.get(2077).extraGoodSuppliers.find((s: any) => s.factory === factory);
        const snapshot = () => ({ boost: factory.boost(), factor: factory.extraGoodFactor(),
            production: supplier.currentProduction(), canSupply: supplier.canSupply(),
            independent: factory.buffs().find((b: any) => b.buff.guid === 990000001).productivityUpgrade() });
        small(1);
        const before = snapshot();
        medium(1);
        const blocked = snapshot();
        medium(0);
        return { before, blocked, restored: snapshot() };
    });
    expect(result.before.factor).toBeCloseTo(1.5);
    expect(result.before.production).toBeGreaterThan(0);
    expect(result.before.canSupply).toBe(true);
    expect(result.blocked.factor).toBe(1);
    expect(result.blocked.production).toBe(0);
    expect(result.blocked.canSupply).toBe(false);
    expect(result.blocked.independent).toBe(20);
    expect(result.blocked.boost).toBeCloseTo(1.45);
    expect(result.restored.factor).toBeCloseTo(result.before.factor);
    expect(result.restored.production).toBeCloseTo(result.before.production);
});

test('a blocked conditional need is removed only from the targeted residence', async ({ page }) => {
    await page.route('**/js/params.js', async route => {
        const response = await route.fetch();
        await route.fulfill({ response, body: await response.text() + `;
            (() => {
                const buff = window.params.buildingBuffs.find(b => b.guid === 156266);
                window.params.buildingBuffs.push({ ...buff, guid: 990000002, additionalNeedsDemand: [],
                    blocksBuffs: [156266] });
                const effect = window.params.effects.find(e => e.guid === 156267);
                window.params.effects.push({ ...effect, guid: 990000003, buffs: [990000002], targets: [3142] });
            })();` });
    });
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'roma', name: 'Roma', session: 3245 }]))).ok).toBe(true);
    const result = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Roma');
        window.view.dlcsGuidMap.get(67903).checked(true);
        const residences = [3142, 3145].map(guid => island.assetsMap.get(guid));
        residences.forEach(r => r.buildings.constructed(100));
        const granting = island.assetsMap.get(156267);
        const blocker = island.assetsMap.get(990000003);
        granting.scaling(1);
        const snapshot = () => residences.map(r => {
            const need = r.needsMap.get(174983);
            return { granted: need.hasEffectiveGrant(), amount: need.amount() };
        });
        const before = snapshot();
        blocker.scaling(1);
        const blocked = snapshot();
        blocker.scaling(0);
        return { before, blocked, restored: snapshot(), selected: granting.scaling() };
    });
    expect(result.before.every((n: { granted: boolean; amount: number }) => n.granted && n.amount > 0)).toBe(true);
    expect(result.blocked[0]).toEqual({ granted: false, amount: 0 });
    expect(result.blocked[1]).toEqual(result.before[1]);
    expect(result.restored).toEqual(result.before);
    expect(result.selected).toBe(1);
});


test('mutual and self blocking uses selected applications without recursion', async ({ page }) => {
    await page.route('**/js/params.js', async route => {
        const response = await route.fetch();
        await route.fulfill({ response, body: await response.text() + `;
            window.params.buildingBuffs.find(b => b.guid === 158335).blocksBuffs = [158335, 158338];` });
    });
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'egypt', name: 'Egypt', session: 149679 }]))).ok).toBe(true);
    const result = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Egypt');
        const factory = island.assetsMap.get(151993);
        const small = island.assetsMap.get(158334).slotStates.get(factory);
        const medium = island.assetsMap.get(158336).slotStates.get(factory);
        const buffs = [158335, 158338].map(guid => factory.buffs().find((b: any) => b.buff.guid === guid));
        const snapshot = () => buffs.map(b => b.effectiveScaling());
        small(1);
        const self = snapshot();
        medium(1);
        const mutual = snapshot();
        small(0);
        return { self, mutual, remaining: snapshot() };
    });
    expect(result.self).toEqual([1, 0]);
    expect(result.mutual).toEqual([0, 0]);
    expect(result.remaining).toEqual([0, 1]);
});
