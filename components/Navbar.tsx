import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Process', path: '/process' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-dark' : 'text-dark lg:text-dark'}`}>
              KEDIA INTERIORS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide hover:text-primary transition-colors ${
                  location.pathname === link.path ? 'text-primary' : 'text-dark'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
             <a href="tel:09899831338" className="flex items-center text-dark hover:text-primary font-medium">
               <Phone size={18} className="mr-2" />
               <span className="hidden xl:inline">098998 31338</span>
             </a>
             <Link to="/contact">
               <Button variant="primary" className="shadow-none rounded-none">
                 <Calendar size={16} className="mr-2" />
                 Book Consultation
               </Button>
             </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark hover:text-primary focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-3 py-3 text-base font-medium border-b border-gray-50 ${
                  location.pathname === link.path ? 'text-primary' : 'text-dark'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <a href="tel:09899831338" className="flex items-center justify-center w-full px-4 py-2 text-dark font-medium border border-gray-200">
                <Phone size={18} className="mr-2" />
                Call Now
              </a>
              <Link to="/contact" className="block">
                <Button fullWidth variant="primary">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};