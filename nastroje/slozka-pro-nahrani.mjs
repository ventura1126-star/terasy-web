// Z hotového webu (dist) připraví složku web s relativními odkazy.
// Funguje po dvojkliku na index.html, v podsložce i na vlastní doméně.
import fs from 'node:fs';
import path from 'node:path';

const cil = 'web';
const naSoubor = (cesta) => (cesta === '/' ? 'index.html' : `${cesta.slice(1)}.html`);

fs.rmSync(cil, { recursive: true, force: true });
fs.cpSync('dist', cil, { recursive: true });
// GitHub Pages by jinak složku _astro vynechal.
fs.writeFileSync(path.join(cil, '.nojekyll'), '');

for (const soubor of fs.readdirSync(cil, { recursive: true })) {
  const cesta = path.join(cil, soubor);
  if (soubor.endsWith('.html')) {
    const html = fs
      .readFileSync(cesta, 'utf8')
      .replaceAll('/_astro/', '_astro/')
      .replace(/href="(\/[\w-]*)(\?[^"#]*)?(#[^"]*)?"/g, (_, kam, dotaz = '', kotva = '') => `href="${naSoubor(kam)}${dotaz}${kotva}"`);
    fs.writeFileSync(cesta, html);
  } else if (soubor.endsWith('.css')) {
    fs.writeFileSync(cesta, fs.readFileSync(cesta, 'utf8').replaceAll('/_astro/', './'));
  }
}
