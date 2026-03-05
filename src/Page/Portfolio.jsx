import ParticleCanvas from '../Components/ParticleCanvas'
import CursorGlow from '../Components/CursorGlow'
import Navigation from '../Components/Navigation'
import HeroSection from '../Components/HeroSection'
import AboutSection from '../Components/AboutSection'
import SkillsSection from '../Components/SkillsSection'
import ProjectsSection from '../Components/ProjectsSection'
import ExperienceSection from '../Components/ExperienceSection'
import ServicesSection from '../Components/ServicesSection'
import ContactSection from '../Components/ContactSection'
import Footer from '../Components/Footer'
import {  useState } from 'react'
import FloatingLines from '../Components/FloatingLines'


const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

 
  return (
      <>
       <FloatingLines
                enabledWaves={['top', 'middle', 'bottom']}
                lineCount={5}
                lineDistance={5}
                bendRadius={5}
                bendStrength={-0.5}
                interactive
                parallax
              />
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
      </>
  );
};

export default Portfolio;