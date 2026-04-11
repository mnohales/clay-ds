#!/usr/bin/env node
/**
 * Clay DS — Token Build Script
 * Reads tokens.json and generates all CSS files in src/tokens/.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT  = path.join(ROOT, 'src', 'tokens');

const tokens = JSON.parse(fs.readFileSync(path.join(ROOT, 'tokens.json'), 'utf-8'));

// ─── Helpers ──────────────────────────────────────────────────────────────────

const PALETTE_KEYS = new Set(Object.keys(tokens.primitives.color));

/**
 * Resolves a semantic color reference string to a CSS value.
 * - Palette colors   → var(--clay-palette-{ref})
 * - brand-*          → var(--clay-color-brand-{suffix})
 * - support-*        → var(--clay-color-support-{suffix})
 * - color/opacity    → color-mix(in oklch, ... %, transparent)
 */
function resolveColorRef(ref) {
  if (ref === null || ref === undefined) return null;

  // Opacity syntax: "coolgray-100/30%"
  if (ref.includes('/')) {
    const [colorPart, opacityPart] = ref.split('/').map(s => s.trim());
    return `color-mix(in oklch, ${resolveColorRef(colorPart)} ${opacityPart}, transparent)`;
  }

  if (PALETTE_KEYS.has(ref))        return `var(--clay-palette-${ref})`;
  if (ref.startsWith('brand-'))     return `var(--clay-color-brand-${ref.slice(6)})`;
  if (ref.startsWith('support-'))   return `var(--clay-color-support-${ref.slice(8)})`;

  return ref; // fallback: return as-is
}

/**
 * Returns the CSS custom property name for a semantic color token.
 * key === 'default' → just the prefix (e.g. --clay-color-border, not --clay-color-border-default)
 */
const COLOR_CATEGORY_PREFIX = {
  brand:      '--clay-color-brand',
  support:    '--clay-color-support',
  border:     '--clay-color-border',
  text:       '--clay-color-text',
  icon:       '--clay-color-icon',
  link:       '--clay-color-link',
  overlay:    '--clay-color-overlay',
  background: '--clay-color-background',
  layer:      '--clay-color-layer',
};

function colorProp(category, key) {
  const prefix = COLOR_CATEGORY_PREFIX[category];
  return key === 'default' ? prefix : `${prefix}-${key}`;
}

