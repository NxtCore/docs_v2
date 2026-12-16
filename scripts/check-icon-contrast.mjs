// Validates that any <Icon> component with an explicit hex color prop meets
// WCAG 2.2 SC 1.4.11 Non-text Contrast (>= 3:1) in both light (#FFFFFF) and dark (#0F1117) modes.
// Usage: node scripts/check-icon-contrast.mjs

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');

const LIGHT_BG = [255, 255, 255]; // #FFFFFF
const DARK_BG = [15, 17, 23];     // #0F1117
const MIN_CONTRAST = 3.0;

function walkMdxFiles(dir, results = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === '.git' || entry === 'node_modules' || entry === '.plan' || entry === 'scripts') {
      continue;
    }
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walkMdxFiles(full, results);
    } else if (entry.endsWith('.mdx') || entry.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

function parseHexColor(hex) {
  const h = hex.replace(/^#/, '').trim();
  if (h.length === 3 || h.length === 4) {
    return [
      parseInt(h[0] + h[0], 16),
      parseInt(h[1] + h[1], 16),
      parseInt(h[2] + h[2], 16),
    ];
  }
  if (h.length === 6 || h.length === 8) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  return null;
}

function relativeLuminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(rgb1, rgb2) {
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function stripCodeFences(content) {
  const lines = content.split('\n');
  let inFence = false;
  return lines
    .map((line) => {
      if (/^\s*```/.test(line)) {
        inFence = !inFence;
        return '';
      }
      return inFence ? '' : line;
    })
    .join('\n');
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text[i] === '\n') line++;
  }
  return line;
}

const files = walkMdxFiles(repoRoot);
let totalIcons = 0;
let coloredIcons = 0;
const failures = [];

for (const file of files) {
  const relPath = relative(repoRoot, file);
  const cleaned = stripCodeFences(readFileSync(file, 'utf8'));
  const iconRe = /<Icon\b([\s\S]*?)\/?>/g;

  for (const match of cleaned.matchAll(iconRe)) {
    totalIcons++;
    const attrs = match[1];
    const colorMatch = attrs.match(/\bcolor\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (!colorMatch) continue;

    coloredIcons++;
    const colorVal = (colorMatch[1] ?? colorMatch[2]).trim();
    if (!colorVal.startsWith('#')) continue;

    const rgb = parseHexColor(colorVal);
    const lineNum = lineNumberAt(cleaned, match.index);
    if (!rgb) {
      failures.push(`${relPath}:${lineNum}: Invalid hex color "${colorVal}" on <Icon>`);
      continue;
    }

    const lightRatio = contrastRatio(rgb, LIGHT_BG);
    const darkRatio = contrastRatio(rgb, DARK_BG);

    if (lightRatio < MIN_CONTRAST || darkRatio < MIN_CONTRAST) {
      failures.push(
        `${relPath}:${lineNum}: <Icon color="${colorVal}"> fails WCAG 2.2 SC 1.4.11 (>= 3:1) — light: ${lightRatio.toFixed(2)}:1, dark: ${darkRatio.toFixed(2)}:1. Omit color prop to inherit theme currentColor.`
      );
    }
  }
}

console.log(
  `Checked ${totalIcons} <Icon> element(s) (${coloredIcons} with explicit color) across ${files.length} file(s).`
);

if (failures.length > 0) {
  console.error(`\nFound ${failures.length} icon contrast violation(s):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log('All <Icon> elements pass WCAG 2.2 SC 1.4.11 contrast checks.');
