import './Radius.css';

const RADIUS_TOKENS = [
  { key: 'none', value: '0px' },
  { key: 'sm',   value: '2px' },
  { key: 'md',   value: '4px' },
  { key: 'lg',   value: '8px' },
  { key: 'xl',   value: '16px' },
  { key: 'full', value: '9999px' },
];

function RadiusBlock({ key: _, tokenKey, value }) {
  const r = `var(--clay-radius-${tokenKey})`;
  return (
    <div className="radius-block">
      <div className="radius-block-title">
        <span className="radius-token-name">clay-radius-{tokenKey}</span>
        <span className="radius-token-value">{value}</span>
      </div>
      <div className="radius-examples">

        <div className="radius-example">
          <span className="radius-example-label">Card</span>
          <div className="rd-card" style={{ borderRadius: r }} />
        </div>

        <div className="radius-example">
          <span className="radius-example-label">Button</span>
          <div className="rd-btn" style={{ borderRadius: r }}>Primary</div>
        </div>

        <div className="radius-example">
          <span className="radius-example-label">Badge</span>
          <div className="rd-badge" style={{ borderRadius: r }}>accent-blue</div>
        </div>

        <div className="radius-example">
          <span className="radius-example-label">Input</span>
          <input className="rd-input" style={{ borderRadius: r }} placeholder="Default input" readOnly />
        </div>

      </div>
    </div>
  );
}

export default function Radius() {
  return (
    <section>
      <h1 className="section-title">Radius</h1>
      <p className="section-desc">Escala de border-radius global. Sin modos — valores universales.</p>

      {RADIUS_TOKENS.map(({ key, value }) => (
        <RadiusBlock key={key} tokenKey={key} value={value} />
      ))}
    </section>
  );
}
