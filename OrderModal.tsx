import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { X, Minus, Plus, Check } from 'lucide-react';
import { MenuItem } from '../constants/menu';
import { useApp } from '../App';

interface OrderModalProps {
  item: MenuItem;
  onClose: () => void;
}

const ADDONS = {
  Extras: [
    { name: 'Extra Cheese', price: 80 },
    { name: 'Double Meat', price: 150 },
    { name: 'Bacon Strips', price: 120 },
    { name: 'Fried Egg', price: 60 },
    { name: 'Jalapeños', price: 50 },
    { name: 'Mushrooms', price: 70 },
    { name: 'Olives', price: 50 },
    { name: 'Caramelized Onions', price: 60 },
    { name: 'Avocado', price: 100 },
  ],
  Sauces: [
    { name: 'BBQ', price: 50 },
    { name: 'Garlic Aioli', price: 50 },
    { name: 'Honey Mustard', price: 50 },
    { name: 'Sriracha', price: 40 },
    { name: 'Truffle Sauce', price: 80 },
    { name: 'Pesto', price: 70 },
    { name: 'Ranch', price: 50 },
    { name: 'Buffalo', price: 50 },
  ],
  Sides: [
    { name: 'Fries', price: 150 },
    { name: 'Sweet Potato Fries', price: 180 },
    { name: 'Onion Rings', price: 160 },
    { name: 'Coleslaw', price: 100 },
    { name: 'Garlic Bread', price: 120 },
    { name: 'Mozzarella Sticks', price: 200 },
  ],
  DrinkAddons: [
    { name: 'Extra Espresso Shot', price: 100 },
    { name: 'Oat Milk', price: 80 },
    { name: 'Almond Milk', price: 80 },
    { name: 'Vanilla Syrup', price: 60 },
    { name: 'Caramel Drizzle', price: 60 },
    { name: 'Whipped Cream', price: 50 },
    { name: 'Brown Sugar Pearls', price: 70 },
    { name: 'Extra Ice', price: 0 },
    { name: 'No Ice', price: 0 },
  ]
};

const SIZES: Record<string, string[]> = {
  Pizza: ['Personal 6"', 'Small 8"', 'Medium 10"', 'Large 12"', 'XL 14"'],
  Burgers: ['Regular', 'Large', 'XL'],
  Sandwiches: ['Regular', 'Large', 'XL'],
  Pasta: ['Regular', 'Large'],
  Chinese: ['Regular', 'Large'],
  'Hot Coffee': ['Small 8oz', 'Medium 12oz', 'Large 16oz', 'XL 20oz'],
  'Iced Latte': ['Small 8oz', 'Medium 12oz', 'Large 16oz', 'XL 20oz'],
  'Frappes': ['Small 8oz', 'Medium 12oz', 'Large 16oz', 'XL 20oz'],
  'Milkshakes': ['Small 8oz', 'Medium 12oz', 'Large 16oz', 'XL 20oz']
};

