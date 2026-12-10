import { test, expect } from '@playwright/test';
import { ConfigLoader } from '../helpers/config-loader';

test('factory boost icons resolve from the calculator directory', async ({ page }) => {
    const config = new ConfigLoader();
    await config.loadConfigObject(page, config.createIslandConfig('Latium', 3245, {}));
    await page.goto('/');
    await page.waitForFunction(() => (window as any).view && (window as any).view.island());
    await page.evaluate(() => {
        const view = (window as any).view;
        view.island().assetsMap.get(80565).scaling(1);
        view.selectedProduct(view.presenter.productByGuid.get(2115));
        (window as any).$('#product-config-dialog').modal('show');
    });
    const section = page.locator('#factories-tab-3070 .factory-config-section');
    await section.locator('legend[data-target="#factory-config-boost-sources"]').click();
    const icons = section.locator('.boost-sources-row img');
    await expect(icons.first()).toBeVisible();
    const sources = await icons.evaluateAll(images => images.map(image => ({
        src: image.getAttribute('src'),
        loaded: (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
    })));
    expect(sources.some(icon => icon.src?.startsWith('icons/'))).toBe(true);
    expect(sources.every(icon => icon.loaded)).toBe(true);
});
