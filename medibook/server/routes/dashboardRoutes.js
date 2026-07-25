const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const User = require('../models/User');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// GET /api/dashboard/stats
router.get('/stats', [auth, admin], async (req, res) => {
    try {
        const totalAppointments = await Appointment.countDocuments();
        const confirmedAppointments = await Appointment.countDocuments({ status: 'confirmed' });
        const cancelledAppointments = await Appointment.countDocuments({ status: 'cancelled' });
        const totalDoctors = await Doctor.countDocuments();
        const totalPatients = await User.countDocuments({ role: 'patient' });

        res.json({
            totalAppointments,
            confirmedAppointments,
            cancelledAppointments,
            totalDoctors,
            totalPatients
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
