import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaStar } from 'react-icons/fa';
import './Feedback.css';

const Feedback = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', rating: 0,
    foodQuality: 0, service: 0, ambiance: 0,
    message: '', recommend: true, visitDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const setRating = (field, val) => setForm(prev => ({ ...prev, [field]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating) { toast.error('Please give us an overall rating!'); return; }
    if (!form.message.trim()) { toast.error('Please share your experience!'); return; }
    setLoading(true);
    try {
      await axios.post('/api/feedback', form);
      setSubmitted(true);
      toast.success('Thank you for your feedback! 🙏');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const StarRating = ({ field, label }) => (
    <div className="star-group">
      <label>{label}</label>
      <div className="stars">
        {[1,2,3,4,5].map(n => (
          <FaStar
            key={n}
            className={n <= form[field] ? 'star active' : 'star'}
            onClick={() => setRating(field, n)}
          />
        ))}
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="feedback-page">
        <div className="feedback-hero">
          <div className="container">
            <h1>Share Your Experience</h1>
          </div>
        </div>
        <div className="feedback-body container">
          <div className="success-card">
            <div className="success-icon">🙏</div>
            <h2>Thank You!</h2>
            <p>Your feedback has been received. We truly appreciate you taking the time to share your experience at JK Spicy Dosa Cafe.</p>
            <p className="success-sub">Your feedback helps us serve you better!</p>
            <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',rating:0,foodQuality:0,service:0,ambiance:0,message:'',recommend:true,visitDate:'' }); }}>
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-page">
      <div className="feedback-hero">
        <div className="container">
          <h1>Share Your Experience</h1>
          <p>Your feedback helps us improve and serve you better</p>
        </div>
      </div>

      <div className="feedback-body container">
        <div className="feedback-layout">
          <div className="feedback-form-wrap">
            <form onSubmit={handleSubmit} className="feedback-form">
              <h2>Leave a Review</h2>

              {/* Overall Rating */}
              <div className="overall-rating">
                <label>Overall Rating *</label>
                <div className="overall-stars">
                  {[1,2,3,4,5].map(n => (
                    <FaStar
                      key={n}
                      className={n <= form.rating ? 'star-lg active' : 'star-lg'}
                      onClick={() => setRating('rating', n)}
                    />
                  ))}
                </div>
                <div className="rating-labels">
                  <span>Poor</span><span>Excellent</span>
                </div>
              </div>

              {/* Sub-ratings */}
              <div className="sub-ratings">
                <StarRating field="foodQuality" label="Food Quality" />
                <StarRating field="service" label="Service" />
                <StarRating field="ambiance" label="Ambiance" />
              </div>

              {/* Personal Info */}
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>Visit Date</label>
                  <input type="date" name="visitDate" value={form.visitDate} onChange={handleChange} />
                </div>
              </div>

              <div className="form-group">
                <label>Your Experience *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your visit — what did you love? What can we improve?"
                  rows={5}
                  required
                />
              </div>

              <div className="form-check">
                <input type="checkbox" name="recommend" id="recommend" checked={form.recommend} onChange={handleChange} />
                <label htmlFor="recommend">I would recommend JK Spicy Dosa Cafe to my friends & family</label>
              </div>

              <button type="submit" className="btn-primary submit-btn" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Feedback 🌶️'}
              </button>
            </form>
          </div>

          {/* Sidebar info */}
          <div className="feedback-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-icon">⭐</div>
              <h3>Why Your Review Matters</h3>
              <p>Your honest feedback helps us maintain our quality and improve where needed. Every review is read by our team.</p>
            </div>
            <div className="sidebar-card">
              <div className="sidebar-icon">🎁</div>
              <h3>Returning Guests</h3>
              <p>Show us your feedback confirmation on your next visit and get a complimentary chai on us!</p>
            </div>
            <div className="sidebar-card">
              <div className="sidebar-icon">📱</div>
              <h3>Also Review on Google</h3>
              <p>Love us? Share your experience on Google Maps and help others discover JK Spicy Dosa Cafe!</p>
              <a href="https://g.page/r/review" target="_blank" rel="noreferrer" className="google-review-btn">
                Review on Google
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
