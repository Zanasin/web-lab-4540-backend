const Trainer = require('../models/trainerModel');

// GET /api/trainers?available=true&specialization=yoga
const getTrainers = async (req, res) => {
  try {
    const { available, specialization } = req.query;
    const filter = {};

    if (available !== undefined) filter.available = available === 'true';
    if (specialization) filter.specialization = specialization; // matches in array

    const trainers = await Trainer.find(filter).sort({ createdAt: -1 });
    res.status(200).json(trainers);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ error: 'No such trainer' });
    res.status(200).json(trainer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const createTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.create(req.body);
    res.status(200).json(trainer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updateTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findOneAndUpdate(
      { _id: req.params.id },
      { ...req.body },
      { new: true, runValidators: true }
    );
    if (!trainer) return res.status(404).json({ error: 'No such trainer' });
    res.status(200).json(trainer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findOneAndDelete({ _id: req.params.id });
    if (!trainer) return res.status(404).json({ error: 'No such trainer' });
    res.status(200).json(trainer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { getTrainers, getTrainer, createTrainer, updateTrainer, deleteTrainer };
