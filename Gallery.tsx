import React from 'react';
import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1559925393-8be0ec41b5ec?q=80&w=1742&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1740&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1674&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1740&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1740&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1740&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1684&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?q=80&w=1740&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1684&auto=format&fit=crop",
  ];

  return (
    <section className="py-24 px-6 bg-offwhite">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif mb-4">Gallery</h2>
          <p className="text-espresso/40 uppercase tracking-[0.2em] text-xs font-bold">Visuals of our Aesthetic Experience</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-2xl break-inside-avoid"
            >
              <motion.img
                src={src}
                alt={`Cafe gallery ${i}`}
                className="w-full grayscale group-hover:grayscale-0 transition-all duration-700"
                whileHover={{ scale: 1.1 }}
              />
              <div className="absolute inset-0 bg-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-cream text-xs uppercase tracking-widest border border-cream/30 px-6 py-2 backdrop-blur-sm">Espo Cafe</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
