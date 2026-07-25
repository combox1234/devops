# ✦ Voyara — Travel Agency Website

A full-stack travel agency web application built with **Node.js**, **Express**, **MongoDB**, and **EJS**.

---

## Features

- 🌍 Browse & search travel destinations with filters
- 🔐 User authentication (Register / Login / Logout)
- 📅 Book trips with guest count, date & special requests
- ❌ Cancel bookings from the dashboard
- 📊 Personal dashboard with booking history & stats
- 📱 Fully responsive design

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB + Mongoose                  |
| Auth       | Passport.js (Local Strategy) + bcryptjs |
| Sessions   | express-session + connect-flash     |
| Templating | EJS                                 |
| Fonts      | Cormorant Garamond + DM Sans        |
| Icons      | Font Awesome 6                      |

---

## Project Structure

```
travel-agency/
├── server.js              # Entry point
├── .env.example           # Environment variables template
├── models/
│   ├── User.js            # User schema
│   ├── Trip.js            # Trip schema
│   └── Booking.js         # Booking schema
├── routes/
│   ├── index.js           # Home & dashboard routes
│   ├── auth.js            # Login / register / logout
│   ├── trips.js           # Browse & view trips
│   └── bookings.js        # Create & cancel bookings
├── middleware/
│   ├── passport.js        # Passport config
│   └── auth.js            # Auth guards
├── views/
│   ├── index.ejs          # Home page
│   ├── dashboard.ejs      # User dashboard
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── auth/
│   │   ├── login.ejs
│   │   └── register.ejs
│   ├── trips/
│   │   ├── index.ejs      # Trip listing
│   │   └── show.ejs       # Trip detail + booking
│   └── bookings/
│       └── show.ejs       # Booking detail
└── public/
    ├── css/style.css
    └── js/main.js
```

---

## Getting Started

### 1. Prerequisites

- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 2. Install Dependencies

```bash
cd travel-agency
npm install
```

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/travelagency
SESSION_SECRET=change_this_to_a_long_random_string
```

### 4. Start MongoDB

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Ubuntu/Linux
sudo systemctl start mongod

# Or use MongoDB Atlas (cloud) — paste your connection string in .env
```

### 5. Run the Server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

### 6. Seed Sample Data

Visit in your browser:
```
http://localhost:3000/seed
```

This inserts 8 sample trips. Visit only once!

### 7. Open the App

```
http://localhost:3000
```

---

## Usage

1. **Browse trips** at `/trips` — filter by category, duration, or search
2. **Sign up** at `/auth/register`
3. **Book a trip** — click any trip → fill in the booking form
4. **Manage bookings** — go to Dashboard to view or cancel

---

## Customization

- **Add trips**: Use the seed route or insert directly via MongoDB
- **Styling**: Edit `public/css/style.css` — CSS variables at the top make theming easy
- **Add payments**: Integrate Stripe at `/bookings/create`
- **Admin panel**: Add an `isAdmin` field to `User` and protect admin routes

---

## Environment Variables

| Variable        | Description                          | Default                                    |
|----------------|--------------------------------------|--------------------------------------------|
| `PORT`          | Server port                         | `3000`                                     |
| `MONGODB_URI`   | MongoDB connection string           | `mongodb://localhost:27017/travelagency`   |
| `SESSION_SECRET`| Session encryption key              | (required — change in production)          |

---

## License

MIT — free to use and modify.
