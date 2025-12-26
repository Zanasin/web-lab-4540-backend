const User = require('../models/userModel');
const Trainer = require('../models/trainerModel');
const ScheduledWorkout = require('../models/scheduledWorkoutModel');

const createSchedule = async (req, res) => {
  try {
    const {
      userId,
      trainerId,
      scheduledAt,
      workoutType,
      workoutId,
      customWorkoutTitle,
      notes
    } = req.body;

    if (!userId || !trainerId || !scheduledAt || !workoutType) {
      return res.status(400).json({ error: 'userId, trainerId, scheduledAt, workoutType are required' });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Membership check: only premium/elite
    if (user.membershipType === 'basic') {
      return res.status(403).json({ error: 'Basic members cannot schedule workouts' });
    }

    const trainer = await Trainer.findById(trainerId);
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });

    if (!trainer.available) {
      return res.status(400).json({ error: 'Trainer is not available' });
    }

    if (!trainer.specialization.includes(workoutType)) {
      return res.status(400).json({ error: 'Trainer specialization does not match workoutType' });
    }

    const when = new Date(scheduledAt);

    const trainerConflict = await ScheduledWorkout.findOne({
      trainerId,
      scheduledAt: when,
      status: 'scheduled'
    });
    if (trainerConflict) {
      return res.status(409).json({ error: 'Trainer already booked at this time' });
    }

    const userConflict = await ScheduledWorkout.findOne({
      userId,
      scheduledAt: when,
      status: 'scheduled'
    });
    if (userConflict) {
      return res.status(409).json({ error: 'User already has a scheduled workout at this time' });
    }

    const scheduled = await ScheduledWorkout.create({
      userId,
      trainerId,
      scheduledAt: when,
      workoutType,
      workoutId,
      customWorkoutTitle,
      notes
    });

    res.status(200).json(scheduled);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { createSchedule };
