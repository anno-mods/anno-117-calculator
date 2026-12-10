import { test, expect, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import Ajv2020 from 'ajv/dist/2020';
import { seedOnce, appReady } from '../helpers/exchange';

// U10: export and import buttons, export report dialog. Scope block and Undo: import-scopes-ui.spec.ts.

const VENDOR = path.join(__dirname, '..', '..', 'vendor', 'anno117-exchange');
const VALID = path.join(VENDOR, 'fixtures', 'valid');
const INVALID = path.join(VENDOR, 'fixtures', 'invalid');
const LATIUM = 3245;
const FARM = 2786;
const FARM_MODULE = 77954;

const schema = JSON.parse(fs.readFileSync(path.join(VENDOR, 'schema', 'anno117-exchange.schema.json'), 'utf-8'));
const validateSchema = new Ajv2020({ strict: false, allErrors: true }).compile(schema);

async function open(page: Page): Promise<void> {
    await seedOnce(page);
    await page.goto('/');
    await appReady(page);
}

async function openDownloadDialog(page: Page): Promise<void> {
    await page.locator('#download-selection-button').click();
    await expect(page.locator('#download-dialog')).toBeVisible();
    // Bootstrap ignores hide() while the fade-in runs; wait until the dialog is fully shown, as a user picking a file would.
    await page.waitForFunction(() => { const m = window.$('#download-dialog').data('bs.modal'); return !!m && m._isShown && !m._isTransitioning; });
}

async function snapshot(page: Page): Promise<string> {
    await page.evaluate(() => new Promise<void>((r) => setTimeout(() => setTimeout(r, 30), 30)));
    return page.evaluate(() => {
        const out: Record<string, string | null> = {};
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i) as string;
            out[k] = localStorage.getItem(k);
        }
        return JSON.stringify(Object.keys(out).sort().map((k) => [k, out[k]]));
    });
}

function collectErrors(page: Page): string[] {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => {
        if (m.type() !== 'error') return;
        if (/Failed to load resource/.test(m.text())) return;
        errors.push(m.text());
    });
    return errors;
}

test.describe('exchange interface (U10)', () => {
    test('the new buttons sit after the old config row and the old buttons stay', async ({ page }) => {
        await open(page);
        await openDownloadDialog(page);
        await expect(page.locator('#export-config-button')).toBeVisible();
        await expect(page.locator('#export-exchange-button')).toBeVisible();
        await expect(page.locator('#import-exchange-button')).toBeVisible();
        await expect(page.locator('#export-exchange-button span.fa-download')).toHaveCount(1);
        await expect(page.locator('#import-exchange-button span.fa-upload')).toHaveCount(1);
        expect(await page.locator('#export-exchange-button').getAttribute('title')).toBeTruthy();
    });

    test('an invalid file shows the message and changes nothing', async ({ page }) => {
        const errors = collectErrors(page);
        await open(page);
        const before = await snapshot(page);
        await openDownloadDialog(page);
        await page.setInputFiles('#exchange-selector', path.join(INVALID, 'newer-major.json'));
        await expect(page.locator('#exchange-invalid-message')).toBeVisible();
        await expect(page.locator('#exchange-report-dialog')).not.toBeVisible();
        expect(await snapshot(page)).toBe(before);
        expect(errors).toEqual([]);
    });

    test('a valid file imports at once, shows no report and opens the Download dialog with Undo (AE23, R5)', async ({ page }) => {
        await open(page);
        const before = await snapshot(page);
        await openDownloadDialog(page);
        const reloaded = page.waitForEvent('load');
        await page.setInputFiles('#exchange-selector', path.join(VALID, 'minimal-third-party.json'));
        await reloaded;
        await appReady(page);
        expect(await snapshot(page)).not.toBe(before);
        const names = await page.evaluate(() => window.view.islands().map((i: Record<string, any>) => i.name()));
        expect(names.length).toBeGreaterThan(1);
        await expect(page.locator('#exchange-report-dialog')).not.toBeVisible();
        await expect(page.locator('#download-dialog')).toBeVisible();
        await expect(page.locator('#import-undo-button')).toBeVisible();
    });

    // Islands that never had an exchange import or export get their id during the import, which schedules a save of the
    // live island store. That save must not put the replaced data back before the reload.
    test('an import over islands without an exchange id keeps the imported data', async ({ page }) => {
        await open(page);
        const file = (built: number) =>
            JSON.stringify({
                format: 'anno117-exchange', formatVersion: '1.0', generator: { name: 'ui-test' },
                islands: [{ id: 'a', name: 'Alpha', session: LATIUM, buildings: { [FARM]: { built } } }],
            });
        const upload = async (built: number) => {
            await openDownloadDialog(page);
            const reloaded = page.waitForEvent('load');
            await page.setInputFiles('#exchange-selector', { name: 'alpha.json', mimeType: 'application/json', buffer: Buffer.from(file(built)) });
            await reloaded;
            await appReady(page);
            await expect(page.locator('#download-dialog')).toBeVisible();
            await snapshot(page);
        };
        await upload(2);
        await page.evaluate(() => {
            const store = JSON.parse(localStorage.getItem('Alpha') as string);
            delete store['exchange.islandId'];
            localStorage.setItem('Alpha', JSON.stringify(store));
        });
        await page.reload();
        await appReady(page);

        await upload(7);
        const built = await page.evaluate((farm: number) => {
            const island = window.view.islands().find((i: Record<string, any>) => i.name() === 'Alpha');
            return { stored: JSON.parse(localStorage.getItem('Alpha') as string)[`${farm}.buildings.constructed`], live: island.assetsMap.get(farm).buildings.constructed() };
        }, FARM);
        expect(built).toEqual({ stored: 7, live: 7 });
    });

    test('a failed write keeps the page and the stored data and offers no Undo', async ({ page }) => {
        await open(page);
        await openDownloadDialog(page);
        const before = await snapshot(page);
        await page.evaluate(() => {
            const orig = Storage.prototype.setItem;
            Storage.prototype.setItem = function (key: string, value: string) {
                if (this === window.localStorage && key === 'versionCalculator') {
                    Storage.prototype.setItem = orig;
                    throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');
                }
                return orig.call(this, key, value);
            };
        });
        await page.setInputFiles('#exchange-selector', path.join(VALID, 'minimal-third-party.json'));
        await page.waitForTimeout(500);
        expect(await snapshot(page)).toBe(before);
        await expect(page.locator('#import-undo-button')).toHaveCount(0);
        await expect(page.locator('#exchange-report-dialog')).not.toBeVisible();
    });
    test('export downloads Anno117CalculatorExchange.json that validates', async ({ page }) => {
        await open(page);
        await openDownloadDialog(page);
        const download = page.waitForEvent('download');
        await page.locator('#export-exchange-button').click();
        const d = await download;
        expect(d.suggestedFilename()).toBe('Anno117CalculatorExchange.json');
        const doc = JSON.parse(fs.readFileSync((await d.path()) as string, 'utf-8'));
        expect(validateSchema(doc), JSON.stringify(validateSchema.errors)).toBe(true);
        expect(doc.format).toBe('anno117-exchange');
        // nothing dropped: no report dialog, no confirm
        await expect(page.locator('#exchange-report-dialog')).not.toBeVisible();
    });

    test('an export that drops a module attachment opens the read-only report naming it', async ({ page }) => {
        const errors = collectErrors(page);
        await open(page);
        const text = JSON.stringify({
            format: 'anno117-exchange', formatVersion: '1.0', generator: { name: 'u10-test' },
            islands: [{
                id: 'a', name: 'Alpha', session: LATIUM, buildings: { [FARM]: { built: 3 } },
                factories: { [FARM]: { modules: { [FARM_MODULE]: true } } },
                moduleAttachments: [{ building: FARM, instance: 11, module: FARM_MODULE, moduleInstance: 21 }],
            }],
        });
        await page.evaluate(() => new Promise<void>((r) => setTimeout(() => setTimeout(r, 30), 30)));
        const ok = await page.evaluate((t) => {
            const ex = window.exchange;
            const plan = ex.planImport(t);
            return ex.applyImport(plan, { reload: false }).ok;
        }, text);
        expect(ok).toBe(true);
        await page.reload();
        await appReady(page);
        await page.evaluate(([farm, mod]) => {
            const isl = window.view.islands().find((i: Record<string, any>) => i.name() === 'Alpha');
            isl.assetsMap.get(farm).modules.find((x: Record<string, any>) => x.guid === mod).checked(false);
        }, [FARM, FARM_MODULE]);
        await openDownloadDialog(page);
        const download = page.waitForEvent('download');
        await page.locator('#export-exchange-button').click();
        await download;
        const dialog = page.locator('#exchange-report-dialog');
        await expect(dialog).toBeVisible();
        await expect(dialog.locator('#exchange-confirm-button')).toHaveCount(0);
        const message = await page.evaluate(() => {
            const r = window.exchange.exportDocument().report.find((e: Record<string, any>) => e.code === 'module-attachments-dropped');
            return r.message as string;
        });
        await expect(dialog).toContainText(message);
        expect(errors).toEqual([]);
    });
});
