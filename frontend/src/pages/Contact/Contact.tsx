import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Thank you! Your message has been sent successfully.");
  };

  return (
    <div className="pt-24 pb-24">
      {/* Contact Hero */}
      <section className="bg-secondary-dark py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/src/assets/hero.png')] bg-cover bg-center"></div>
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-md text-white">Contact Us</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg drop-shadow-sm">
            Ready to bring your vision to life? Get in touch with our expert team today for a comprehensive consultation.
          </p>
        </div>
      </section>

      <section className="container-custom py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h4 className="text-primary font-bold uppercase tracking-widest mb-4 text-sm sm:text-base">Get In Touch</h4>
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary-dark mb-8">Let's Discuss Your Next Big Project</h2>
            <p className="text-gray-500 text-lg mb-12">
              Have a project in mind? Or just want to say hi? Reach out to us and our expert team will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              {[
                { icon: MapPin, title: "Our Office", detail: "123 Construction Way, NY 10001" },
                { icon: Phone, title: "Call Us", detail: "+1 (555) 123-4567" },
                { icon: Mail, title: "Email Us", detail: "info@constructco.com" },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-500">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 sm:p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-gray-100 mx-2 sm:mx-0"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-secondary mb-2">Full Name</label>
                  <input 
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-6 py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary focus:bg-white transition-all outline-none"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-secondary mb-2">Email Address</label>
                  <input 
                    {...register("email", { 
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                    })}
                    className="w-full px-6 py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary focus:bg-white transition-all outline-none"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Service Type</label>
                <select 
                  {...register("service")}
                  className="w-full px-6 py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary focus:bg-white transition-all outline-none appearance-none"
                >
                  <option value="residential">Residential Construction</option>
                  <option value="commercial">Commercial Construction</option>
                  <option value="renovation">Renovation</option>
                  <option value="design">Architecture/Design</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Message</label>
                <textarea 
                  {...register("message", { required: "Message is required" })}
                  rows={4}
                  className="w-full px-6 py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary focus:bg-white transition-all outline-none"
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <button 
                type="submit"
                className="btn btn-primary w-full py-5 rounded-xl shadow-xl shadow-primary/30 flex items-center justify-center space-x-2 text-lg"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
