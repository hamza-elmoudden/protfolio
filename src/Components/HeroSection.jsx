import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const GradientText = ({ children, colors, animationSpeed, className }) => {
  const gradientStyle = {
    background: `linear-gradient(90deg, ${colors.join(', ')})`,
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    animation: `gradientShift ${animationSpeed}s ease infinite`
  };

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
      <span style={gradientStyle} className={className}>
        {children}
      </span>
    </>
  );
};

const HeroSection = ({ scrollToSection }) => {
  const canvasRef = useRef(null);
  const nameRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const shapes = [];
    const shapeCount = 15;

    for (let i = 0; i < shapeCount; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 60 + 30,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type: Math.random() > 0.5 ? 'cube' : 'circle',
        color: i % 3 === 0 ? '#6366f1' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
        opacity: Math.random() * 0.3 + 0.1
      });
    }

    const drawCube = (x, y, size, rotation, color, opacity) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.strokeStyle = color;
      ctx.globalAlpha = opacity;
      ctx.lineWidth = 2;

      ctx.strokeRect(-size / 2, -size / 2, size, size);
      
      const offset = size * 0.3;
      ctx.beginPath();
      ctx.moveTo(-size / 2, -size / 2);
      ctx.lineTo(-size / 2 + offset, -size / 2 - offset);
      ctx.moveTo(size / 2, -size / 2);
      ctx.lineTo(size / 2 + offset, -size / 2 - offset);
      ctx.moveTo(size / 2, size / 2);
      ctx.lineTo(size / 2 + offset, size / 2 - offset);
      ctx.stroke();
      
      ctx.strokeRect(-size / 2 + offset, -size / 2 - offset, size, size);
      
      ctx.restore();
    };

    const drawCircle = (x, y, size, color, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(x, y, size / 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      shapes.forEach(shape => {
        shape.x += shape.speedX;
        shape.y += shape.speedY;
        shape.rotation += shape.rotationSpeed;

        if (shape.x < -100) shape.x = canvas.width + 100;
        if (shape.x > canvas.width + 100) shape.x = -100;
        if (shape.y < -100) shape.y = canvas.height + 100;
        if (shape.y > canvas.height + 100) shape.y = -100;

        const floatY = Math.sin(time + shape.x * 0.01) * 2;

        if (shape.type === 'cube') {
          drawCube(shape.x, shape.y + floatY, shape.size, shape.rotation, shape.color, shape.opacity);
        } else {
          drawCircle(shape.x, shape.y + floatY, shape.size, shape.color, shape.opacity);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    if (nameRef.current) observer.observe(nameRef.current);
    if (titleRef.current) observer.observe(titleRef.current);
    if (descRef.current) observer.observe(descRef.current);
    if (buttonsRef.current) observer.observe(buttonsRef.current);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setCanvasSize);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-16 overflow-hidden ">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.6 }}
      />
      
      <div className="max-w-4xl mx-auto text-center z-20">
        <div className="mb-8">
          <h1
            ref={nameRef}
            className="text-6xl sm:text-8xl font-bold mb-4 transition-all duration-1000 ease-out"
            style={{
              opacity: 0,
              transform: 'translateY(30px)',
              background: 'linear-gradient(to right, #818cf8, #a78bfa, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              transitionDelay: '0.2s'
            }}
          >
            Hamza
          </h1>
          
          <h2
            ref={titleRef}
            className="text-2xl sm:text-4xl text-gray-300 mb-6 transition-all duration-1000 ease-out"
            style={{
              opacity: 0,
              transform: 'translateY(30px)',
              transitionDelay: '0.4s'
            }}
          >
            <GradientText
              colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
              animationSpeed={3}
              className="custom-class"
            >
              Full-Stack Developer
            </GradientText>
          </h2>
          
          <div
            ref={descRef}
            className="transition-all duration-1000 ease-out"
            style={{
              opacity: 0,
              transform: 'translateY(30px)',
              transitionDelay: '0.6s'
            }}
          >
            <p className="text-xl text-indigo-300 mb-4">Go · Node.js · React · NestJS</p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Crafting elegant solutions to complex problems. Passionate about building scalable applications
              that make a difference. From backend architecture to beautiful frontend, I bring ideas to life.
            </p>
          </div>
        </div>
        
        <div
          ref={buttonsRef}
          className="flex flex-wrap gap-4 justify-center transition-all duration-1000 ease-out"
          style={{
            opacity: 0,
            transform: 'translateY(30px)',
            transitionDelay: '0.8s'
          }}
        >
          <button
            onClick={() => scrollToSection?.('projects')}
            className="px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all transform hover:scale-105 hover:-translate-y-1"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollToSection?.('contact')}
            className="px-8 py-4 border-2 border-indigo-500 rounded-full font-semibold hover:bg-indigo-500/10 transition-all transform hover:scale-105 hover:-translate-y-1"
          >
            Hire Me
          </button>
        </div>
        
        <div className="mt-16 animate-bounce">
          <ChevronDown className="w-8 h-8 mx-auto text-indigo-400" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;