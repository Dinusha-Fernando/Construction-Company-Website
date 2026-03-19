import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';

interface ProjectCardProps {
  image: string;
  title: string;
  location: string;
  category: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ image, title, location, category }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl shadow-xl aspect-[4/5]"
    >
      {/* Background Image */}
      <img 
        src={image} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
      
      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
        <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">
          {category}
        </span>
        <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-sm">{title}</h3>
        <div className="flex items-center text-gray-300 text-sm mb-6 drop-shadow-sm">
          <MapPin size={16} className="mr-2 text-primary" />
          {location}
        </div>
        
        <button className="bg-white text-secondary-dark p-4 rounded-full w-fit opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl">
          <ExternalLink size={20} />
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