export default function OrderModal({ item, onClose }: OrderModalProps) {
  const { addToCart } = useApp();
  const [selectedSize, setSelectedSize] = useState(SIZES[item.subcategory || item.category]?.[0] || '');
  const [selectedAddons, setSelectedAddons] = useState<{name: string, price: number}[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');

  const sizePrice = useMemo(() => {
    if (!selectedSize) return 0;
    const index = SIZES[item.subcategory || item.category]?.indexOf(selectedSize) || 0;
    if (item.subcategory === 'Pizza') return index * 200;
    if (item.subcategory === 'Burgers') return index * 100;
    if (item.category === 'Drinks') return index * 50;
    return 0;
  }, [selectedSize, item]);

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = (item.price || 0) + sizePrice + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const toggleAddon = (addon: {name: string, price: number}) => {
    setSelectedAddons(prev => 
      prev.find(a => a.name === addon.name)
      ? prev.filter(a => a.name !== addon.name)
      : [...prev, addon]
    );
  };

  const handleAddToCart = () => {
    addToCart({
      ...item,
      id: `${item.id}-${Date.now()}`,
      selectedSize,
      selectedAddons,
      quantity,
      totalPrice,
      instructions
    });
    onClose();
  };

  const currentSizes = SIZES[item.subcategory || item.category];

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-espresso/80 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative bg-offwhite w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col"
      >
        {/* Header Image/Banner */}
        <div className="h-64 bg-espresso relative overflow-hidden">
          <motion.img 
            src={item.image || 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2678&auto=format&fit=crop'} 
            alt={item.name}
            className="w-full h-full object-cover opacity-60"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-espresso/20 to-espresso" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-all z-10"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-6 left-8 text-cream z-10">
            <div className="text-gold text-xs uppercase tracking-widest font-bold mb-1">{item.subcategory}</div>
            <h2 className="text-3xl font-serif">{item.name}</h2>
          </div>
        </div>

        <div className="p-8 space-y-8 flex-1">
          {/* Description */}
          <div className="bg-espresso/5 p-6 rounded-2xl border border-espresso/5 shadow-inner">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-espresso/30 mb-2">Chef's Description</h4>
            <p className="text-espresso/70 leading-relaxed font-serif text-lg leading-relaxed">{item.description}</p>
          </div>

          {/* Size Selector */}
          {currentSizes && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-espresso/40">Select Size</h4>
                <span className="text-[10px] text-gold font-bold">REQUIRED</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {currentSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 rounded-xl border text-sm font-bold transition-all duration-300 relative group overflow-hidden ${
                      selectedSize === size
                      ? 'bg-espresso text-cream border-espresso shadow-lg scale-105'
                      : 'border-espresso/10 hover:border-gold/50 bg-white'
                    }`}
                  >
                    <span className="relative z-10">{size}</span>
                    {selectedSize === size && (
                      <motion.div 
                        layoutId="activeSize"
                        className="absolute inset-0 bg-espresso"
                        transition={{ type: 'spring', bounce: 0.2 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-espresso/40">Customise Your Order</h4>
            
            {/* Generic Extras */}
            {item.category === 'Food' && (
              <div className="space-y-3">
                <div className="text-[10px] uppercase tracking-widest text-espresso/30">Extras</div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {ADDONS.Extras.map((addon) => (
                    <button
                      key={addon.name}
                      onClick={() => toggleAddon(addon)}
                      className={`flex items-center justify-between p-3 rounded-lg border text-[11px] transition-all ${
                        selectedAddons.find(a => a.name === addon.name)
                        ? 'bg-gold/10 border-gold'
                        : 'border-espresso/5 hover:border-gold/30'
                      }`}
                    >
                      <span>{addon.name}</span>
                      <span className="font-bold">+Rs{addon.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Drink Specific */}
            {item.category === 'Drinks' && (
              <div className="space-y-3">
                <div className="text-[10px] uppercase tracking-widest text-espresso/30">Mix-ins & Toppings</div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {ADDONS.DrinkAddons.map((addon) => (
                    <button
                      key={addon.name}
                      onClick={() => toggleAddon(addon)}
                      className={`flex items-center justify-between p-3 rounded-lg border text-[11px] transition-all ${
                        selectedAddons.find(a => a.name === addon.name)
                        ? 'bg-gold/10 border-gold'
                        : 'border-espresso/5 hover:border-gold/30'
                      }`}
                    >
                      <div className="flex items-center">
                        {selectedAddons.find(a => a.name === addon.name) && <Check size={12} className="mr-2 text-gold" />}
                        <span>{addon.name}</span>
                      </div>
                      <span className="font-bold">{addon.price > 0 ? `+Rs${addon.price}` : 'Free'}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Special Instructions */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-espresso/40">Special Instructions</h4>
            <textarea
              className="w-full bg-espresso/5 border border-espresso/10 rounded-xl p-4 text-sm focus:outline-none focus:border-gold h-24 transition-colors"
              placeholder="E.g. No onions, extra spicy, etc."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-8 pt-4 border-t border-espresso/10 bg-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-full border border-espresso/20 flex items-center justify-center hover:bg-espresso hover:text-white transition-all"
              >
                <Minus size={18} />
              </button>
              <span className="text-xl font-bold w-4 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 rounded-full border border-espresso/20 flex items-center justify-center hover:bg-espresso hover:text-white transition-all"
              >
                <Plus size={18} />
              </button>
            </div>
            <div className="hidden md:block">
              <div className="text-[10px] uppercase tracking-widest text-espresso/40">Subtotal</div>
              <div className="text-2xl font-bold">Rs{totalPrice}</div>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full md:w-auto px-12 py-4 bg-espresso text-cream uppercase tracking-widest font-bold rounded-xl hover:bg-gold hover:text-espresso transition-all shadow-lg active:scale-95"
          >
            Add to Cart — Rs{totalPrice}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
