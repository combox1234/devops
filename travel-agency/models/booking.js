// Import mongoose — the library that talks to MongoDB
const mongoose = require('mongoose')

// Define the shape of a booking — called a "Schema"
// Like a form template — every booking must have these fields
const bookingSchema = new mongoose.Schema({

  name:        { type: String, required: true },
  email:       { type: String, required: true },
  destination: { type: String, required: true },
  date:        { type: String, required: true },
  people:      { type: Number, required: true },
  phone:       { type: String, required: true },

  // automatically saves when the booking was made
  createdAt:   { type: Date, default: Date.now }

})

// Turn the schema into a Model
// This is what we use to save/fetch/delete data
const Booking = mongoose.model('Booking', bookingSchema)

// Export so other files can use it
module.exports = Booking
