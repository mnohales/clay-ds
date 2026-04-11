import './BrandMood.css';

const CHECKMARK = (
  <svg className="mood-feature-icon" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 21.2l-7-7.1-1.4 1.4 8.4 8.5 16-15.9-1.4-1.4z"/>
  </svg>
);

const FEATURES = [
  {
    primary: 'Semantic color tokens',
    secondary: 'Light, dark and scheme modes wired to a single source of truth.',
  },
  {
    primary: 'Fluid typography scale',
    secondary: 'clamp() values that adapt from 320px to 2560px viewports.',
  },
  {
    primary: 'Responsive layout system',
    secondary: 'Fixed and fluid containers with per-breakpoint margins and max-width.',
  },
];

const ACCENT_COLORS = [
  { label: 'teal',   bg: 'var(--clay-color-background-accent-teal-subtle)',   dot: 'var(--clay-color-background-accent-teal)' },
  { label: 'purple', bg: 'var(--clay-color-background-accent-purple-subtle)', dot: 'var(--clay-color-background-accent-purple)' },
  { label: 'red',    bg: 'var(--clay-color-background-accent-red-subtle)',    dot: 'var(--clay-color-background-accent-red)' },
  { label: 'yellow', bg: 'var(--clay-color-background-accent-yellow-subtle)', dot: 'var(--clay-color-background-accent-yellow)' },
  { label: 'orange', bg: 'var(--clay-color-background-accent-orange-subtle)', dot: 'var(--clay-color-background-accent-orange)' },
  { label: 'green',  bg: 'var(--clay-color-background-accent-green-subtle)',  dot: 'var(--clay-color-background-accent-green)' },
  { label: 'blue',   bg: 'var(--clay-color-background-accent-blue-subtle)',   dot: 'var(--clay-color-background-accent-blue)' },
];

export default function BrandMood() {
  return (
    <section>
      <h1 className="section-title">Brand Mood</h1>
      <p className="section-desc">
        Composición visual de la marca con los tokens semánticos activos. Cambia el modo para ver cómo adaptan los colores.
      </p>

      {/* ── Parte 1: Hero ── */}
      <div className="mood-hero">
        <div className="mood-hero-badge">Clay Design System</div>
        <div className="mood-hero-heading">Design systems<br />that scale.</div>
        <p className="mood-hero-body">
          Clay DS is a neutral, brand-agnostic design system built for modern product teams.
        </p>
        <button className="mood-hero-btn">Get started</button>
      </div>

      {/* ── Parte 2: Content grid ── */}
      <div className="mood-content-grid">

        {/* Columna izquierda — Card */}
        <div className="mood-card">
          <div className="mood-card-heading">Token-first architecture</div>
          <p className="mood-card-body">
            Every value in Clay DS — color, type, spacing, radius — is a named token.
            Swap themes, change modes, or scale to new brands without touching component code.
          </p>
          <button className="mood-card-btn">Explore tokens</button>
        </div>

        {/* Columna derecha — Feature list */}
        <div className="mood-features">
          {FEATURES.map(f => (
            <div className="mood-feature-row" key={f.primary}>
              {CHECKMARK}
              <div className="mood-feature-text">
                <span className="mood-feature-primary">{f.primary}</span>
                <span className="mood-feature-secondary">{f.secondary}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── Accent badges ── */}
      <div className="mood-badges-row">
        {ACCENT_COLORS.map(({ label, bg, dot }) => (
          <div key={label} className="mood-accent-badge" style={{ background: bg }}>
            <div className="mood-accent-swatch" style={{ background: dot }} />
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}
