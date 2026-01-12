


const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-24 px-4 z-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold mb-12 text-center bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Experience & Journey
        </h2>
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray-800">
          <div className="space-y-8">
            <div className="border-l-4 border-indigo-500 pl-6">
              <h3 className="text-2xl font-bold text-indigo-300 mb-2">Full-Stack Developer</h3>
              <p className="text-gray-400 mb-4">Freelance · 2021 - Present</p>
              <p className="text-gray-300 leading-relaxed">
                Developed and delivered multiple full-stack applications for clients across various industries. 
                Specialized in building scalable backend systems, RESTful APIs, and modern frontend interfaces. 
                Successfully completed projects including booking platforms, e-commerce solutions, and real-time applications.
              </p>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-2xl font-bold text-purple-300 mb-2">Problem Solver & Innovator</h3>
              <p className="text-gray-300 leading-relaxed">
                My approach to development is centered around understanding the core problem and crafting elegant solutions. 
                I thrive on challenges that push me to learn new technologies and methodologies. Whether it's optimizing 
                database queries, implementing microservices architecture, or creating immersive 3D web experiences, 
                I bring dedication and creativity to every project.
              </p>
            </div>

            <div className="border-l-4 border-pink-500 pl-6">
              <h3 className="text-2xl font-bold text-pink-300 mb-2">Continuous Learner</h3>
              <p className="text-gray-300 leading-relaxed">
                Technology evolves rapidly, and I'm committed to staying at the forefront. I regularly explore new frameworks, 
                contribute to open-source projects, and share knowledge with the developer community. My learning journey 
                includes mastering Go for high-performance backends, diving deep into React ecosystem, and experimenting 
                with cutting-edge web technologies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default ExperienceSection