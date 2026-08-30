import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const prefix = '/Exemplo-Pagina-Eventos/';
const origin = 'https://erwinklein94.github.io';
const site = `${origin}${prefix}`;
const dist = process.argv.includes('--dist');
const live = process.argv.includes('--live');
const output = resolve(root, 'dist/client');
const expectedAssets = [
  'hero.webp',
  'og.png',
  'icon.svg',
  'pulso-demo.ics',
  '.nojekyll',
  '404.html',
  '404.css',
];

for (const asset of expectedAssets) {
  const target = resolve(root, 'public', asset);
  assert(existsSync(target), `Missing source asset: ${asset}`);
  assert(statSync(target).size > 0, `Empty source asset: ${asset}`);
}
assert(
  !readFileSync(resolve(root, 'app/event-page.tsx'), 'utf8').match(
    /\b(?:fetch|localStorage|sessionStorage)\b/,
  ),
  'The demo must not transmit or persist form data.',
);

function readArtifact(path) {
  assert(
    existsSync(path),
    `Missing export artifact: ${relative(output, path)}`,
  );
  return readFileSync(path, 'utf8');
}

function inspectHtml(html, isRoot, verifyLocalFiles = true) {
  assert(html.includes('lang="pt-BR"'), 'Incorrect page language');
  assert(html.includes('PULSO 2026'), 'Site title missing');
  assert(
    !html.includes('Untitled site') && !html.includes('Building your site'),
    'Starter content was exported',
  );
  if (isRoot) {
    assert(
      html.includes(`content="${site}og.png"`),
      'Incorrect Open Graph image URL',
    );
    assert(
      html.includes('name="twitter:card" content="summary_large_image"'),
      'Missing social preview metadata',
    );
    assert(
      html.includes('Simular inscrição'),
      'Ticket calls to action missing',
    );
    for (const section of [
      'inicio',
      'evento',
      'programacao',
      'convidados',
      'ingressos',
      'local',
      'duvidas',
    ]) {
      assert(html.includes(`id="${section}"`), `Missing section: ${section}`);
    }
    const ids = new Set(
      [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
    );
    for (const match of html.matchAll(/href="#([^"]+)"/g))
      assert(ids.has(match[1]), `Broken anchor: ${match[1]}`);
  }
  const assets = new Set();
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (!value.startsWith('/')) continue;
    assert(value.startsWith(prefix), `Missing repository prefix: ${value}`);
    if (value === prefix) continue;
    const file = resolve(
      output,
      decodeURIComponent(value.slice(prefix.length).split('?')[0]),
    );
    assert(
      file.startsWith(`${output}${sep}`),
      'Asset is outside the export directory',
    );
    if (verifyLocalFiles)
      assert(existsSync(file), `HTML points to a missing asset: ${value}`);
    assets.add(value);
  }
  return assets;
}

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

if (dist || live) {
  const index = readArtifact(resolve(output, 'index.html'));
  const assets = inspectHtml(index, true);
  inspectHtml(readArtifact(resolve(output, '404.html')), false);
  assert(
    !existsSync(resolve(output, 'Exemplo-Pagina-Eventos')),
    'Nested asset directory would break Pages',
  );
  const generatedAssets = listFiles(resolve(output, '_next')).filter((path) =>
    /\.(?:css|js)$/.test(path),
  );
  assert(
    generatedAssets.some((path) => path.endsWith('.css')),
    'No stylesheet generated',
  );
  assert(
    generatedAssets.some((path) => path.endsWith('.js')),
    'No JavaScript generated',
  );
  const styles = generatedAssets
    .filter((path) => path.endsWith('.css'))
    .map((path) => readFileSync(path, 'utf8'))
    .join('\n');
  assert(
    styles.includes('.hero-grid') && styles.includes('.registration-dialog'),
    'Product styles not included',
  );
  for (const path of generatedAssets)
    assets.add(`${prefix}${relative(output, path).replaceAll('\\', '/')}`);
  for (const asset of expectedAssets) {
    assert(
      existsSync(resolve(output, asset)),
      `Missing published asset: ${asset}`,
    );
    if (!asset.startsWith('.')) assets.add(`${prefix}${asset}`);
  }
  if (live) {
    const page = await fetch(`${site}?validation=${Date.now()}`);
    assert.equal(page.status, 200, 'Published page is unavailable');
    const liveHtml = await page.text();
    // Linux and Windows builds can produce different chunk hashes. Follow the
    // published HTML and its actual imports rather than local bundle names.
    const liveAssets = inspectHtml(liveHtml, true, false);
    for (const asset of expectedAssets)
      if (!asset.startsWith('.')) liveAssets.add(`${prefix}${asset}`);
    for (const asset of liveAssets) {
      const response = await fetch(`${origin}${asset}`);
      assert.equal(
        response.status,
        200,
        `Published asset unavailable: ${asset}`,
      );
      const mime = response.headers.get('content-type') ?? '';
      if (asset.endsWith('.css'))
        assert(mime.includes('text/css'), `Invalid CSS MIME type: ${asset}`);
      if (asset.endsWith('.js'))
        assert(
          /javascript/.test(mime),
          `Invalid JavaScript MIME type: ${asset}`,
        );
      if (asset.endsWith('.webp') || asset.endsWith('.png'))
        assert(mime.startsWith('image/'), `Invalid image MIME type: ${asset}`);
      if (/\.(?:css|js)$/.test(asset)) {
        const content = await response.text();
        const references = content.matchAll(
          /["']((?:\.{1,2}\/|\/Exemplo-Pagina-Eventos\/|_next\/)[^"'\s]+?\.(?:js|css))["']/g,
        );
        for (const match of references) {
          const url = new URL(
            match[1],
            match[1].startsWith('_next/') ? site : `${origin}${asset}`,
          );
          assert(url.origin === origin && url.pathname.startsWith(prefix), 'Unexpected asset origin');
          liveAssets.add(url.pathname);
        }
      } else await response.arrayBuffer();
    }
    console.log(
      `Published page and ${liveAssets.size} CSS/JS/image/calendar assets verified (HTTP 200).`,
    );
  } else
    console.log(
      `Static export checked: ${assets.size} assets, navigation, metadata, stylesheet and JavaScript.`,
    );
}
console.log('Source assets and demonstration privacy checks passed.');
