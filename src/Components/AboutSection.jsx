import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrambledText from '../Effect/ScrambledText'

gsap.registerPlugin(ScrollTrigger)

const AboutSection = () => {
  const boxRef = useRef(null)

  useEffect(() => {
    const box = boxRef.current

    if (box) {
      gsap.set(box, { opacity: 0 })

      gsap.to(box, {
        opacity: 1,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: box,
          start: 'top 80%', 
          end: 'top 30%',   
          scrub: 1,         
          toggleActions: 'play none none reverse'
        }
      })
    }

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section id="about" className="relative py-8 px-4 z-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold mb-12 text-center bg-linear-to-r from-indigo-100 to-purple-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div 
          ref={boxRef}
          className="bg-gray-900/50 backdrop-blur-sm rounded-3xl p-2 shadow-2xl border border-gray-800"
        >
          <ScrambledText
            className="scrambled-text-demo"
            radius={50}
            duration={1.2}
            speed={0.5}
            scrambleChars=".:"
          >
            <p className="text-lg text-gray-300 mb-2 leading-relaxed">
              I'm a passionate full-stack developer with expertise in modern web technologies. My journey in programming
              has been driven by curiosity and a desire to create impactful solutions. I specialize in building scalable
              backend systems with <span className="text-indigo-400 font-semibold">Python</span> and <span className="text-indigo-400 font-semibold">Node.js</span>,
              while crafting beautiful, responsive frontend with <span className="text-purple-400 font-semibold">React</span> and <span className="text-purple-400 font-semibold">Next.js</span>.
            </p>
            <p className="text-lg text-gray-300 mb-2 leading-relaxed">
              Throughout my career, I've developed diverse projects ranging from booking systems and e-commerce platforms
              to real-time chat applications. I'm experienced in <span className="text-indigo-400 font-semibold">NestJS</span> for
              enterprise-grade applications, and I love exploring creative frontiers with <span className="text-purple-400 font-semibold">Three.js</span> and
              3D web experiences.
            </p>
             <p className="text-lg text-gray-300 leading-relaxed">
              Beyond coding, I'm committed to continuous learning, staying updated with the latest technologies, and contributing
              to the developer community. I believe in writing clean, maintainable code and building products that users love.
            </p>
          </ScrambledText>        
        </div>
      </div>
    </section>
  )
}

export default AboutSection