const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
  guests: { type: Number, required: true, min: 1 },
checkIn: { type: Date, required: true },
checkOut: { type: Date, required: true },
nights: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'confirmed'
  },
  specialRequests: { type: String, default: '' },
  bookingRef: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});

// Generate booking reference
BookingSchema.pre('save', function(next) {
  if (!this.bookingRef) {
    this.bookingRef = 'TRV-' + Date.now().toString(36).toUpperCase() + 
                      Math.random().toString(36).substr(2, 4).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', BookingSchema);
