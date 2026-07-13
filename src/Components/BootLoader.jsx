import { useEffect, useState } from 'react';

// Self-contained boot screen: animates 0-100% over a fixed duration, then
// fades itself out. No parent coordination needed.
const BootLoader = () => {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const duration = 1600;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setPercent(Math.round(t * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', background: 'oklch(15% 0.006 240)', opacity: done ? 0 : 1,
      pointerEvents: done ? 'none' : 'auto', transition: 'opacity 0.5s ease',
    }}>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 15, color: 'oklch(78% 0.15 195)', letterSpacing: '0.08em', marginBottom: 22 }}>$ booting portfolio...</div>
      <div style={{ width: 'min(70vw, 360px)', height: 6, background: 'oklch(24% 0.01 240)', borderRadius: 3, overflow: 'hidden', marginBottom: 16 }}>
        <div style={{ width: percent + '%', height: '100%', background: 'oklch(78% 0.15 195)', boxShadow: '0 0 10px oklch(78% 0.15 195 / 0.6)', transition: 'width 0.1s linear' }} />
      </div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 34, fontWeight: 600, color: 'oklch(94% 0.005 240)' }}>{percent}%</div>
    </div>
  );
};

export default BootLoader;
