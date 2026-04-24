import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Minus, Plus, ShoppingBag, CheckCircle, Truck, Utensils } from 'lucide-react';
import { useApp } from '../App';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, clearCart, setIsCartOpen } = useApp();
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [orderId, setOrderId] = useState('');
  
  // Checkout form
  const [form, setForm] = useState({
    name: '',
    phone: '',
    tableNumber: '',
    address: '',
    type: 'dine-in' as 'dine-in' | 'takeaway' | 'delivery'
  });

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const deliveryFee = form.type === 'delivery' ? 200 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = async () => {
    if (!form.name || !form.phone || 
        (form.type === 'dine-in' && !form.tableNumber) || 
        (form.type === 'delivery' && !form.address)) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const orderData = {
        customerName: form.name,
        phone: form.phone,
        tableNumber: form.type === 'dine-in' ? form.tableNumber : (form.type === 'delivery' ? 'Delivery' : 'Takeaway'),
        type: form.type,
        address: form.type === 'delivery' ? form.address : '',
        status: 'pending',
        items: cart.map(item => ({
          name: item.name,
          size: item.selectedSize,
          addons: item.selectedAddons.map(a => a.name),
          quantity: item.quantity,
          total: item.totalPrice,
          instructions: item.instructions || ''
        })),
        total: total,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, 'orders'), orderData);
      setOrderId(docRef.id);
      setStep('success');
      clearCart();
    } catch (error) {
      console.error('Error adding order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-espresso/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="relative bg-offwhite w-full max-w-md h-full shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-espresso/10 flex items-center justify-between bg-white text-espresso">
          <div className="flex items-center space-x-3">
            <ShoppingBag size={20} className="text-gold" />
            <h2 className="text-xl font-serif">Your Cart</h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-espresso/5 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <AnimatePresence mode="wait">
            {step === 'cart' && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {cart.length === 0 ? (
                  <div className="text-center py-24 space-y-4">
                    <div className="text-espresso/20 flex justify-center">
                      <ShoppingBag size={64} />
                    </div>
                    <p className="text-espresso/50 uppercase tracking-widest text-sm">Your cart is empty</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="text-gold uppercase tracking-widest text-xs font-bold underline underline-offset-4"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  <>
                    {cart.map((item, i) => (
                      <div key={i} className="flex space-x-4 border-b border-espresso/5 pb-6">
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-serif text-lg">{item.name}</h4>
                            <span className="font-bold text-gold">Rs{item.totalPrice}</span>
                          </div>
                          <div className="text-[10px] uppercase tracking-widest text-espresso/40 mb-3">
                            {item.selectedSize && `${item.selectedSize} · `} {item.quantity}x
                          </div>
                          {item.selectedAddons.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-3">
                              {item.selectedAddons.map((addon, ai) => (
                                <span key={ai} className="text-[9px] bg-gold/10 text-gold px-2 py-0.5 rounded-full border border-gold/20">
                                  +{addon.name}
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-3 bg-espresso/5 rounded-full px-2 py-1">
                              <button onClick={() => updateQuantity(i, -1)} className="hover:text-gold"><Minus size={14} /></button>
                              <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(i, 1)} className="hover:text-gold"><Plus size={14} /></button>
                            </div>
                            <button 
                              onClick={() => removeFromCart(i)}
                              className="text-espresso/30 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </motion.div>
            )}

            {step === 'checkout' && (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h3 className="text-lg font-serif">Contact Information</h3>
                  <div className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      className="w-full bg-white border border-espresso/10 rounded-xl p-4 text-sm focus:border-gold outline-none"
                      value={form.name}
                      onChange={e => setForm({...form, name: e.target.value})}
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      className="w-full bg-white border border-espresso/10 rounded-xl p-4 text-sm focus:border-gold outline-none"
                      value={form.phone}
                      onChange={e => setForm({...form, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-serif">Order Type</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => setForm({...form, type: 'dine-in'})}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                        form.type === 'dine-in'
                        ? 'border-gold bg-gold/5 text-gold'
                        : 'border-espresso/10 text-espresso/40'
                      }`}
                    >
                      <Utensils size={20} className="mb-2" />
                      <span className="text-[10px] uppercase tracking-widest font-bold">Dine In</span>
                    </button>
                    <button 
                      onClick={() => setForm({...form, type: 'takeaway'})}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                        form.type === 'takeaway'
                        ? 'border-gold bg-gold/5 text-gold'
                        : 'border-espresso/10 text-espresso/40'
                      }`}
                    >
                      <ShoppingBag size={20} className="mb-2" />
                      <span className="text-[10px] uppercase tracking-widest font-bold">Takeaway</span>
                    </button>
                    <button 
                      onClick={() => setForm({...form, type: 'delivery'})}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                        form.type === 'delivery'
                        ? 'border-gold bg-gold/5 text-gold'
                        : 'border-espresso/10 text-espresso/40'
                      }`}
                    >
                      <Truck size={20} className="mb-2" />
                      <span className="text-[10px] uppercase tracking-widest font-bold">Delivery</span>
                    </button>
                  </div>
                </div>

                {form.type === 'dine-in' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <h3 className="text-lg font-serif">Table Selection</h3>
                    <input 
                      type="text" 
                      placeholder="Table Number (e.g. 05)" 
                      className="w-full bg-white border border-gold rounded-xl p-4 text-sm outline-none"
                      value={form.tableNumber}
                      onChange={e => setForm({...form, tableNumber: e.target.value})}
                    />
                  </div>
                )}

                {form.type === 'delivery' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <h3 className="text-lg font-serif">Delivery Address</h3>
                    <textarea 
                      placeholder="Enter your full street address, landmark, and floor/apartment number" 
                      className="w-full bg-white border border-gold rounded-xl p-4 text-sm outline-none h-32 focus:border-espresso transition-all"
                      value={form.address}
                      onChange={e => setForm({...form, address: e.target.value})}
                    />
                    <div className="bg-gold/10 p-4 rounded-xl border border-gold/20 flex items-center space-x-3">
                      <Truck size={18} className="text-gold" />
                      <span className="text-xs font-bold text-espresso">Delivery Fee: Rs200</span>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-6 text-center"
              >
                <div className="bg-white p-8 rounded-3xl shadow-xl w-full border border-espresso/5 relative overflow-hidden">
                  {/* Confetti-like decoration */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-espresso to-gold" />
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="bg-green-500 text-white p-4 rounded-full mb-6 mx-auto w-16 h-16 flex items-center justify-center"
                  >
                    <CheckCircle size={32} />
                  </motion.div>
                  
                  <h2 className="text-2xl font-serif mb-2">Order Confirmed!</h2>
                  <p className="text-espresso/40 text-xs mb-8">Thank you for choosing ESPO. Your order is being prepared.</p>
                  
                  {/* Receipt View */}
                  <div className="text-left bg-offwhite p-6 rounded-2xl border-2 border-dashed border-espresso/10 space-y-4">
                    <div className="flex justify-between items-center border-b border-espresso/10 pb-4">
                      <div className="text-[10px] uppercase tracking-widest font-bold text-espresso/40">Order Receipt</div>
                      <div className="text-[10px] font-mono text-espresso">#{orderId.slice(0, 8).toUpperCase()}</div>
                    </div>
                    
                    <div className="space-y-2">
                       <div className="flex justify-between text-xs">
                          <span className="text-espresso/50">Customer</span>
                          <span className="font-bold">{form.name}</span>
                       </div>
                       <div className="flex justify-between text-xs">
                          <span className="text-espresso/50">Type</span>
                          <span className="font-bold uppercase tracking-tighter">{form.type}</span>
                       </div>
                       {form.type === 'dine-in' && (
                         <div className="flex justify-between text-xs">
                            <span className="text-espresso/50">Table</span>
                            <span className="font-bold">{form.tableNumber}</span>
                         </div>
                       )}
                    </div>

                    <div className="pt-4 border-t border-espresso/10 space-y-3">
                       {/* Ideally we'd need to store the cart items before clearing to show them here, 
                           but for this view we'll just show the total and type */}
                       <div className="flex justify-between text-sm">
                          <span className="text-espresso/50 font-serif">Order Summary</span>
                       </div>
                       <div className="flex justify-between text-xs font-bold">
                          <span>Total Amount</span>
                          <span className="text-gold">Rs{total}</span>
                       </div>
                    </div>
                  </div>

                  <p className="mt-8 text-[10px] text-espresso/30 italic uppercase tracking-wider">
                    Show this receipt to our staff if needed
                  </p>
                </div>

                <div className="mt-8 w-full">
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setStep('cart');
                    }}
                    className="w-full py-4 bg-espresso text-cream uppercase tracking-widest font-bold rounded-xl shadow-lg active:scale-95 transition-all"
                  >
                    Back to Home
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {step !== 'success' && (
          <div className="p-6 border-t border-espresso/10 bg-white">
            <div className="flex flex-col space-y-2 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-espresso/40 uppercase tracking-widest text-[10px] font-bold">Subtotal</span>
                <span>Rs{subtotal}</span>
              </div>
              {form.type === 'delivery' && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-espresso/40 uppercase tracking-widest text-[10px] font-bold">Delivery Fee</span>
                  <span>Rs200</span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-espresso/5">
                <span className="text-espresso/60 uppercase tracking-widest text-xs font-bold">Grand Total</span>
                <span className="text-3xl font-serif text-gold">Rs{total}</span>
              </div>
            </div>
            
            {step === 'cart' ? (
              <button
                disabled={cart.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full py-5 bg-espresso text-cream uppercase tracking-widest font-bold rounded-xl shadow-xl hover:bg-gold hover:text-espresso transition-all disabled:opacity-30 disabled:pointer-events-none"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={() => setStep('cart')}
                  className="flex-1 py-5 border border-espresso/10 uppercase tracking-widest font-bold rounded-xl text-xs"
                >
                  Back
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-[2] py-5 bg-gold text-espresso uppercase tracking-widest font-bold rounded-xl shadow-xl shadow-gold/20 active:scale-95 transition-all"
                >
                  Place Order
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
