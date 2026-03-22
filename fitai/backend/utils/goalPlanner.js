/**
 * Goal-Based Adaptive Plan Engine
 * Takes a user's goal (e.g. "lose 10kg in 3 months") and produces:
 *  - Weekly weight/calorie targets
 *  - Daily workout schedule
 *  - Diet adjustments per week
 *  - Milestone checkpoints
 */

const { calculateBMI, calculateTDEE } = require('./recommendationEngine');

// ─── Parse goal string → structured goal ─────────────────────────────────────
const parseGoal = (goalText, currentWeight, targetWeight, timeframeWeeks) => {
  const weightDiff  = targetWeight - currentWeight;           // negative = loss
  const direction   = weightDiff < 0 ? 'loss' : weightDiff > 0 ? 'gain' : 'maintain';
  const absKg       = Math.abs(weightDiff);
  const weeklyTarget= parseFloat((absKg / timeframeWeeks).toFixed(2));

  // Safe ranges: 0.25–0.75 kg/week loss, 0.25–0.5 kg/week gain
  const safeMax     = direction === 'loss' ? 0.75 : 0.5;
  const safeMin     = 0.2;
  const isSafe      = weeklyTarget <= safeMax;
  const adjustedWeekly = Math.min(weeklyTarget, safeMax);
  const adjustedWeeks  = isSafe ? timeframeWeeks : Math.ceil(absKg / safeMax);

  return { direction, absKg, weeklyTarget, adjustedWeekly, adjustedWeeks, isSafe, safeMax };
};

// ─── Weekly calorie targets ───────────────────────────────────────────────────
const buildWeeklyCalorieTargets = (tdee, direction, weeklyKgChange, totalWeeks) => {
  const kcalPerKg   = 7700;
  const dailyDelta  = Math.round((weeklyKgChange * kcalPerKg) / 7);

  return Array.from({ length: totalWeeks }, (_, i) => {
    const week = i + 1;
    // Slightly ease deficit in last 2 weeks to prevent plateau
    const modifier  = direction === 'loss' && week > totalWeeks - 2 ? 0.85 : 1;
    const delta     = Math.round(dailyDelta * modifier);
    const target    = direction === 'loss'
      ? tdee - delta
      : direction === 'gain'
        ? tdee + delta
        : tdee;

    return {
      week,
      dailyCalories: Math.max(1200, target),
      deficit: direction === 'loss' ? delta : 0,
      surplus: direction === 'gain' ? delta : 0,
      projectedWeight: null   // filled below
    };
  });
};

// ─── Weekly workout schedule ──────────────────────────────────────────────────
const buildWeeklyWorkoutSchedule = (direction, experienceLevel, week, totalWeeks) => {
  const progressRatio = week / totalWeeks;

  if (direction === 'loss') {
    return [
      { day: 'Monday',    type: 'HIIT',          duration: Math.round(25 + progressRatio * 15), intensity: 'High' },
      { day: 'Tuesday',   type: 'Strength Upper', duration: 40,                                  intensity: 'Medium' },
      { day: 'Wednesday', type: 'Active Recovery',duration: 20,                                  intensity: 'Low' },
      { day: 'Thursday',  type: 'HIIT',           duration: Math.round(25 + progressRatio * 15), intensity: 'High' },
      { day: 'Friday',    type: 'Strength Lower', duration: 40,                                  intensity: 'Medium' },
      { day: 'Saturday',  type: 'Cardio Steady',  duration: Math.round(30 + progressRatio * 15), intensity: 'Medium' },
      { day: 'Sunday',    type: 'Rest',           duration: 0,                                   intensity: 'None' },
    ];
  }

  if (direction === 'gain') {
    return [
      { day: 'Monday',    type: 'Chest & Triceps',duration: 55, intensity: 'High' },
      { day: 'Tuesday',   type: 'Back & Biceps',  duration: 55, intensity: 'High' },
      { day: 'Wednesday', type: 'Rest',            duration: 0,  intensity: 'None' },
      { day: 'Thursday',  type: 'Legs',            duration: 60, intensity: 'High' },
      { day: 'Friday',    type: 'Shoulders & Core',duration: 50, intensity: 'Medium' },
      { day: 'Saturday',  type: 'Full Body Light', duration: 40, intensity: 'Low' },
      { day: 'Sunday',    type: 'Rest',            duration: 0,  intensity: 'None' },
    ];
  }

  // maintain
  return [
    { day: 'Monday',    type: 'Strength Full Body', duration: 45, intensity: 'Medium' },
    { day: 'Tuesday',   type: 'Cardio',             duration: 30, intensity: 'Medium' },
    { day: 'Wednesday', type: 'Rest / Yoga',        duration: 20, intensity: 'Low' },
    { day: 'Thursday',  type: 'Strength',           duration: 45, intensity: 'Medium' },
    { day: 'Friday',    type: 'Cardio / HIIT',      duration: 30, intensity: 'High' },
    { day: 'Saturday',  type: 'Active Recovery',    duration: 25, intensity: 'Low' },
    { day: 'Sunday',    type: 'Rest',               duration: 0,  intensity: 'None' },
  ];
};

