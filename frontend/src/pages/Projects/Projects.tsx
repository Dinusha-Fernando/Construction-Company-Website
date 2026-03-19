import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../../components/ProjectCard';

const categories = ["All", "Residential", "Commercial", "Industrial", "Renovation"];

const projectsData = [
  { id: 1, image: "/src/assets/service-commercial.png", title: "Skyline Towers", location: "NYC", category: "Commercial" },
  { id: 2, image: "/src/assets/service-residential.png", title: "Modern Haven", location: "CA", category: "Residential" },
  { id: 3, image: "/src/assets/service-industrial.png", title: "Iron Works Factory", location: "London", category: "Industrial" },
  { id: 4, image: "/src/assets/before-reno.png", title: "Vintage Restoration", location: "Paris", category: "Renovation" },
  { id: 5, image: "/src/assets/hero.png", title: "Glass Emporium", location: "Tokyo", category: "Commercial" },
  { id: 6, image: "/src/assets/about.png", title: "Coastal Estates", location: "Miami", category: "Residential" },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projectsData 
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24 pb-24">
      <section className="bg-secondary-dark py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/src/assets/hero.png')] bg-cover bg-center"></div>
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-md text-white">Our Portfolio</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg drop-shadow-sm px-4">
            Explore our diverse range of projects. Each structure is a testament to our commitment to quality and innovation.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16 px-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-8 py-2 sm:py-3 rounded-full font-bold text-sm sm:text-base transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <ProjectCard {...project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
