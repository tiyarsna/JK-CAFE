import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaClock, FaInstagram, FaFacebook, FaWhatsapp, FaPepperHot } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <FaPepperHot />
              </div>
              <h3>JK Spicy Dosa Cafe</h3>
              <p>Experience the authentic taste of South India with a spicy twist. Open-air dining, swings, and unforgettable flavors await you.</p>
              <div className="footer-social">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <FaFacebook />
                </a>
                <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/menu">Our Menu</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/feedback">Feedback</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Info */}
            <div className="footer-info">
              <h4>Visit Us</h4>
              <ul>
                <li>
                  <FaMapMarkerAlt />
                  <span>JK Spicy Dosa Cafe,<br />Surat, Gujarat - 395007<br />India</span>
                </li>
                <li>
                  <FaPhone />
                  <span>+91 99999 99999</span>
                </li>
                <li>
                  <FaClock />
                  <span>Mon – Sun: 7:00 AM – 11:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Map embed */}
            <div className="footer-map">
              <h4>Find Us</h4>
              <iframe
                title="JK Spicy Dosa Cafe Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.861!2d72.8311!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEwJzEyLjciTiA3MsKwNDknNTIuMCJF!5e0!3m2!1sen!2sin!4v1609459200000!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} JK Spicy Dosa Cafe. All rights reserved.</p>
          <p>Made with 🌶️ in Surat, Gujarat</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
