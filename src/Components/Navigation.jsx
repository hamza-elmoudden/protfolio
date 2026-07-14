import { useState } from 'react';
import { SECTIONS, SECTION_LABELS } from './portfolioContent';

const goToSection = (id) => () => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Navigation = ({ activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMobileNav = (id) => () => {
    setMenuOpen(false);
    goToSection(id)();
  };

  return (
    <>
      <nav className="top-nav" style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 45, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 8vw', background: 'oklch(15% 0.006 240 / 0.72)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid oklch(30% 0.02 240 / 0.6)', gap: 10,
      }}>
        <div className="brand" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 15, color: 'oklch(78% 0.15 195)', letterSpacing: '0.04em', whiteSpace: 'nowrap', flexShrink: 0 }}>hamza@dev:~$</div>
        <div className="nav-links" style={{ display: 'flex', gap: 28 }}>
          {SECTIONS.map((id) => (
            <div key={id} onClick={goToSection(id)} style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, cursor: 'pointer', flexShrink: 0,
              color: activeSection === id ? 'oklch(78% 0.15 195)' : 'oklch(60% 0.015 240)',
              textShadow: activeSection === id ? '0 0 10px oklch(78% 0.15 195 / 0.6)' : 'none',
              borderBottom: activeSection === id ? '1px solid oklch(78% 0.15 195)' : '1px solid transparent',
              paddingBottom: 2, transition: 'color 0.25s ease, border-color 0.25s ease, text-shadow 0.25s ease',
            }}>{SECTION_LABELS[id]}</div>
          ))}
        </div>

        <button
          className="nav-hamburger"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          style={{
            display: 'none', background: 'none', border: 'none', padding: 8, cursor: 'pointer',
            flexDirection: 'column', gap: 5, justifyContent: 'center', alignItems: 'center', flexShrink: 0,
          }}
        >
          <span style={{
            width: 22, height: 2, background: 'oklch(78% 0.15 195)', transition: 'transform 0.25s ease, opacity 0.25s ease',
            transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
          }} />
          <span style={{
            width: 22, height: 2, background: 'oklch(78% 0.15 195)', transition: 'opacity 0.25s ease',
            opacity: menuOpen ? 0 : 1,
          }} />
          <span style={{
            width: 22, height: 2, background: 'oklch(78% 0.15 195)', transition: 'transform 0.25s ease, opacity 0.25s ease',
            transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
          }} />
        </button>
      </nav>

      <div className="nav-mobile-menu" style={{
        display: menuOpen ? 'flex' : 'none', position: 'fixed', inset: 0, zIndex: 44,
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32,
        background: 'oklch(15% 0.006 240 / 0.97)', backdropFilter: 'blur(10px)',
      }}>
        {SECTIONS.map((id) => (
          <div key={id} onClick={handleMobileNav(id)} style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 22, cursor: 'pointer',
            color: activeSection === id ? 'oklch(78% 0.15 195)' : 'oklch(70% 0.015 240)',
            textShadow: activeSection === id ? '0 0 12px oklch(78% 0.15 195 / 0.6)' : 'none',
          }}>{SECTION_LABELS[id]}</div>
        ))}
      </div>

      <div className="side-dots" style={{ position: 'fixed', right: 28, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 18, zIndex: 50 }}>
        {SECTIONS.map((id) => (
          <div key={id} title={SECTION_LABELS[id]} onClick={goToSection(id)} style={{
            width: activeSection === id ? 11 : 9, height: activeSection === id ? 11 : 9, borderRadius: '50%',
            background: activeSection === id ? 'oklch(78% 0.15 195)' : 'transparent',
            border: '1px solid ' + (activeSection === id ? 'oklch(78% 0.15 195)' : 'oklch(45% 0.02 240)'),
            boxShadow: activeSection === id ? '0 0 6px oklch(78% 0.15 195 / 0.9), 0 0 16px oklch(78% 0.15 195 / 0.6)' : 'none',
            cursor: 'pointer', transition: 'all 0.3s ease',
          }} />
        ))}
      </div>
    </>
  );
};

export default Navigation;
