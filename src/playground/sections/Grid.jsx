import { useState, useEffect, useRef } from 'react';
import './Grid.css';

const BREAKPOINTS = [
  { key: 'mobile',     min: 0,    max: 599,      cols: 4,  gutter: 16 },
  { key: 'tablet',     min: 600,  max: 1193,     cols: 8,  gutter: 24 },
  { key: 'desktop-m',  min: 1194, max: 1439,     cols: 12, gutter: 24 },
  { key: 'desktop-l',  min: 1440, max: 2559,     cols: 12, gutter: 32 },
  { key: 'desktop-xl', min: 2560, max: Infinity, cols: 12, gutter: 32 },
];

const BP_RANGES = [
  { key: 'mobile',     range: '320–599px',   cols: 4,  gutter: '16px' },
  { key: 'tablet',     range: '600–1193px',  cols: 8,  gutter: '24px' },
  { key: 'desktop-m',  range: '1194–1439px', cols: 12, gutter: '24px' },
  { key: 'desktop-l',  range: '1440–2559px', cols: 12, gutter: '32px' },
  { key: 'desktop-xl', range: '2560px+',     cols: 12, gutter: '32px' },
];

const LAYOUT_TOKENS = [
  {
    token: 'clay-layout-fluid-margin',
    desc: 'Margen lateral en layout fluid',
    values: { mobile: 'clay-spacing-04', tablet: 'clay-spacing-04', 'desktop-m': 'clay-spacing-05', 'desktop-l': 'clay-spacing-05', 'desktop-xl': 'clay-spacing-06' },
  },
  {
    token: 'clay-layout-fixed-margin',
    desc: 'Margen lateral en layout fixed',
    values: { mobile: 'clay-spacing-04', tablet: 'clay-spacing-04', 'desktop-m': 'clay-spacing-05', 'desktop-l': 'auto', 'desktop-xl': 'auto' },
  },
  {
    token: 'clay-layout-fixed-max-width',
    desc: 'Ancho máximo del contenedor fixed',
    values: { mobile: '—', tablet: '—', 'desktop-m': '—', 'desktop-l': '1392px', 'desktop-xl': '1392px' },
  },
];

// Spacing values for margins, indexed by breakpoint key
const BP_MARGIN = {
  'mobile':     'var(--clay-spacing-04)',
  'tablet':     'var(--clay-spacing-04)',
  'desktop-m':  'var(--clay-spacing-05)',
  'desktop-l':  'var(--clay-spacing-05)',
  'desktop-xl': 'var(--clay-spacing-06)',
};

function getBreakpoint(width) {
  return BREAKPOINTS.find(bp => width >= bp.min && width <= bp.max) || BREAKPOINTS[0];
}

// Returns the style for the inner grid container based on layout + breakpoint
function getContainerStyle(layout, bpKey) {
  const isFixedCentered = layout === 'fixed' && (bpKey === 'desktop-l' || bpKey === 'desktop-xl');
  return {
    marginLeft:  isFixedCentered ? 'auto' : BP_MARGIN[bpKey],
    marginRight: isFixedCentered ? 'auto' : BP_MARGIN[bpKey],
    maxWidth:    isFixedCentered ? '1392px' : 'none',
  };
}

export default function Grid() {
  const sectionRef = useRef(null);
  const [width, setWidth]   = useState(0);
  const [bp, setBp]         = useState(BREAKPOINTS[0]);
  const [layout, setLayout] = useState(
    () => document.documentElement.getAttribute('data-layout') || 'fixed'
  );

  // ResizeObserver on the section element — spans full pg-content width
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ro = new ResizeObserver(entries => {
      const w = Math.round(entries[0].contentRect.width);
      setWidth(w);
      setBp(getBreakpoint(w));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // MutationObserver for data-layout changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setLayout(document.documentElement.getAttribute('data-layout') || 'fixed');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-layout'] });
    return () => observer.disconnect();
  }, []);

  const containerStyle = getContainerStyle(layout, bp.key);
  const gridStyle = {
    gridTemplateColumns: `repeat(${bp.cols}, 1fr)`,
    gap: `${bp.gutter}px`,
    padding: `${bp.gutter}px`,
  };

  return (
    <section ref={sectionRef}>
      <h1 className="section-title">Grid</h1>
      <p className="section-desc">
        El grid reacciona al ancho real del área de contenido vía ResizeObserver. Cambia el layout o el tamaño del panel para ver los cambios en acción.
      </p>

      {/* ── Parte 1: Grid visual ── */}
      <div className="block-label">Grid activo</div>
      <div className="grid-preview-wrap">
        <div className="grid-indicator">
          <span className="grid-indicator-bp">{bp.key}</span>
          <span className={`grid-indicator-layout grid-indicator-layout--${layout}`}>{layout}</span>
          <span className="grid-indicator-stat"><strong>{bp.cols}</strong> columnas</span>
          <span className="grid-indicator-stat">gutter <strong>{bp.gutter}px</strong></span>
          <span className="grid-indicator-stat">ancho <strong>{width}px</strong></span>
        </div>
        <div className="grid-canvas">
          <div className="grid-container" style={containerStyle}>
            <div className="grid-cols-inner" style={gridStyle}>
              {Array.from({ length: bp.cols }).map((_, i) => (
                <div className="grid-col-block" key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Parte 2: Tabla de breakpoints ── */}
      <div className="block-label">Breakpoints</div>
      <div className="bp-table-wrap">
        <table className="bp-table">
          <thead>
            <tr>
              <th>Breakpoint</th>
              <th>Rango</th>
              <th>Columnas</th>
              <th>Gutter</th>
            </tr>
          </thead>
          <tbody>
            {BP_RANGES.map(row => (
              <tr key={row.key} className={bp.key === row.key ? 'bp-active' : ''}>
                <td>
                  {bp.key === row.key && <span className="bp-active-dot" />}
                  {row.key}
                </td>
                <td>{row.range}</td>
                <td>{row.cols}</td>
                <td>{row.gutter}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Parte 3: Tokens de layout ── */}
      <div className="block-label">Tokens de layout</div>
      <div className="layout-table-wrap">
        <table className="layout-table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Descripción</th>
              <th>mobile</th>
              <th>tablet</th>
              <th>desktop-m</th>
              <th>desktop-l</th>
              <th>desktop-xl</th>
            </tr>
          </thead>
          <tbody>
            {LAYOUT_TOKENS.map(({ token, desc, values }) => (
              <tr key={token}>
                <td>{token}</td>
                <td>{desc}</td>
                {BP_RANGES.map(row => {
                  const v = values[row.key];
                  return (
                    <td key={row.key}>
                      {v === '—'
                        ? <span className="layout-pending">—</span>
                        : <span style={{ fontFamily: 'var(--clay-font-family-mono)', fontSize: '10px' }}>{v}</span>
                      }
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
