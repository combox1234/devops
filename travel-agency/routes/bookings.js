// Import express
const express = require('express')

// A "router" is like a mini version of the server
// It handles a group of related routes
const router = express.Router()

// Import the Booking model we just created
const Booking = require('../models/booking')

// ─────────────────────────────────────────
// GET /bookings — fetch all bookings
// Called when browser wants to SEE all bookings
// ─────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    // find() gets ALL bookings from MongoDB
    const bookings = await Booking.find()

    // send them back as JSON
    res.json(bookings)

  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings' })
  }
})

// ─────────────────────────────────────────
// POST /bookings — save a new booking
// Called when user submits the booking form
// ─────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    // req.body contains the form data sent by user
    const booking = new Booking({
      name:        req.body.name,
      email:       req.body.email,
      destination: req.body.destination,
      date:        req.body.date,
      people:      req.body.people,
      phone:       req.body.phone
    })

    // save it to MongoDB
    await booking.save()

    // send back success message
    res.status(201).json({ message: 'Booking confirmed!', booking })

  } catch (error) {
    res.status(500).json({ message: 'Error saving booking' })
  }
})

// ─────────────────────────────────────────
// DELETE /bookings/:id — cancel a booking
// :id means the booking's unique MongoDB ID
// Called when user clicks "Cancel"
// ─────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    // findByIdAndDelete finds the booking by ID and removes it
    await Booking.findByIdAndDelete(req.params.id)

    res.json({ message: 'Booking cancelled!' })

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: error.message })
}
})

// Export the router so server.js can use it
module.exports = router
