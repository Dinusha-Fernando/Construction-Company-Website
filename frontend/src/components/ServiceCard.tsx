import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-primary/30 transition-all duration-300 group"
    >
      <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
        <Icon className="text-primary group-hover:text-white transition-colors duration-300" size={32} />
      </div>
      <h3 className="text-2xl font-bold mb-4 text-secondary-dark">{title}</h3>
      <p className="text-gray-500 leading-relaxed mb-6">
        {description}
      </p>
      <button className="text-primary font-bold flex items-center space-x-2 group-hover:translate-x-2 transition-transform">
        <span>Learn More</span>
        <span className="text-xl">&rarr;</span>
      </button>
    </motion.div>
  );
};

export default ServiceCard;
