import React, { useState } from 'react';
import './Gallery.css';

const galleryItems = [
  { id: 1, category: 'food', emoji: '🌶️', title: 'Spicy Masala Dosa', desc: 'Our signature crispy dosa with extra spicy potato filling' },
  { id: 2, category: 'food', emoji: '🍕', title: 'Dosa Pizza', desc: 'Our viral fusion creation — a must try!' },
  { id: 3, category: 'food', emoji: '🌯', title: 'Dosa Rolls', desc: 'Crispy rolled dosas with grated cheese topping' },
  { id: 4, category: 'food', emoji: '🫓', title: 'Masala Dosa', desc: 'Classic crispy dosa with aromatic potato masala' },
  { id: 5, category: 'ambiance', emoji: '🌙', title: 'Night Ambiance', desc: 'Our beautiful open-air dining under the stars' },
  { id: 6, category: 'ambiance', emoji: '🎡', title: 'Swing Seating', desc: 'Unique swing seats — great for photos and fun!' },
  { id: 7, category: 'ambiance', emoji: '✨', title: 'Fairy Light Décor', desc: 'Decorated with warm fairy lights for a magical feel' },
  { id: 8, category: 'ambiance', emoji: '🌿', title: 'Outdoor Seating', desc: 'Spacious outdoor dining with colorful chairs' },
  { id: 9, category: 'food', emoji: '🧀', title: 'Cheese Dosa', desc: 'Melted cheese overload on a crispy golden dosa' },
  { id: 10, category: 'food', emoji: '☕', title: 'Filter Coffee', desc: 'Authentic South Indian filter coffee' },
  { id: 11, category: 'ambiance', emoji: '🏮', title: 'JK Signage', desc: 'Our iconic glowing red signage at night' },
  { id: 12, category: 'food', emoji: '🟤', title: 'Sambar & Chutneys', desc: 'Fresh daily sambar with coconut and tomato chutneys' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'all' ? galleryItems : galleryItems.filter(i => i.category === filter);

  return (
    <div className="gallery-page">
      <div className="gallery-hero">
        <div className="container">
          <h1>Gallery</h1>
          <p>A glimpse into the JK Spicy Dosa Cafe experience</p>
        </div>
      </div>

      <div className="gallery-body container">
        <div className="gallery-filters">
          {['all', 'food', 'ambiance'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? '🌶️ All' : f === 'food' ? '🍽️ Food' : '✨ Ambiance'}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filtered.map(item => (
            <div
              key={item.id}
              className="gallery-item"
              onClick={() => setLightbox(item)}
            >
              <div className="gallery-thumb">
                <div className="gallery-emoji">{item.emoji}</div>
                <div className="gallery-overlay">
                  <span>View</span>
                </div>
              </div>
              <div className="gallery-caption">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-note">
          <p>📸 Upload your photos and tag us on Instagram <strong>@jkspicydosacafe</strong></p>
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <div className="lightbox-img">{lightbox.emoji}</div>
            <h2>{lightbox.title}</h2>
            <p>{lightbox.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
