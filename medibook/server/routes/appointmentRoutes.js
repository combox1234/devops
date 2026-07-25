const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// POST /api/appointments
router.post('/', auth, async (req, res) => {
    try {
        const { doctorId, date, timeSlot, notes } = req.body;
        
        // check if already booked
        const existing = await Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'cancelled' } });
        if (existing) {
            return res.status(400).json({ message: 'Slot already booked' });
        }

        const newAppointment = new Appointment({
            patientId: req.user.id,
            doctorId,
            date,
            timeSlot,
            notes,
            status: 'confirmed' // default auto-confirm or pending based on logic. Let's do confirmed for simplicity.
        });
        
        await newAppointment.save();
        res.status(201).json(newAppointment);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /api/appointments/my
router.get('/my', auth, async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.user.id })
            .populate('doctorId', 'name department specialization image')
            .sort({ date: 1, timeSlot: 1 });
        res.json(appointments);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// PUT /api/appointments/:id/cancel
router.put('/:id/cancel', auth, async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        
        // Add 2 hr logic
        const apptDate = new Date(`${appointment.date} ${appointment.timeSlot}`); // very basic parsing
        const now = new Date();
        const diffHours = (apptDate - now) / (1000 * 60 * 60);

        if (diffHours < 2 && appointment.status !== 'cancelled') {
             // Admin can bypass, patient cannot
             if(req.user.role !== 'admin'){
                 return res.status(400).json({ message: 'Cannot cancel within 2 hours of the appointment' });
             }
        }

        if(req.user.role !== 'admin' && appointment.patientId.toString() !== req.user.id) {
             return res.status(403).json({ message: 'Unauthorized' });
        }

        appointment.status = 'cancelled';
        await appointment.save();
        res.json(appointment);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /api/appointments/all (Admin)
router.get('/all', [auth, admin], async (req, res) => {
    try {
         const appointments = await Appointment.find()
            .populate('patientId', 'name email')
            .populate('doctorId', 'name department specialization')
            .sort({ date: 1 });
         res.json(appointments);
    } catch(err) {
         res.status(500).json({ message: 'Server error' });
    }
});

// PUT /api/appointments/:id/confirm (Admin)
router.put('/:id/confirm', [auth, admin], async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

        appointment.status = 'confirmed';
        await appointment.save();
        res.json(appointment);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
