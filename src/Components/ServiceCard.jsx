const ServiceCard = ({ service }) => (
  <div style={{ position: 'relative', overflow: 'hidden', background: 'oklch(20% 0.008 240)', border: '1px solid oklch(32% 0.02 240)', borderRadius: 10, padding: '30px 24px', textAlign: 'center' }}>
    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 26, color: 'oklch(78% 0.15 195)', marginBottom: 18 }}>{service.glyph}</div>
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 18, fontWeight: 600, color: 'oklch(94% 0.005 240)', marginBottom: 10 }}>{service.title}</div>
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14, lineHeight: 1.6, color: 'oklch(68% 0.01 240)' }}>{service.desc}</div>
  </div>
);

export default ServiceCard;
