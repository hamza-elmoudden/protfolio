import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const GradientText = ({ children, colors, animationSpeed, className }) => {
  const gradientStyle = {
    background: `linear-gradient(90deg, ${colors.join(', ')})`,
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    animation: `gradientShift ${animationSpeed}s ease infinite`,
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
  const nameRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );

    [nameRef, titleRef, descRef, buttonsRef].forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <section
      id="home"
      className="relative flex items-center justify-center py-24 px-4 z-20 min-h-screen">

      <div className="mx-auto text-center z-20">
        <h1
          ref={nameRef}
          className="text-6xl sm:text-8xl font-bold mb-4 transition-all duration-1000"
          style={{
            opacity: 0,
            transform: 'translateY(30px)',
            background: 'linear-gradient(to right, #818cf8, #a78bfa, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            transitionDelay: '0.2s',
          }}
        >
          Hamza
        </h1>

        <h2
          ref={titleRef}
          className="text-2xl md:text-5xl font-bold text-gray-300 mb-6 transition-all duration-1000"
          style={{ opacity: 0, transform: 'translateY(30px)', transitionDelay: '0.4s' }}
        >
          <GradientText
            colors={['#40ffaa', '#4079ff', '#40ffaa']}
            animationSpeed={3}
          >
            Full-Stack Developer
          </GradientText>
        </h2>

        <div
          ref={descRef}
          className="transition-all duration-1000 text-black"
          style={{ opacity: 0, transform: 'translateY(30px)', transitionDelay: '0.6s' }}
        >
          <p className="text-xl text-indigo-300 mb-4">
            Python · Node.js · React · NestJS
          </p>
          <p className="text-lg text-white max-w-3xl mx-auto mb-8 font-mono">
            Crafting elegant solutions to complex problems. Passionate about scalable
            systems and beautiful UI.
          </p>
        </div>

        <div
          ref={buttonsRef}
          className="flex flex-wrap gap-4 justify-center transition-all duration-1000"
          style={{ opacity: 0, transform: 'translateY(30px)', transitionDelay: '0.8s' }}
        >
          <button
            onClick={() => scrollToSection?.('projects')}
            className="px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-500 rounded-full font-semibold hover:scale-105 transition cursor-pointer"
          >
            View Projects
          </button>

          <button
            onClick={() => scrollToSection?.('contact')}
            className="px-8 py-4 border-2 border-indigo-500 rounded-full font-semibold hover:bg-blue-500 transition cursor-pointer"
          >
            Hire Me
          </button>
        </div>

        <div className="mt-16 animate-bounce">
          <ChevronDown className="w-8 h-8 mx-auto text-indigo-400" />
        </div>
      </div>
      
    </section>
  </>
  );
};

export default HeroSection;
