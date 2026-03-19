import { motion } from 'framer-motion';
import { Building2, HardHat, Ruler, PaintBucket, Hammer, Wrench } from 'lucide-react';
import ServiceCard from '../../components/ServiceCard';

const Services = () => {
  const allServices = [
    { icon: Building2, title: "Commercial Projects", description: "Design and construction of offices, retail spaces, and industrial hubs with cutting-edge tech." },
    { icon: HardHat, title: "Residential Building", description: "Bespoke home construction, from luxury villas to modern apartment complexes." },
    { icon: Ruler, title: "Architecture & Planning", description: "Master planning and architectural blueprints that combine beauty with blueprints." },
    { icon: PaintBucket, title: "Interior Solutions", description: "Premium interior finishing, cabinetry, and space optimization for modern living." },
    { icon: Hammer, title: "Renovations", description: "Breath new life into old structures with our comprehensive restoration services." },
    { icon: Wrench, title: "Project Management", description: "End-to-end supervision ensuring your project is on time, budget, and specification." },
  ];

  return (
    <div className="pt-24 pb-24">
      {/* Header */}
      <section className="bg-secondary-dark py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/src/assets/service-industrial.png')] bg-cover bg-center"></div>
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-md text-white">Our Services</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg drop-shadow-sm">
            We offer a wide range of professional construction services to meet all your building needs, from concept to completion.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </section>

      {/* Specialty Section */}
      <section className="py-24 bg-primary/10">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <img 
            src="/src/assets/service-commercial.png" 
            className="rounded-3xl shadow-2xl" 
            alt="Safety standards" 
           />
           <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Uncompromising Safety & Quality</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We adhere to the highest international safety standards. Every project is strictly monitored to ensure that we never compromise on the quality of work or the safety of our personnel.
              </p>
              <ul className="space-y-4">
                {["ISO 9001:2015 Certified", "Zero Accident Policy", "Eco-Friendly Materials", "24/7 Site Monitoring"].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 font-bold text-secondary">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
