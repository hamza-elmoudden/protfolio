import ProjectCard from './ProjectCard'
import {client } from '../sanityClient'
import { useEffect, useState } from 'react';

const ProjectsSection = () => {
  const [prod,SetProd] = useState()

  useEffect(()=>{
    client.fetch(`
      *[_type == "projects"]
      `)
      .then((data)=> SetProd(data))
      .catch(console.error)
  },[]) 


  return (
    <section id="projects" className="relative py-24 px-4 z-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-12 text-center bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:justify-start justify-center">

          {prod?.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}

        </div>
      </div>
    </section>
  );
};


export default ProjectsSection