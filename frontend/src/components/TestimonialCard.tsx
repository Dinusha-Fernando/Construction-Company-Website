import React from 'react';
import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, content, image, rating }) => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg relative border border-gray-100">
      <div className="absolute -top-6 left-8 bg-primary p-4 rounded-2xl shadow-lg">
        <Quote className="text-white fill-white" size={24} />
      </div>
      
      <div className="flex mb-4 mt-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={18} 
            className={`${i < rating ? 'text-primary fill-primary' : 'text-gray-300'}`} 
          />
        ))}
      </div>
      
      <p className="text-gray-600 italic leading-relaxed mb-8">
        "{content}"
      </p>
      
      <div className="flex items-center space-x-4">
        <img src={image} alt={name} className="w-14 h-14 rounded-full object-cover border-2 border-primary/20" />
        <div>
          <h4 className="font-bold text-secondary-dark">{name}</h4>
          <p className="text-sm text-gray-500 uppercase tracking-tighter">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
