import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cubicGradient } from '../CubicGradient.js';

const first = (g) => g.stops[0];
const last = (g) => g.stops[g.stops.length - 1];

test('returns an object that behaves as a CSS string', () => {
	const g = cubicGradient({ start: '#000', end: '#fff', steps: 8 });
	assert.match(`${g}`, /^linear-gradient\(to right, /);
	assert.equal(String(g), g.css);
	assert.ok(g.totalCandidates > 0);
});

test('endpoints are the exact start and end colors', () => {
	const g = cubicGradient({ start: '#112233', end: '#aabbccdd', steps: 6 });
	assert.deepEqual([first(g).r, first(g).g, first(g).b, first(g).a], [0x11, 0x22, 0x33, 255]);
	assert.deepEqual([last(g).r, last(g).g, last(g).b, last(g).a], [0xaa, 0xbb, 0xcc, 0xdd]);
	assert.equal(first(g).t, 0);
	assert.equal(last(g).t, 1);
});

test('hex, rgb() and hsl() describe the same color', () => {
	const hex = cubicGradient({ start: '#008000', end: '#000', steps: 4 }).css;
	assert.equal(cubicGradient({ start: 'rgb(0 128 0)', end: '#000', steps: 4 }).css, hex);
	assert.equal(cubicGradient({ start: 'hsl(120 100% 25.1%)', end: '#000', steps: 4 }).css, hex);
	assert.equal(cubicGradient({ start: '008000', end: '#000', steps: 4 }).css, hex);
});

test('steps is a minimum', () => {
	for (const steps of [2, 5, 12, 40]) {
		assert.ok(cubicGradient({ start: '#000', end: '#fff', steps }).stops.length >= steps, `steps ${steps}`);
	}
});

test('a linear gradient has evenly spaced stops, none repeated', () => {
	const { stops } = cubicGradient({ start: '#000', end: '#fff', power: 1, steps: 5 });
	const ts = stops.map((s) => s.t);
	assert.equal(new Set(ts).size, ts.length);
	const gaps = ts.slice(1).map((t, i) => +(t - ts[i]).toFixed(3));
	assert.ok(Math.max(...gaps) - Math.min(...gaps) < 0.01, `uneven gaps: ${gaps}`);
});

test('stop positions strictly increase', () => {
	const { stops } = cubicGradient({ start: '#ff0000', end: '#0000ff', power: 3, steps: 20 });
	for (let i = 1; i < stops.length; i++) assert.ok(stops[i].t > stops[i - 1].t);
});

test('unsupported colors throw a clear error', () => {
	for (const bad of ['nope', 'oklch(0.5 0.1 200)', 'var(--x)', 'rgb(1,2)', '', '#12', 'currentcolor']) {
		assert.throws(() => cubicGradient({ start: bad }), /CubicGradient: start ".*" is not a supported color/, bad);
	}
	assert.throws(() => cubicGradient({ end: 'nope' }), /end "nope"/);
});

test('a non-numeric power throws', () => {
	assert.throws(() => cubicGradient({ power: 'fast' }), /power must be a number/);
});

test('output is deterministic', () => {
	const o = { start: '#123456', end: '#fedcba', power: 2.2, steps: 14 };
	assert.equal(cubicGradient(o).css, cubicGradient(o).css);
});

test('direction is passed through', () => {
	assert.match(cubicGradient({ direction: '135deg' }).css, /^linear-gradient\(135deg, /);
});
