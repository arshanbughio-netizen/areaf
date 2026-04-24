import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Clock, Users } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Rating', value: '4.3★', icon: Star },
    { label: 'Reviews', value: '34+', icon: Users },
    { label: 'Budget', value: '1-2k', icon: MapPin },
    { label: 'Busiest', value: '7PM', icon: Clock },
  ];

  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="text-gold uppercase tracking-[0.3em] text-xs font-bold">Our Story</div>
            <h2 className="text-5xl md:text-7xl font-serif leading-tight">
              An Aesthetic Cafe <br /> Experience
            </h2>
            <p className="text-espresso/70 text-lg leading-relaxed max-w-xl">
              Espo Coffee & Cafe is more than just a place to eat; it's a sensory journey in the heart of Latifabad, Hyderabad. We curate every detail—from the dark wood aesthetics to the steam rising from our premium espresso—to create a space where luxury meets comfort.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-4 rounded-2xl border border-espresso/5 shadow-sm text-center"
                >
                  <stat.icon size={20} className="mx-auto mb-2 text-gold" />
                  <div className="text-xl font-bold font-serif">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-espresso/40 font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 h-[600px]"
          >
            <div className="space-y-4">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="h-2/3 rounded-3xl overflow-hidden shadow-2xl"
              >
                <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1747&auto=format&fit=crop" alt="Cafe interior" className="w-full h-full object-cover" />
              </motion.div>
              <div className="h-1/3 bg-gold rounded-3xl flex items-center justify-center p-8 text-espresso">
                <div className="text-center">
                  <div className="text-4xl font-serif mb-1">1PM</div>
                  <div className="text-[10px] tracking-widest uppercase font-bold">Daily Opening</div>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="h-1/3 bg-cream rounded-3xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2670&auto=format&fit=crop" alt="Coffee" className="w-full h-full object-cover" />
              </div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="h-2/3 rounded-3xl overflow-hidden shadow-2xl"
              >
                <img src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=2664&auto=format&fit=crop" alt="Lattes" className="w-full h-full object-cover" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
