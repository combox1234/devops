const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Trip = require('../models/Trip');
const { ensureAuthenticated } = require('../middleware/auth');

// Create booking
router.post('/create', ensureAuthenticated, async (req, res) => {
  try {
    const { tripId, guests, checkIn, checkOut, specialRequests } = req.body;
    const trip = await Trip.findById(tripId);

    if (!trip) {
      req.flash('error_msg', 'Trip not found.');
      return res.redirect('/trips');
    }

    const checkInDate = new Date(checkIn);
const checkOutDate = new Date(checkOut);
const nights = Math.max(1, Math.round((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)));
const totalPrice = trip.price * Number(guests) * nights;

const booking = new Booking({
  user: req.user._id,
  trip: tripId,
  guests: Number(guests),
  checkIn: checkInDate,
  checkOut: checkOutDate,
  nights,
  totalPrice,
  specialRequests
    });

    await booking.save();
    req.flash('success_msg', `Booking confirmed! Your reference is ${booking.bookingRef}`);
    res.redirect('/dashboard');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Booking failed. Please try again.');
    res.redirect('/trips');
  }
});

// Cancel booking
router.post('/cancel/:id', ensureAuthenticated, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      req.flash('error_msg', 'Booking not found.');
      return res.redirect('/dashboard');
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      req.flash('error_msg', 'Unauthorized action.');
      return res.redirect('/dashboard');
    }

    if (booking.status === 'cancelled') {
      req.flash('error_msg', 'This booking is already cancelled.');
      return res.redirect('/dashboard');
    }

    booking.status = 'cancelled';
    await booking.save();
    req.flash('success_msg', `Booking ${booking.bookingRef} has been cancelled.`);
    res.redirect('/dashboard');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Could not cancel booking.');
    res.redirect('/dashboard');
  }
});

// View single booking
router.get('/:id', ensureAuthenticated, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('trip');
    if (!booking || booking.user.toString() !== req.user._id.toString()) {
      req.flash('error_msg', 'Booking not found.');
      return res.redirect('/dashboard');
    }
    res.render('bookings/show', { booking, page: 'dashboard' });
  } catch (err) {
    console.error(err);
    res.redirect('/dashboard');
  }
});

module.exports = router;
