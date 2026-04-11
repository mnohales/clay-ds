import { useState, useEffect } from 'react';
import tokensRaw from '../../../tokens.json';
import './Typography.css';

// ── Font size data from tokens.json ──────────────────────────────────────────
const FONT_SIZES = tokensRaw.primitives.font.size;

// ── Semantic scale tokens ─────────────────────────────────────────────────────
const TYPE_SCALE = [
  { key: 'display-l', sizeKey: '10', info: '80px base' },
  { key: 'display-s', sizeKey: '07', info: '40px base' },
  { key: 'heading-l', sizeKey: '06', info: '32px base' },
  { key: 'heading-m', sizeKey: '05', info: '24px base' },
  { key: 'heading-s', sizeKey: '04', info: '20px base' },
  { key: 'body-l',    sizeKey: '04', info: '20px base' },
  { key: 'body',      sizeKey: '03', info: '16px base' },
  { key: 'body-s',    sizeKey: '02', info: '14px fixed' },
  { key: 'code',      sizeKey: '02', info: '14px fixed', mono: true },
  { key: 'helper',    sizeKey: '01', info: '12px fixed' },
];

// Breakpoints for hint labels
const BP_HINTS = ['320', '600', '1194', '1440', '2560'];

// ── Clamp evaluator ───────────────────────────────────────────────────────────
function evalClamp(clampStr, viewportW) {
  if (!clampStr.startsWith('clamp(')) {
    // fixed value like "0.75rem"
    return parseFloat(clampStr) * 16;
  }
  const inner = clampStr.slice(6, -1);
  const [minStr, prefStr, maxStr] = inner.split(',').map(s => s.trim());
  const minPx = parseFloat(minStr) * 16;
  const maxPx = parseFloat(maxStr) * 16;
  const vwMatch = prefStr.match(/([\d.]+)vw/);
  const remMatch = prefStr.match(/([\d.]+)rem/);
  const slope = vwMatch ? parseFloat(vwMatch[1]) / 100 : 0;
  const intercept = remMatch ? parseFloat(remMatch[1]) * 16 : 0;
  return Math.min(maxPx, Math.max(minPx, slope * viewportW + intercept));
}

function fmtPx(n) { return `${n.toFixed(1)}px`; }

function isFixed(clampStr) { return !clampStr.startsWith('clamp('); }

// Max value across all tokens (for bar normalization)
const MAX_PX = 6.5 * 16; // 6.5rem = max of size-10 fluid

// ── Tabs ─────────────────────────────────────────────────────────────────────
const TABS = ['Specimen', 'Clamp explorer', 'Brand Mood'];

// ── Sub-components ────────────────────────────────────────────────────────────
function ScaleRow({ tk }) {
  const ff = tk.mono ? 'var(--clay-font-family-mono)' : 'var(--clay-font-family-sans)';
  const tokenFull = `clay-font-${tk.key}`;
  return (
    <div className="type-scale-row">
      <div className="type-meta">
        <span className="type-tok">{tokenFull}</span>
        <span className="type-info">{tk.info}</span>
      </div>
      <div
        className="type-sample"
        style={{
          fontFamily: ff,
          fontSize: `var(--clay-font-${tk.key}-size)`,
          fontWeight: `var(--clay-font-${tk.key}-weight)`,
          lineHeight: `var(--clay-font-${tk.key}-line-height)`,
        }}
      >
        The quick brown fox
      </div>
    </div>
  );
}

