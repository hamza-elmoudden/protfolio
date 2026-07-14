import { useState } from 'react';

const ProjectCard = ({ project }) => {
  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0, scale: 1 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    const rotAmp = 10;
    setTilt({ rotX: (offsetY / (rect.height / 2)) * -rotAmp, rotY: (offsetX / (rect.width / 2)) * rotAmp, scale: 1.03 });
  };
  const handleLeave = () => setTilt({ rotX: 0, rotY: 0, scale: 1 });

  return (
    <div style={{ perspective: 900 }}>
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          background: 'oklch(20% 0.008 240)', border: '1px solid oklch(32% 0.02 240)', borderRadius: 10,
          overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box',
          transformStyle: 'preserve-3d', transform: `rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) scale(${tilt.scale})`,
          transition: 'transform 0.15s ease-out, border-color 0.25s ease',
        }}
      >
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.name} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block', pointerEvents: 'none' }} />
        ) : (
          <div style={{
            width: '100%', height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, oklch(24% 0.02 195 / 0.5), oklch(24% 0.02 150 / 0.5))',
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 30, color: 'oklch(78% 0.15 195 / 0.6)',
          }}>{'</>'}</div>
        )}
        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14, flex: 1, pointerEvents: 'none' }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 20, fontWeight: 600, color: 'oklch(96% 0.005 240)' }}>{project.name}</div>
          <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 15, lineHeight: 1.65, color: 'oklch(72% 0.01 240)', flex: 1 }}>{project.desc}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(project.tech || []).map((t) => (
              <div key={t} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: 'oklch(80% 0.16 150)', border: '1px solid oklch(80% 0.16 150 / 0.35)', borderRadius: 4, padding: '4px 10px' }}>{t}</div>
            ))}
          </div>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" style={{
              pointerEvents: 'auto', alignSelf: 'flex-start', fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, fontWeight: 600,
              color: 'oklch(15% 0.006 240)', background: 'oklch(78% 0.15 195)', textDecoration: 'none', borderRadius: 6, padding: '10px 16px',
            }}>View Project →</a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
