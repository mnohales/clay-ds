import { useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { hasOverrides, exportPatch } from '../store/tokenOverrides';
import './PlaygroundLayout.css';

const MODES = ['scheme', 'light', 'dark'];
const LAYOUTS = ['fixed', 'fluid'];

const NAV_ITEMS = [
  { label: 'Color',      path: '/pg/color' },
  { label: 'Typography', path: '/pg/typography' },
  { label: 'Spacing',    path: '/pg/spacing' },
  { label: 'Radius',     path: '/pg/radius' },
  { label: 'Grid',       path: '/pg/grid' },
  { label: 'Brand Mood', path: '/pg/brand-mood' },
];

export default function PlaygroundLayout() {
  const [mode, setMode] = useState('light');
  const [layout, setLayout] = useState('fixed');
  const [changesExist, setChangesExist] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-layout', layout);
  }, [layout]);

  // Expose a way for sections to trigger a re-check of overrides
  useEffect(() => {
    const check = () => setChangesExist(hasOverrides());
    window.addEventListener('token-override', check);
    return () => window.removeEventListener('token-override', check);
  }, []);

  function handleExport() {
    if (!changesExist) return;
    exportPatch();
  }

  return (
    <div className="pg-shell">
      <header className="pg-header">
        <span className="pg-logo">Clay DS</span>
        <div className="pg-divider" />
        <div className="ctrl-group">
          <span className="ctrl-label">Mode</span>
          {MODES.map(m => (
            <button
              key={m}
              className={`ctrl-btn${mode === m ? ' active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="pg-divider" />
        <div className="ctrl-group">
          <span className="ctrl-label">Layout</span>
          {LAYOUTS.map(l => (
            <button
              key={l}
              className={`ctrl-btn${layout === l ? ' active' : ''}`}
              onClick={() => setLayout(l)}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="pg-header-right">
          <button
            className={`export-btn${changesExist ? ' has-changes' : ''}`}
            onClick={handleExport}
            style={{ display: 'block', color: 'white', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer', flexShrink: 0 }}
          >
            Export changes
          </button>
        </div>
      </header>

      <nav className="pg-sidebar">
        <div className="nav-section-label">Tokens</div>
        {NAV_ITEMS.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <main className="pg-content">
        <Outlet />
      </main>
    </div>
  );
}
