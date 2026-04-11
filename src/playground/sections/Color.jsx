import { useState, useEffect } from 'react';
import { getWcagSections, ICONS_SVG, ICON_DEFS, PAL_DATA, ACCENT_PALS, CHART_H } from './colorData';
import './Color.css';

function WcagPairs({ pairs }) {
  const valid = pairs.filter(Boolean);
  if (!valid.length) return (
    <div style={{ fontSize: '11px', color: 'var(--clay-color-text-tertiary)' }}>Sin datos para este modo.</div>
  );
  return valid.map((p, i) => (
    <div className="wcag-pair-row" key={i}>
      <div className="wcag-swatches">
        <div className="wcag-sw" style={{ background: p.fg }} />
        <span className="wcag-arr">→</span>
        <div className="wcag-sw" style={{ background: p.bg }} />
      </div>
      <span className="wcag-desc">{p.desc}</span>
      <span className="wcag-ratio">{p.ratio.toFixed(2)}:1</span>
      <span className={`wcag-badge ${p.level.cls}`}>{p.level.label}</span>
    </div>
  ));
}

function WcagBlock({ pairs }) {
  return (
    <div className="wcag-block">
      <div className="wcag-block-title">Contraste WCAG</div>
      <div className="wcag-pairs">
        <WcagPairs pairs={pairs} />
      </div>
    </div>
  );
}

