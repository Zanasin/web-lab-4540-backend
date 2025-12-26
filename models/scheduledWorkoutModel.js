const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const scheduledWorkoutSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    trainerId: { type: Schema.Types.ObjectId, ref: 'Trainer', required: true },

    scheduledAt: { type: Date, required: true },

    workoutType: {
      type: String,
      enum: ['yoga', 'cardio', 'strength', 'pilates', 'crossfit'],
      required: true
    },

    workoutId: { type: Schema.Types.ObjectId, ref: 'Workout' },
    customWorkoutTitle: { type: String },

    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled'],
      default: 'scheduled'
    },

    notes: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ScheduledWorkout', scheduledWorkoutSchema);