function write(relPath, content) {
  const abs = path.join(OUT, relPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf-8');
  console.log(`  ✓  src/tokens/${relPath}`);
}

// ─── primitives/color.css ─────────────────────────────────────────────────────

function buildPrimitivesColor() {
  const lines = [':root {'];
  for (const [key, val] of Object.entries(tokens.primitives.color)) {
    lines.push(`  --clay-palette-${key}: ${val.oklch};`);
  }
  lines.push('}', '');
  write('primitives/color.css', lines.join('\n'));
}

// ─── primitives/font.css ──────────────────────────────────────────────────────

function buildPrimitivesFont() {
  const { family, size, weight, 'line-height': lh, 'letter-spacing': ls } = tokens.primitives.font;

  const root   = [':root {'];
  const fluid  = ['[data-layout="fluid"] {'];

  // families
  for (const [key, val] of Object.entries(family)) {
    root.push(`  --clay-font-family-${key}: ${val.value};`);
  }
  root.push('');

  // sizes — default uses clamp-fixed; fluid override only when values differ
  for (const [key, val] of Object.entries(size)) {
    root.push(`  --clay-font-size-${key}: ${val['clamp-fixed']};`);
    if (val['clamp-fixed'] !== val['clamp-fluid']) {
      fluid.push(`  --clay-font-size-${key}: ${val['clamp-fluid']};`);
    }
  }
  root.push('');

  // weights
  for (const [key, val] of Object.entries(weight)) {
    root.push(`  --clay-font-weight-${key}: ${val.value};`);
  }
  root.push('');

  // line-heights
  for (const [key, val] of Object.entries(lh)) {
    root.push(`  --clay-line-height-${key}: ${val.value};`);
  }
  root.push('');

  // letter-spacings
  for (const [key, val] of Object.entries(ls)) {
    root.push(`  --clay-letter-spacing-${key}: ${val.value};`);
  }

  root.push('}', '');
  fluid.push('}', '');

  let content = root.join('\n');
  if (fluid.length > 3) content += '\n' + fluid.join('\n');

  write('primitives/font.css', content);
}

// ─── primitives/spacing.css ───────────────────────────────────────────────────

function buildPrimitivesSpacing() {
  const lines = [':root {'];
  for (const [key, val] of Object.entries(tokens.primitives.spacing)) {
    lines.push(`  --clay-spacing-${key}: ${val.rem};`);
  }
  lines.push('}', '');
  write('primitives/spacing.css', lines.join('\n'));
}

// ─── primitives/radius.css ────────────────────────────────────────────────────

function buildPrimitivesRadius() {
  const lines = [':root {'];
  for (const [key, val] of Object.entries(tokens.primitives.radius)) {
    lines.push(`  --clay-radius-${key}: ${val.value};`);
  }
  lines.push('}', '');
  write('primitives/radius.css', lines.join('\n'));
}

// ─── primitives/border.css ────────────────────────────────────────────────────

function buildPrimitivesBorder() {
  const lines = [':root {'];
  for (const [key, val] of Object.entries(tokens.primitives.border)) {
    lines.push(`  --clay-border-${key}: ${val.value};`);
  }
  lines.push('}', '');
  write('primitives/border.css', lines.join('\n'));
}

// ─── primitives/grid.css ──────────────────────────────────────────────────────

function buildPrimitivesGrid() {
  const { columns, gutter } = tokens.primitives.grid;

  const bps = [
    { name: 'mobile',     min: null,      cols: columns.mobile,        gut: gutter.mobile },
    { name: 'tablet',     min: '600px',   cols: columns.tablet,        gut: gutter.tablet },
    { name: 'desktop-m',  min: '1194px',  cols: columns['desktop-m'],  gut: gutter['desktop-m'] },
    { name: 'desktop-l',  min: '1440px',  cols: columns['desktop-l'],  gut: gutter['desktop-l'] },
    { name: 'desktop-xl', min: '2560px',  cols: columns['desktop-xl'], gut: gutter['desktop-xl'] },
  ];

  const lines = [
    ':root {',
    `  --clay-grid-columns: ${bps[0].cols};`,
    `  --clay-grid-gutter: ${bps[0].gut};`,
    '}',
  ];

  for (let i = 1; i < bps.length; i++) {
    const bp   = bps[i];
    const prev = bps[i - 1];
    const props = [];
    if (bp.cols !== prev.cols) props.push(`  --clay-grid-columns: ${bp.cols};`);
    if (bp.gut  !== prev.gut)  props.push(`  --clay-grid-gutter: ${bp.gut};`);
    if (props.length) {
      lines.push('', `@media (min-width: ${bp.min}) {`, '  :root {', ...props.map(p => '  ' + p), '  }', '}');
    }
  }

  lines.push('');
  write('primitives/grid.css', lines.join('\n'));
}

// ─── semantics/color.css ──────────────────────────────────────────────────────

function buildSemanticsColor() {
  const categories = tokens.semantics.color;
  const MODES = ['scheme', 'light', 'dark'];

  // Collect lines per mode, with category comments
  const modeLines = { scheme: [], light: [], dark: [] };

  for (const [category, entries] of Object.entries(categories)) {
    if (category.startsWith('_')) continue;

    const categoryTokens = { scheme: [], light: [], dark: [] };

    for (const [key, token] of Object.entries(entries)) {
      if (key.startsWith('_')) continue;

      const prop = colorProp(category, key);

      for (const mode of MODES) {
        const ref = token[mode];
        if (ref === null || ref === undefined) continue;
        const value = resolveColorRef(ref);
        categoryTokens[mode].push(`  ${prop}: ${value};`);
      }
    }

    for (const mode of MODES) {
      if (categoryTokens[mode].length > 0) {
        modeLines[mode].push(`  /* ${category} */`, ...categoryTokens[mode], '');
      }
    }
  }

  const out = [];
  for (const mode of MODES) {
    if (modeLines[mode].length === 0) continue;
    out.push(`[data-mode="${mode}"] {`);
    out.push(...modeLines[mode]);
    out.push('}', '');
  }

  write('semantics/color.css', out.join('\n'));
}

// ─── semantics/font.css ───────────────────────────────────────────────────────

function buildSemanticsFont() {
  const fontSemantics = tokens.semantics.font;
  const lines = [':root {'];

  for (const [key, token] of Object.entries(fontSemantics)) {
    if (key.startsWith('_')) continue;
    const p = `  --clay-font-${key}`;
    lines.push(
      `${p}-family:         var(--clay-${token.family});`,
      `${p}-size:           var(--clay-${token.size});`,
      `${p}-weight:         var(--clay-${token.weight});`,
      `${p}-line-height:    var(--clay-${token['line-height']});`,
      `${p}-letter-spacing: var(--clay-${token['letter-spacing']});`,
      '',
    );
  }

  lines.push('}', '');
  write('semantics/font.css', lines.join('\n'));
}

// ─── semantics/layout.css ─────────────────────────────────────────────────────

function resolveLayoutRef(val) {
  if (val === null || val === undefined) return null;
  // Token reference: clay-spacing-XX, clay-grid-XX, etc. → var(--clay-XX)
  if (val.startsWith('clay-')) return `var(--${val})`;
  return val; // raw value (auto, 1392px, etc.)
}

function buildSemanticsLayout() {
  const layout = tokens.semantics.layout;
  const BP_MIN = {
    mobile: null, tablet: '600px',
    'desktop-m': '1194px', 'desktop-l': '1440px', 'desktop-xl': '2560px',
  };

  const hasValues = Object.values(layout)
    .some(bpMap => typeof bpMap === 'object' && Object.values(bpMap).some(v => v !== null));

  if (!hasValues) {
    const content = [
      '/* Clay DS — Semantic layout tokens */',
      '/* Values pending definition in Token Playground. */',
      '/* Tokens: --clay-layout-fluid-margin, --clay-layout-fixed-margin, --clay-layout-fixed-max-width */',
      '',
    ].join('\n');
    write('semantics/layout.css', content);
    return;
  }

  // Generate when values are defined
  const defaultLines = [':root {'];
  const mediaBlocks  = [];

  for (const [tokenKey, bpMap] of Object.entries(layout)) {
    if (tokenKey.startsWith('_')) continue;
    const prop = `--clay-layout-${tokenKey}`;
    const bps  = Object.entries(bpMap);

    // mobile (default)
    const mobileVal = resolveLayoutRef(bps[0][1]);
    if (mobileVal !== null) defaultLines.push(`  ${prop}: ${mobileVal};`);

    // remaining breakpoints
    for (const [bp, val] of bps.slice(1)) {
      const resolved = resolveLayoutRef(val);
      if (resolved === null) continue;
      const min = BP_MIN[bp];
      const existing = mediaBlocks.find(b => b.min === min);
      if (existing) {
        existing.lines.push(`  ${prop}: ${resolved};`);
      } else {
        mediaBlocks.push({ min, lines: [`  ${prop}: ${resolved};`] });
      }
    }
  }

  defaultLines.push('}');
  const out = [defaultLines.join('\n')];
  for (const block of mediaBlocks) {
    out.push('', `@media (min-width: ${block.min}) {`, '  :root {',
      ...block.lines.map(l => '  ' + l), '  }', '}');
  }
  out.push('');

  write('semantics/layout.css', out.join('\n'));
}

// ─── Run ──────────────────────────────────────────────────────────────────────

console.log('\nClay DS — building tokens...\n');
buildPrimitivesColor();
buildPrimitivesFont();
buildPrimitivesSpacing();
buildPrimitivesRadius();
buildPrimitivesBorder();
buildPrimitivesGrid();
buildSemanticsColor();
buildSemanticsFont();
buildSemanticsLayout();
console.log('\nDone.\n');