export default function Color() {
  const [mode, setMode] = useState(
    () => document.documentElement.getAttribute('data-mode') || 'light'
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setMode(document.documentElement.getAttribute('data-mode') || 'light');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });
    return () => observer.disconnect();
  }, []);

  const wcag = getWcagSections(mode);

  return (
    <section>
      <h1 className="section-title">Color</h1>
      <p className="section-desc">Tokens semánticos de color en acción. Los pares de contraste WCAG se calculan en tiempo real según el modo activo.</p>

      {/* ── Interactive elements ── */}
      <div className="block">
        <div className="block-title">Interactive elements</div>
        <div className="two-col">

          <div className="token-section">
            <div className="token-section-header">Buttons</div>
            <div className="token-section-body">
              <div className="demo-row">
                <button className="d-btn d-btn-primary">Primary</button>
                <button className="d-btn d-btn-secondary">Secondary</button>
                <button className="d-btn d-btn-ghost">Ghost</button>
                <button className="d-btn d-btn-danger">Danger</button>
              </div>
              <div className="demo-row">
                <button className="d-btn d-btn-primary" disabled>Disabled</button>
              </div>
              <WcagBlock pairs={wcag.buttons} />
            </div>
          </div>

          <div className="token-section">
            <div className="token-section-header">Form inputs</div>
            <div className="token-section-body">
              <input className="d-input" type="text" placeholder="Default input" readOnly />
              <input className="d-input err" type="text" defaultValue="Error state" readOnly />
              <input className="d-input suc" type="text" defaultValue="Success state" readOnly />
              <input className="d-input" type="text" placeholder="Disabled" disabled />
              <WcagBlock pairs={wcag.inputs} />
            </div>
          </div>

        </div>
      </div>

      {/* ── Feedback & Labels ── */}
      <div className="block">
        <div className="block-title">Feedback &amp; Labels</div>
        <div className="two-col">

          <div className="token-section">
            <div className="token-section-header">Alerts</div>
            <div className="token-section-body">
              <div className="d-alert d-alert-danger">Error — Something went wrong.</div>
              <div className="d-alert d-alert-success">Success — Changes saved.</div>
              <div className="d-alert d-alert-warning">Warning — Review before proceeding.</div>
              <div className="d-alert d-alert-info">Info — New update available.</div>
              <WcagBlock pairs={wcag.alerts} />
            </div>
          </div>

          <div className="token-section">
            <div className="token-section-header">Badges</div>
            <div className="token-section-body">
              <div style={{ marginBottom: '8px' }}>
                <div style={{ fontSize: '10px', color: 'var(--clay-color-text-tertiary)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Default</div>
                {ACCENT_PALS.map(p => (
                  <span key={p} className="d-badge" style={{ background: `var(--clay-color-background-accent-${p}-subtle)`, color: 'var(--clay-color-text-secondary)' }}>{p}</span>
                ))}
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--clay-color-text-tertiary)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Hover</div>
                {ACCENT_PALS.map(p => (
                  <span key={p} className="d-badge" style={{ background: `var(--clay-color-background-accent-${p}-subtle-hover)`, color: 'var(--clay-color-text-secondary)' }}>{p}</span>
                ))}
              </div>
              <WcagBlock pairs={wcag.badges} />
            </div>
          </div>

        </div>
      </div>

      {/* ── Text & Links ── */}
      <div className="block">
        <div className="block-title">Text &amp; Links</div>
        <div className="two-col">

          <div className="token-section">
            <div className="token-section-header">Text hierarchy</div>
            <div className="token-section-body">
              <p style={{ color: 'var(--clay-color-text-primary)',          fontSize: '14px', marginBottom: '4px' }}>Primary text</p>
              <p style={{ color: 'var(--clay-color-text-secondary)',        fontSize: '13px', marginBottom: '4px' }}>Secondary text</p>
              <p style={{ color: 'var(--clay-color-text-tertiary)',         fontSize: '13px', marginBottom: '4px' }}>Tertiary text</p>
              <p style={{ color: 'var(--clay-color-text-brand)',            fontSize: '13px', marginBottom: '4px' }}>Brand text</p>
              <p style={{ color: 'var(--clay-color-text-primary-disabled)', fontSize: '13px' }}>Disabled text</p>
              <WcagBlock pairs={wcag.text} />
            </div>
          </div>

          <div className="token-section">
            <div className="token-section-header">Links</div>
            <div className="token-section-body">
              <div style={{ marginBottom: '10px' }}>
                <div style={{ fontSize: '10px', color: 'var(--clay-color-text-tertiary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Default</div>
                <a className="d-link">Default</a>
                <a className="d-link" style={{ color: 'var(--clay-color-link-hover)' }}>Hover</a>
                <a className="d-link" style={{ color: 'var(--clay-color-link-pressed)' }}>Pressed</a>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <div style={{ fontSize: '10px', color: 'var(--clay-color-text-tertiary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Visited</div>
                <a className="d-link" style={{ color: 'var(--clay-color-link-visited)' }}>Visited</a>
                <a className="d-link" style={{ color: 'var(--clay-color-link-visited-hover)' }}>Visited hover</a>
                <a className="d-link" style={{ color: 'var(--clay-color-link-visited-pressed)' }}>Visited pressed</a>
              </div>
              <a className="d-link" style={{ color: 'var(--clay-color-link-disabled)', textDecoration: 'none', cursor: 'not-allowed' }}>Disabled</a>
              <WcagBlock pairs={wcag.links} />
            </div>
          </div>

        </div>
      </div>

      {/* ── Layers ── */}
      <div className="block">
        <div className="block-title">Layers</div>
        <div className="two-col">

          <div className="token-section">
            <div className="token-section-header">Layers</div>
            <div className="token-section-body">
              <div className="layer-chip" style={{ background: 'var(--clay-color-background)' }}>background</div>
              <div className="layer-chip" style={{ background: 'var(--clay-color-layer-01)' }}>layer-01</div>
              <div className="layer-chip" style={{ background: 'var(--clay-color-layer-02)' }}>layer-02</div>
              <div className="layer-chip" style={{ background: 'var(--clay-color-layer-03)' }}>layer-03</div>
              <WcagBlock pairs={wcag.layers} />
            </div>
          </div>

          <div className="token-section">
            <div className="token-section-header">Brand layers</div>
            <div className="token-section-body">
              <div className="layer-chip" style={{ background: 'var(--clay-color-layer-brand-01)' }}>brand layer-01</div>
              <div className="layer-chip" style={{ background: 'var(--clay-color-layer-brand-02)' }}>brand layer-02</div>
              <div className="layer-chip" style={{ background: 'var(--clay-color-layer-brand-03)' }}>brand layer-03</div>
              <WcagBlock pairs={wcag.brandLayers} />
            </div>
          </div>

        </div>
      </div>

      {/* ── Icons & Accent ── */}
      <div className="block">
        <div className="block-title">Icons &amp; Accent</div>
        <div className="two-col">

          <div className="token-section">
            <div className="token-section-header">Icons</div>
            <div className="token-section-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                {ICON_DEFS.map(d => (
                  <div key={d.label} className="icon-chip" style={{ background: d.bg }}>
                    <svg viewBox="0 0 32 32" fill={`var(--${d.token})`} xmlns="http://www.w3.org/2000/svg"
                      dangerouslySetInnerHTML={{ __html: ICONS_SVG[d.icon] }}
                    />
                    <span>{d.label}</span>
                  </div>
                ))}
              </div>
              <WcagBlock pairs={wcag.icons} />
            </div>
          </div>

          <div className="token-section">
            <div className="token-section-header">Accent (chart)</div>
            <div className="token-section-body">
              <div style={{ fontSize: '10px', color: 'var(--clay-color-text-tertiary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Accent backgrounds</div>
              <div className="chart-bars">
                {ACCENT_PALS.map((p, i) => (
                  <div key={p} className="chart-bar" style={{ background: `var(--clay-color-background-accent-${p})`, height: `${CHART_H[i]}%` }} title={p} />
                ))}
              </div>
              <div style={{ fontSize: '10px', color: 'var(--clay-color-text-tertiary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Accent subtle</div>
              <div>
                {ACCENT_PALS.map(p => (
                  <span key={p} className="d-badge" style={{ background: `var(--clay-color-background-accent-${p}-subtle)`, color: 'var(--clay-color-text-secondary)' }}>{p}</span>
                ))}
              </div>
              <WcagBlock pairs={wcag.accent} />
            </div>
          </div>

        </div>
      </div>

      {/* ── Primitive palette ── */}
      <div className="block">
        <div className="block-title">Primitive palette</div>
        <table className="prim-table">
          <thead>
            <tr><th></th><th>Token</th><th>OKLCH</th><th>Hex</th><th>RGB</th></tr>
          </thead>
          <tbody>
            {PAL_DATA.map(group => [
              <tr key={group.g}>
                <td colSpan={5} className="prim-group">{group.g}</td>
              </tr>,
              ...group.tokens.map(t => (
                <tr key={t.n}>
                  <td><div className="prim-sw" style={{ background: t.hex }} /></td>
                  <td><span className="prim-tok">{t.n}</span></td>
                  <td><span className="prim-val">{t.ok}</span></td>
                  <td><span className="prim-val">{t.hex}</span></td>
                  <td><span className="prim-val">{t.rgb}</span></td>
                </tr>
              )),
            ])}
          </tbody>
        </table>
      </div>

    </section>
  );
}
