const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');
const Booking = require('../models/Booking');
const { ensureAuthenticated } = require('../middleware/auth');

// Home page
router.get('/', async (req, res) => {
  try {
    const featuredTrips = await Trip.find({ featured: true }).limit(6);
    const allTrips = await Trip.find().limit(8);
    res.render('index', { featuredTrips, allTrips, page: 'home' });
  } catch (err) {
    console.error(err);
    res.render('index', { featuredTrips: [], allTrips: [], page: 'home' });
  }
});

// Dashboard
router.get('/dashboard', ensureAuthenticated, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('trip')
      .sort({ createdAt: -1 });
    res.render('dashboard', { bookings, page: 'dashboard' });
  } catch (err) {
    console.error(err);
    res.render('dashboard', { bookings: [], page: 'dashboard' });
  }
});

// Seed data route (development only)
router.get('/seed', async (req, res) => {
  try {
    await Trip.deleteMany({});
    const trips = [
      {
        title: 'Santorini Sunset Escape',
        destination: 'Santorini',
        country: 'Greece',
        description: 'Experience the magic of Santorini with its iconic white-washed buildings, crystal-clear waters, and breathtaking sunsets over the Aegean Sea.',
        price: 2499,
        duration: 7,
        maxGuests: 12,
        category: 'Romantic',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
        highlights: ['Oia Sunset viewing', 'Wine tasting', 'Caldera boat tour', 'Black sand beaches'],
        includes: ['Hotel', 'Breakfast', 'Airport transfer', 'Guided tours'],
        rating: 4.9,
        reviewCount: 234,
        featured: true,
        startDates: [new Date('2026-06-01'), new Date('2026-07-01'), new Date('2026-08-01')]
      },
      {
        title: 'Bali Spiritual Journey',
        destination: 'Bali',
        country: 'Indonesia',
        description: 'Immerse yourself in the spiritual beauty of Bali — ancient temples, lush rice terraces, traditional dance, and world-class wellness retreats.',
        price: 1899,
        duration: 10,
        maxGuests: 15,
        category: 'Cultural',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
        highlights: ['Ubud temples', 'Rice terrace trek', 'Traditional cooking class', 'Spa retreat'],
        includes: ['Villa accommodation', 'Daily breakfast', 'Cultural guide', 'Airport transfer'],
        rating: 4.8,
        reviewCount: 312,
        featured: true,
        startDates: [new Date('2026-05-15'), new Date('2026-06-15'), new Date('2026-09-01')]
      },
      {
        title: 'Swiss Alps Adventure',
        destination: 'Interlaken',
        country: 'Switzerland',
        description: 'Conquer the majestic Swiss Alps with thrilling adventures — skydiving, paragliding, mountain hiking, and stunning glacier views.',
        price: 3299,
        duration: 8,
        maxGuests: 10,
        category: 'Adventure',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        highlights: ['Paragliding', 'Jungfraujoch visit', 'Lake Thun boat ride', 'Ski lessons'],
        includes: ['Chalet stay', 'All meals', 'Adventure gear', 'Rail pass'],
        rating: 4.9,
        reviewCount: 178,
        featured: true,
        startDates: [new Date('2026-12-01'), new Date('2027-01-01'), new Date('2027-02-01')]
      },
      {
        title: 'Maldives Overwater Bliss',
        destination: 'Maldives',
        country: 'Maldives',
        description: 'Live the dream in a luxurious overwater bungalow surrounded by turquoise lagoons, vibrant coral reefs, and pristine white sand beaches.',
        price: 4599,
        duration: 6,
        maxGuests: 2,
        category: 'Beach',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800',
        highlights: ['Overwater villa', 'Snorkeling & diving', 'Sunset dolphin cruise', 'Private beach'],
        includes: ['Overwater bungalow', 'Full board', 'Seaplane transfer', 'Snorkel gear'],
        rating: 5.0,
        reviewCount: 89,
        featured: true,
        startDates: [new Date('2026-05-01'), new Date('2026-07-01'), new Date('2026-10-01')]
      },
      {
        title: 'Kyoto Cultural Immersion',
        destination: 'Kyoto',
        country: 'Japan',
        description: 'Step back in time in ancient Kyoto — wandering through bamboo forests, geisha districts, and hundreds of stunning temples and shrines.',
        price: 2799,
        duration: 9,
        maxGuests: 12,
        category: 'Cultural',
        image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800',
        highlights: ['Fushimi Inari gates', 'Arashiyama bamboo', 'Tea ceremony', 'Geisha district'],
        includes: ['Ryokan stay', 'Breakfast & dinner', 'JR Pass', 'English guide'],
        rating: 4.8,
        reviewCount: 256,
        featured: false,
        startDates: [new Date('2026-04-01'), new Date('2026-11-01')]
      },
      {
        title: 'Patagonia Wilderness Trek',
        destination: 'Torres del Paine',
        country: 'Chile',
        description: 'Explore one of the world\'s last great wildernesses — towering granite peaks, vast glaciers, electric-blue lakes and unforgettable trekking.',
        price: 3199,
        duration: 12,
        maxGuests: 8,
        category: 'Nature',
        image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
        highlights: ['W-Trek', 'Grey Glacier', 'Wildlife spotting', 'Puma territory'],
        includes: ['Lodge accommodation', 'All meals', 'Trekking guide', 'Park fees'],
        rating: 4.7,
        reviewCount: 143,
        featured: false,
        startDates: [new Date('2026-11-01'), new Date('2026-12-15')]
      },
      {
        title: 'Morocco Desert Magic',
        destination: 'Marrakech & Sahara',
        country: 'Morocco',
        description: 'From the bustling medinas of Marrakech to sleeping under stars in the vast Sahara — Morocco will bewitch your senses at every turn.',
        price: 1699,
        duration: 8,
        maxGuests: 14,
        category: 'Cultural',
        image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800',
        highlights: ['Sahara camel trek', 'Djemaa el-Fna', 'Atlas Mountains', 'Souk shopping'],
        includes: ['Riad & desert camp', 'Breakfast', '4x4 transport', 'Local guide'],
        rating: 4.6,
        reviewCount: 198,
        featured: false,
        startDates: [new Date('2026-04-15'), new Date('2026-09-15'), new Date('2026-10-15')]
      },
      {
        title: 'Costa Rica Eco Adventure',
        destination: 'Costa Rica',
        country: 'Costa Rica',
        description: 'Zip-line through cloud forests, surf Pacific waves, spot sloths and toucans, and unwind in natural hot springs in incredible Costa Rica.',
        price: 2099,
        duration: 10,
        maxGuests: 12,
        category: 'Adventure',
        image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800',
        highlights: ['Arenal volcano', 'Cloud forest zip-line', 'Surfing lessons', 'Wildlife tour'],
        includes: ['Eco-lodge', 'Breakfast & dinner', 'All activities', 'Transport'],
        rating: 4.7,
        reviewCount: 167,
        featured: false,
        startDates: [new Date('2026-06-01'), new Date('2026-07-15'), new Date('2026-08-15')]
      }
    ];
    
    await Trip.insertMany(trips);
    res.json({ success: true, message: `${trips.length} trips seeded successfully!` });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

module.exports = router;
