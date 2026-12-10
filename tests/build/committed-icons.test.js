const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const webpack = require('webpack');
const projectConfig = require('../../webpack.config');

async function buildWithIcon(filename) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'calculator-icon-test-'));
    try {
        const entry = path.join(dir, 'entry.js');
        fs.writeFileSync(entry, `import ${JSON.stringify(path.resolve(__dirname, '../../dist/26613b5e0daf34642e13.png'))};`);
        const config = {
            ...projectConfig,
            entry,
            output: { path: dir, filename: 'bundle.js' },
            module: { rules: [{ test: /\.png$/, type: 'asset/resource', generator: { filename } }] },
            optimization: { minimize: false },
        };
        return await new Promise((resolve, reject) => webpack(config, (err, stats) => {
            if (err) reject(err);
            else resolve(stats.toJson({ all: false, errors: true }).errors.map(error => error.message));
        }));
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
}

test('build rejects emitted icons absent from the committed dist tree', async () => {
    const errors = await buildWithIcon('uncommitted-test-icon.png');
    assert.match(errors.join('\n'), /dist\/uncommitted-test-icon\.png/);
});

test('build accepts an emitted icon already committed in dist', async () => {
    assert.deepEqual(await buildWithIcon('26613b5e0daf34642e13.png'), []);
});
