import {  Code, Database, Server, Cpu } from 'lucide-react';
import ServiceCard from './ServiceCard'


const ServicesSection = () => {
  const services = [
    { icon: <Code className="w-8 h-8" />, title: 'Website Development', desc: 'Modern, responsive websites built with the latest technologies' },
    { icon: <Server className="w-8 h-8" />, title: 'Backend API Development', desc: 'Scalable RESTful and GraphQL APIs with robust architecture' },
    { icon: <Database className="w-8 h-8" />, title: 'Database Design', desc: 'Efficient database schemas optimized for performance' },
    { icon: <Cpu className="w-8 h-8" />, title: 'Full-Stack Applications', desc: 'End-to-end solutions from concept to deployment' }
  ];

  return (
    <section id="services" className="relative py-24 px-4 z-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-12 text-center bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Services I Offer
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {services.map((service, idx) => (
            <ServiceCard key={idx} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection