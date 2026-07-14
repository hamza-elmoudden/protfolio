import { useEffect, useRef, useState } from 'react';
import { client, urlFor } from '../sanityClient';
import ProjectCard from './ProjectCard';
import { PROJECTS } from './portfolioContent';

const sectionLabelStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: '0.12em', color: 'oklch(55% 0.02 240)', marginBottom: 12, textTransform: 'uppercase' };
const sectionHeadingStyle = { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 5vw, 56px)', color: 'oklch(96% 0.005 240)', margin: '0 0 28px 0' };

const ProjectsSection = () => {
  const [visible, setVisible] = useState(false);
  const [sanityProjects, setSanityProjects] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    client.fetch(`*[_type == "projects"]{_id, Title, title, description, technologies, link, image}`)
      .then((d) => d && d.length && setSanityProjects(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setVisible(true));
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const projects = sanityProjects && sanityProjects.length
    ? sanityProjects.map((p) => ({
        name: p.Title || p.title || 'Untitled',
        desc: p.description || '',
        tech: p.technologies || [],
        link: p.link || '',
        imageUrl: p.image ? urlFor(p.image).width(600).url() : null,
      }))
    : PROJECTS;

  return (
    <section id="projects" ref={rootRef} className="section-shell">
      <div style={{
        width: '100%', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={sectionLabelStyle}>03 · projects</div>
        <h2 style={sectionHeadingStyle}>Projects</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
          {projects.map((proj) => (
            <ProjectCard key={proj.name} project={proj} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
