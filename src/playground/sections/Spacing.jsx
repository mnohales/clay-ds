import './Spacing.css';

const SPACING_TOKENS = [
  { token: 'clay-spacing-00', px: 0,   rem: '0rem' },
  { token: 'clay-spacing-01', px: 4,   rem: '0.25rem' },
  { token: 'clay-spacing-02', px: 8,   rem: '0.5rem' },
  { token: 'clay-spacing-03', px: 12,  rem: '0.75rem' },
  { token: 'clay-spacing-04', px: 16,  rem: '1rem' },
  { token: 'clay-spacing-05', px: 24,  rem: '1.5rem' },
  { token: 'clay-spacing-06', px: 32,  rem: '2rem' },
  { token: 'clay-spacing-07', px: 40,  rem: '2.5rem' },
  { token: 'clay-spacing-08', px: 48,  rem: '3rem' },
  { token: 'clay-spacing-09', px: 64,  rem: '4rem' },
  { token: 'clay-spacing-10', px: 80,  rem: '5rem' },
  { token: 'clay-spacing-11', px: 96,  rem: '6rem' },
  { token: 'clay-spacing-12', px: 120, rem: '7.5rem' },
];

export default function Spacing() {
  return (
    <section>
      <h1 className="section-title">Spacing</h1>
      <p className="section-desc">Escala global. Base: 4px. Sin modos — valores universales.</p>

      <div className="spacing-grid">
        {SPACING_TOKENS.map(({ token, px, rem }) => (
          <div className="spacing-item" key={token}>
            <div
              className="spacing-square"
              style={{ width: px === 0 ? 1 : px, height: px === 0 ? 1 : px }}
            />
            <div className="spacing-meta">
              <span className="spacing-token">{token}</span>
              <span className="spacing-value">{px}px / {rem}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