// ─── Weekly diet adjustments ──────────────────────────────────────────────────
const buildDietAdjustments = (direction, week, totalWeeks, baseCalories) => {
  const phase = week <= Math.floor(totalWeeks * 0.33)
    ? 'Foundation'
    : week <= Math.floor(totalWeeks * 0.66)
      ? 'Progression'
      : 'Refinement';

  const tips = {
    loss: {
      Foundation:   ['Eliminate processed foods & added sugar', 'Add a protein source to every meal', 'Track calories with an app like MyFitnessPal', 'Meal prep Sunday to stay on track all week'],
      Progression:  ['Increase vegetable intake to 50% of plate', 'Cut liquid calories (juice, soda, alcohol)', 'Try intermittent fasting 16:8 if comfortable', 'Add more fibre to increase satiety'],
      Refinement:   ['Focus on nutrient density over just calories', 'Slight calorie increase to prevent metabolic adaptation', 'Prioritise sleep 7-9h for fat loss hormones', 'Maintain protein at 2g/kg to protect muscle'],
    },
    gain: {
      Foundation:   ['Establish 3 main meals + 2 snacks daily', 'Add 500 kcal via calorie-dense whole foods', 'Hit protein target: 1.8-2.2g per kg bodyweight', 'Eat within 30 min of waking up'],
      Progression:  ['Increase meal frequency if struggling to eat enough', 'Add healthy fats: nuts, avocado, olive oil', 'Drink a mass-gainer shake post-workout', 'Track weight weekly — adjust calories if plateau'],
      Refinement:   ['Fine-tune carb timing around workouts', 'Consider creatine monohydrate (5g/day)', 'Maintain slight surplus — avoid excessive fat gain', 'Deload week: reduce training, keep eating'],
    },
    maintain: {
      Foundation:   ['Establish consistent meal times', 'Balance macros: 30% protein, 40% carbs, 30% fat', 'Eat whole foods 80% of the time', 'Stay hydrated — aim for 2-3L/day'],
      Progression:  ['Experiment with carb cycling on workout days', 'Try new protein sources for variety', 'Focus on micronutrients: vitamins & minerals', 'Listen to hunger & satiety cues'],
      Refinement:   ['Maintain habits — focus on consistency', 'Seasonal eating: adjust for activity changes', 'Annual body composition check & recalibrate', 'Enjoy occasional treats guilt-free'],
    }
  };

  return {
    phase,
    tips: tips[direction]?.[phase] || [],
    caloriesThisWeek: baseCalories,
    proteinTarget: null   // filled by caller
  };
};

// ─── Milestones ───────────────────────────────────────────────────────────────
const buildMilestones = (direction, absKg, totalWeeks, currentWeight) => {
  const sign = direction === 'loss' ? -1 : direction === 'gain' ? 1 : 0;
  const checkpoints = [0.25, 0.5, 0.75, 1.0];

  return checkpoints.map(pct => {
    const week           = Math.round(pct * totalWeeks);
    const kgProgress     = parseFloat((pct * absKg).toFixed(1));
    const expectedWeight = parseFloat((currentWeight + sign * kgProgress).toFixed(1));

    const labels = {
      0.25: { emoji: '🌱', label: 'First Milestone',  desc: 'Foundation built — habits are forming!' },
      0.5:  { emoji: '⚡', label: 'Halfway There',    desc: 'You\'re in the rhythm — don\'t stop now!' },
      0.75: { emoji: '🔥', label: 'Final Stretch',    desc: 'Almost there — push through!' },
      1.0:  { emoji: '🏆', label: 'Goal Achieved!',   desc: 'Incredible achievement — now maintain it!' },
    };

    return {
      week,
      percentage: Math.round(pct * 100),
      ...labels[pct],
      kgProgress,
      expectedWeight
    };
  });
};

// ─── Main function ────────────────────────────────────────────────────────────
const generateAdaptivePlan = ({
  currentWeight, targetWeight, timeframeWeeks,
  age, height, gender, activityLevel,
  experienceLevel = 'beginner', goalText = ''
}) => {
  const parsedGoal = parseGoal(goalText, currentWeight, targetWeight, timeframeWeeks);
  const { direction, adjustedWeekly, adjustedWeeks, isSafe } = parsedGoal;

  const tdee       = calculateTDEE(currentWeight, height, age, gender, activityLevel);
  const calorieWeeks = buildWeeklyCalorieTargets(tdee, direction, adjustedWeekly, adjustedWeeks);
  const milestones   = buildMilestones(direction, parsedGoal.absKg, adjustedWeeks, currentWeight);
  const bmi          = calculateBMI(currentWeight, height);
  const targetBmi    = calculateBMI(targetWeight, height);

  // Project weight per week
  let w = currentWeight;
  calorieWeeks.forEach(wk => {
    w = parseFloat((w + (direction === 'loss' ? -adjustedWeekly : direction === 'gain' ? adjustedWeekly : 0)).toFixed(1));
    wk.projectedWeight = w;
  });

  // Build a summary for each week (show first 4 + last 2)
  const weeklySummary = calorieWeeks.map((wk, i) => {
    const proteinTarget = Math.round(currentWeight * 1.8);
    const dietAdj = buildDietAdjustments(direction, wk.week, adjustedWeeks, wk.dailyCalories);
    dietAdj.proteinTarget = proteinTarget;
    return {
      ...wk,
      workoutSchedule: buildWeeklyWorkoutSchedule(direction, experienceLevel, wk.week, adjustedWeeks),
      dietAdjustment: dietAdj,
      milestone: milestones.find(m => m.week === wk.week) || null,
    };
  });

  return {
    meta: {
      direction,
      currentWeight,
      targetWeight,
      timeframeWeeks,
      adjustedWeeks,
      isSafe,
      weeklyTarget: adjustedWeekly,
      totalKg: parsedGoal.absKg,
      tdee,
      bmi,
      targetBmi: parseFloat(targetBmi.toFixed(1)),
      estimatedCompletion: new Date(Date.now() + adjustedWeeks * 7 * 24 * 3600 * 1000)
        .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    },
    milestones,
    weeklySummary,
  };
};

module.exports = { generateAdaptivePlan };
