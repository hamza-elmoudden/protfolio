import { useCallback, useEffect, useRef, useState } from 'react';

const nameWords = ['Hamza', 'Elmouddane'];

const HeroSection = () => {
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [nameWidth, setNameWidth] = useState(null);
  const nameWordRefs = useRef({});
  const nameContainerRef = useRef(null);

  const measureFocusRect = useCallback((idx) => {
    const el = nameWordRefs.current[idx];
    if (!el || !nameContainerRef.current) return;
    const parentRect = nameContainerRef.current.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    setFocusRect({ x: rect.left - parentRect.left, y: rect.top - parentRect.top, width: rect.width, height: rect.height });
  }, []);

  const measureNameWidth = useCallback(() => {
    if (!nameContainerRef.current) return;
    setNameWidth(nameContainerRef.current.getBoundingClientRect().width);
  }, []);

  useEffect(() => {
    measureFocusRect(activeWordIndex);
    measureNameWidth();
    const interval = setInterval(() => {
      setActiveWordIndex((i) => {
        const next = (i + 1) % nameWords.length;
        setTimeout(() => measureFocusRect(next), 0);
        return next;
      });
    }, 1500);
    window.addEventListener('resize', measureNameWidth);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureFocusRect(activeWordIndex);
        measureNameWidth();
      });
    }
    // re-measure once the name block's entrance animation (120ms delay + 700ms duration) has settled
    const settleTimeout = setTimeout(() => measureFocusRect(activeWordIndex), 850);
    return () => {
      clearInterval(interval);
      clearTimeout(settleTimeout);
      window.removeEventListener('resize', measureNameWidth);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reveal = (delayMs) => ({ animation: 'heroReveal 0.7s cubic-bezier(0.16, 1, 0.3, 1) both', animationDelay: `${delayMs}ms` });

  return (
    <section id="hero" style={{ position: 'relative', minHeight: '100vh', scrollSnapAlign: 'start', display: 'flex', alignItems: 'center', overflow: 'hidden', boxSizing: 'border-box', paddingTop: 56 }}>
      <div style={{ position: 'relative', zIndex: 2, padding: '0 8vw', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <div style={{ ...reveal(0), fontFamily: "'IBM Plex Mono', monospace", color: 'oklch(78% 0.15 195)', fontSize: 15, letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>$ whoami</span>
          <span style={{ width: 8, height: 16, background: 'oklch(78% 0.15 195)', animation: 'blink 1.1s step-end infinite', display: 'inline-block' }} />
        </div>
        <div ref={nameContainerRef} style={{ ...reveal(120), position: 'relative', display: 'inline-flex', gap: 16, alignItems: 'baseline', userSelect: 'none' }}>
          {nameWords.map((text, i) => (
            <span key={text} ref={(el) => (nameWordRefs.current[i] = el)} style={{
              fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(38px, 6.4vw, 84px)',
              color: 'oklch(96% 0.005 240)', lineHeight: 1.05, cursor: 'default',
              filter: i === activeWordIndex ? 'blur(0px)' : 'blur(5px)', transition: 'filter 0.5s ease',
            }}>{text}</span>
          ))}
          <div style={{
            position: 'absolute', top: 0, left: 0, pointerEvents: 'none',
            transform: `translate(${focusRect.x}px, ${focusRect.y}px)`, width: focusRect.width, height: focusRect.height,
            transition: 'transform 0.5s ease, width 0.5s ease, height 0.5s ease',
          }}>
            <span style={{ position: 'absolute', width: 16, height: 16, top: -10, left: -10, border: '3px solid oklch(78% 0.15 195)', borderRight: 0, borderBottom: 0, borderRadius: 3, filter: 'drop-shadow(0 0 4px oklch(78% 0.15 195))' }} />
            <span style={{ position: 'absolute', width: 16, height: 16, top: -10, right: -10, border: '3px solid oklch(78% 0.15 195)', borderLeft: 0, borderBottom: 0, borderRadius: 3, filter: 'drop-shadow(0 0 4px oklch(78% 0.15 195))' }} />
            <span style={{ position: 'absolute', width: 16, height: 16, bottom: -10, left: -10, border: '3px solid oklch(78% 0.15 195)', borderRight: 0, borderTop: 0, borderRadius: 3, filter: 'drop-shadow(0 0 4px oklch(78% 0.15 195))' }} />
            <span style={{ position: 'absolute', width: 16, height: 16, bottom: -10, right: -10, border: '3px solid oklch(78% 0.15 195)', borderLeft: 0, borderTop: 0, borderRadius: 3, filter: 'drop-shadow(0 0 4px oklch(78% 0.15 195))' }} />
          </div>
        </div>
        <div style={{ ...reveal(240), fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600, fontSize: 'clamp(0.6rem, 2.3vw, 1.05rem)', lineHeight: 1.25, color: 'oklch(80% 0.16 150)', whiteSpace: 'nowrap' }}>
          Full-stack Developer · Backend-focused · Open Source Builder
        </div>
        <div style={{ ...reveal(360), fontFamily: "'IBM Plex Mono', monospace", fontSize: 'clamp(0.85rem, 1.5vw, 1rem)', color: 'oklch(70% 0.02 240)', maxWidth: nameWidth || 640, lineHeight: 1.7 }}>
          <span style={{ whiteSpace: 'nowrap' }}>Backend Engineer ·</span>{' '}
          <span style={{ whiteSpace: 'nowrap' }}>NestJS ·</span>{' '}
          <span style={{ whiteSpace: 'nowrap' }}>Clean Architecture ·</span>{' '}
          <span style={{ whiteSpace: 'nowrap' }}>CQRS ·</span>{' '}
          <span style={{ whiteSpace: 'nowrap' }}>Open Source (FastNest) ·</span>{' '}
          <span style={{ whiteSpace: 'nowrap' }}>Python ·</span>{' '}
          <span style={{ whiteSpace: 'nowrap' }}>Go</span>
        </div>
        <div style={{ ...reveal(480), marginTop: 14, display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ width: 9, height: 18, background: 'oklch(78% 0.15 195)', animation: 'scrollPulse 1.6s ease-in-out infinite' }} />
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", color: 'oklch(55% 0.02 240)', fontSize: 13 }}>scroll to explore</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
