# MediBook Multispeciality Hospital

MediBook is a full-stack doctor appointment booking portal built using Node.js, Express.js, MongoDB for the backend and pure HTML, CSS, Vanilla JS for the frontend. No frontend frameworks are used.

## Features

- **Modern Clean UI:** Teal and soft-blue color palette with glassmorphism effects.
- **RESTful API Backend:** Node and Express server.
- **NoSQL Database:** MongoDB via Mongoose.
- **Vanilla Setup:** Uses pure HTML, CSS, JavaScript in the client folder.
- **Custom Calendar Booking:** Navigate months and book appointment slots securely.
- **Authentication:** JWT stored in localStorage. Patient and Admin roles supported.
- **Admin Dashboard:** Manage appointments with a custom CSS animated chart.

## Prerequisites
- Node.js (v16+)
- MongoDB running locally or a valid `MONGO_URI`.

## Project Structure
```
medibook/
├── client/          (Static HTML, CSS, JS files served by Express)
└── server/          (Node/Express API, Models, Routes)
```

## Setup Instructions

1. Clone or download the repository.
2. Navigate to the `server` directory: `cd server`
3. Install dependencies: `npm install`
4. Make sure MongoDB is running locally on port 27017, or edit `server/.env` to point to a valid Mongo connection string.
5. Seed the database (creates 10 doctors, 1 admin, 1 patient, and sample appointments):
   ```bash
   node seed.js
   ```
6. Start the server (Dev mode with nodemon):
   ```bash
   npm run dev
   ```
   Or standard node:
   ```bash
   npm start
   ```
7. Open a web browser and go to: `http://localhost:5000`

## Defaults Created by Seed Script

**Admin Login:**
- Email: `admin@medibook.com`
- Password: `admin123`

**Patient Login:**
- Email: `john@example.com`
- Password: `patient123`

## Author
Built by AI Assistant (Antigravity)
