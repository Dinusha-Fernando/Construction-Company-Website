import { motion } from 'framer-motion';
import { ShieldCheck, Target, Clock, Award } from 'lucide-react';

const timeline = [
  { year: "2008", title: "The Beginning", desc: "Started as a small residential renovation firm in New York." },
  { year: "2012", title: "Industrial Expansion", desc: "Successfully completed our first multi-unit residential complex." },
  { year: "2015", title: "Commercial Leader", desc: "Ventured into skyscraper construction and large-scale commercial hubs." },
  { year: "2020", title: "Sustainable Future", desc: "Adopted 100% eco-friendly materials and green building practices." },
  { year: "2024", title: "Global Reach", desc: "Opened international offices and recognized as Industry Excellence winner." },
];

const About = () => {
  const values = [
    { icon: ShieldCheck, title: "Quality Assurance", desc: "We use premium materials and follow strict quality control protocols." },
    { icon: Target, title: "Mission & Vision", desc: "To be the most trusted construction partner through innovation and integrity." },
    { icon: Clock, title: "Timely Delivery", desc: "We respect your time and ensure project completion as per the schedule." },
    { icon: Award, title: "Certified Excellence", desc: "Licensed and certified by international construction standards." },
  ];

  return (
    <div className="pt-24 pb-24">
      {/* About Hero */}
      <section className="bg-secondary-dark py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/src/assets/about.png')] bg-cover bg-center"></div>
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-md text-white">About Our Company</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg drop-shadow-sm">
            A legacy of building excellence, innovation, and trust since 2008.
          </p>
        </div>
      </section>

      <section className="container-custom py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h4 className="text-primary font-bold uppercase tracking-widest mb-4 text-sm sm:text-base">Our Journey</h4>
          <h2 className="text-3xl md:text-6xl font-extrabold text-secondary-dark mb-12 leading-tight">
            Over A Decade Of <br className="hidden md:block" /> Engineering Excellence
          </h2>
          
          <div className="relative border-l-2 border-gray-100 ml-4 space-y-12 pb-8">
            {timeline.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-10"
              >
                <div className="absolute -left-[11px] top-0 w-5 h-5 bg-white border-4 border-primary rounded-full z-10"></div>
                <div className="text-primary font-extrabold text-xl mb-1 italic">{item.year}</div>
                <h4 className="text-xl font-bold text-secondary-dark mb-2">{item.title}</h4>
                <p className="text-gray-500 leading-relaxed max-w-md">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6 relative">
          <img src="/src/assets/hero.png" className="rounded-3xl shadow-xl mt-12" alt="Construction" />
          <img src="/src/assets/about.png" className="rounded-3xl shadow-xl -mt-12" alt="Planning" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-2xl text-center">
            <p className="text-primary text-4xl font-extrabold italic">15+</p>
            <p className="text-gray-500 font-bold uppercase text-xs">Years of Success</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h4 className="text-primary font-bold tracking-widest uppercase mb-4 text-sm sm:text-base">Our Values</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-dark">What Drives Us Forward</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-primary"
                >
                  <Icon className="text-primary mb-6" size={40} />
                  <h3 className="text-xl font-bold mb-4">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
