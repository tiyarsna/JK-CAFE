import React, { useState } from 'react';
import './Menu.css';

const menuData = {
  'Classic Dosas': [
    { name: 'Plain Dosa', price: 60, desc: 'Thin, crispy rice crepe served with coconut chutney & sambar', veg: true, spicy: false },
    { name: 'Masala Dosa', price: 80, desc: 'Crispy dosa with spiced potato filling, coconut chutney & sambar', veg: true, spicy: false },
    { name: 'Mysore Masala Dosa', price: 90, desc: 'Layered with Mysore red chutney and spiced potato masala', veg: true, spicy: true },
    { name: 'Onion Dosa', price: 80, desc: 'Crispy dosa topped with sautéed onions and curry leaves', veg: true, spicy: false },
    { name: 'Rava Dosa', price: 85, desc: 'Semolina crepe, light and crispy with black pepper', veg: true, spicy: false },
    { name: 'Set Dosa', price: 80, desc: 'Soft, spongy set of 3 dosas with chutney and sambar', veg: true, spicy: false },
  ],
  'Signature Spicy Dosas': [
    { name: 'Spicy Masala Dosa', price: 100, desc: 'Extra spicy version of our classic masala dosa', veg: true, spicy: true },
    { name: 'Paneer Tikka Dosa', price: 130, desc: 'Stuffed with smoky paneer tikka filling and mint chutney', veg: true, spicy: true },
    { name: 'Schezwan Dosa', price: 110, desc: 'Dosa with spicy schezwan sauce and mixed vegetables', veg: true, spicy: true },
    { name: 'Bullet Dosa', price: 120, desc: 'Our hottest dosa — for the truly brave! Extra green chili', veg: true, spicy: true },
    { name: 'Spring Onion Dosa', price: 95, desc: 'Topped with spring onion, chilies and our secret spice mix', veg: true, spicy: true },
    { name: 'Podi Dosa', price: 90, desc: 'Smeared with gunpowder spice blend and ghee', veg: true, spicy: true },
  ],
  'Fusion Dosas': [
    { name: 'Dosa Pizza', price: 150, desc: 'Crispy dosa base with pizza toppings — our viral favorite!', veg: true, spicy: false },
    { name: 'Cheese Dosa', price: 130, desc: 'Loaded with melted cheese and Italian herbs on crispy dosa', veg: true, spicy: false },
    { name: 'Corn Cheese Dosa', price: 140, desc: 'Sweet corn and cheese blend on a golden dosa', veg: true, spicy: false },
    { name: 'Paneer Pizza Dosa', price: 160, desc: 'Dosa pizza with paneer tikka and capsicum topping', veg: true, spicy: true },
  ],
  'Dosa Rolls & Snacks': [
    { name: 'Dosa Roll (4 pcs)', price: 100, desc: 'Crispy rolled dosas with paneer & herb filling, topped with cheese', veg: true, spicy: false },
    { name: 'Masala Dosa Roll', price: 110, desc: 'Rolled dosas with spiced potato masala filling', veg: true, spicy: true },
    { name: 'Mini Dosa (6 pcs)', price: 80, desc: 'Bite-sized crispy mini dosas — perfect for kids!', veg: true, spicy: false },
    { name: 'Medu Vada', price: 60, desc: 'Crispy lentil donuts with coconut chutney and sambar', veg: true, spicy: false },
    { name: 'Idli (4 pcs)', price: 60, desc: 'Steamed rice cakes served with chutney and sambar', veg: true, spicy: false },
    { name: 'Sambar Vada', price: 70, desc: 'Soft vada soaked in flavourful sambar', veg: true, spicy: false },
  ],
  'Beverages': [
    { name: 'Filter Coffee', price: 30, desc: 'Traditional South Indian filter coffee', veg: true, spicy: false },
    { name: 'Masala Chai', price: 25, desc: 'Spiced Indian tea with ginger and cardamom', veg: true, spicy: false },
    { name: 'Fresh Lime Soda', price: 40, desc: 'Sweet or salted fresh lime soda', veg: true, spicy: false },
    { name: 'Lassi', price: 60, desc: 'Thick, sweet yoghurt drink', veg: true, spicy: false },
    { name: 'Soft Drinks', price: 30, desc: 'Coke, Sprite, Fanta, Limca', veg: true, spicy: false },
    { name: 'Buttermilk', price: 25, desc: 'Chilled spiced buttermilk (Chaas)', veg: true, spicy: false },
  ],
  'Paper': [
    { name: 'Sada Paper', price: 90, desc: 'Crispy plain paper dosa', veg: true, spicy: false },
    { name: 'Cheese Sada Paper', price: 120, desc: 'Crispy plain paper dosa with cheese', veg: true, spicy: false },
    { name: 'Baby Paper', price: 60, desc: 'Mini crispy paper dosa', veg: true, spicy: false },
    { name: 'Cheese Garlic Paper', price: 130, desc: 'Paper dosa with garlic and cheese', veg: true, spicy: false },
    { name: 'Schezwan Sada Paper', price: 100, desc: 'Paper dosa with spicy schezwan sauce', veg: true, spicy: true },
    { name: 'Cheese Schezwan Sada', price: 130, desc: 'Paper dosa with schezwan sauce and cheese', veg: true, spicy: true },
    { name: 'Jeera Nylon', price: 80, desc: 'Thin nylon dosa with cumin', veg: true, spicy: false },
    { name: 'Nylon Paper', price: 80, desc: 'Extra thin and crispy dosa', veg: true, spicy: false },
    { name: 'Cheese Nylon Paper', price: 120, desc: 'Nylon dosa with cheese', veg: true, spicy: false },
    { name: 'Baby Nylon Paper', price: 60, desc: 'Mini thin nylon dosa', veg: true, spicy: false },
    { name: 'Mysore Sada Nylon', price: 100, desc: 'Nylon dosa with mysore chutney', veg: true, spicy: true },
    { name: 'Cheese Garlic Nylon', price: 140, desc: 'Nylon dosa with cheese and garlic', veg: true, spicy: false },
    { name: 'Schezwan Nylon', price: 100, desc: 'Nylon dosa with schezwan sauce', veg: true, spicy: true },
    { name: 'Cheese Baby Paper', price: 120, desc: 'Mini paper dosa with cheese', veg: true, spicy: false },
    { name: 'Cheese Schezwan Nylon', price: 130, desc: 'Nylon dosa with schezwan and cheese', veg: true, spicy: true },
    { name: 'Cheese Chilli Garlic Nylon', price: 140, desc: 'Nylon dosa with cheese, chilli and garlic', veg: true, spicy: true },
    { name: 'Limbu Mari Nylon', price: 90, desc: 'Nylon dosa with lemon and black pepper', veg: true, spicy: true },
    { name: 'Cheese Limbu Mari Nylon', price: 140, desc: 'Lemon and black pepper nylon dosa with cheese', veg: true, spicy: true },
    { name: 'Mari Nylon', price: 90, desc: 'Nylon dosa with black pepper', veg: true, spicy: true },
    { name: 'Cheese Mari Nylon', price: 130, desc: 'Nylon dosa with black pepper and cheese', veg: true, spicy: true },
    { name: 'Jeera Mari Nylon', price: 90, desc: 'Nylon dosa with cumin and black pepper', veg: true, spicy: true },
    { name: 'Cheese Jeera Mari Nylon', price: 140, desc: 'Nylon dosa with cumin, black pepper and cheese', veg: true, spicy: true },
  ],
  'Gravy Item': [
    { name: 'Mysore', price: 140, desc: 'Spicy mysore gravy', veg: true, spicy: true },
    { name: 'Vada Mysore', price: 160, desc: 'Vada served with mysore gravy', veg: true, spicy: true },
    { name: 'Cheese Mysore', price: 180, desc: 'Mysore gravy with cheese', veg: true, spicy: true },
    { name: 'Paneer Korma', price: 180, desc: 'Rich paneer korma gravy', veg: true, spicy: false },
    { name: 'Paneer Tikka Mysore', price: 200, desc: 'Paneer tikka in mysore gravy', veg: true, spicy: true },
    { name: 'Cheese Paneer Korma', price: 220, desc: 'Paneer korma gravy with cheese', veg: true, spicy: false },
    { name: 'Cheese Paneer Tikka Mysore', price: 240, desc: 'Paneer tikka mysore gravy with cheese', veg: true, spicy: true },
    { name: 'Cheese Korma', price: 200, desc: 'Korma gravy with cheese', veg: true, spicy: false },
    { name: 'Cheese Gotale', price: 200, desc: 'Cheese gotale gravy', veg: true, spicy: false },
    { name: 'Cheese Patra', price: 220, desc: 'Cheese patra gravy', veg: true, spicy: false },
    { name: 'Jk Special Garlic Fry', price: 240, desc: 'Special garlic fry gravy', veg: true, spicy: false },
  ],
  'Fancy Dosa': [
    { name: 'Jini Roll Dosa', price: 180, desc: 'Mumbai street style jini dosa', veg: true, spicy: true },
    { name: 'Mexican Masala Dosa', price: 180, desc: 'Dosa with mexican style filling', veg: true, spicy: true },
    { name: 'Cheese Masala Dosa', price: 180, desc: 'Masala dosa with loaded cheese', veg: true, spicy: false },
    { name: 'Palak Dosa', price: 180, desc: 'Spinach flavoured dosa', veg: true, spicy: false },
    { name: 'Aloo Paneer Dosa', price: 200, desc: 'Dosa with potato and paneer filling', veg: true, spicy: false },
    { name: 'Swati Sadi Dosa', price: 210, desc: 'Special swati dosa', veg: true, spicy: false },
    { name: 'Cheese Swati Sadi Dosa', price: 250, desc: 'Special swati dosa with cheese', veg: true, spicy: false },
    { name: 'Gulab Jamun Dosa', price: 160, desc: 'Sweet dosa with gulab jamun', veg: true, spicy: false },
    { name: 'Cheese Swati Dosa', price: 250, desc: 'Special cheese swati dosa', veg: true, spicy: false },
    { name: 'Cheese Palak Paneer', price: 260, desc: 'Spinach dosa with paneer and cheese', veg: true, spicy: false },
    { name: 'Cheese Aloo Palak', price: 260, desc: 'Spinach dosa with potato and cheese', veg: true, spicy: false },
    { name: 'Pav Bhaji Dosa', price: 200, desc: 'Dosa with pav bhaji filling', veg: true, spicy: true },
  ]
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Classic Dosas');
  const categories = Object.keys(menuData);

  return (
    <div className="menu-page">
      <div className="menu-hero">
        <div className="container">
          <div className="menu-hero-badge">100% Pure Vegetarian</div>
          <h1 className="menu-hero-title">Our Menu</h1>
          <p className="menu-hero-desc">Fresh, authentic South Indian flavors prepared daily with quality ingredients</p>
        </div>
      </div>

      <div className="menu-body container">
        {/* Category Tabs */}
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="items-grid">
          {menuData[activeCategory].map((item, i) => (
            <div key={i} className="item-card">
              <div className="item-badges">
                <span className="veg-badge">🟢 Veg</span>
                {item.spicy && <span className="spicy-badge">🌶️ Spicy</span>}
              </div>
              <h3 className="item-name">{item.name}</h3>
              <p className="item-desc">{item.desc}</p>
              <div className="item-footer">
                <span className="item-price">₹{item.price}</span>
                <button className="item-order-btn">Add to Order</button>
              </div>
            </div>
          ))}
        </div>

        <div className="menu-note">
          <p>🕐 All items freshly prepared · 🌿 100% Pure Vegetarian · 💬 Customise spice level on request</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
