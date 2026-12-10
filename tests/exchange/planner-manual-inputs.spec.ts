import { test, expect } from '@playwright/test';
import { spawnSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { openApp, importText, fileOf, exportDoc } from '../helpers/exchange';

const planner = process.env.ANNO_PLANNER_REPO ?? path.resolve(__dirname, '../../../Anno-117-Planner');
const python = path.join(planner, '.venv', 'Scripts', 'python.exe');
const program = `import json,sys
from paxplanner.model.gamedata import GameData
from paxplanner.model.exchange_import import import_plan
from paxplanner.model.exchange_export import plan_to_document
data=GameData()
plan,_=import_plan(json.load(sys.stdin),data)
island=next(i for i in plan.islands if i.name == 'Roma')
before={'manual': island.factory(3174).manual_productivity, 'extra': island.extra_demand.get(2137)}
island.factory(3174).manual_productivity=20
island.extra_demand[2137]=1.25
doc,_=plan_to_document(plan,data)
print(json.dumps({'before': before, 'document': doc}))
`;

test('calculator and Taludas planner round-trip signed productivity and extra consumption', async ({ page }) => {
    test.skip(!fs.existsSync(python), 'Planner checkout and its Python environment are required');
    await openApp(page);
    expect((await importText(page, fileOf([{ id: 'roma', name: 'Roma', session: 3245,
        factories: { '3174': { manualProductivity: -12.5 } }, extraDemand: { '2137': 2.5 } }]))).ok).toBe(true);
    const fromCalculator = (await exportDoc(page)).document;
    const process = spawnSync(python, ['-c', program], {
        cwd: planner, input: JSON.stringify(fromCalculator), encoding: 'utf8', timeout: 30000,
    });
    expect(process.status, process.stderr).toBe(0);
    const result = JSON.parse(process.stdout);
    expect(result.before).toEqual({ manual: -12.5, extra: 2.5 });
    const fromPlanner = result.document;
    const island = fromPlanner.islands.find((i: { name: string }) => i.name === 'Roma');
    expect(island.factories['3174'].manualProductivity).toBe(20);
    expect(island.extraDemand['2137']).toBe(1.25);
    expect((await importText(page, JSON.stringify(fromPlanner))).ok).toBe(true);
    const model = await page.evaluate(() => {
        const island = window.view.islands().find((i: any) => i.name() === 'Roma');
        return { manual: island.assetsMap.get(3174).manualProductivity(), extra: island.assetsMap.get(2137).extraDemand() };
    });
    expect(model).toEqual({ manual: 20, extra: 1.25 });
});
