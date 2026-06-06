import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaHeart, FaStar, FaUsers } from 'react-icons/fa';
import './About.css';

const About = () => {
  const values = [
    { icon: <FaLeaf />, title: 'Pure Vegetarian', desc: 'We are 100% vegetarian — no compromise, ever. Every dish is prepared in a meat-free kitchen.' },
    { icon: <FaHeart />, title: 'Made with Love', desc: 'Each dosa is crafted fresh to order. We put our heart into every plate we serve.' },
    { icon: <FaStar />, title: 'Quality First', desc: 'Only the freshest ingredients make it to your plate. Quality is non-negotiable at JK.' },
    { icon: <FaUsers />, title: 'Family Friendly', desc: 'From toddlers to grandparents, our open-air setup with swings is designed for everyone.' },
  ];

  const team = [
    { name: 'JK Family', role: 'Founders & Owners', emoji: '👨‍🍳' },
    { name: 'Head Chef', role: 'South Indian Cuisine Expert', emoji: '🍳' },
    { name: 'Service Team', role: '15+ Dedicated Staff', emoji: '🤝' },
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <div className="about-hero-badge">Est. in Surat, Gujarat</div>
          <h1>Our Story</h1>
          <p>How a love for authentic dosas became Surat's most loved cafe</p>
        </div>
      </div>

      <div className="about-body">
        {/* Story */}
        <section className="story-section container">
          <div className="story-layout">
            <div className="story-visual">
              <div className="story-big-emoji">🌶️</div>
              <div className="story-badge-float">
                <span>10K+</span>
                <small>Happy Customers</small>
              </div>
            </div>
            <div className="story-text">
              <p className="section-subtitle" style={{textAlign:'left', marginBottom:'0.5rem'}}>About JK Spicy Dosa Cafe</p>
              <h2 className="section-title" style={{textAlign:'left', marginBottom:'1.5rem'}}>Born from a Passion for Authentic Flavors</h2>
              <p>JK Spicy Dosa Cafe was founded with a simple dream: to bring the authentic, bold flavors of South Indian cuisine to the streets of Surat, Gujarat. What started as a small venture quickly grew into one of Surat's most beloved dining destinations.</p>
              <br />
              <p>Our open-air setup, complete with swing seating, fairy lights, and a vibrant atmosphere, creates an experience that goes beyond just eating. We believe dining should be joyful, memorable, and bring people together.</p>
              <br />
              <p>Every dosa at JK is made fresh to order, using time-honored recipes combined with our own spicy Surati twist. From the classic Masala Dosa to our viral Dosa Pizza, there's something for every palate.</p>
              <div className="story-cta">
                <Link to="/menu" className="btn-primary">Explore Our Menu</Link>
                <Link to="/contact" className="btn-outline">Visit Us</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="values-section">
          <div className="container">
            <p className="section-subtitle">What We Stand For</p>
            <h2 className="section-title">Our Values</h2>
            <div className="values-grid">
              {values.map((v, i) => (
                <div key={i} className="value-card">
                  <div className="value-icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="team-section container">
          <p className="section-subtitle">The People Behind the Magic</p>
          <h2 className="section-title">Meet the Team</h2>
          <div className="team-grid">
            {team.map((t, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{t.emoji}</div>
                <h3>{t.name}</h3>
                <p>{t.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <div className="container">
            <h2>Come Experience JK Spicy Dosa Cafe</h2>
            <p>We'd love to serve you. Visit us any day, 7 AM to 11 PM.</p>
            <Link to="/contact" className="btn-primary">Get Directions & Book</Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
