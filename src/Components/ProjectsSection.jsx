import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { client, urlFor } from '../sanityClient';
import ProjectCard from './ProjectCard';
import { PROJECTS } from './portfolioContent';

const sectionLabelStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: '0.12em', color: 'oklch(55% 0.02 240)', marginBottom: 12, textTransform: 'uppercase' };
const sectionHeadingStyle = { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 5vw, 56px)', color: 'oklch(96% 0.005 240)', margin: '0 0 28px 0' };

const arrowButtonStyle = (side) => ({
  position: 'absolute', top: '50%', [side]: -18, transform: 'translateY(-50%)', zIndex: 20,
  width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
  background: 'oklch(20% 0.008 240 / 0.9)', border: '1px solid oklch(40% 0.02 240)', color: 'oklch(90% 0.01 240)',
  cursor: 'pointer', transition: 'border-color 0.2s ease, color 0.2s ease',
});

const ProjectsSection = () => {
  const [visible, setVisible] = useState(false);
  const [sanityProjects, setSanityProjects] = useState(null);
  const [expandedKey, setExpandedKey] = useState(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const rootRef = useRef(null);
  const swiperRef = useRef(null);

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

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!expandedKey) return;
    const handleKey = (e) => e.key === 'Escape' && setExpandedKey(null);
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [expandedKey]);

  useEffect(() => {
    if (!expandedKey || !isMobile) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prevOverflow; };
  }, [expandedKey, isMobile]);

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
    <section id="projects" ref={rootRef} className="section-shell py-20">
      <div style={{
        width: '100%', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={sectionLabelStyle}>03 · projects</div>
        <h2 style={sectionHeadingStyle}>Projects</h2>
        <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto' }}>
          {expandedKey && (
            <div
              onClick={() => setExpandedKey(null)}
              style={{
                position: 'fixed', inset: 0, zIndex: 50,
                background: isMobile ? 'oklch(10% 0.02 240 / 0.75)' : 'transparent',
                backdropFilter: isMobile ? 'blur(4px)' : 'none',
              }}
            />
          )}

          <button
            type="button"
            aria-label="Previous project"
            className="projects-slider-arrow"
            style={arrowButtonStyle('left')}
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Next project"
            className="projects-slider-arrow"
            style={arrowButtonStyle('right')}
            onClick={() => swiperRef.current?.slideNext()}
          >
            <ChevronRight size={22} />
          </button>

          <Swiper
            className="projects-swiper"
            modules={[Navigation, Pagination, A11y, Keyboard]}
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            loop
            keyboard={{ enabled: true, onlyInViewport: true }}
            pagination={{ clickable: true, el: '.projects-pagination-el' }}
            a11y={{ prevSlideMessage: 'Previous project', nextSlideMessage: 'Next project' }}
            slidesPerView={1}
            spaceBetween={16}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {projects.map((proj) => (
              <SwiperSlide key={proj.name} style={{ height: 'auto' }}>
                <ProjectCard
                  project={proj}
                  isExpanded={expandedKey === proj.name}
                  isDimmed={expandedKey !== null && expandedKey !== proj.name}
                  isMobile={isMobile}
                  onExpand={() => setExpandedKey(proj.name)}
                  onClose={() => setExpandedKey(null)}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="projects-pagination-el" style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 6 }} />
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
