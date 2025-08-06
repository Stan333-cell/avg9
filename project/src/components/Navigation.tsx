import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Wrench } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navItems = [
    { label: 'Acasă', id: 'hero' },
    { label: 'Despre', id: 'despre' },
    { label: 'Servicii', id: 'servicii' },
    { label: 'Galerie', id: 'galerie' },
    { label: 'Testimoniale', id: 'testimoniale' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#1A1A1A] shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Wrench className="h-8 w-8 text-[#12c0db] mr-2" />
            <span className={`text-xl font-bold transition-colors duration-200 ${
              isScrolled ? 'text-white' : 'text-white'
            }`}>AVG GARAGE</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`hover:text-[#12c0db] transition-colors duration-200 font-medium ${
                  isScrolled ? 'text-white' : 'text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => window.open('tel:+40750123456', '_self')}
              className="bg-[#12c0db] text-white px-6 py-2 rounded-lg hover:bg-[#0ea5be] transition-colors duration-200 font-medium flex items-center"
            >
              <Phone className="h-4 w-4 mr-2" />
              Sună acum
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`hover:text-[#12c0db] transition-colors duration-200 ${
                isScrolled ? 'text-white' : 'text-white'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className={`md:hidden border-t shadow-lg ${
            isScrolled ? 'bg-[#1A1A1A] border-gray-700' : 'bg-white border-gray-100'
          }`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-3 py-2 hover:text-[#12c0db] transition-colors duration-200 font-medium ${
                    isScrolled ? 'text-white' : 'text-[#333333]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => window.open('tel:+40750123456', '_self')}
                className="w-full bg-[#12c0db] text-white px-6 py-2 rounded-lg hover:bg-[#0ea5be] transition-colors duration-200 font-medium flex items-center justify-center mt-4"
              >
                <Phone className="h-4 w-4 mr-2" />
                Sună acum
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;