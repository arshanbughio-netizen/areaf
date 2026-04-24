import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_DATA, CATEGORIES, CATEGORY_EMOJIS, MenuItem } from '../constants/menu';
import { useApp } from '../App';
import { ChevronRight } from 'lucide-react';

export default function MenuSection() {
  const { openOrderModal } = useApp();
  const [activeTab, setActiveTab] = useState<'Food' | 'Drinks'>('Food');
  const [activeCategory, setActiveCategory] = useState(CATEGORIES.Food[0]);

  const filteredItems = useMemo(() => {
    return MENU_DATA.filter(item => 
      item.category === activeTab && item.subcategory === activeCategory
    );
  }, [activeTab, activeCategory]);

  return (
    <section className="py-24 px-6 bg-offwhite min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Our Menu</h2>
          <div className="flex justify-center items-center space-x-1 bg-espresso/5 p-1 rounded-full w-fit mx-auto border border-espresso/10">
            {(['Food', 'Drinks'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setActiveCategory(CATEGORIES[tab][0]);
                }}
                className={`px-8 py-3 rounded-full text-sm uppercase tracking-widest font-bold transition-all duration-300 ${
                  activeTab === tab 
                  ? 'bg-espresso text-cream shadow-lg scale-105' 
                  : 'text-espresso/60 hover:text-espresso'
                }`}
              >
                {tab === 'Food' ? '🍽️ Food' : '🥤 Drinks'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Categories Pills */}
        <div className="mb-12 overflow-x-auto scrollbar-hide">
          <div className="flex space-x-4 min-w-max pb-4">
            {CATEGORIES[activeTab].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center space-x-2 px-6 py-2 rounded-full border transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat
                  ? 'bg-gold border-gold text-espresso shadow-lg'
                  : 'border-espresso/20 text-espresso/60 hover:border-gold hover:text-espresso'
                }`}
              >
                <span>{CATEGORY_EMOJIS[cat]}</span>
                <span className="text-xs uppercase tracking-widest font-bold">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid or List of items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer bg-white rounded-3xl border border-espresso/5 hover:border-gold/50 shadow-sm hover:shadow-2xl transition-all overflow-hidden flex flex-col"
                onClick={() => openOrderModal(item)}
              >
                {/* Item Image */}
                <div className="h-48 overflow-hidden relative">
                  <motion.img
                    src={item.image || 'https://images.unsplash.com/photo-1511920170033-f83969a4c34b?q=80&w=1887&auto=format&fit=crop'}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 pr-4">
                      <h3 className="text-xl font-serif mb-2 group-hover:text-gold transition-colors">{item.name}</h3>
                      <p className="text-sm text-espresso/60 line-clamp-2 leading-relaxed">{item.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-gold font-bold text-lg">Rs{item.price === 0 ? '---' : item.price}</div>
                      <div className="text-[10px] text-espresso/40 uppercase tracking-tighter mt-1">{item.subcategory}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-espresso/5">
                    <div className="flex items-center text-[10px] text-espresso/40 uppercase tracking-widest font-bold">
                      View Details
                    </div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="w-8 h-8 rounded-full bg-espresso/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-espresso transition-colors"
                    >
                      <ChevronRight size={16} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24 text-espresso/30 uppercase tracking-[0.3em]">
            More items coming soon...
          </div>
        )}
      </div>
    </section>
  );
}
