import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(here, '..');
const dist = path.join(appRoot, 'dist');
const outputDir = path.resolve(appRoot, '..', '..', 'artifacts');
const outputFile = path.join(outputDir, 'NeoDesign-Showcase.html');

let html = await readFile(path.join(dist, 'index.html'), 'utf8');
const cssSources = [];

// Inline every built JS module. Vite emits one entry for this single-page deck.
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)];
if (!scripts.length) throw new Error('No built script found in dist/index.html');
for (const match of scripts) {
  const source = match[1].replace(/^\.?\//, '');
  const code = await readFile(path.join(dist, source), 'utf8');
  const inline = '<script type="module">\n' + code.replace(/<\/script/gi, '<\\/script') + '\n</script>';
  // Function replacer: minified code contains `$&` / `$'`, which are special in String.replace replacement strings.
  html = html.replace(match[0], () => inline);
}

// Inline every stylesheet. Fonts are already data URLs because assetsInlineLimit is deliberately huge.
const styles = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)];
if (!styles.length) throw new Error('No built stylesheet found in dist/index.html');
for (const match of styles) {
  const href = /\bhref="([^"]+)"/.exec(match[0])?.[1];
  if (!href) throw new Error('Stylesheet link without href: ' + match[0]);
  const source = href.replace(/^\.?\//, '');
  const css = await readFile(path.join(dist, source), 'utf8');
  cssSources.push(css);
  const inlineStyle = '<style>\n' + css.replace(/<\/style/gi, '<\\/style') + '\n</style>';
  html = html.replace(match[0], () => inlineStyle);
}

// Module preload hints are not needed once the entry is inline.
html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>\s*/g, '');

// Fail loudly if anything still points at a sibling asset, so the artifact is genuinely standalone.
// Only inspect real markup/CSS, not JS template strings that happen to describe link tags.
const markupOnly = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
const unresolved = [...markupOnly.matchAll(/(?:src|href)="(?!https?:|data:|#)([^"]+)"/g)].map((m) => m[1]);
if (unresolved.length) throw new Error('Standalone export still references external files: ' + unresolved.join(', '));
for (const css of cssSources) {
  // Anchors and inline SVG 'url(#id)' references are fine; only external url(...) loads are suspect.
  const externalUrls = [...css.matchAll(/url\((?!['\"]?data:|['\"]?#)([^)]+)\)/g)].map((m) => m[1]);
  if (externalUrls.length) throw new Error('Standalone export still has external CSS URLs: ' + externalUrls.slice(0, 4).join(', '));
}

await mkdir(outputDir, { recursive: true });
await writeFile(outputFile, html, 'utf8');
const info = await stat(outputFile);
console.log('Standalone cover page: ' + outputFile + ' (' + Math.round(info.size / 1024) + ' KB, single file)');
