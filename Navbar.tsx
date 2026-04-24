import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useApp } from '../App';
import { Menu as MenuIcon, X } from 'lucide-react';

export default function Navbar() {
  const { setShowAdminLogin } = useApp();
  const [logoClicks, setLogoClicks] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { scrollY } = useScroll();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    const nextClicks = logoClicks + 1;
    if (nextClicks === 5) {
      setShowAdminLogin(true);
      setLogoClicks(0);
    } else {
      setLogoClicks(nextClicks);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-12 left-0 w-full z-[80] transition-all duration-500 ${
        isScrolled ? 'bg-espresso/90 backdrop-blur-md py-3 shadow-xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-cream">
        <button 
          onClick={handleLogoClick}
          className="text-2xl font-serif tracking-[0.2em] relative overflow-hidden group select-none"
        >
          <motion.div
            initial={{ y: 0 }}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center"
          >
            <span>ESPO</span>
            <div className="h-[2px] bg-gold w-0 group-hover:w-full transition-all duration-500" />
          </motion.div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm uppercase tracking-widest hover:text-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-cream"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <MenuIcon size={24} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isMobileMenuOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 bg-espresso z-[90] md:hidden p-8 flex flex-col items-center justify-center space-y-8"
      >
        <button 
          className="absolute top-8 right-8 text-cream"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl uppercase tracking-[0.2em] hover:text-gold transition-colors font-serif"
          >
            {link.name}
          </a>
        ))}
      </motion.div>
    </nav>
  );
}