function ClampCol({ layout }) {
  const [viewport, setViewport] = useState(1440);
  const label = layout === 'fixed' ? 'Fixed layout' : 'Fluid layout';
  const clampKey = `clamp-${layout}`;

  return (
    <div>
      <div className="clamp-col-header">{label}</div>
      <div className="clamp-col-body">
        {TYPE_SCALE.map(tk => {
          const sizeData = FONT_SIZES[tk.sizeKey];
          const clampStr = sizeData[clampKey];
          const px = evalClamp(clampStr, viewport);
          const pct = Math.min(100, (px / MAX_PX) * 100);
          const fixed = isFixed(clampStr);
          return (
            <div className="clamp-row" key={tk.key}>
              <span className="clamp-row-token">clay-font-{tk.key}</span>
              <div className="clamp-bar-wrap">
                <div className="clamp-bar" style={{ width: `${pct}%` }} />
              </div>
              <span className="clamp-value">
                {fmtPx(px)}
                {fixed && <span className="clamp-fixed-badge">fixed</span>}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ClampExplorer uses a single shared slider
function ClampExplorer() {
  const [viewport, setViewport] = useState(1440);

  return (
    <div>
      <div className="clamp-controls">
        <div className="clamp-slider-row">
          <span className="clamp-slider-label">Viewport</span>
          <input
            type="range"
            className="clamp-slider"
            min={320}
            max={2560}
            step={1}
            value={viewport}
            onChange={e => setViewport(Number(e.target.value))}
          />
          <span className="clamp-vp-display">{viewport}px</span>
        </div>
        <div className="clamp-bp-hints">
          {BP_HINTS.map(bp => <span key={bp}>{bp}</span>)}
        </div>
      </div>

      <div className="clamp-cols">
        {['fixed', 'fluid'].map(layout => {
          const label = layout === 'fixed' ? 'Fixed layout' : 'Fluid layout';
          const clampKey = `clamp-${layout}`;
          return (
            <div key={layout}>
              <div className="clamp-col-header">{label}</div>
              <div className="clamp-col-body">
                {TYPE_SCALE.map(tk => {
                  const sizeData = FONT_SIZES[tk.sizeKey];
                  const clampStr = sizeData[clampKey];
                  const px = evalClamp(clampStr, viewport);
                  const pct = Math.min(100, (px / MAX_PX) * 100);
                  const fixed = isFixed(clampStr);
                  return (
                    <div className="clamp-row" key={tk.key}>
                      <span className="clamp-row-token">clay-font-{tk.key}</span>
                      <div className="clamp-bar-wrap">
                        <div className="clamp-bar" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="clamp-value">
                        {fmtPx(px)}
                        {fixed && <span className="clamp-fixed-badge">fixed</span>}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const MOOD_TOKENS = [
  { label: 'background-brand',    var: 'var(--clay-color-background-brand)' },
  { label: 'text-on-color',       var: 'var(--clay-color-text-on-color)' },
  { label: 'background',          var: 'var(--clay-color-background)' },
  { label: 'text-primary',        var: 'var(--clay-color-text-primary)' },
  { label: 'text-secondary',      var: 'var(--clay-color-text-secondary)' },
  { label: 'text-brand',          var: 'var(--clay-color-text-brand)' },
];

function BrandMoodTab() {
  return (
    <div className="mood-stage">
      <div className="mood-hero">
        <div className="mood-hero-eyebrow">Clay Design System</div>
        <div className="mood-hero-heading">Design at scale,<br />without compromise.</div>
        <div className="mood-hero-sub">Consistent tokens. Adaptive layouts. Real contrast.</div>
        <div className="mood-hero-actions">
          <button className="mood-btn-inverse">Get started</button>
          <span className="mood-badge">v0.1.0 — beta</span>
        </div>
      </div>
      <div className="mood-body">
        <div className="mood-body-heading">Built for teams who ship fast</div>
        <p className="mood-body-text">
          Clay DS provides a complete foundation of semantic color tokens, fluid typography,
          and spacing primitives — all wired to a single source of truth in <code style={{ fontFamily: 'var(--clay-font-family-mono)', fontSize: '0.9em' }}>tokens.json</code>.
          Switch modes. Change layouts. Tokens adapt automatically.
        </p>
        <div className="mood-body-caption">Active tokens in this composition</div>
        <div className="mood-token-grid">
          {MOOD_TOKENS.map(t => (
            <div className="mood-token-chip" key={t.label}>
              <div className="mood-token-swatch" style={{ background: t.var }} />
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Typography() {
  const [tab, setTab] = useState('Specimen');

  return (
    <section>
      <h1 className="section-title">Typography</h1>
      <p className="section-desc">
        Escala tipográfica semántica con valores clamp() adaptativos. Cambia el modo y el layout para ver los tokens en acción.
      </p>

      <nav className="ty-tabs">
        {TABS.map(t => (
          <button
            key={t}
            className={`ty-tab${tab === t ? ' active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </nav>

      {tab === 'Specimen' && (
        <div>
          {/* Jerarquía en contexto */}
          <div className="block-label">Jerarquía en contexto</div>
          <div className="type-hier">
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-display-s-size)', fontWeight: 'var(--clay-font-display-s-weight)', lineHeight: 'var(--clay-font-display-s-line-height)', letterSpacing: 'var(--clay-font-display-s-letter-spacing)', color: 'var(--clay-color-text-primary)' }}>
              Display — The quick brown fox
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-heading-l-size)', fontWeight: 'var(--clay-font-heading-l-weight)', lineHeight: 'var(--clay-font-heading-l-line-height)', letterSpacing: 'var(--clay-font-heading-l-letter-spacing)', color: 'var(--clay-color-text-primary)' }}>
              Heading L — Jumps over the lazy dog
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-heading-m-size)', fontWeight: 'var(--clay-font-heading-m-weight)', lineHeight: 'var(--clay-font-heading-m-line-height)', letterSpacing: 'var(--clay-font-heading-m-letter-spacing)', color: 'var(--clay-color-text-primary)' }}>
              Heading M — Section subtitle
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-heading-s-size)', fontWeight: 'var(--clay-font-heading-s-weight)', lineHeight: 'var(--clay-font-heading-s-line-height)', color: 'var(--clay-color-text-primary)' }}>
              Heading S — Card title
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-body-l-size)', fontWeight: 'var(--clay-font-body-l-weight)', lineHeight: 'var(--clay-font-body-l-line-height)', color: 'var(--clay-color-text-primary)' }}>
              Body L — Lead paragraph. The quick brown fox jumps over the lazy dog.
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-body-size)', fontWeight: 'var(--clay-font-body-weight)', lineHeight: 'var(--clay-font-body-line-height)', color: 'var(--clay-color-text-primary)' }}>
              Body — Default body text. The quick brown fox jumps over the lazy dog in a longer paragraph.
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-body-s-size)', fontWeight: 'var(--clay-font-body-s-weight)', lineHeight: 'var(--clay-font-body-s-line-height)', color: 'var(--clay-color-text-secondary)' }}>
              Body S — Supporting text, footnotes, fine print and dense contexts.
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-sans)', fontSize: 'var(--clay-font-helper-size)', fontWeight: 'var(--clay-font-helper-weight)', lineHeight: 'var(--clay-font-helper-line-height)', letterSpacing: 'var(--clay-font-helper-letter-spacing)', textTransform: 'uppercase', color: 'var(--clay-color-text-tertiary)' }}>
              Helper — Input label / Caption / Hint
            </div>
            <div style={{ fontFamily: 'var(--clay-font-family-mono)', fontSize: 'var(--clay-font-code-size)', fontWeight: 'var(--clay-font-code-weight)', lineHeight: 'var(--clay-font-code-line-height)', color: 'var(--clay-color-text-primary)' }}>
              Code — const playground = new TokenPlayground();
            </div>
          </div>

          {/* Escala completa */}
          <div className="block-label">Escala completa</div>
          <div style={{ marginBottom: '28px' }}>
            {TYPE_SCALE.map(tk => <ScaleRow key={tk.key} tk={tk} />)}
          </div>

          {/* Familias tipográficas */}
          <div className="block-label">Familias tipográficas</div>
          <div className="font-family-block">
            <div className="font-family-preview" style={{ fontFamily: 'var(--clay-font-family-sans)' }}>
              Geist Sans — The quick brown fox jumps over the lazy dog
            </div>
            <div className="font-family-token">clay-font-family-sans</div>
          </div>
          <div className="font-family-block">
            <div className="font-family-preview" style={{ fontFamily: 'var(--clay-font-family-serif)' }}>
              DM Serif Display — The quick brown fox jumps over the lazy dog
            </div>
            <div className="font-family-token">clay-font-family-serif</div>
          </div>
          <div className="font-family-block">
            <div className="font-family-preview" style={{ fontFamily: 'var(--clay-font-family-mono)', fontSize: '14px' }}>
              Geist Mono — const token = 'clay-font-family-mono';
            </div>
            <div className="font-family-token">clay-font-family-mono</div>
          </div>
        </div>
      )}

      {tab === 'Clamp explorer' && <ClampExplorer />}

      {tab === 'Brand Mood' && <BrandMoodTab />}
    </section>
  );
}
