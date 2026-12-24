import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const out = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2022', write: false });
const js = out.outputFiles[0].text.replaceAll('</script', '<\\/script');
const css = await readFile('src/style.css', 'utf8');
const html = await readFile('src/index.html', 'utf8');

const page = html.replace('/*CSS*/', () => css).replace('/*JS*/', () => js);

// index.html is the copy to download and open. public/ is what a host such as Vercel serves.
await mkdir('public', { recursive: true });
await Promise.all([writeFile('index.html', page), writeFile('public/index.html', page)]);
console.log('Built index.html and public/index.html');
