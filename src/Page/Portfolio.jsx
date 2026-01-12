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
import { useState } from 'react'



const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen font-sans">
      <ParticleCanvas />
      <CursorGlow />
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Portfolio;