// Builds the .min.js files from the readable sources. `--check` builds in memory and fails if any
// committed .min.js is out of date, so CI can prove the two never drift apart.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { build, transform } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const REPO = 'https://github.com/ProElectricCoder/electroncss';

const outputs = new Map();

for (const name of ['CubicGradient', 'FireStorm']) {
	const src = await readFile(join(root, `${name}.js`), 'utf8');
	const version = /ElectronCSS - \w+ v(\d+\.\d+\.\d+)/.exec(src)?.[1];
	if (!version) throw new Error(`${name}.js: version line "ElectronCSS - ${name} vX.Y.Z" not found in the header`);
	const { code } = await transform(src, {
		minify: true,
		format: 'esm',
		target: 'es2020',
		banner: `/*! ElectronCSS ${name} v${version} | MIT | ${REPO} */`
	});
	outputs.set(`${name}.min.js`, code);
}

const bundle = await build({
	entryPoints: [join(root, 'index.js')],
	bundle: true,
	minify: true,
	format: 'esm',
	target: 'es2020',
	write: false,
	banner: { js: `/*! ElectronCSS | MIT | ${REPO} */` }
});
outputs.set('index.min.js', bundle.outputFiles[0].text);

let stale = 0;
for (const [file, code] of outputs) {
	const path = join(root, file);
	if (check) {
		const current = await readFile(path, 'utf8').catch(() => null);
		if (current !== code) { console.error(`STALE: ${file} does not match its source. Run: npm run build`); stale++; }
	} else {
		await writeFile(path, code);
		console.log(`${file}  ${Buffer.byteLength(code)} bytes`);
	}
}
if (stale) process.exit(1);
if (check) console.log('OK: all minified files are up to date');
