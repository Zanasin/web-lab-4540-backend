const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const trainerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    specialization: [
      { type: String, enum: ['yoga', 'cardio', 'strength', 'pilates', 'crossfit'] }
    ],
    experienceYears: { type: Number, min: 1 },
    hourlyRate: { type: Number, required: true, min: 10 },
    available: { type: Boolean, default: true },
    certifications: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Trainer', trainerSchema);
