import { Link } from 'react-router-dom';
import { Hammer, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary-dark text-white pt-16 pb-8">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Company Info */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <div className="bg-primary p-2 rounded-lg">
              <Hammer className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold font-heading">
              CONSTRUCT<span className="text-primary">CO</span>
            </span>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Building excellence since 2008. We provide top-tier construction and architectural services for residential and commercial projects.
          </p>
          <div className="flex space-x-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-6 border-l-4 border-primary pl-4">Quick Links</h3>
          <ul className="space-y-4 text-gray-400">
            {['Home', 'About Us', 'Services', 'Our Projects', 'Contact Us'].map((item) => (
              <li key={item}>
                <Link to="/" className="hover:text-primary hover:translate-x-2 transition-all inline-block italic">
                  &rsaquo; {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-bold mb-6 border-l-4 border-primary pl-4">Our Services</h3>
          <ul className="space-y-4 text-gray-400">
            {['Residential Construction', 'Commercial Projects', 'Interior Design', 'Project Management', 'Architecture Planning'].map((item) => (
              <li key={item}>
                <Link to="/" className="hover:text-primary hover:translate-x-2 transition-all inline-block italic">
                  &rsaquo; {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-6 border-l-4 border-primary pl-4">Contact Info</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start space-x-3">
              <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
              <span>123 Construction Way, Building District, NY 10001</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="text-primary flex-shrink-0" size={20} />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="text-primary flex-shrink-0" size={20} />
              <span>info@constructco.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container-custom pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} ConstructCo. All rights reserved. Designed for Excellence.</p>
      </div>
    </footer>
  );
};

export default Footer;
