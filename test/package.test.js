import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as main from '../index.js';

test('index exports both functions', () => {
	assert.equal(typeof main.cubicGradient, 'function');
	assert.equal(typeof main.fireStorm, 'function');
});

test('every export target in package.json exists', async () => {
	const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
	for (const [key, target] of Object.entries(pkg.exports)) {
		const files = typeof target === 'string' ? [target] : Object.values(target);
		for (const f of files) await readFile(new URL(f, new URL('../', import.meta.url))).catch(() => assert.fail(`${key} -> ${f} is missing`));
	}
	for (const f of pkg.files) await readFile(new URL(`../${f}`, import.meta.url)).catch(() => assert.fail(`files entry ${f} is missing`));
});

test('minified CubicGradient matches the readable one', async () => {
	const min = await import('../CubicGradient.min.js');
	const o = { start: '#0a0a3a', end: '#ff8800cc', power: 2.5, steps: 16 };
	assert.equal(min.cubicGradient(o).css, main.cubicGradient(o).css);
});

test('both files carry the license banner', async () => {
	for (const f of ['CubicGradient.min.js', 'FireStorm.min.js', 'index.min.js']) {
		assert.match(await readFile(new URL(`../${f}`, import.meta.url), 'utf8'), /^\/\*! ElectronCSS.*MIT/, f);
	}
});

test('source headers carry the SPDX line', async () => {
	for (const f of ['CubicGradient.js', 'FireStorm.js']) {
		assert.match(await readFile(new URL(`../${f}`, import.meta.url), 'utf8'), /SPDX-License-Identifier: MIT/, f);
	}
});
