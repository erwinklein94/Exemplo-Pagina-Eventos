import {
  existsSync,
  renameSync,
  rmdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { resolve } from 'node:path';

const output = resolve(import.meta.dirname, '..', 'dist', 'client');
const nestedRoot = resolve(output, 'Exemplo-Pagina-Eventos');
const nestedAssets = resolve(nestedRoot, '_next');
const assets = resolve(output, '_next');

// Vinext emits assetPrefix as a directory. GitHub Pages already supplies that
// prefix at the URL level; uploading the nested directory would break CSS/JS.
if (existsSync(nestedAssets)) {
  if (existsSync(assets))
    throw new Error('Ambiguous asset directories; refusing to overwrite.');
  renameSync(nestedAssets, assets);
  rmdirSync(nestedRoot); // Only removes an empty directory.
}
if (!existsSync(assets))
  throw new Error('Static assets are missing. Run the build first.');
const calendar = resolve(output, 'pulso-demo.ics');
writeFileSync(
  calendar,
  readFileSync(calendar, 'utf8').replace(/\r?\n/g, '\r\n'),
);
console.log('Static export prepared for the GitHub Pages repository path.');
