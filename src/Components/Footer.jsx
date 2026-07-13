const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div style={{ position: 'relative', zIndex: 2, padding: '0 8vw 40px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: 'oklch(45% 0.015 240)' }}>
      © {currentYear} Hamza — built with React &amp; Three.js
    </div>
  );
};

export default Footer;
