const mongoose = require('mongoose');

const requiredText = { type: String, required: true, trim: true };

const courseSchema = new mongoose.Schema({
  title: requiredText,
  description: requiredText,
  instructorName: requiredText,
  price: { type: Number, required: true, min: 0, validate: Number.isFinite },
  category: requiredText,
  enrolledStudents: {
    type: Number, required: true, default: 0, min: 0,
    validate: Number.isSafeInteger
  }
}, { versionKey: false });

module.exports = mongoose.model('Courses', courseSchema, 'courses');
