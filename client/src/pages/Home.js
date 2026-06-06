import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaMapMarkerAlt, FaClock, FaPhone, FaArrowRight, FaUtensils, FaUsers, FaSmile, FaLeaf } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    axios.get('/api/feedback')
      .then(res => setTestimonials(res.data.data || []))
      .catch(() => {});
  }, []);

  const stats = [
    { icon: <FaUtensils />, value: '50+', label: 'Menu Items' },
    { icon: <FaUsers />, value: '500+', label: 'Daily Guests' },
    { icon: <FaSmile />, value: '10K+', label: 'Happy Customers' },
    { icon: <FaLeaf />, value: '100%', label: 'Pure Veg' },
  ];

  const highlights = [
    {
      emoji: '🌶️',
      title: 'Spicy Dosas',
      desc: 'Our signature crispy dosas loaded with bold South Indian spices and fresh fillings'
    },
    {
      emoji: '🍕',
      title: 'Dosa Pizza',
      desc: 'A unique fusion of classic dosa with pizza toppings — a Surat exclusive!'
    },
    {
      emoji: '🌯',
      title: 'Dosa Rolls',
      desc: 'Crispy rolled dosas stuffed with spiced vegetables, cheese, and chutneys'
    },
    {
      emoji: '🌿',
      title: 'Open Air Dining',
      desc: 'Dine under the stars with swings, fairy lights, and a vibrant atmosphere'
    },
  ];

  const menuPreview = [
    { name: 'Masala Dosa', price: '₹80', category: 'Classic', img: '🫓' },
    { name: 'Spicy Paneer Dosa', price: '₹120', category: 'Signature', img: '🌶️' },
    { name: 'Dosa Pizza', price: '₹150', category: 'Fusion', img: '🍕' },
    { name: 'Dosa Roll (4 pcs)', price: '₹100', category: 'Snacks', img: '🌯' },
    { name: 'Mysore Dosa', price: '₹90', category: 'Classic', img: '🧡' },
    { name: 'Cheese Dosa', price: '₹130', category: 'Kids Fav', img: '🧀' },
  ];

  const sampleTestimonials = [
    { name: 'Priya Shah', rating: 5, message: 'Best dosas in Surat! The spicy paneer dosa is absolutely divine. Loved the open-air seating with swings.', recommend: true },
    { name: 'Rahul Patel', rating: 5, message: 'Amazing food, super friendly staff. The dosa pizza is a must-try. Will definitely visit again!', recommend: true },
    { name: 'Anita Mehta', rating: 5, message: 'Brought my whole family here and everyone loved it. The ambiance is fantastic, especially at night.', recommend: true },
  ];

  const displayTestimonials = testimonials.length > 0 ? testimonials.slice(0, 3) : sampleTestimonials;

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-overlay" />
        </div>
        <div className="hero-content container">
          <div className="hero-badge">🌶️ Pure Veg • South Indian</div>
          <h1 className="hero-title">
            Surat's Most <br />
            <span className="hero-accent">Spicy Dosa</span><br />
            Experience
          </h1>
          <p className="hero-desc">
            Authentic South Indian dosas with bold Surati flavors. Open-air dining, swings, and unforgettable food — all under one roof at JK Spicy Dosa Cafe.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn-primary">
              Explore Menu <FaArrowRight />
            </Link>
            <Link to="/contact" className="btn-outline hero-outline">
              Book a Table
            </Link>
          </div>
          <div className="hero-info">
            <span><FaMapMarkerAlt /> Surat, Gujarat</span>
            <span><FaClock /> Open till 11 PM</span>
            <span><FaPhone /> +91 99999 99999</span>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-dot" />
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="highlights section-pad">
        <div className="container">
          <p className="section-subtitle">Why We're Different</p>
          <h2 className="section-title">What Makes Us Special</h2>
          <div className="highlights-grid">
            {highlights.map((h, i) => (
              <div key={i} className="highlight-card">
                <div className="highlight-emoji">{h.emoji}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="menu-preview section-pad dark-section">
        <div className="container">
          <p className="section-subtitle" style={{color: 'var(--gold-light)'}}>Fresh Every Day</p>
          <h2 className="section-title" style={{color: 'white'}}>Popular Dishes</h2>
          <div className="menu-grid">
            {menuPreview.map((item, i) => (
              <div key={i} className="menu-card">
                <div className="menu-emoji">{item.img}</div>
                <div className="menu-category">{item.category}</div>
                <h3 className="menu-name">{item.name}</h3>
                <div className="menu-footer">
                  <span className="menu-price">{item.price}</span>
                  <button className="menu-order">Order</button>
                </div>
              </div>
            ))}
          </div>
          <div className="menu-cta">
            <Link to="/menu" className="btn-primary">
              View Full Menu <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="gallery-strip section-pad">
        <div className="container">
          <p className="section-subtitle">See the Vibes</p>
          <h2 className="section-title">Our Restaurant</h2>
          <div className="strip-grid">
            <div className="strip-card tall">
              <div className="strip-placeholder" style={{background: 'linear-gradient(135deg, #b91c1c, #7f1d1d)'}}>
                <span>🌶️</span>
                <p>Open Air Dining</p>
              </div>
            </div>
            <div className="strip-col">
              <div className="strip-card">
                <div className="strip-placeholder" style={{background: 'linear-gradient(135deg, #d97706, #92400e)'}}>
                  <span>🍕</span>
                  <p>Dosa Pizza</p>
                </div>
              </div>
              <div className="strip-card">
                <div className="strip-placeholder" style={{background: 'linear-gradient(135deg, #065f46, #064e3b)'}}>
                  <span>🌯</span>
                  <p>Dosa Rolls</p>
                </div>
              </div>
            </div>
            <div className="strip-card tall">
              <div className="strip-placeholder" style={{background: 'linear-gradient(135deg, #1e3a5f, #1e40af)'}}>
                <span>✨</span>
                <p>Night Ambiance</p>
              </div>
            </div>
          </div>
          <div className="menu-cta">
            <Link to="/gallery" className="btn-outline">
              View Gallery <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials section-pad dark-section">
        <div className="container">
          <p className="section-subtitle" style={{color: 'var(--gold-light)'}}>Guest Reviews</p>
          <h2 className="section-title" style={{color: 'white'}}>What People Say</h2>
          <div className="testimonials-grid">
            {displayTestimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="t-stars">
                  {[...Array(t.rating)].map((_, j) => (
                    <FaStar key={j} />
                  ))}
                </div>
                <p className="t-message">"{t.message}"</p>
                <div className="t-author">
                  <div className="t-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <div className="t-name">{t.name}</div>
                    {t.recommend && <div className="t-badge">✓ Recommends</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="menu-cta">
            <Link to="/feedback" className="btn-primary">
              Share Your Experience <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Ready for a Spicy Adventure?</h2>
            <p>Visit us today or make a reservation for your family dinner</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary">Make a Reservation</Link>
              <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="btn-outline cta-wa">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
