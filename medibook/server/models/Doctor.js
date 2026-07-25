const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    department: { type: String, required: true },
    experience: { type: Number, required: true }, // years
    availableSlots: [{ type: String }], // Array of strings e.g. "09:00 AM", "10:00 AM" to represent recurring daily available times
    rating: { type: Number, default: 0 },
    image: { type: String, default: 'placeholder' } // Initials or placeholder url
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
