import { useEffect, useRef, useState } from 'react';
import { client } from '../sanityClient';
import { SKILLS } from './portfolioContent';

const sectionLabelStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: '0.12em', color: 'oklch(55% 0.02 240)', marginBottom: 12, textTransform: 'uppercase' };
const sectionHeadingStyle = { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 5vw, 56px)', color: 'oklch(96% 0.005 240)', margin: '0 0 28px 0' };
const chipStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 15, color: 'oklch(88% 0.01 240)', background: 'oklch(22% 0.01 240)', border: '1px solid oklch(35% 0.02 240)', borderRadius: 6, padding: '10px 18px' };

const STAGGER_MS = 90;
const chipRevealStyle = (index, revealed) => ({
  opacity: revealed ? 1 : 0,
  transform: revealed ? 'translateY(0)' : 'translateY(24px)',
  transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
  transitionDelay: `${index * STAGGER_MS}ms`,
});

const SkillsSection = () => {
  const [visible, setVisible] = useState(false);
  const [skillGroups, setSkillGroups] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    client.fetch(`*[_type == "skills"]{_id,title,technologies}`)
      .then((d) => d && d.length && setSkillGroups(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={rootRef} className="section-shell">
      <div style={{
        width: '100%', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={sectionLabelStyle}>02 · skills</div>
        <h2 style={sectionHeadingStyle}>Skills</h2>
        {skillGroups && skillGroups.length ? (
          (() => {
            let chipIndex = -1;
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 900 }}>
                {skillGroups.map((group) => (
                  <div key={group._id}>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 15, color: 'oklch(80% 0.16 150)', marginBottom: 10 }}>{group.title}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      {(group.technologies || []).map((skill) => {
                        chipIndex += 1;
                        return <div key={skill} style={{ ...chipStyle, ...chipRevealStyle(chipIndex, visible) }}>{skill}</div>;
                      })}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, maxWidth: 900 }}>
            {SKILLS.map((skill, i) => (
              <div key={skill} style={{ ...chipStyle, ...chipRevealStyle(i, visible) }}>{skill}</div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
