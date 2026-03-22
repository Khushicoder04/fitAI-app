const { generateAdaptivePlan } = require('../utils/goalPlanner');
const User = require('../models/User');

// POST /api/goal/plan
const createGoalPlan = async (req, res, next) => {
  try {
    const { targetWeight, timeframeWeeks, goalText, experienceLevel } = req.body;
    const user = req.user;

    const currentWeight = user.profile?.weight;
    const height        = user.profile?.height;
    const age           = user.profile?.age;
    const gender        = user.profile?.gender || 'male';
    const activityLevel = user.profile?.activityLevel || 'moderate';

    if (!currentWeight || !height || !age) {
      return res.status(400).json({
        success: false,
        message: 'Please complete your profile (weight, height, age) on the Dashboard first.'
      });
    }

    if (!targetWeight || !timeframeWeeks) {
      return res.status(400).json({ success: false, message: 'targetWeight and timeframeWeeks are required.' });
    }

    if (timeframeWeeks < 2 || timeframeWeeks > 52) {
      return res.status(400).json({ success: false, message: 'Timeframe must be between 2 and 52 weeks.' });
    }

    const plan = generateAdaptivePlan({
      currentWeight: Number(currentWeight),
      targetWeight:  Number(targetWeight),
      timeframeWeeks: Number(timeframeWeeks),
      age: Number(age),
      height: Number(height),
      gender,
      activityLevel,
      experienceLevel: experienceLevel || 'beginner',
      goalText: goalText || '',
    });

    // Persist goal to user profile
    await User.findByIdAndUpdate(user._id, {
      'profile.goalPlan': {
        targetWeight: Number(targetWeight),
        timeframeWeeks: Number(timeframeWeeks),
        startDate: new Date(),
        direction: plan.meta.direction,
        createdAt: new Date(),
      }
    });

    res.json({ success: true, data: plan });
  } catch (err) {
    next(err);
  }
};

module.exports = { createGoalPlan };
