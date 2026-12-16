// Validates image alt text across navigable Mintlify documentation pages.
// Usage: node scripts/check-image-alt.mjs [--all]
// Zero-dependency Node.js ESM script following WCAG 2.2 SC 1.1.1 (G94, H37, H67, F30, F65).

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');
const scanAll = process.argv.includes('--all');

const FILENAME_EXT_RE = /\.(png|jpe?g|gif|webp|svg|avif)\b/i;
const AUTO_SUFFIX_RE = /\s+(pn|gi|jp|wb|sv)$/i;
const PLACEHOLDER_RE = /^(image|bild|screenshot|img|photo|foto|graphic|grafik|picture|untitled)(\s+\d+)?$/i;
const DECORATIVE_MARKER_RE = /\{\/\*\s*decorative\s*\*\/\}/i;

function collectPagesFromNav(node, pages) {
  if (!node) return;
  if (typeof node === 'string') {
    pages.push(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectPagesFromNav(item, pages);
    return;
  }
  if (typeof node === 'object') {
    for (const key of ['products', 'languages', 'tabs', 'groups', 'pages', 'anchors', 'versions']) {
      if (node[key]) collectPagesFromNav(node[key], pages);
    }
  }
}

function getNavigableMdxFiles() {
  const docsJson = JSON.parse(readFileSync(join(repoRoot, 'docs.json'), 'utf8'));
  const slugs = [];
  collectPagesFromNav(docsJson.navigation, slugs);

  const files = [];
  for (const slug of slugs) {
    const mdxPath = join(repoRoot, `${slug}.mdx`);
    const mdPath = join(repoRoot, `${slug}.md`);
    if (existsSync(mdxPath)) {
      files.push(mdxPath);
    } else if (existsSync(mdPath)) {
      files.push(mdPath);
    }
  }
  return [...new Set(files)];
}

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

function stripCodeFences(content) {
  // Replace lines inside fenced code blocks with empty lines to preserve line numbers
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

function hasDecorativeMarkerBefore(lines, lineIdx) {
  if (DECORATIVE_MARKER_RE.test(lines[lineIdx])) return true;
  for (let i = lineIdx - 1; i >= 0 && i >= lineIdx - 3; i--) {
    const trimmed = lines[i].trim();
    if (trimmed === '' || trimmed === '<Frame>') continue;
    return DECORATIVE_MARKER_RE.test(trimmed);
  }
  return false;
}

function validateAlt(alt, { isDecorative, hasTitle }) {
  if (alt === null || alt === undefined) {
    return 'Missing alt attribute (WCAG SC 1.1.1 / F65)';
  }
  const trimmed = alt.trim();
  if (trimmed === '') {
    if (isDecorative) {
      if (hasTitle) {
        return 'Decorative image with alt="" must omit title attribute (WCAG H67)';
      }
      return null;
    }
    return 'Empty alt text on informative image (add descriptive alt or {/* decorative */} marker; WCAG SC 1.1.1 / F65)';
  }
  if (FILENAME_EXT_RE.test(trimmed) || AUTO_SUFFIX_RE.test(trimmed)) {
    return `Filename-derived alt text "${trimmed}" (WCAG SC 1.1.1 / F30)`;
  }
  if (PLACEHOLDER_RE.test(trimmed)) {
    return `Generic placeholder alt text "${trimmed}" (WCAG SC 1.1.1 / F30)`;
  }
  return null;
}

const files = scanAll ? walkMdxFiles(repoRoot) : getNavigableMdxFiles();
let totalImages = 0;
const failures = [];

for (const file of files) {
  const relPath = relative(repoRoot, file);
  const raw = readFileSync(file, 'utf8');
  const cleaned = stripCodeFences(raw);
  const lines = cleaned.split('\n');

  // 1. Check Markdown images: ![alt](src)
  const mdImgRe = /!\[([^\]]*)\]\(([^)]+)\)/g;
  for (const match of cleaned.matchAll(mdImgRe)) {
    totalImages++;
    const lineNum = lineNumberAt(cleaned, match.index);
    const alt = match[1];
    const isDecorative = hasDecorativeMarkerBefore(lines, lineNum - 1);
    const err = validateAlt(alt, { isDecorative, hasTitle: false });
    if (err) {
      failures.push(`${relPath}:${lineNum}: ${err}`);
    }
  }

  // 2. Check HTML <img ...> tags (single-line or multi-line)
  const htmlImgRe = /<img\b([\s\S]*?)\/?>/gi;
  for (const match of cleaned.matchAll(htmlImgRe)) {
    totalImages++;
    const lineNum = lineNumberAt(cleaned, match.index);
    const attrs = match[1];
    const altMatch = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["']([^"']*)["']\s*\})/i);
    const alt = altMatch ? (altMatch[1] ?? altMatch[2] ?? altMatch[3] ?? '') : null;
    const hasTitle = /\btitle\s*=\s*(?:"[^"]+"|'[^']+')/i.test(attrs);
    const isDecorative = hasDecorativeMarkerBefore(lines, lineNum - 1);
    const err = validateAlt(alt, { isDecorative, hasTitle });
    if (err) {
      failures.push(`${relPath}:${lineNum}: ${err}`);
    }
  }
}

console.log(
  `Checked ${totalImages} image(s) across ${files.length} ${scanAll ? 'total' : 'navigable'} page(s).`
);

if (failures.length > 0) {
  console.error(`\nFound ${failures.length} image alt text accessibility violation(s):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log('All checked images pass WCAG 2.2 SC 1.1.1 alt text checks.');
