import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hammer, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu and handle scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // On non-home pages, we always want the scrolled (solid) state
  const shouldBeSolid = isScrolled || !isHomePage;

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${shouldBeSolid ? 'bg-white shadow-md py-2' : 'bg-transparent py-4 text-white'}`}>
      <div className="container-custom flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 group z-50">
          <div className="bg-primary p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
            <Hammer className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-bold font-heading ${isOpen ? 'text-secondary-dark' : (shouldBeSolid ? 'text-secondary-dark' : 'text-white')}`}>
            CONSTRUCT<span className="text-primary">CO</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`font-semibold hover:text-primary transition-colors ${shouldBeSolid ? 'text-secondary' : 'text-white'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn btn-primary flex items-center space-x-2">
            <Phone size={18} />
            <span>Get Quote</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden z-50">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 transition-colors ${isOpen ? 'text-secondary-dark' : (shouldBeSolid ? 'text-secondary-dark' : 'text-white')}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 bg-white/95 backdrop-blur-xl z-40 md:hidden flex flex-col pt-24 overflow-y-auto"
          >
            <div className="flex flex-col px-8 space-y-8 pb-12">
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <motion.div key={link.name} variants={itemVariants}>
                    <Link
                      to={link.href}
                      className="text-sm font-bold text-secondary-dark hover:text-primary transition-colors tracking-wide uppercase"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={itemVariants} className="pt-8 border-t border-gray-200">
                <Link
                  to="/contact"
                  className="btn btn-primary w-full py-4 text-xl justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  Get a Free Quote
                </Link>
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col space-y-4 pt-4">
                <div className="flex items-center space-x-4 text-secondary">
                  <Phone size={20} className="text-primary" />
                  <span className="font-semibold">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-4 text-secondary">
                  <Mail size={20} className="text-primary" />
                  <span className="font-semibold">info@constructco.com</span>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex space-x-6 pt-4">
                <Facebook className="text-secondary hover:text-primary cursor-pointer transition-colors" />
                <Instagram className="text-secondary hover:text-primary cursor-pointer transition-colors" />
                <Linkedin className="text-secondary hover:text-primary cursor-pointer transition-colors" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
