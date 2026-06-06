import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaPhone, FaClock, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    inquiryType: 'general', partySize: '',
    preferredDate: '', preferredTime: '', message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      await axios.post('/api/inquiry', form);
      setSubmitted(true);
      toast.success('Inquiry submitted! We\'ll contact you soon 🌶️');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>Make a reservation, ask a question, or plan your next visit</p>
        </div>
      </div>

      <div className="contact-body container">
        <div className="contact-layout">
          {/* Info */}
          <div className="contact-info">
            <h2>Visit Us</h2>

            <div className="info-card">
              <div className="info-icon"><FaMapMarkerAlt /></div>
              <div>
                <h3>Address</h3>
                <p>JK Spicy Dosa Cafe<br />Surat, Gujarat – 395007<br />India</p>
                <a href="https://maps.google.com/?q=Spicy+Dosa+Cafe+Surat" target="_blank" rel="noreferrer" className="map-link">
                  Get Directions →
                </a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaPhone /></div>
              <div>
                <h3>Phone</h3>
                <p>+91 99999 99999</p>
                <p>+91 88888 88888</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaEnvelope /></div>
              <div>
                <h3>Email</h3>
                <p>jkspicydosacafe@gmail.com</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaClock /></div>
              <div>
                <h3>Opening Hours</h3>
                <p>Monday – Sunday</p>
                <p className="hours">7:00 AM – 11:00 PM</p>
              </div>
            </div>

            <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="whatsapp-btn">
              <FaWhatsapp /> Chat on WhatsApp
            </a>

            {/* Map */}
            <div className="contact-map">
              <iframe
                title="JK Spicy Dosa Cafe Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.861!2d72.8311!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEwJzEyLjciTiA3MsKwNDknNTIuMCJF!5e0!3m2!1sen!2sin!4v1609459200000!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: '14px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon">🎉</div>
                <h2>Inquiry Received!</h2>
                <p>Thank you for reaching out. Our team will contact you within 24 hours to confirm your reservation or answer your query.</p>
                <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',inquiryType:'general',partySize:'',preferredDate:'',preferredTime:'',message:'' }); }}>
                  New Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h2>Send an Inquiry</h2>

                <div className="form-group">
                  <label>Inquiry Type</label>
                  <select name="inquiryType" value={form.inquiryType} onChange={handleChange}>
                    <option value="reservation">Table Reservation</option>
                    <option value="catering">Catering / Bulk Order</option>
                    <option value="event">Event Planning</option>
                    <option value="general">General Question</option>
                    <option value="franchise">Franchise Inquiry</option>
                    <option value="complaint">Complaint / Concern</option>
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                </div>

                {form.inquiryType === 'reservation' && (
                  <div className="form-row">
                    <div className="form-group">
                      <label>Party Size</label>
                      <input type="number" name="partySize" value={form.partySize} onChange={handleChange} placeholder="No. of guests" min="1" />
                    </div>
                    <div className="form-group">
                      <label>Preferred Date</label>
                      <input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange} />
                    </div>
                  </div>
                )}

                {form.inquiryType === 'reservation' && (
                  <div className="form-group">
                    <label>Preferred Time</label>
                    <select name="preferredTime" value={form.preferredTime} onChange={handleChange}>
                      <option value="">Select time</option>
                      <option value="07:00-09:00">7:00 AM – 9:00 AM (Breakfast)</option>
                      <option value="12:00-14:00">12:00 PM – 2:00 PM (Lunch)</option>
                      <option value="18:00-20:00">6:00 PM – 8:00 PM (Dinner)</option>
                      <option value="20:00-22:00">8:00 PM – 10:00 PM (Dinner)</option>
                    </select>
                  </div>
                )}

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us more about your inquiry, any special requests, dietary requirements, etc."
                    required
                  />
                </div>

                <button type="submit" className="btn-primary submit-btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Inquiry 🌶️'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
