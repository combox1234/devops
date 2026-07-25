const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
  title: { type: String, required: true },
  destination: { type: String, required: true },
  country: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: Number, required: true }, // in days
  maxGuests: { type: Number, default: 10 },
  category: { 
    type: String, 
    enum: ['Beach', 'Mountain', 'City', 'Nature', 'Cultural', 'Adventure', 'Romantic'],
    required: true 
  },
  image: { type: String, required: true },
  gallery: [{ type: String }],
  highlights: [{ type: String }],
  includes: [{ type: String }],
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  available: { type: Boolean, default: true },
  startDates: [{ type: Date }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Trip', TripSchema);
