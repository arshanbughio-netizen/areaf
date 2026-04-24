/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, LogIn, ChevronRight, X, Minus, Plus, Utensils, Coffee, Info, Image as ImageIcon, Phone, MapPin, Clock } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnnouncementBar from './components/AnnouncementBar';
import MenuSection from './components/MenuSection';
import OrderModal from './components/OrderModal';
import CartDrawer from './components/CartDrawer';
import About from './components/About';
import Gallery from './components/Gallery';
import PopularTimes from './components/PopularTimes';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { db, auth } from './lib/firebase';
import { collection, query, onSnapshot, doc, getDoc } from 'firebase/firestore';

const AppContext = createContext(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Initial loading simulation
    const timer = setTimeout(() => setLoading(false), 2000);
    
    // Auth observer
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user && user.email === 'arshanbughio.ex@gmail.com') {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    });

    return () => {
      clearTimeout(timer);
      unsubscribeAuth();
    };
  }, []);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, delta) => {
    setCart((prev) => {
      const newCart = [...prev];
      newCart[index].quantity = Math.max(1, newCart[index].quantity + delta);
      // Recalculate total for this item
      newCart[index].totalPrice = (newCart[index].totalPrice / (newCart[index].quantity - delta)) * newCart[index].quantity;
      return newCart;
    });
  };

  const clearCart = () => setCart([]);

  const openOrderModal = (item) => {
    setSelectedMenuItem(item);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-espresso flex flex-col items-center justify-center z-[9999]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
          className="flex flex-col items-center"
        >
          <div className="text-cream text-6xl font-serif mb-4">ESPO</div>
          <div className="w-16 h-1 bg-gold rounded-full" />
        </motion.div>
      </div>
    );
  }

  const contextValue = { 
    cart, addToCart, removeFromCart, updateQuantity, clearCart, 
    isCartOpen, setIsCartOpen, openOrderModal, 
    isAdmin, showAdminLogin, setShowAdminLogin, isAdminUnlocked, setIsAdminUnlocked 
  };

  if (isAdminUnlocked) {
    return (
      <AppContext.Provider value={contextValue}>
        <AdminPanel />
      </AppContext.Provider>
    );
  }

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-offwhite selection:bg-gold selection:text-espresso">
        <AnnouncementBar />
        <Navbar />
        
        <main>
          <Hero />
          <div id="menu">
            <MenuSection />
          </div>
          <div id="about">
            <About />
          </div>
          <div id="gallery">
            <Gallery />
          </div>
          <PopularTimes />
        </main>

        <Footer id="contact" />

        {/* Overlays */}
        <AnimatePresence>
          {selectedMenuItem && (
            <OrderModal 
              item={selectedMenuItem} 
              onClose={() => setSelectedMenuItem(null)} 
            />
          )}
          {isCartOpen && <CartDrawer />}
          {showAdminLogin && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-espresso text-cream p-8 rounded-2xl max-w-sm w-full border border-gold/30 shadow-2xl relative"
              >
                <button 
                  onClick={() => setShowAdminLogin(false)}
                  className="absolute top-4 right-4 text-cream/50 hover:text-cream"
                >
                  <X size={20} />
                </button>
                <h2 className="text-2xl font-serif mb-6 text-center">Admin Access</h2>
                <div className="space-y-4">
                  <p className="text-sm text-cream/70 text-center mb-4">Enter Secret PIN</p>
                  <input
                    type="password"
                    placeholder="••••"
                    className="w-full bg-white/10 border border-gold/30 rounded-lg py-3 px-4 text-center text-2xl tracking-widest focus:outline-none focus:border-gold transition-colors"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const val = e.target.value;
                        if (val === 'espo2025') {
                          setIsAdminUnlocked(true);
                          setShowAdminLogin(false);
                        } else {
                          alert('Invalid PIN');
                        }
                      }
                    }}
                  />
                  <p className="text-[10px] text-cream/30 text-center uppercase tracking-widest">Authorized Personnel Only</p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Floating Cart Button */}
        <motion.button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-gold text-espresso p-4 rounded-full shadow-xl"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            scale: cart.length > 0 ? [1, 1.1, 1] : 1
          }}
          transition={{
            scale: { repeat: cart.length > 0 ? Infinity : 0, duration: 1.5, repeatDelay: 2 }
          }}
        >
          <div className="relative">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-espresso text-cream text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-gold">
                {cart.length}
              </span>
            )}
          </div>
        </motion.button>
      </div>
    </AppContext.Provider>
  );
}
