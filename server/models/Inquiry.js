const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
    trim: true
  },
  inquiryType: {
    type: String,
    enum: ['reservation', 'catering', 'event', 'general', 'complaint', 'franchise'],
    default: 'general'
  },
  partySize: {
    type: Number
  },
  preferredDate: {
    type: Date
  },
  preferredTime: {
    type: String
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    maxlength: 2000
  },
  status: {
    type: String,
    enum: ['pending', 'contacted', 'resolved'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Inquiry', inquirySchema);
