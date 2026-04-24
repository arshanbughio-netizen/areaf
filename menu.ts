export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subcategory: string;
  available: boolean;
  image?: string;
  hasSizes?: boolean;
}

export const MENU_DATA: MenuItem[] = [
  // FOOD - Starters
  { id: 'f1', name: 'Finger Fish', description: 'Crispy golden finger fish served with tartar sauce', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=1850&auto=format&fit=crop' },
  { id: 'f2', name: 'Mozzarella Strips', description: 'Melty mozzarella cheese strips with a crunchy breading', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1531499514316-25916056586b?q=80&w=1760&auto=format&fit=crop' },
  { id: 'f3', name: 'Dragon Chicken', description: 'Spicy and tangy chicken strips with peppers', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1675&auto=format&fit=crop' },
  { id: 'f4', name: 'Fish & Chips', description: 'Classic battered fish with crispy fries', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=2071&auto=format&fit=crop' },
  { id: 'f5', name: 'Korean Wings', description: 'Sweet and spicy glazed chicken wings', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=2053&auto=format&fit=crop' },
  { id: 'f6', name: 'Loaded Fries', description: 'Fries topped with cheese, sauce, and chicken', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=2070&auto=format&fit=crop' },
  { id: 'f7', name: 'Dynamite Prawn', description: 'Crispy prawns tossed in spicy dynamite sauce', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1559742811-822873691df8?q=80&w=1974&auto=format&fit=crop' },
  { id: 'f8', name: 'Dynamite Chicken', description: 'Crispy chicken chunks in dynamite sauce', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop' },
  { id: 'f9', name: 'BBQ Wings', description: 'Smoky BBQ glazed wings', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1626082896492-766af4eb6501?q=80&w=2070&auto=format&fit=crop' },
  { id: 'f10', name: 'Vegetable Cutlet', description: 'Spiced vegetable patties', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1606755962773-d32172e7a201?q=80&w=1974&auto=format&fit=crop' },
  { id: 'f11', name: 'Masala Fries', description: 'Fries tossed in spicy masala blend', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1630384066252-19e1f573318d?q=80&w=2028&auto=format&fit=crop' },
  { id: 'f12', name: 'Fries', description: 'Classic salt-seasoned fries', price: 0, category: 'Food', subcategory: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1974&auto=format&fit=crop' },

  // FOOD - Soups
  { id: 's1', name: 'Espo Special Soup', description: 'Rich and creamy chef specialty', price: 400, category: 'Food', subcategory: 'Soups', available: true, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1742&auto=format&fit=crop' },
  { id: 's2', name: 'Vegetable Soup', description: 'Light clear vegetable broth', price: 330, category: 'Food', subcategory: 'Soups', available: true, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop' },
  { id: 's3', name: 'Hot & Sour', description: 'Classic spicy and tangy soup', price: 400, category: 'Food', subcategory: 'Soups', available: true, image: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?q=80&w=1974&auto=format&fit=crop' },

  // FOOD - Steaks
  { id: 'st1', name: 'Espo Special Steak', description: 'Premium cut served with special sauce', price: 1700, category: 'Food', subcategory: 'Steaks', available: true, image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?q=80&w=1887&auto=format&fit=crop' },
  { id: 'st2', name: 'Chimichurri Steak', description: 'Grilled steak with herbal chimichurri', price: 1300, category: 'Food', subcategory: 'Steaks', available: true, image: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=2062&auto=format&fit=crop' },
  { id: 'st3', name: 'Tarragon Steak', description: 'Steak with creamy tarragon sauce', price: 1390, category: 'Food', subcategory: 'Steaks', available: true, image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=2070&auto=format&fit=crop' },
  { id: 'st4', name: 'Mexican Steak', description: 'Spicy steak with salsa and peppers', price: 1350, category: 'Food', subcategory: 'Steaks', available: true, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop' },
  { id: 'st5', name: 'Mushroom Steak', description: 'Steak smothered in mushroom sauce', price: 1399, category: 'Food', subcategory: 'Steaks', available: true, image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=80&w=2070&auto=format&fit=crop' },
  { id: 'st6', name: 'Vegetable Steak', description: 'Seasoned grilled vegetable platter', price: 1000, category: 'Food', subcategory: 'Steaks', available: true, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop' },
  { id: 'st7', name: 'Moroccan Chicken', description: 'Spiced chicken with Moroccan flavors', price: 1400, category: 'Food', subcategory: 'Steaks', available: true, image: 'https://images.unsplash.com/photo-1516684669134-de6f7c473a2a?q=80&w=1974&auto=format&fit=crop' },

  // FOOD - Pasta
  { id: 'p1', name: 'Espo Special Pasta', description: 'Chef signature creamy pasta', price: 1700, category: 'Food', subcategory: 'Pasta', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1694&auto=format&fit=crop' },
  { id: 'p2', name: 'Alfredo Pasta', description: 'Rich white sauce fettuccine', price: 1200, category: 'Food', subcategory: 'Pasta', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1645112481338-701046777085?q=80&w=2070&auto=format&fit=crop' },
  { id: 'p3', name: 'Mac & Cheese', description: 'Classic cheesy comfort food', price: 1250, category: 'Food', subcategory: 'Pasta', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?q=80&w=2070&auto=format&fit=crop' },
  { id: 'p4', name: 'Moroccan Pasta', description: 'Pasta with exotic Moroccan spices', price: 1370, category: 'Food', subcategory: 'Pasta', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?q=80&w=2070&auto=format&fit=crop' },

  // FOOD - Pizza (All Rs1200)
  { id: 'pz1', name: 'Vegetable Supreme', description: 'Bell peppers, olives, mushrooms', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=1925&auto=format&fit=crop' },
  { id: 'pz2', name: 'Chicken Pepperoni', description: 'Zesty chicken pepperoni with cheese', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=1952&auto=format&fit=crop' },
  { id: 'pz3', name: 'Creamy Tikka', description: 'Creamy tikka chunks and mild spices', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop' },
  { id: 'pz4', name: 'Fajita', description: 'Mexican spiced chicken with veggies', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?q=80&w=1974&auto=format&fit=crop' },
  { id: 'pz5', name: 'Cheese Lover', description: 'Melty mozzarella and cheddar mix', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop' },
  { id: 'pz6', name: 'Beef Pepperoni', description: 'Classic beef pepperoni pizza', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2080&auto=format&fit=crop' },
  { id: 'pz7', name: 'Chicken Supreme', description: 'The ultimate chicken feast', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1740&auto=format&fit=crop' },
  { id: 'pz8', name: 'Chicken Tikka', description: 'Traditional smoky tikka flavor', price: 1200, category: 'Food', subcategory: 'Pizza', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=1941&auto=format&fit=crop' },

  // FOOD - Burgers
  { id: 'b1', name: 'Mushroom Burger', description: 'Juicy patty with sautéed mushrooms', price: 780, category: 'Food', subcategory: 'Burgers', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2030&auto=format&fit=crop' },
  { id: 'b2', name: 'Crunch Zinger', description: 'Extra crispy chicken fillet', price: 700, category: 'Food', subcategory: 'Burgers', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1513185158878-8d8c196b3c6c?q=80&w=2070&auto=format&fit=crop' },
  { id: 'b3', name: 'Korean Burger', description: 'Gochujang glazed chicken burger', price: 850, category: 'Food', subcategory: 'Burgers', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1536510233921-8e5043fce771?q=80&w=1943&auto=format&fit=crop' },
  { id: 'b4', name: 'Zinger Burger', description: 'Signature spicy crispy chicken', price: 650, category: 'Food', subcategory: 'Burgers', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop' },

  // DRINKS - Hot Coffee
  { id: 'hc1', name: 'Cafe Mocha', description: 'Espresso with rich chocolate and milk', price: 624, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1445116572660-236b4ff4729c?q=80&w=2071&auto=format&fit=crop' },
  { id: 'hc2', name: 'Spanish Latte', description: 'Sweet and creamy latte', price: 700, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1674&auto=format&fit=crop' },
  { id: 'hc3', name: 'Mocha', description: 'Rich chocolate coffee blend', price: 700, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop' },
  { id: 'hc4', name: 'Espresso Shot', description: 'Single intense shot of coffee', price: 350, category: 'Drinks', subcategory: 'Hot Coffee', available: true, image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=2070&auto=format&fit=crop' },
  { id: 'hc5', name: 'Latte', description: 'Classic smooth steamed milk coffee', price: 600, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1536939459926-301728717817?q=80&w=2070&auto=format&fit=crop' },
  { id: 'hc6', name: 'Cheesecake Latte', description: 'Decadent cheesecake flavored latte', price: 650, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1551030173-122f3ed06220?q=80&w=2070&auto=format&fit=crop' },
  { id: 'hc7', name: 'French Vanilla Latte', description: 'Sweet vanilla infused latte', price: 650, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1595434066389-99c30152f021?q=80&w=2071&auto=format&fit=crop' },
  { id: 'hc8', name: 'Butterscotch Latte', description: 'Caramelized butterscotch latte', price: 650, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?q=80&w=2064&auto=format&fit=crop' },
  { id: 'hc9', name: 'Cappuccino', description: 'Perfect balance of milk and foam', price: 650, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1870&auto=format&fit=crop' },
  { id: 'hc10', name: 'Americano', description: 'Diluted espresso for a clean taste', price: 400, category: 'Drinks', subcategory: 'Hot Coffee', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1551030173-122f3ed06220?q=80&w=2070&auto=format&fit=crop' },

  // DRINKS - Iced Latte
  { id: 'il1', name: 'French Vanilla Iced', description: 'Chilled vanilla flavored latte', price: 700, category: 'Drinks', subcategory: 'Iced Latte', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1974&auto=format&fit=crop' },
  { id: 'il2', name: 'Pistachio Iced', description: 'Exotic pistachio flavored chilled coffee', price: 1000, category: 'Drinks', subcategory: 'Iced Latte', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1738&auto=format&fit=crop' },
  { id: 'il3', name: 'White Chocolate Iced', description: 'Creamy white chocolate iced latte', price: 850, category: 'Drinks', subcategory: 'Iced Latte', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1738&auto=format&fit=crop' },
  { id: 'il4', name: 'Customised', description: 'Build your own iced latte', price: 950, category: 'Drinks', subcategory: 'Iced Latte', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop' },
  { id: 'il5', name: 'Cheesecake Iced', description: 'Cheesecake flavored cold coffee', price: 750, category: 'Drinks', subcategory: 'Iced Latte', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=2074&auto=format&fit=crop' },
  { id: 'il6', name: 'Butterscotch Iced', description: 'Butterscotch cold brew finish', price: 750, category: 'Drinks', subcategory: 'Iced Latte', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?q=80&w=2064&auto=format&fit=crop' },
  { id: 'il7', name: 'Hazelnut Iced', description: 'Classic hazelnut flavored iced latte', price: 750, category: 'Drinks', subcategory: 'Iced Latte', available: true, hasSizes: true, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=2070&auto=format&fit=crop' },

  // Add a few placeholders for missing categories as requested
  { id: 'ph1', name: 'Fresh Lime Cooler', description: 'Refreshing lime and soda', price: 350, category: 'Drinks', subcategory: 'Coolers & Iced Tea', available: true, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop' },
  { id: 'ph2', name: 'Ceremonial Matcha', description: 'Pure high-grade Japanese matcha', price: 850, category: 'Drinks', subcategory: 'Matcha Bar', available: true, image: 'https://images.unsplash.com/photo-1582733315330-17366373e314?q=80&w=1974&auto=format&fit=crop' },
  { id: 'ph3', name: 'Classic Mojito', description: 'Mint, lime, and sparkling soda', price: 450, category: 'Drinks', subcategory: 'Mojitos', available: true, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop' },
  { id: 'ph4', name: 'Strawberry Margarita', description: 'Frozen strawberry blend', price: 550, category: 'Drinks', subcategory: 'Margaritas', available: true, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=2064&auto=format&fit=crop' },
  { id: 'ph5', name: 'Berry Smoothie', description: 'Mixed forest berries and yogurt', price: 650, category: 'Drinks', subcategory: 'Smoothies', available: true, image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ph6', name: 'Sunshine Mocktail', description: 'Orange and pineapple summer blend', price: 500, category: 'Drinks', subcategory: 'Mocktails', available: true, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop' },
];

export const CATEGORIES = {
  Food: ['Starters', 'Soups', 'Salads', 'Steaks', 'Pasta', 'Chinese', 'Pizza', 'Burgers', 'Desserts'],
  Drinks: ['Hot Coffee', 'Iced Latte', 'Frappes', 'Milkshakes', 'Coolers & Iced Tea', 'Matcha Bar', 'Mojitos', 'Margaritas', 'Smoothies', 'Mocktails']
};

export const CATEGORY_EMOJIS: Record<string, string> = {
  'Starters': '🍟',
  'Soups': '🍲',
  'Salads': '🥗',
  'Steaks': '🥩',
  'Pasta': '🍝',
  'Chinese': '🥡',
  'Pizza': '🍕',
  'Burgers': '🍔',
  'Desserts': '🍰',
  'Hot Coffee': '☕',
  'Iced Latte': '🧊',
  'Frappes': '🥤',
  'Milkshakes': '🥛',
  'Coolers & Iced Tea': '🍹',
  'Matcha Bar': '🍵',
  'Mojitos': '🌿',
  'Margaritas': '🍸',
  'Smoothies': '🫐',
  'Mocktails': '🍊'
};
