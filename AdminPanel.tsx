import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  ShoppingBag, 
  UtensilsCrossed, 
  Settings as SettingsIcon, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Plus, 
  Edit2, 
  Trash2,
  X,
  LogOut,
  TrendingUp,
  DollarSign,
  Bell
} from 'lucide-react';
import { db } from '../lib/firebase';
import { 
  collection, 
  query, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc, 
  addDoc, 
  orderBy,
  where,
  Timestamp
} from 'firebase/firestore';
import { useApp } from '../App';

type Tab = 'orders' | 'menu' | 'analytics' | 'settings';

export default function AdminPanel() {
  const { setIsAdminUnlocked } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const previousOrdersRef = useRef<any[]>([]);

  useEffect(() => {
    // Live orders
    const ordersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribeOrders = onSnapshot(ordersQuery, (snapshot) => {
      const newOrders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Check for status changes to trigger notifications
      if (previousOrdersRef.current.length > 0) {
        newOrders.forEach(newOrder => {
          const oldOrder = previousOrdersRef.current.find(o => o.id === newOrder.id);
          if (oldOrder && oldOrder.status !== newOrder.status) {
            const notification = {
              id: Math.random().toString(36).substr(2, 9),
              orderId: newOrder.id,
              customerName: newOrder.customerName,
              oldStatus: oldOrder.status,
              newStatus: newOrder.status,
              timestamp: new Date()
            };
            setNotifications(prev => [notification, ...prev]);
            
            // Auto-remove notification after 5 seconds
            setTimeout(() => {
              setNotifications(prev => prev.filter(n => n.id !== notification.id));
            }, 5000);
          }
        });
      }
      
      previousOrdersRef.current = newOrders;
      setOrders(newOrders);
    });

    // Live menu
    const menuQuery = query(collection(db, 'menu'));
    const unsubscribeMenu = onSnapshot(menuQuery, (snapshot) => {
      setMenuItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubscribeOrders();
      unsubscribeMenu();
    };
  }, []);

  useEffect(() => {
    // Initial population for first-time use
    const populateMenu = async () => {
      if (menuItems.length === 0) {
        const { MENU_DATA } = await import('../constants/menu');
        for (const item of MENU_DATA) {
          await addDoc(collection(db, 'menu'), { ...item, available: true });
        }
      }
    };
    if (activeTab === 'menu' && menuItems.length === 0) {
      // populateMenu(); // Uncomment if you want auto-population
    }
  }, [activeTab, menuItems]);

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { 
        status: newStatus,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  const deleteMenuItem = async (id: string) => {
    if (confirm('Delete this item?')) {
      await deleteDoc(doc(db, 'menu', id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'preparing': return 'bg-orange-500/10 text-orange-600 border-orange-500/20';
      case 'ready': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'served': return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
      default: return 'bg-gray-500/10 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-espresso text-cream p-8 flex flex-col shadow-2xl z-20">
        <div className="mb-12">
          <h1 className="text-2xl font-serif tracking-[0.2em]">ESPO <span className="text-[10px] block opacity-50">ADMIN PANEL</span></h1>
        </div>
        
        <nav className="flex-1 space-y-2">
          {(['orders', 'menu', 'analytics', 'settings'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab 
                ? 'bg-gold text-espresso shadow-lg translate-x-2' 
                : 'text-cream/50 hover:bg-white/5 hover:text-cream'
              }`}
            >
              {tab === 'orders' && <ShoppingBag size={20} />}
              {tab === 'menu' && <UtensilsCrossed size={20} />}
              {tab === 'analytics' && <BarChart3 size={20} />}
              {tab === 'settings' && <SettingsIcon size={20} />}
              <span className="text-xs uppercase tracking-widest font-bold font-sans">{tab}</span>
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setIsAdminUnlocked(false)}
          className="mt-auto flex items-center space-x-4 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="text-xs uppercase tracking-widest font-bold">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-serif capitalize">{activeTab}</h2>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-xs text-gray-400 uppercase tracking-widest">Admin Session</div>
              <div className="text-sm font-bold">Arshan Bughio</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">AB</div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'orders' && (
            <>
              {/* Notifications Overlay */}
              <div className="fixed top-8 right-8 z-[100] space-y-4 pointer-events-none">
                <AnimatePresence>
                  {notifications.map((note) => (
                    <motion.div
                      key={note.id}
                      initial={{ opacity: 0, x: 100, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8, x: 100 }}
                      className="bg-white border-l-4 border-gold p-6 rounded-2xl shadow-2xl flex items-start space-x-4 w-96 pointer-events-auto"
                    >
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                        <Bell size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="text-sm font-bold text-espresso">Order Update</h4>
                          <button 
                            onClick={() => setNotifications(prev => prev.filter(n => n.id !== note.id))}
                            className="text-gray-300 hover:text-gray-500"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <p className="text-xs text-espresso/60 leading-relaxed">
                          <span className="font-bold text-espresso">{note.customerName}'s</span> order changed from 
                          <span className="mx-1 px-1.5 py-0.5 bg-gray-100 rounded text-[9px] uppercase font-mono">{note.oldStatus}</span> to 
                          <span className="mx-1 px-1.5 py-0.5 bg-gold/20 text-gold rounded text-[9px] uppercase font-mono font-bold tracking-tighter">{note.newStatus}</span>
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 xl:grid-cols-2 gap-6"
              >
                {orders.length === 0 ? (
                  <div className="col-span-full py-24 text-center text-gray-400 uppercase tracking-widest">No active orders</div>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <div className="flex items-center space-x-3 mb-1">
                            <h4 className="text-lg font-bold">{order.customerName}</h4>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-wider font-bold ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="text-xs text-gray-400">{order.phone} · {order.type === 'dine-in' ? `Table ${order.tableNumber}` : 'Takeaway'}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-serif text-espresso leading-none mb-1">Rs{order.total}</div>
                          <div className="text-[10px] text-gray-300">#{order.id.slice(-6).toUpperCase()}</div>
                        </div>
                      </div>

                      <div className="space-y-3 mb-8">
                        {order.items.map((item: any, i: number) => (
                          <div key={i} className="flex justify-between text-sm py-2 border-b border-gray-50 last:border-0">
                            <div>
                              <span className="font-bold">{item.quantity}x</span> {item.name}
                              <div className="text-[10px] text-gray-400">{item.size}{item.addons.length > 0 && ` + ${item.addons.join(', ')}`}</div>
                              {item.instructions && <div className="text-[10px] text-orange-400 italic">Note: {item.instructions}</div>}
                            </div>
                            <span className="font-bold text-xs">Rs{item.total}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        {['pending', 'preparing', 'ready', 'served'].map((status) => (
                          <button
                            key={status}
                            onClick={() => updateOrderStatus(order.id, status)}
                            disabled={order.status === status}
                            className={`flex-1 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${
                              order.status === status
                              ? 'bg-gray-100 text-gray-400 cursor-default'
                              : 'bg-white border hover:bg-gold hover:border-gold hover:text-espresso'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            </>
          )}

          {activeTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-400 italic">Manage your active menu items and availability.</p>
                <button 
                  onClick={() => setIsAddingItem(true)}
                  className="flex items-center space-x-2 bg-gold text-espresso px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-gold/20"
                >
                  <Plus size={16} />
                  <span>Add New Item</span>
                </button>
              </div>

              {isAddingItem && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl"
                  >
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-serif">Add New Product</h3>
                      <button onClick={() => setIsAddingItem(false)}><X /></button>
                    </div>
                    <form className="space-y-4" onSubmit={async (e) => {
                      e.preventDefault();
                      const formData = new FormData(e.currentTarget);
                      await addDoc(collection(db, 'menu'), {
                        name: formData.get('name'),
                        description: formData.get('description'),
                        price: Number(formData.get('price')),
                        category: formData.get('category'),
                        subcategory: formData.get('subcategory'),
                        image: formData.get('image'),
                        available: true
                      });
                      setIsAddingItem(false);
                    }}>
                      <div className="grid grid-cols-2 gap-4">
                        <select name="category" className="bg-gray-50 border p-3 rounded-xl text-sm outline-none">
                          <option>Food</option>
                          <option>Drinks</option>
                        </select>
                        <input name="subcategory" placeholder="Subcategory (e.g. Pizza)" className="bg-gray-50 border p-3 rounded-xl text-sm outline-none" required />
                      </div>
                      <input name="name" placeholder="Product Name" className="bg-gray-50 border p-3 rounded-xl text-sm outline-none w-full" required />
                      <textarea name="description" placeholder="Description" className="bg-gray-50 border p-3 rounded-xl text-sm outline-none w-full h-24" required />
                      <input name="price" type="number" placeholder="Price (Rs)" className="bg-gray-50 border p-3 rounded-xl text-sm outline-none w-full" required />
                      <input name="image" placeholder="Image URL (Unsplash link)" className="bg-gray-50 border p-3 rounded-xl text-sm outline-none w-full" />
                      <button type="submit" className="w-full bg-espresso text-cream py-4 rounded-xl font-bold uppercase tracking-widest text-xs">Save Product</button>
                    </form>
                  </motion.div>
                </div>
              )}

              {/* Menu List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-serif text-lg">{item.name}</h4>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{item.subcategory}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gold">Rs{item.price}</div>
                        <div className={`text-[9px] mt-1 p-1 rounded-sm uppercase tracking-tighter ${item.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {item.available ? 'Available' : 'Sold Out'}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-6">
                      <button className="flex-1 py-2 bg-gray-50 rounded-lg text-[10px] uppercase font-bold tracking-widest flex items-center justify-center space-x-2 hover:bg-gold/10 transition-colors">
                        <Edit2 size={12} />
                        <span>Edit</span>
                      </button>
                      <button 
                        onClick={() => deleteMenuItem(item.id)}
                        className="p-2 text-red-300 hover:text-red-500 hover:bg-red-50 transition-colors rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: "Today's Orders", value: orders.length, icon: ShoppingBag, color: 'text-blue-500' },
                  { label: "Today's Revenue", value: `Rs${orders.reduce((s,o) => s+o.total, 0)}`, icon: DollarSign, color: 'text-green-500' },
                  { label: "Top Performer", value: "Capuccino", icon: TrendingUp, color: 'text-gold' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">{stat.label}</div>
                      <div className="text-3xl font-serif">{stat.value}</div>
                    </div>
                    <div className={`w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center ${stat.color}`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-96 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <BarChart3 size={64} className="mx-auto text-gray-100" />
                  <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">Revenue Insights Chart Visualization</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl space-y-6"
            >
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-xl">Cafe Status</h4>
                    <p className="text-sm text-gray-400">Mark your cafe as open or closed on the frontend.</p>
                  </div>
                  <button className="w-16 h-8 bg-gold rounded-full relative">
                    <div className="absolute right-1 top-1 w-6 h-6 bg-espresso rounded-full" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-serif text-xl">Admin Security</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 mb-2 block">Change Admin PIN</label>
                      <input 
                        type="password" 
                        defaultValue="espo2025"
                        className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-sm focus:border-gold outline-none" 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <h4 className="font-serif text-xl">Store Info</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 mb-2 block">Phone Number</label>
                      <input 
                        type="text" 
                        defaultValue="0339 1113776"
                        className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-sm outline-none" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 mb-2 block">Opening Hours</label>
                      <input 
                        type="text" 
                        defaultValue="1PM Daily"
                        className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-sm outline-none" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
