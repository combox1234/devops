const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');

// All trips
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, duration, search } = req.query;
    let query = { available: true };

    if (category && category !== 'all') query.category = category;
    if (search) query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { destination: { $regex: search, $options: 'i' } },
      { country: { $regex: search, $options: 'i' } }
    ];
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (duration) {
      if (duration === 'short') query.duration = { $lte: 5 };
      else if (duration === 'medium') query.duration = { $gte: 6, $lte: 10 };
      else if (duration === 'long') query.duration = { $gte: 11 };
    }

    const trips = await Trip.find(query).sort({ rating: -1 });
    const categories = ['Beach', 'Mountain', 'City', 'Nature', 'Cultural', 'Adventure', 'Romantic'];
    res.render('trips/index', { trips, categories, filters: req.query, page: 'trips' });
  } catch (err) {
    console.error(err);
    res.render('trips/index', { trips: [], categories: [], filters: {}, page: 'trips' });
  }
});

// Single trip
router.get('/:id', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      req.flash('error_msg', 'Trip not found.');
      return res.redirect('/trips');
    }
    const relatedTrips = await Trip.find({ 
      category: trip.category, 
      _id: { $ne: trip._id },
      available: true 
    }).limit(3);
    res.render('trips/show', { trip, relatedTrips, page: 'trips' });
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Trip not found.');
    res.redirect('/trips');
  }
});

module.exports = router;
