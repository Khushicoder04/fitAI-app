const {
  generateRecommendation,
  enrichExercisesWithMedia,
  enrichMealsWithImages,
  generateGroceryList,
  getDetailedMealPlan
} = require('../utils/recommendationEngine');
const User = require('../models/User');

// POST /api/recommend
const getRecommendation = async (req, res, next) => {
  try {
    const { age, weight, height, activityLevel, goal, gender,
            // New fields for custom workout
            bodyType, experienceLevel, injuries, preferences } = req.body;

    const isPro = req.user ? req.user.isPro : false;

    const recommendation = generateRecommendation({
      age: Number(age),
      weight: Number(weight),
      height: Number(height),
      activityLevel,
      goal: goal || '',
      gender: gender || 'male',
      bodyType: bodyType || 'average',
      experienceLevel: experienceLevel || 'beginner',
      injuries: injuries || [],
      preferences: preferences || { diet: 'both', allergies: [] },
      isPro
    });

    // Enrich workout exercises with images/GIFs/YouTube
    if (recommendation.workout?.exercises) {
      recommendation.workout.exercises = enrichExercisesWithMedia(
        recommendation.workout.exercises, isPro
      );
    }

    // Enrich weekly workout plan
    if (recommendation.weeklyWorkoutPlan) {
      recommendation.weeklyWorkoutPlan = recommendation.weeklyWorkoutPlan.map(day => ({
        ...day,
        workout: enrichExercisesWithMedia(day.workout, isPro)
      }));
    }

    // Enrich meal plan with images (Pro only)
    if (isPro && recommendation.detailedMealPlan) {
      recommendation.detailedMealPlan = enrichMealsWithImages(recommendation.detailedMealPlan);
      recommendation.groceryList = generateGroceryList(recommendation.detailedMealPlan);
    }

    // Save to user history if logged in
    if (req.user) {
      await User.findByIdAndUpdate(req.user._id, {
        $push: {
          history: {
            bmi: recommendation.summary.bmi,
            weight: Number(weight),
            goal: recommendation.summary.inferredGoal,
            summary: recommendation.summary.bmiCategory
          }
        },
        'profile.age': age,
        'profile.weight': weight,
        'profile.height': height,
        'profile.activityLevel': activityLevel,
        'profile.gender': gender,
        fitnessGoal: recommendation.summary.inferredGoal
      });
    }

    res.json({ success: true, data: recommendation });
  } catch (err) {
    next(err);
  }
};

module.exports = { getRecommendation };
