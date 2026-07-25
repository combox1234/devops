// ─────────────────────────────────────────
// IMPORTS — bring in the libraries we need
// ─────────────────────────────────────────

// express — our web server
const express = require('express')

// mongoose — connects to MongoDB
const mongoose = require('mongoose')

// dotenv — reads our .env file
require('dotenv').config()

// our bookings routes
const bookingRoutes = require('./routes/bookings')

// ─────────────────────────────────────────
// SETUP — configure the server
// ─────────────────────────────────────────

// create the express app
const app = express()

// this tells Express to understand JSON data
// when the frontend sends form data, it comes as JSON
// without this line, req.body would be undefined
app.use(express.json())

// this tells Express to serve everything in /public
// automatically — so index.html, style.css, script.js
// are all accessible in the browser
app.use(express.static('public'))

// ─────────────────────────────────────────
// ROUTES — tell Express which file handles
// which URL
// ─────────────────────────────────────────

// anything starting with /bookings
// goes to routes/bookings.js
app.use('/bookings', bookingRoutes)

// ─────────────────────────────────────────
// DATABASE — connect to MongoDB
// ─────────────────────────────────────────

// process.env.MONGO_URI reads from your .env file
mongoose.connect('mongodb://localhost:27017/travelagency')
  .then(() => {
    console.log('✅ Connected to MongoDB!')
  })
  .catch((error) => {
    console.log('❌ MongoDB connection failed:', error)
  })

// ─────────────────────────────────────────
// START SERVER — begin listening for requests
// ─────────────────────────────────────────

// process.env.PORT reads from your .env file (3000)
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})