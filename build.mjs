import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

const out = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2022', write: false });
const js = out.outputFiles[0].text.replaceAll('</script', '<\\/script');
const css = await readFile('src/style.css', 'utf8');
const html = await readFile('src/index.html', 'utf8');

await writeFile('index.html', html.replace('/*CSS*/', () => css).replace('/*JS*/', () => js));
console.log('Built index.html');
