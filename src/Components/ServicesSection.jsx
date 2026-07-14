import { useEffect, useRef, useState } from 'react';
import ServiceCard from './ServiceCard';
import { SERVICES } from './portfolioContent';

const sectionLabelStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: '0.12em', color: 'oklch(55% 0.02 240)', marginBottom: 12, textTransform: 'uppercase' };
const sectionHeadingStyle = { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 5vw, 56px)', color: 'oklch(96% 0.005 240)', margin: '0 0 28px 0' };

const ServicesSection = () => {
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
    <section id="services" ref={rootRef} className="section-shell">
      <div style={{
        width: '100%', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={sectionLabelStyle}>04 · services</div>
        <h2 style={sectionHeadingStyle}>Services I Offer</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 22, maxWidth: 1100 }}>
          {SERVICES.map((svc) => (
            <ServiceCard key={svc.title} service={svc} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
