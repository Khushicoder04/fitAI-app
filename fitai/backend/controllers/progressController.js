const Progress = require('../models/Progress');
const User = require('../models/User');
const { calculateBMI } = require('../utils/recommendationEngine');

// POST /api/progress
const saveProgress = async (req, res, next) => {
  try {
    const { weight, notes, metrics } = req.body;

    const user = await User.findById(req.user._id);
    const height = user.profile.height || 170;
    const bmi = calculateBMI(Number(weight), height);

    const entry = await Progress.create({
      user: req.user._id,
      weight: Number(weight),
      bmi,
      notes,
      metrics
    });

    // Update user's current weight
    await User.findByIdAndUpdate(req.user._id, { 'profile.weight': weight });

    res.status(201).json({ success: true, data: entry });
  } catch (err) {
    next(err);
  }
};

// GET /api/progress
const getProgress = async (req, res, next) => {
  try {
    // Pro users get full history; free users get last 7 entries
    const limit = req.user.isPro ? 0 : 7;
    const query = Progress.find({ user: req.user._id }).sort({ date: -1 });
    if (limit > 0) query.limit(limit);

    const records = await query;
    res.json({ success: true, data: records, isPro: req.user.isPro });
  } catch (err) {
    next(err);
  }
};

module.exports = { saveProgress, getProgress };
