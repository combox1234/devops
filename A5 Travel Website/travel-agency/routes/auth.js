const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/User');
const { forwardAuthenticated } = require('../middleware/auth');

// Login page
router.get('/login', forwardAuthenticated, (req, res) => {
  res.render('auth/login', { page: 'login' });
});

// Register page
router.get('/register', forwardAuthenticated, (req, res) => {
  res.render('auth/register', { page: 'register' });
});

// Register POST
router.post('/register', async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  // VALIDATION
  if (!name || !email || !password || !confirmPassword) {
    req.flash("error_msg", "Please fill all fields");
    return res.redirect("/");
  }

  if (password !== confirmPassword) {
    req.flash("error_msg", "Passwords do not match");
    return res.redirect("/");
  }

  if (password.length < 6) {
    req.flash("error_msg", "Password must be at least 6 characters");
    return res.redirect("/");
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      req.flash("error_msg", "Email already registered");
      return res.redirect("/");
    }

    const user = new User({ name, email, password });
    await user.save();

    req.flash("success_msg", "Account created successfully!");

    // ✅ OPTIONAL AUTO LOGIN
    req.login(user, (err) => {
      if (err) {
        console.log(err);
        return res.redirect("/");
      }
      return res.redirect("/");
    });

  } catch (err) {
    console.error(err);
    req.flash("error_msg", "Something went wrong");
    res.redirect("/");
  }
});

// Login POST
router.post('/login', (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/dashboard',
    failureRedirect: '/',
    failureFlash: true
  })(req, res, next);
});

// Logout
router.get('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.flash('success_msg', 'You have logged out successfully.');
    res.redirect('/');
  });
});

module.exports = router;
