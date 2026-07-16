import { useState } from 'react';
import { X } from 'lucide-react';

const ProjectCard = ({ project, isExpanded = false, isDimmed = false, isMobile = false, onExpand, onClose }) => {
  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0, scale: 1 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    if (isExpanded || isDimmed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    const rotAmp = 10;
    setTilt({ rotX: (offsetY / (rect.height / 2)) * -rotAmp, rotY: (offsetX / (rect.width / 2)) * rotAmp, scale: 1.03 });
  };
  const handleEnter = () => !isExpanded && !isDimmed && setHovered(true);
  const handleLeave = () => {
    setTilt({ rotX: 0, rotY: 0, scale: 1 });
    setHovered(false);
  };

  const handleCardClick = () => {
    if (isExpanded || isDimmed) return;
    onExpand?.();
  };
  const handleBackClick = (e) => {
    e.stopPropagation();
    onClose?.();
  };
  const handleLinkClick = (e) => e.stopPropagation();

  const wrapperStyle = isExpanded
    ? isMobile
      ? { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '92vw', maxWidth: 440, maxHeight: '85vh', overflowY: 'auto', zIndex: 70, perspective: 900 }
      : { position: 'relative', zIndex: 60, perspective: 900 }
    : { position: 'relative', zIndex: isDimmed ? 0 : 1, perspective: 900 };

  const cardTransform = isExpanded
    ? (isMobile ? 'none' : 'scale(1.08)')
    : isDimmed
      ? 'scale(0.94)'
      : `rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) scale(${tilt.scale})`;

  return (
    <div style={wrapperStyle}>
      <div
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={handleCardClick}
        style={{
          background: 'oklch(20% 0.008 240)',
          border: `1px solid ${isExpanded ? 'oklch(78% 0.15 195 / 0.5)' : 'oklch(32% 0.02 240)'}`,
          borderRadius: 10,
          overflow: 'hidden', display: 'flex', flexDirection: 'column', height: isExpanded ? 'auto' : '100%', boxSizing: 'border-box',
          transformStyle: 'preserve-3d', transform: cardTransform,
          opacity: isDimmed ? 0.35 : 1,
          filter: isDimmed ? 'blur(2px)' : 'none',
          pointerEvents: isDimmed ? 'none' : 'auto',
          cursor: isExpanded ? 'default' : 'pointer',
          boxShadow: isExpanded ? '0 24px 60px oklch(0% 0 0 / 0.5)' : 'none',
          transition: 'transform 0.35s ease, opacity 0.3s ease, filter 0.3s ease, border-color 0.25s ease, box-shadow 0.3s ease',
        }}
      >
        {hovered && !isExpanded && !isDimmed && (
          <div style={{
            position: 'absolute', top: 12, right: 12, zIndex: 5,
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'oklch(15% 0.006 240 / 0.75)', border: '1px solid oklch(78% 0.15 195 / 0.4)', borderRadius: 6,
            color: 'oklch(78% 0.15 195)', fontFamily: "'IBM Plex Mono', monospace", fontSize: 12,
            padding: '5px 10px', pointerEvents: 'none',
            opacity: hovered ? 1 : 0, transition: 'opacity 0.2s ease',
          }}>
            Click ↗
          </div>
        )}
        {isExpanded && (
          <button
            onClick={handleBackClick}
            aria-label="Close expanded project"
            style={{
              position: 'absolute', top: 12, right: 12, zIndex: 5,
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'oklch(15% 0.006 240 / 0.8)', border: '1px solid oklch(40% 0.02 240)', borderRadius: 6,
              color: 'oklch(90% 0.01 240)', fontFamily: "'IBM Plex Mono', monospace", fontSize: 12,
              padding: '6px 10px', cursor: 'pointer',
            }}
          >
            <X size={14} /> Back
          </button>
        )}
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.name} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block', pointerEvents: 'none', flexShrink: 0 }} />
        ) : (
          <div style={{
            width: '100%', height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            background: 'linear-gradient(135deg, oklch(24% 0.02 195 / 0.5), oklch(24% 0.02 150 / 0.5))',
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 30, color: 'oklch(78% 0.15 195 / 0.6)',
          }}>{'</>'}</div>
        )}
        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14, flex: 1, pointerEvents: 'none' }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 20, fontWeight: 600, color: 'oklch(96% 0.005 240)' }}>{project.name}</div>
          <div style={{
            fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 15, lineHeight: 1.65, color: 'oklch(72% 0.01 240)', flex: 1,
            ...(isExpanded ? {} : { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 4, overflow: 'hidden' }),
          }}>{project.desc}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(project.tech || []).map((t) => (
              <div key={t} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: 'oklch(80% 0.16 150)', border: '1px solid oklch(80% 0.16 150 / 0.35)', borderRadius: 4, padding: '4px 10px' }}>{t}</div>
            ))}
          </div>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" onClick={handleLinkClick} style={{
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
