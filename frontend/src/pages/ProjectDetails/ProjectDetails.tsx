import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Ruler, Users, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectDetails = () => {
  const { id } = useParams();

  // In a real app, you'd fetch data based on the id
  const project = {
    title: "Skyline Towers",
    category: "Commercial",
    location: "Manhattan, New York",
    duration: "24 Months",
    size: "450,000 sq ft",
    client: "Global Real Estate Inc.",
    description: "A state-of-the-art commercial complex featuring energy-efficient systems, glass façades, and modern architectural aesthetics. This project was completed 2 months ahead of schedule and under budget.",
    images: [
      "/src/assets/service-commercial.png",
      "/src/assets/service-industrial.png",
      "/src/assets/hero.png"
    ]
  };

  return (
    <div className="pt-24 pb-24">
      <div className="container-custom py-12">
        <Link to="/projects" className="flex items-center space-x-2 text-primary font-bold mb-8 hover:-translate-x-2 transition-transform">
          <ArrowLeft size={20} />
          <span>Back to Projects</span>
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 md:space-y-8"
          >
            <span className="bg-primary/20 text-primary px-4 py-1 rounded-full text-xs sm:text-sm font-bold uppercase">{project.category}</span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-secondary-dark leading-tight">{project.title}</h1>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">{project.description}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 pt-8 px-2 md:px-0">
              {[
                { icon: MapPin, label: "Location", value: project.location },
                { icon: Calendar, label: "Duration", value: project.duration },
                { icon: Ruler, label: "Size", value: project.size },
                { icon: Users, label: "Client", value: project.client },
              ].map((item, i) => (
                <div key={i} className="flex flex-col">
                  <item.icon className="text-primary mb-2 sm:mb-3" size={24} />
                  <span className="text-gray-400 text-[10px] sm:text-xs uppercase font-bold tracking-widest">{item.label}</span>
                  <span className="text-secondary-dark font-bold text-base sm:text-lg">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative px-4 sm:px-0"
          >
            <img src={project.images[0]} className="rounded-[2rem] md:rounded-[2.5rem] shadow-2xl object-cover w-full aspect-[4/5] sm:aspect-square md:h-[500px]" alt={project.title} />
            <div className="absolute -bottom-4 md:-bottom-10 -right-4 md:-right-10 w-32 md:w-48 h-32 md:h-48 bg-primary rounded-[2rem] md:rounded-[2.5rem] -z-10"></div>
          </motion.div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-4 sm:px-0">
          <img src={project.images[1]} className="rounded-2xl md:rounded-3xl shadow-xl w-full aspect-video md:h-[400px] object-cover" alt="Gallery 1" />
          <img src={project.images[2]} className="rounded-2xl md:rounded-3xl shadow-xl w-full aspect-video md:h-[400px] object-cover" alt="Gallery 2" />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
