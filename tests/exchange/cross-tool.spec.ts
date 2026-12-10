import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import { exportDoc, importText, openApp, summaryByName } from '../helpers/exchange';

// Driver for the cross-tool comparison with the planner (anno-117-planner, `python -m paxplanner.cli`). It does nothing
// unless CROSS_TOOL_JOBS names a JSON file: a list of {"in": exchange file, "summary": output, "export": output}. Each
// job imports the file into a fresh app, writes the calculator's computed summary (by island name) and its export.

const JOBS = process.env.CROSS_TOOL_JOBS;

test.describe('cross tool driver', () => {
    test.skip(!JOBS, 'CROSS_TOOL_JOBS not set');

    test('import, compute and export every job', async ({ page }) => {
        test.setTimeout(30 * 60 * 1000);
        const jobs: { in: string; summary: string; export: string }[] = JSON.parse(fs.readFileSync(JOBS!, 'utf-8'));
        for (const job of jobs) {
            await openApp(page);
            const text = fs.readFileSync(job.in, 'utf-8');
            const res = await importText(page, text);
            expect(res.error, job.in).toBeUndefined();
            expect(res.ok, job.in).toBe(true);
            fs.writeFileSync(job.summary, JSON.stringify(await summaryByName(page), null, 1));
            const out = await exportDoc(page);
            fs.writeFileSync(job.export, JSON.stringify(out.document, null, 1));
            fs.writeFileSync(job.export + '.report.json', JSON.stringify({ import: res.plan?.report, export: out.report }, null, 1));
            // a new page per job so no state leaks across files
            await page.evaluate(() => localStorage.clear());
            await page.context().clearCookies();
        }
    });
});
