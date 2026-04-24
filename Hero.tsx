import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const letters = "Espo Coffee & Cafe".split("");

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-espresso">
      {/* Background with Parallax effect */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2678&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10 }}
      />
      
      {/* Dark overlay for mood */}
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/40 to-espresso/90 z-0" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex justify-center flex-wrap mb-4">
          {letters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`text-6xl md:text-8xl font-serif text-cream ${char === " " ? "mr-4" : ""}`}
            >
              {char}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-gold text-lg md:text-2xl uppercase tracking-[0.5em] mb-12 font-light"
        >
          Aesthetic Cafe
        </motion.p>

        {/* Floating Steam Animation (Visual interpretation) */}
        <div className="relative h-32 mb-8 flex justify-center">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-12 bg-cream/20 blur-xl rounded-full"
              initial={{ y: 50, opacity: 0, scale: 0.5 }}
              animate={{ 
                y: -50, 
                opacity: [0, 0.4, 0],
                scale: [0.5, 1.5, 2],
                x: Math.sin(i) * 20
              }}
              transition={{ 
                duration: 3, 
                delay: i * 0.6, 
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          ))}
          <div className="absolute bottom-0 w-24 h-1 bg-gold/30 blur-md rounded-full" />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <motion.a
            href="#menu"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="px-10 py-4 bg-gold text-espresso uppercase tracking-widest font-bold hover:bg-cream transition-colors rounded-sm w-full md:w-auto"
          >
            Order Now
          </motion.a>
          <motion.a
            href="#about"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="px-10 py-4 border border-cream/30 text-cream uppercase tracking-widest font-bold hover:bg-cream/10 transition-colors rounded-sm w-full md:w-auto"
          >
            Our Story
          </motion.a>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
