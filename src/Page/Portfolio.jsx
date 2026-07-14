import { useEffect, useRef, useState } from 'react';
import BootLoader from '../Components/BootLoader';
import ParticleCanvas from '../Components/ParticleCanvas';
import Navigation from '../Components/Navigation';
import HeroSection from '../Components/HeroSection';
import AboutSection from '../Components/AboutSection';
import SkillsSection from '../Components/SkillsSection';
import ProjectsSection from '../Components/ProjectsSection';
import ServicesSection from '../Components/ServicesSection';
import TerminalSection from '../Components/TerminalSection';
import ContactSection from '../Components/ContactSection';
import Footer from '../Components/Footer';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const opts = { root: containerRef.current, threshold: 0.4 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveSection(id);
          sceneRef.current?.setSection(id);
        }
      });
    }, opts);
    containerRef.current?.querySelectorAll('section[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ height: '100vh', overflowY: 'scroll', scrollSnapType: 'y mandatory', background: 'oklch(15% 0.006 240)', position: 'relative' }}
    >
      <BootLoader />
      <ParticleCanvas ref={sceneRef} />
      <Navigation activeSection={activeSection} />

      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <TerminalSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Portfolio;
