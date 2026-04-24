import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer({ id }: { id?: string }) {
  return (
    <footer id={id} className="bg-espresso text-cream pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Animated Steam in Background */}
      <div className="absolute inset-x-0 bottom-0 h-64 pointer-events-none opacity-20">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 w-full h-full bg-gradient-to-t from-gold/30 to-transparent blur-3xl rounded-full"
            animate={{ 
              y: [0, -50, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 10 + i * 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ left: `${(i - 1) * 30}%` }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pb-16 border-b border-white/10">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif">Espo Coffee & Cafe</h2>
            <p className="text-cream/60 max-w-sm italic">
              "Aesthetic Cafe experience in the heart of Latifabad, Hyderabad. Join us for a cup of excellence."
            </p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-gold transition-colors"><Instagram size={24} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Facebook size={24} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Twitter size={24} /></a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-gold">Location</h4>
              <div className="flex items-start space-x-4">
                <MapPin className="text-gold shrink-0" size={20} />
                <p className="text-sm leading-relaxed text-cream/70">
                  Autobahn Shop, Mall 1 Shopping Mall, <br />
                  Plot 7A, Unit 3, Latifabad Main Road, <br />
                  Hyderabad 71490
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-gold">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Phone className="text-gold shrink-0" size={20} />
                  <span className="text-sm">0339 1113776</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="text-gold shrink-0" size={20} />
                  <span className="text-sm">Opens 1PM Daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] uppercase tracking-[0.2em] text-cream/30">
            &copy; {new Date().getFullYear()} Espo Coffee & Cafe. All rights Reserved.
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-cream/30">
            Designed for Excellence
          </div>
        </div>
      </div>
    </footer>
  );
}
