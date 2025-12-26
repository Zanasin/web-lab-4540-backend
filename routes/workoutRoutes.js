const express = require('express');
const router = express.Router();

const {
  getWorkouts,
  getWorkout,
  createWorkout,
  deleteWorkout,
  updateWorkout
} = require('../controllers/workoutController');

router.get('/filter', async (req, res) => {
  try {
    const { difficulty } = req.query;
    const filter = {};
    if (difficulty) filter.difficulty = difficulty;

    const Workout = require('../models/workoutModel');
    const workouts = await Workout.find(filter).sort({ createdAt: -1 });
    res.status(200).json(workouts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', getWorkouts);
router.get('/:id', getWorkout);
router.post('/', createWorkout);
router.delete('/:id', deleteWorkout);
router.patch('/:id', updateWorkout);

module.exports = router;
