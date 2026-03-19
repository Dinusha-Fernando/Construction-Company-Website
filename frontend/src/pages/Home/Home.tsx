import { motion } from 'framer-motion';
import { ArrowRight, Play, HardHat, Building2, PaintBucket, Ruler, Users, Trophy } from 'lucide-react';
import AnimatedStatistics from '../../components/AnimatedStatistics';
import ServiceCard from '../../components/ServiceCard';
import ProjectCard from '../../components/ProjectCard';
import TestimonialCard from '../../components/TestimonialCard';
import BeforeAfterSlider from '../../components/BeforeAfterSlider';

const services = [
  { icon: Building2, title: "Commercial Construction", description: "Delivering state-of-the-art commercial buildings tailored to your business needs." },
  { icon: HardHat, title: "Residential Building", description: "Creating dream homes with precision, quality materials, and expert craftsmanship." },
  { icon: Ruler, title: "Architecture Planning", description: "Innovative architectural designs that blend functionality with modern aesthetics." },
  { icon: PaintBucket, title: "Interior Design", description: "Transforming spaces with bespoke interior solutions that reflect your personality." },
];

const projects = [
  { image: "/src/assets/service-commercial.png", title: "Luxury Sky Plaza", location: "New York, USA", category: "Commercial" },
  { image: "/src/assets/service-residential.png", title: "Emerald Villa", location: "California, USA", category: "Residential" },
  { image: "/src/assets/service-industrial.png", title: "Tech Hub District", location: "London, UK", category: "Industrial" },
];

const testimonials = [
  { name: "John Smith", role: "CEO, Tech Corp", content: "ConstructCo delivered our headquarters on time and exceeded our expectations in every way.", image: "https://i.pravatar.cc/150?u=john", rating: 5 },
  { name: "Sarah Williams", role: "Homeowner", content: "Building our dream home was a breeze with their professional team and clear communication.", image: "https://i.pravatar.cc/150?u=sarah", rating: 5 },
];

const Home = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/src/assets/hero.png')] bg-cover bg-center">
          <div className="absolute inset-0 bg-secondary/70"></div>
        </div>

        <div className="container-custom relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h4 className="text-primary font-bold tracking-widest uppercase mb-4 drop-shadow-sm text-sm sm:text-base">Building The Future</h4>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg text-white">
              Crafting Excellence In Every <span className="text-primary">Structure.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed drop-shadow-md">
              We provide end-to-end construction solutions that combine innovation, sustainability, and superior craftsmanship to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 items-start sm:items-center">
              <button className="btn btn-primary py-4 px-8 text-lg w-full sm:w-auto">
                View Our Projects
                <ArrowRight size={20} className="ml-2" />
              </button>
              <button className="flex items-center space-x-4 group text-white pl-2 sm:pl-0 relative cursor-pointer">
                <div className="relative">
                  {/* Pulsing Outer Ring */}
                  <motion.div
                    animate={{
                      scale: [1, 1.4, 1],
                      opacity: [0.4, 0, 0.4],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-primary/40 rounded-full"
                  />
                  
                  {/* Play Button Icon Container */}
                  <div className="relative bg-white/10 backdrop-blur-md p-4 rounded-full group-hover:bg-primary transition-all duration-500 border border-white/20 shadow-xl group-hover:shadow-primary/50 group-hover:scale-110 flex items-center justify-center">
                    <Play className="fill-white" size={20} />
                  </div>
                </div>

                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] h-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    Presentation
                  </span>
                  <span className="font-bold text-lg relative overflow-hidden pb-1">
                    Watch Film
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
                  </span>
                </div>
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute bottom-12 right-12 hidden lg:block bg-white p-8 rounded-2xl shadow-2xl border-l-8 border-primary max-w-xs"
        >
          <p className="text-secondary font-bold text-4xl mb-2">15+</p>
          <p className="text-gray-500 font-semibold mb-4 uppercase tracking-tighter">Years of Industry Leadership</p>
          <p className="text-gray-400 text-sm">Delivering quality projects across the globe with unmatched precision.</p>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 md:py-20 -mt-8 md:-mt-16 relative z-20">
        <div className="container-custom">
          <AnimatedStatistics />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 space-y-6 md:space-y-0 text-left">
            <div className="max-w-xl">
              <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Our expertise</h4>
              <h2 className="text-3xl md:text-5xl font-bold text-secondary-dark">Comprehensive Construction Services</h2>
            </div>
            <button className="btn btn-outline w-full md:w-auto">Explore All Services</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-secondary-dark text-white overflow-hidden">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="/src/assets/about.png" 
              alt="Construction worker" 
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-primary/30 -rotate-3 rounded-3xl -z-10"></div>
          </motion.div>
          
          <div className="space-y-8">
            <h4 className="text-primary font-bold uppercase tracking-widest">Why constructco</h4>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">We Build Structures That Last For Generations</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              With over 15 years of experience, we've mastered the art of construction. We don't just build walls; we build dreams, businesses, and communities.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/20 p-3 rounded-lg"><Trophy className="text-primary" /></div>
                <div>
                  <h4 className="font-bold mb-1">Award Winning</h4>
                  <p className="text-sm text-gray-500">Recognized for excellence in architectural design and safety.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary/20 p-3 rounded-lg"><Users className="text-primary" /></div>
                <div>
                  <h4 className="font-bold mb-1">Expert Team</h4>
                  <p className="text-sm text-gray-500">Our professionals are certified and bring years of expertise.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Transformation</h4>
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary-dark mb-8">Seeing Is Believing</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We take pride in our ability to transform outdated or empty spaces into modern, functional, and beautiful environments. Slide to see our work in action.
            </p>
            <div className="flex space-x-8">
              <div>
                <p className="text-3xl font-extrabold text-primary">120</p>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Renovations</p>
              </div>
              <div className="border-l border-gray-200 pl-8">
                <p className="text-3xl font-extrabold text-primary">100%</p>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Client Satisfaction</p>
              </div>
            </div>
          </div>
          <BeforeAfterSlider 
            beforeImage="/src/assets/before-reno.png" 
            afterImage="/src/assets/service-residential.png" 
          />
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Our Portfolio</h4>
            <h2 className="text-3xl md:text-5xl font-bold text-secondary-dark mb-4">Featured Projects</h2>
            <div className="w-20 h-1.5 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="btn btn-secondary">View Complete Portfolio</button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="container-custom">
          <div className="text-center mb-16">
            <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Testimonials</h4>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-dark mb-4">What Our Clients Say</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl shadow-primary/40">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/5 rounded-full -ml-20 -mb-20"></div>
            
            <h2 className="text-3xl md:text-6xl font-extrabold mb-8 relative z-10 drop-shadow-md">Ready To Start Your <br /> Next Large Project?</h2>
            <p className="text-xl mb-12 text-white/80 max-w-2xl mx-auto relative z-10">
              Contact us today for a free consultation and quote. Let's build something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
              <button className="bg-white text-primary font-bold py-4 px-10 rounded-xl hover:bg-gray-100 transition-colors shadow-xl transform hover:scale-105 active:scale-95">Get a Quote</button>
              <button className="bg-secondary-dark text-white font-bold py-4 px-10 rounded-xl hover:bg-secondary transition-colors shadow-xl transform hover:scale-105 active:scale-95">Contact Us</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
