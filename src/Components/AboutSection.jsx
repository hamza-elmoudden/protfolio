import { useEffect, useRef, useState } from 'react';

const sectionLabelStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: '0.12em', color: 'oklch(55% 0.02 240)', marginBottom: 12, textTransform: 'uppercase' };
const sectionHeadingStyle = { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 5vw, 56px)', color: 'oklch(96% 0.005 240)', margin: '0 0 28px 0' };

const AboutSection = () => {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setVisible(true));
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={rootRef} className="section-shell">
      <div style={{
        width: '100%', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={sectionLabelStyle}>01 · about</div>
        <h2 style={sectionHeadingStyle}>About</h2>
        <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 'clamp(18px, 2vw, 24px)', lineHeight: 1.75, color: 'oklch(85% 0.01 240)', maxWidth: 780, fontWeight: 400 }}>
          Independent developer building backend frameworks and developer tooling, with deep focus on TypeScript/Node.js and Python.
          I care about clean architecture, testable systems, and shipping tools other developers actually want to use.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
