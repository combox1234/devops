const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const doctorsData = [
    { name: "Dr. Sarah Jenkins", specialization: "Cardiologist", department: "Cardiology", experience: 12, availableSlots: ["09:00 AM", "10:00 AM", "02:00 PM"], rating: 4.8 },
    { name: "Dr. Mark Rylance", specialization: "Dermatologist", department: "Dermatology", experience: 8, availableSlots: ["10:00 AM", "11:00 AM", "03:00 PM"], rating: 4.5 },
    { name: "Dr. Anita Desai", specialization: "Neurologist", department: "Neurology", experience: 15, availableSlots: ["09:00 AM", "01:00 PM", "04:00 PM"], rating: 4.9 },
    { name: "Dr. James Wong", specialization: "Orthopedic Surgeon", department: "Orthopedics", experience: 20, availableSlots: ["08:00 AM", "11:30 AM", "02:30 PM"], rating: 4.7 },
    { name: "Dr. Emily Chen", specialization: "Pediatrician", department: "Pediatrics", experience: 10, availableSlots: ["09:00 AM", "12:00 PM", "03:00 PM"], rating: 4.6 },
    { name: "Dr. Robert Fox", specialization: "Gynecologist", department: "Gynecology", experience: 14, availableSlots: ["10:30 AM", "01:30 PM", "04:30 PM"], rating: 4.4 },
    { name: "Dr. Olivia Bennett", specialization: "ENT Specialist", department: "ENT", experience: 7, availableSlots: ["09:30 AM", "11:30 AM", "02:00 PM"], rating: 4.5 },
    { name: "Dr. William Patel", specialization: "General Physician", department: "General Medicine", experience: 25, availableSlots: ["08:30 AM", "10:30 AM", "05:00 PM"], rating: 4.9 },
    { name: "Dr. Sophia Martinez", specialization: "Ophthalmologist", department: "Ophthalmology", experience: 11, availableSlots: ["09:00 AM", "12:00 PM", "03:30 PM"], rating: 4.8 },
    { name: "Dr. Daniel Kim", specialization: "Dentist", department: "Dentistry", experience: 9, availableSlots: ["10:00 AM", "01:00 PM", "04:00 PM"], rating: 4.7 }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Doctor.deleteMany({});
        await Appointment.deleteMany({});

        // Create Admin User
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);
        const adminUser = new User({
            name: "Admin User",
            email: "admin@medibook.com",
            password: hashedPassword,
            role: "admin"
        });
        await adminUser.save();

        // Create Patient User
        const patientHashedPassword = await bcrypt.hash('patient123', salt);
        const patientUser = new User({
            name: "John Doe",
            email: "john@example.com",
            password: patientHashedPassword,
            role: "patient"
        });
        await patientUser.save();

        // Insert Doctors
        const insertedDoctors = await Doctor.insertMany(doctorsData);

        // Date logic for appointments (use tomorrow)
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateString = tomorrow.toISOString().split('T')[0];

        // Insert Appointments
        const appointmentsData = [
            { patientId: patientUser._id, doctorId: insertedDoctors[0]._id, date: dateString, timeSlot: "09:00 AM", status: "confirmed", notes: "Regular checkup" },
            { patientId: patientUser._id, doctorId: insertedDoctors[1]._id, date: dateString, timeSlot: "10:00 AM", status: "pending", notes: "Skin rash" },
            { patientId: patientUser._id, doctorId: insertedDoctors[2]._id, date: dateString, timeSlot: "09:00 AM", status: "cancelled", notes: "Headaches" },
            { patientId: patientUser._id, doctorId: insertedDoctors[3]._id, date: dateString, timeSlot: "08:00 AM", status: "confirmed", notes: "Knee pain" },
            { patientId: patientUser._id, doctorId: insertedDoctors[4]._id, date: dateString, timeSlot: "09:00 AM", status: "pending", notes: "Vaccination" }
        ];
        await Appointment.insertMany(appointmentsData);

        console.log('Database seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
