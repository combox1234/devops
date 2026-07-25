const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// GET /api/doctors
router.get('/', async (req, res) => {
    try {
        const { department } = req.query;
        let query = {};
        if (department) {
            query.department = department;
        }
        
        // case insensitive search:
        // if Search was sent:
        const { search } = req.query;
        if (search) {
             query.$or = [
                 { name: { $regex: search, $options: 'i' } },
                 { specialization: { $regex: search, $options: 'i' } }
             ];
        }

        const doctors = await Doctor.find(query);
        res.json(doctors);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /api/doctors/:id/slots
router.get('/:id/slots', async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        
        const date = req.query.date; // expecting YYYY-MM-DD
        if (!date) return res.status(400).json({ message: 'Date is required' });

        // Get booked slots for this doctor on this date
        const bookedAppointments = await Appointment.find({
            doctorId: doctor._id,
            date: date,
            status: { $ne: 'cancelled' }
        });

        const bookedTimeSlots = bookedAppointments.map(app => app.timeSlot);

        // Map over doctor's base availableSlots, mark as booked if they appear in bookedTimeSlots
        const slotsWithStatus = doctor.availableSlots.map(time => {
            return {
                time,
                booked: bookedTimeSlots.includes(time)
            };
        });

        res.json(slotsWithStatus);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /api/doctors (Admin only)
router.post('/', [auth, admin], async (req, res) => {
    try {
        const newDoctor = new Doctor(req.body);
        const savedDoctor = await newDoctor.save();
        res.status(201).json(savedDoctor);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
