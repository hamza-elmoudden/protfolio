import { useEffect, useRef, useState } from 'react';
import {client} from '../sanityClient'

const SkillsSection = () => {
  const [skills, SetSkill] = useState()
  
  useEffect(() => {
    client.fetch(`
      *[_type == "skills"]{
        _id,
        title,
        technologies
      }
    `)
    .then((data) => SetSkill(data))
    .catch(console.error)
  }, [])

  const skillBoxesRef = useRef([]);
  const [visibleBoxes, setVisibleBoxes] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = skillBoxesRef.current.indexOf(entry.target);
            setVisibleBoxes((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    skillBoxesRef.current.forEach((box) => {
      if (box) observer.observe(box);
    });

    return () => observer.disconnect();
  }, [skills]); // Added skills dependency

  const getAnimationClass = (index) => {
    const isVisible = visibleBoxes.includes(index);
    const directions = [
      'translate-y-20 opacity-0', 
      'translate-x-20 opacity-0',  
      '-translate-x-20 opacity-0', 
      '-translate-y-20 opacity-0', 
      '-translate-x-20 -translate-y-20 opacity-0' 
    ];
    
    return isVisible 
      ? 'translate-x-0 translate-y-0 opacity-100' 
      : directions[index % directions.length];
  };

  return (
    <section id="skills" className="relative py-24 px-4 z-20 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-12 text-center bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Skills & Technologies
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills?.map((skill, index) => (
            <div
              key={skill?._id}
              ref={el => skillBoxesRef.current[index] = el}
              className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-800 hover:border-indigo-500/50 transition-all duration-700 ease-out ${getAnimationClass(index)}`}
            >
              <h3 className="text-2xl font-bold mb-4 text-indigo-400">{skill?.title}</h3>
              <div className="flex flex-wrap gap-2">
                {skill?.technologies?.map((title, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-full text-sm text-indigo-300 hover:bg-indigo-500/30 transition-colors"
                  >
                    {title}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;