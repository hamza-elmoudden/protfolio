import { Code, ExternalLink } from 'lucide-react';
import { useRef, useState } from 'react';
import { urlFor } from '../sanityClient'


const ProjectCard = ({
  project,
  containerHeight = '400px',
  containerWidth = '350px',
  scaleOnHover = 1.05,
  rotateAmplitude = 12,
  showMobileWarning = false,
  showTooltip = true

}) => {
  const ref = useRef(null);
  const [transform, setTransform] = useState('');
  const [scale, setScale] = useState(1);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipRotate, setTooltipRotate] = useState(0);
  const lastY = useRef(0);

  function handleMouse(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
    const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude;

    setTransform(`rotateX(${rotationX}deg) rotateY(${rotationY}deg) scale(${scale})`);
    setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

    const velocityY = offsetY - lastY.current;
    setTooltipRotate(-velocityY * 0.6);
    lastY.current = offsetY;
  }

  function handleMouseEnter() {
    setScale(scaleOnHover);
    setTooltipVisible(true);
  }

  function handleMouseLeave() {
    setTooltipVisible(false);
    setScale(1);
    setTransform('rotateX(0deg) rotateY(0deg) scale(1)');
    setTooltipRotate(0);
  }

  return (
    <figure
      ref={ref}
      className="relative w-full h-full flex flex-col items-center justify-center"
      style={{
        height: containerHeight,
        width: containerWidth,
        perspective: '800px'
      }}
      onMouseMove={handleMouse}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showMobileWarning && (
        <div className="absolute top-4 text-center text-sm block sm:hidden text-gray-400">
          This effect is not optimized for mobile. Check on desktop.
        </div>
      )}

      <div
        className="relative w-full h-full"
        style={{
          transform,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-gray-800 hover:border-indigo-500/50 transition-all">
          <div className="h-48 w-full bg-linear-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center rounded-lg overflow-hidden">
            {project?.image ? (
              <img
                src={urlFor(project.image).width(600).url()}
                alt="Hero"
                className="object-cover w-full h-full"
              />
            ) : (
              <Code className="w-16 h-16 text-indigo-400" />
            )}
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold mb-2 text-indigo-300">{project.Title}</h3>
            <p className="text-gray-400 mb-4 text-sm line-clamp-1">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech, index) => (
                <span key={index} className="px-2 py-1 bg-purple-500/20 rounded text-xs text-purple-300">
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View Project <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {showTooltip && (
        <figcaption
          className="pointer-events-none absolute left-0 top-0 rounded bg-white px-2 py-1 text-xs text-gray-800 z-10 hidden sm:block"
          style={{
            transform: `translate(${tooltipPos.x}px, ${tooltipPos.y}px) rotate(${tooltipRotate}deg)`,
            opacity: tooltipVisible ? 1 : 0,
            transition: 'opacity 0.2s ease-out, transform 0.05s ease-out'
          }}
        >
          {project.Title}
        </figcaption>
      )}
    </figure>
  );
}

export default ProjectCard