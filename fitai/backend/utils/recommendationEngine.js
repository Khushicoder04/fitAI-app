/**
 * FitAI Recommendation Engine
 * Rule-based system structured to support future ML model integration.
 * To plug in an ML model, replace the rule functions with model.predict() calls.
 */

// ─── BMI Calculation ─────────────────────────────────────────────────────────
const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
};

// ─── BMI Category ────────────────────────────────────────────────────────────
const getBMICategory = (bmi) => {
  if (bmi < 18.5) return { category: 'Underweight', color: 'blue' };
  if (bmi < 25) return { category: 'Normal', color: 'green' };
  if (bmi < 30) return { category: 'Overweight', color: 'yellow' };
  return { category: 'Obese', color: 'red' };
};

// ─── Infer goal from BMI if not provided ─────────────────────────────────────
const inferGoal = (bmi, userGoal) => {
  if (userGoal && userGoal !== '') return userGoal;
  if (bmi < 18.5) return 'weight_gain';
  if (bmi >= 25) return 'weight_loss';
  return 'maintain';
};

// ─── TDEE Calculation (Total Daily Energy Expenditure) ───────────────────────
const calculateTDEE = (weight, height, age, gender, activityLevel) => {
  let bmr;
  if (gender === 'female') {
    bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
  } else {
    bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
  }

  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };

  const multiplier = activityMultipliers[activityLevel] || 1.55;
  return Math.round(bmr * multiplier);
};

// ─── Calorie Target by Goal ───────────────────────────────────────────────────
const getCalorieTarget = (tdee, goal) => {
  if (goal === 'weight_loss') return tdee - 500;
  if (goal === 'weight_gain') return tdee + 500;
  return tdee;
};

// ─── Basic Diet Plan (Free) ───────────────────────────────────────────────────
const getBasicDietPlan = (goal, calorieTarget) => {
  const plans = {
    weight_loss: {
      title: 'Calorie Deficit Diet',
      description: `Target ${calorieTarget} kcal/day. Focus on high protein, low carb.`,
      tips: [
        'Eat more vegetables and lean proteins',
        'Avoid processed sugars and fried foods',
        'Drink at least 8 glasses of water daily',
        'Eat smaller, more frequent meals'
      ],
      macros: { protein: '40%', carbs: '30%', fats: '30%' }
    },
    weight_gain: {
      title: 'Calorie Surplus Diet',
      description: `Target ${calorieTarget} kcal/day. Focus on nutrient-dense foods.`,
      tips: [
        'Eat calorie-dense whole foods',
        'Include healthy fats (nuts, avocado, olive oil)',
        'Have protein-rich snacks between meals',
        'Drink milk or protein shakes'
      ],
      macros: { protein: '30%', carbs: '50%', fats: '20%' }
    },
    maintain: {
      title: 'Balanced Maintenance Diet',
      description: `Target ${calorieTarget} kcal/day. Focus on balanced nutrition.`,
      tips: [
        'Maintain balanced macronutrients',
        'Eat whole grains, lean proteins, healthy fats',
        'Include 5 portions of fruit/vegetables daily',
        'Avoid excessive alcohol and junk food'
      ],
      macros: { protein: '30%', carbs: '45%', fats: '25%' }
    }
  };
  return plans[goal] || plans['maintain'];
};

// ─── Detailed Meal Plan (Pro) ─────────────────────────────────────────────────
const getDetailedMealPlan = (goal, calorieTarget) => {
  const mealPlans = {
    weight_loss: {
      monday: {
        breakfast: { meal: 'Greek yogurt with berries & chia seeds', calories: 280, protein: '20g' },
        lunch: { meal: 'Grilled chicken salad with olive oil dressing', calories: 380, protein: '35g' },
        dinner: { meal: 'Baked salmon with steamed broccoli & quinoa', calories: 450, protein: '40g' },
        snacks: [{ meal: 'Apple with almond butter', calories: 150 }]
      },
      tuesday: {
        breakfast: { meal: 'Oatmeal with banana & protein powder', calories: 320, protein: '25g' },
        lunch: { meal: 'Turkey wrap with lettuce, tomato, hummus', calories: 360, protein: '30g' },
        dinner: { meal: 'Stir-fried tofu with vegetables & brown rice', calories: 420, protein: '22g' },
        snacks: [{ meal: 'Mixed nuts (small handful)', calories: 160 }]
      },
      wednesday: {
        breakfast: { meal: 'Scrambled eggs (3) with spinach & whole-grain toast', calories: 350, protein: '28g' },
        lunch: { meal: 'Lentil soup with a side salad', calories: 340, protein: '18g' },
        dinner: { meal: 'Grilled turkey breast with roasted sweet potato', calories: 440, protein: '38g' },
        snacks: [{ meal: 'Celery sticks with cottage cheese', calories: 120 }]
      },
      thursday: {
        breakfast: { meal: 'Smoothie: spinach, banana, protein powder, almond milk', calories: 300, protein: '24g' },
        lunch: { meal: 'Tuna salad on whole-grain bread', calories: 370, protein: '32g' },
        dinner: { meal: 'Chicken stir-fry with vegetables & cauliflower rice', calories: 410, protein: '36g' },
        snacks: [{ meal: 'Hard-boiled egg + cucumber', calories: 110 }]
      },
      friday: {
        breakfast: { meal: 'Avocado toast with poached egg', calories: 340, protein: '15g' },
        lunch: { meal: 'Black bean bowl with salsa & low-fat cheese', calories: 390, protein: '20g' },
        dinner: { meal: 'Baked cod with asparagus & wild rice', calories: 430, protein: '38g' },
        snacks: [{ meal: 'Berries with a spoonful of Greek yogurt', calories: 100 }]
      },
      saturday: {
        breakfast: { meal: 'Veggie omelette with whole-grain toast', calories: 360, protein: '22g' },
        lunch: { meal: 'Grilled shrimp salad with quinoa', calories: 400, protein: '34g' },
        dinner: { meal: 'Lean beef stir-fry with mixed vegetables', calories: 460, protein: '40g' },
        snacks: [{ meal: 'Protein bar (low sugar)', calories: 180 }]
      },
      sunday: {
        breakfast: { meal: 'Whole-grain pancakes with fresh fruit (no syrup)', calories: 310, protein: '14g' },
        lunch: { meal: 'Chicken vegetable soup with crusty bread', calories: 350, protein: '28g' },
        dinner: { meal: 'Grilled salmon with roasted Brussels sprouts', calories: 440, protein: '42g' },
        snacks: [{ meal: 'Orange + a few walnuts', calories: 130 }]
      }
    },
    weight_gain: {
      monday: {
        breakfast: { meal: 'Oats with full-fat milk, banana, peanut butter & honey', calories: 620, protein: '28g' },
        lunch: { meal: 'Chicken rice bowl with avocado & cheese', calories: 750, protein: '45g' },
        dinner: { meal: 'Pasta with ground beef bolognese & garlic bread', calories: 850, protein: '48g' },
        snacks: [{ meal: 'Mass gainer shake + mixed nuts', calories: 500 }]
      },
      tuesday: {
        breakfast: { meal: 'Whole-grain toast with eggs (4), cheese & avocado', calories: 680, protein: '36g' },
        lunch: { meal: 'Tuna pasta salad with olive oil dressing', calories: 720, protein: '40g' },
        dinner: { meal: 'Grilled steak with mashed potato & creamy sauce', calories: 900, protein: '52g' },
        snacks: [{ meal: 'Banana with full-fat Greek yogurt', calories: 380 }]
      },
      wednesday: {
        breakfast: { meal: 'Smoothie: oats, banana, milk, protein, peanut butter', calories: 660, protein: '34g' },
        lunch: { meal: 'Burrito with beef, rice, beans, sour cream, cheese', calories: 800, protein: '44g' },
        dinner: { meal: 'Salmon with quinoa, roasted vegetables & tahini', calories: 820, protein: '46g' },
        snacks: [{ meal: 'Cottage cheese with granola & honey', calories: 420 }]
      },
      thursday: {
        breakfast: { meal: 'French toast (4 slices) with maple syrup & berries', calories: 640, protein: '22g' },
        lunch: { meal: 'Loaded baked potato with chicken & cheese', calories: 760, protein: '42g' },
        dinner: { meal: 'Chicken thighs with roasted sweet potato & pesto', calories: 870, protein: '50g' },
        snacks: [{ meal: 'Trail mix (nuts, dried fruit, dark chocolate)', calories: 460 }]
      },
      friday: {
        breakfast: { meal: 'Omelette (4 eggs) with full-fat cheese & whole-grain toast', calories: 700, protein: '40g' },
        lunch: { meal: 'Ground beef & rice stir fry with vegetables', calories: 780, protein: '46g' },
        dinner: { meal: 'Pork loin with roasted potatoes & cream sauce', calories: 880, protein: '52g' },
        snacks: [{ meal: 'Whole milk protein shake + banana', calories: 500 }]
      },
      saturday: {
        breakfast: { meal: 'High-protein pancakes with eggs, syrup & berries', calories: 650, protein: '38g' },
        lunch: { meal: 'Chicken wrap with hummus, avocado & cheese', calories: 740, protein: '44g' },
        dinner: { meal: 'Beef stew with bread & butter', calories: 920, protein: '54g' },
        snacks: [{ meal: 'Almonds + dried mango + dark chocolate', calories: 480 }]
      },
      sunday: {
        breakfast: { meal: 'Full breakfast: eggs, bacon, toast, beans, tomato', calories: 750, protein: '44g' },
        lunch: { meal: 'Prawn fried rice with egg', calories: 760, protein: '40g' },
        dinner: { meal: 'Roast chicken with roasted vegetables & gravy', calories: 880, protein: '56g' },
        snacks: [{ meal: 'Cheese & whole-grain crackers + protein bar', calories: 500 }]
      }
    },
    maintain: {
      monday: {
        breakfast: { meal: 'Oatmeal with berries, flaxseed & almond milk', calories: 380, protein: '14g' },
        lunch: { meal: 'Grilled chicken sandwich on whole-grain with salad', calories: 480, protein: '36g' },
        dinner: { meal: 'Baked salmon with brown rice & green beans', calories: 520, protein: '38g' },
        snacks: [{ meal: 'Apple & a handful of almonds', calories: 200 }]
      },
      tuesday: {
        breakfast: { meal: 'Yogurt parfait with granola & mixed berries', calories: 360, protein: '18g' },
        lunch: { meal: 'Veggie & chicken stir-fry with brown rice', calories: 490, protein: '32g' },
        dinner: { meal: 'Turkey meatballs with spaghetti & tomato sauce', calories: 540, protein: '40g' },
        snacks: [{ meal: 'Hummus with carrot & cucumber sticks', calories: 160 }]
      },
      wednesday: {
        breakfast: { meal: 'Scrambled eggs with avocado toast & fruit', calories: 400, protein: '22g' },
        lunch: { meal: 'Lentil & vegetable soup with crusty bread', calories: 460, protein: '20g' },
        dinner: { meal: 'Grilled sea bass with roasted Mediterranean vegetables', calories: 500, protein: '36g' },
        snacks: [{ meal: 'Orange & a small protein bar', calories: 190 }]
      },
      thursday: {
        breakfast: { meal: 'Whole-grain toast with peanut butter & banana', calories: 390, protein: '16g' },
        lunch: { meal: 'Tuna niçoise salad with boiled eggs', calories: 470, protein: '34g' },
        dinner: { meal: 'Chicken curry with basmati rice & naan', calories: 560, protein: '38g' },
        snacks: [{ meal: 'Greek yogurt with honey', calories: 150 }]
      },
      friday: {
        breakfast: { meal: 'Blueberry protein smoothie with oats', calories: 370, protein: '20g' },
        lunch: { meal: 'Quinoa bowl with chickpeas, roasted veg & feta', calories: 480, protein: '22g' },
        dinner: { meal: 'Lean beef tacos with salsa, guacamole & veg', calories: 530, protein: '36g' },
        snacks: [{ meal: 'Rice cakes with almond butter', calories: 180 }]
      },
      saturday: {
        breakfast: { meal: 'Eggs benedict with smoked salmon on English muffin', calories: 420, protein: '26g' },
        lunch: { meal: 'Asian-style prawn noodle salad', calories: 460, protein: '28g' },
        dinner: { meal: 'Roast chicken with roasted potatoes & salad', calories: 550, protein: '42g' },
        snacks: [{ meal: 'Mixed fruit bowl', calories: 140 }]
      },
      sunday: {
        breakfast: { meal: 'Banana oat pancakes with berries & maple syrup', calories: 410, protein: '16g' },
        lunch: { meal: 'Chicken & vegetable stir-fry with noodles', calories: 490, protein: '34g' },
        dinner: { meal: 'Baked cod with lemon herb crust & vegetables', calories: 510, protein: '38g' },
        snacks: [{ meal: 'Small handful of walnuts & raisins', calories: 170 }]
      }
    }
  };

  return mealPlans[goal] || mealPlans['maintain'];
};

// ─── Basic Workout Plan (Free) ────────────────────────────────────────────────
const getBasicWorkoutPlan = (goal, activityLevel) => {
  const plans = {
    weight_loss: {
      title: 'Fat Burning Program',
      frequency: '5 days/week',
      focus: 'Cardio + HIIT',
      exercises: [
        { name: 'Brisk Walking / Jogging', duration: '30 min', type: 'Cardio' },
        { name: 'Jumping Jacks', sets: '3', reps: '30', type: 'HIIT' },
        { name: 'Burpees', sets: '3', reps: '15', type: 'HIIT' },
        { name: 'Mountain Climbers', sets: '3', reps: '20', type: 'HIIT' },
        { name: 'Plank Hold', sets: '3', duration: '45s', type: 'Core' }
      ]
    },
    weight_gain: {
      title: 'Muscle Building Program',
      frequency: '4 days/week',
      focus: 'Strength Training',
      exercises: [
        { name: 'Barbell Squat', sets: '4', reps: '8-10', type: 'Compound' },
        { name: 'Bench Press', sets: '4', reps: '8-10', type: 'Compound' },
        { name: 'Deadlift', sets: '3', reps: '6-8', type: 'Compound' },
        { name: 'Pull-Ups / Lat Pulldown', sets: '3', reps: '8-12', type: 'Pull' },
        { name: 'Overhead Press', sets: '3', reps: '10', type: 'Shoulder' }
      ]
    },
    maintain: {
      title: 'Fitness Maintenance Program',
      frequency: '3-4 days/week',
      focus: 'Mixed Training',
      exercises: [
        { name: 'Cycling / Swimming', duration: '30 min', type: 'Cardio' },
        { name: 'Bodyweight Squats', sets: '3', reps: '15', type: 'Legs' },
        { name: 'Push-Ups', sets: '3', reps: '12', type: 'Upper Body' },
        { name: 'Dumbbell Rows', sets: '3', reps: '12', type: 'Back' },
        { name: 'Yoga / Stretching', duration: '20 min', type: 'Flexibility' }
      ]
    }
  };
  return plans[goal] || plans['maintain'];
};

// ─── Weekly Workout Plan (Pro) ────────────────────────────────────────────────
const getWeeklyWorkoutPlan = (goal, activityLevel) => {
  const plans = {
    weight_loss: [
      {
        day: 'Monday',
        focus: 'HIIT + Cardio',
        workout: [
          { exercise: 'Warm-up jog', duration: '5 min' },
          { exercise: 'Burpees', sets: 3, reps: 15 },
          { exercise: 'High Knees', sets: 3, duration: '45s' },
          { exercise: 'Jump Squats', sets: 3, reps: 12 },
          { exercise: 'Mountain Climbers', sets: 3, reps: 20 },
          { exercise: 'Cool-down walk', duration: '5 min' }
        ],
        calories_burned: 350,
        duration: '45 min'
      },
      {
        day: 'Tuesday',
        focus: 'Upper Body Strength',
        workout: [
          { exercise: 'Push-Ups', sets: 4, reps: 15 },
          { exercise: 'Dumbbell Rows', sets: 3, reps: 12 },
          { exercise: 'Shoulder Press', sets: 3, reps: 12 },
          { exercise: 'Tricep Dips', sets: 3, reps: 15 },
          { exercise: 'Plank', sets: 3, duration: '45s' }
        ],
        calories_burned: 220,
        duration: '40 min'
      },
      { day: 'Wednesday', focus: 'Rest / Active Recovery', workout: [{ exercise: 'Light yoga or stretching', duration: '30 min' }], calories_burned: 80, duration: '30 min' },
      {
        day: 'Thursday',
        focus: 'Lower Body Strength',
        workout: [
          { exercise: 'Bodyweight Squats', sets: 4, reps: 20 },
          { exercise: 'Lunges', sets: 3, reps: '12 each leg' },
          { exercise: 'Glute Bridges', sets: 3, reps: 15 },
          { exercise: 'Calf Raises', sets: 3, reps: 20 },
          { exercise: 'Wall Sit', sets: 3, duration: '45s' }
        ],
        calories_burned: 260,
        duration: '40 min'
      },
      {
        day: 'Friday',
        focus: 'Cardio + Core',
        workout: [
          { exercise: 'Cycling / Running', duration: '20 min' },
          { exercise: 'Crunches', sets: 3, reps: 20 },
          { exercise: 'Leg Raises', sets: 3, reps: 15 },
          { exercise: 'Russian Twists', sets: 3, reps: 20 },
          { exercise: 'Plank to Downward Dog', sets: 3, reps: 10 }
        ],
        calories_burned: 300,
        duration: '45 min'
      },
      {
        day: 'Saturday',
        focus: 'Full Body HIIT',
        workout: [
          { exercise: 'Jump Rope', duration: '10 min' },
          { exercise: 'Push-Up Variations', sets: 3, reps: 12 },
          { exercise: 'Squat Jumps', sets: 3, reps: 15 },
          { exercise: 'Plank Row', sets: 3, reps: 10 },
          { exercise: 'Cool-down stretch', duration: '10 min' }
        ],
        calories_burned: 380,
        duration: '50 min'
      },
      { day: 'Sunday', focus: 'Complete Rest', workout: [{ exercise: 'Rest & recover. Light walk optional.', duration: '0' }], calories_burned: 0, duration: '0' }
    ],
    weight_gain: [
      {
        day: 'Monday',
        focus: 'Chest & Triceps',
        workout: [
          { exercise: 'Barbell Bench Press', sets: 4, reps: '6-8' },
          { exercise: 'Incline Dumbbell Press', sets: 3, reps: '8-10' },
          { exercise: 'Cable Flyes', sets: 3, reps: 12 },
          { exercise: 'Tricep Pushdown', sets: 3, reps: 12 },
          { exercise: 'Overhead Tricep Extension', sets: 3, reps: 10 }
        ],
        calories_burned: 280,
        duration: '60 min'
      },
      {
        day: 'Tuesday',
        focus: 'Back & Biceps',
        workout: [
          { exercise: 'Deadlift', sets: 4, reps: '5-6' },
          { exercise: 'Pull-Ups / Lat Pulldown', sets: 3, reps: '8-10' },
          { exercise: 'Seated Cable Row', sets: 3, reps: 12 },
          { exercise: 'Barbell Curl', sets: 3, reps: 10 },
          { exercise: 'Hammer Curl', sets: 3, reps: 12 }
        ],
        calories_burned: 300,
        duration: '65 min'
      },
      { day: 'Wednesday', focus: 'Rest / Cardio', workout: [{ exercise: 'Light cardio 20min + stretching', duration: '30 min' }], calories_burned: 100, duration: '30 min' },
      {
        day: 'Thursday',
        focus: 'Legs',
        workout: [
          { exercise: 'Barbell Squat', sets: 4, reps: '6-8' },
          { exercise: 'Romanian Deadlift', sets: 3, reps: 10 },
          { exercise: 'Leg Press', sets: 3, reps: 12 },
          { exercise: 'Leg Curl', sets: 3, reps: 12 },
          { exercise: 'Calf Raises (standing)', sets: 4, reps: 15 }
        ],
        calories_burned: 320,
        duration: '65 min'
      },
      {
        day: 'Friday',
        focus: 'Shoulders & Core',
        workout: [
          { exercise: 'Overhead Barbell Press', sets: 4, reps: '8-10' },
          { exercise: 'Lateral Raises', sets: 3, reps: 15 },
          { exercise: 'Front Raises', sets: 3, reps: 12 },
          { exercise: 'Face Pulls', sets: 3, reps: 15 },
          { exercise: 'Weighted Plank', sets: 3, duration: '30s' }
        ],
        calories_burned: 260,
        duration: '55 min'
      },
      { day: 'Saturday', focus: 'Active Recovery', workout: [{ exercise: 'Foam rolling + stretching + light walk', duration: '40 min' }], calories_burned: 80, duration: '40 min' },
      { day: 'Sunday', focus: 'Complete Rest', workout: [{ exercise: 'Rest & eat! Recovery is when muscles grow.', duration: '0' }], calories_burned: 0, duration: '0' }
    ],
    maintain: [
      {
        day: 'Monday',
        focus: 'Full Body Strength',
        workout: [
          { exercise: 'Squat', sets: 3, reps: 12 },
          { exercise: 'Push-Ups', sets: 3, reps: 15 },
          { exercise: 'Dumbbell Row', sets: 3, reps: 12 },
          { exercise: 'Shoulder Press', sets: 3, reps: 12 },
          { exercise: 'Plank', sets: 3, duration: '45s' }
        ],
        calories_burned: 240,
        duration: '45 min'
      },
      { day: 'Tuesday', focus: 'Cardio', workout: [{ exercise: 'Running / Cycling / Swimming', duration: '35 min' }], calories_burned: 300, duration: '35 min' },
      { day: 'Wednesday', focus: 'Rest / Yoga', workout: [{ exercise: 'Yoga or flexibility training', duration: '30 min' }], calories_burned: 100, duration: '30 min' },
      {
        day: 'Thursday',
        focus: 'Upper + Core',
        workout: [
          { exercise: 'Bench Press / Push-Ups', sets: 3, reps: 12 },
          { exercise: 'Pull-Ups / Rows', sets: 3, reps: 10 },
          { exercise: 'Crunches', sets: 3, reps: 20 },
          { exercise: 'Russian Twists', sets: 3, reps: 15 },
          { exercise: 'Leg Raises', sets: 3, reps: 12 }
        ],
        calories_burned: 220,
        duration: '40 min'
      },
      { day: 'Friday', focus: 'Cardio + HIIT', workout: [{ exercise: '20 min jog + 15 min HIIT circuit', duration: '35 min' }], calories_burned: 320, duration: '35 min' },
      {
        day: 'Saturday',
        focus: 'Lower Body',
        workout: [
          { exercise: 'Squats', sets: 3, reps: 15 },
          { exercise: 'Lunges', sets: 3, reps: '12 each' },
          { exercise: 'Leg Press / Goblet Squat', sets: 3, reps: 12 },
          { exercise: 'Calf Raises', sets: 3, reps: 20 }
        ],
        calories_burned: 250,
        duration: '40 min'
      },
      { day: 'Sunday', focus: 'Complete Rest', workout: [{ exercise: 'Rest and recovery.', duration: '0' }], calories_burned: 0, duration: '0' }
    ]
  };

  return plans[goal] || plans['maintain'];
};

// ─── Main Recommendation Function ────────────────────────────────────────────
const generateRecommendation = ({ age, weight, height, activityLevel, goal, gender = 'male', isPro = false }) => {
  const bmi = calculateBMI(weight, height);
  const bmiInfo = getBMICategory(bmi);
  const inferredGoal = inferGoal(bmi, goal);
  const tdee = calculateTDEE(weight, height, age, gender, activityLevel);
  const calorieTarget = getCalorieTarget(tdee, inferredGoal);

  const summary = {
    bmi,
    bmiCategory: bmiInfo.category,
    bmiColor: bmiInfo.color,
    inferredGoal,
    tdee,
    calorieTarget,
    idealWeightRange: getIdealWeightRange(height),
    hydrationGoal: Math.round(weight * 0.033 * 10) / 10 // liters
  };

  const basicDiet = getBasicDietPlan(inferredGoal, calorieTarget);
  const basicWorkout = getBasicWorkoutPlan(inferredGoal, activityLevel);

  const result = { summary, diet: basicDiet, workout: basicWorkout };

  if (isPro) {
    result.detailedMealPlan = getDetailedMealPlan(inferredGoal, calorieTarget);
    result.weeklyWorkoutPlan = getWeeklyWorkoutPlan(inferredGoal, activityLevel);
    result.voiceCoachTip = getVoiceCoachTip(inferredGoal, bmiInfo.category);
    result.advancedRecommendations = getAdvancedRecommendations(inferredGoal, bmi, activityLevel);
  }

  return result;
};

const getIdealWeightRange = (height) => {
  const h = height / 100;
  return {
    min: Math.round(18.5 * h * h),
    max: Math.round(24.9 * h * h)
  };
};

const getVoiceCoachTip = (goal, category) => {
  const tips = {
    weight_loss: "Great work! Remember: consistency beats perfection. Focus on building sustainable habits. Your body is changing even when you can't see it yet. Stay patient and trust the process!",
    weight_gain: "Keep pushing! Make sure you're eating in a surplus every day. Recovery is just as important as your workouts — prioritize sleep and proper nutrition between sessions.",
    maintain: "You're doing amazing! Maintaining a healthy weight is a real achievement. Keep your routine consistent, listen to your body, and enjoy the journey to optimal health."
  };
  return tips[goal] || tips['maintain'];
};

const getAdvancedRecommendations = (goal, bmi, activityLevel) => {
  return {
    supplementSuggestions: getSupplements(goal),
    sleepRecommendation: '7-9 hours per night for optimal recovery',
    stressManagement: ['Meditation 10 min/day', 'Deep breathing exercises', 'Regular nature walks'],
    progressMilestones: getMilestones(goal)
  };
};

const getSupplements = (goal) => {
  const base = ['Vitamin D3', 'Omega-3 Fish Oil', 'Magnesium'];
  if (goal === 'weight_loss') return [...base, 'Green Tea Extract', 'Fiber supplement'];
  if (goal === 'weight_gain') return [...base, 'Whey Protein', 'Creatine Monohydrate'];
  return [...base, 'Multivitamin'];
};

const getMilestones = (goal) => {
  if (goal === 'weight_loss') return ['Week 2: Notice energy improvement', 'Week 4: 1-2 kg lost', 'Week 8: Visible body composition changes', 'Week 12: Significant transformation'];
  if (goal === 'weight_gain') return ['Week 2: Strength gains begin', 'Week 4: 0.5-1 kg gained', 'Week 8: Visible muscle growth', 'Week 12: Significant strength & size gains'];
  return ['Week 2: Feel more energized', 'Week 4: Better sleep quality', 'Week 8: Improved fitness performance', 'Week 12: Optimal health maintenance'];
};

module.exports = { generateRecommendation, calculateBMI, getBMICategory };

// ─── Attach exercise media (images, gif, youtube) ─────────────────────────────
const { getExerciseData } = require('./exerciseData');
const { getMealImage, generateGroceryList } = require('./nutritionData');

const enrichExercisesWithMedia = (exercises, isPro = false) => {
  return exercises.map(ex => {
    const media = getExerciseData(ex.name || ex.exercise || '');
    return {
      ...ex,
      images: media.images,
      gif: media.gif,
      youtubeLink: isPro ? media.youtubeLink : null,
      youtubeTitle: isPro ? media.youtubeTitle : null,
      musclesWorked: media.musclesWorked,
      difficulty: media.difficulty,
      caloriesPerMin: media.caloriesPerMin,
    };
  });
};

const enrichMealsWithImages = (mealPlan) => {
  if (!mealPlan) return mealPlan;
  const enriched = {};
  Object.entries(mealPlan).forEach(([day, meals]) => {
    enriched[day] = {
      breakfast: { ...meals.breakfast, image: getMealImage(meals.breakfast?.meal || '', 'breakfast') },
      lunch: { ...meals.lunch, image: getMealImage(meals.lunch?.meal || '', 'lunch') },
      dinner: { ...meals.dinner, image: getMealImage(meals.dinner?.meal || '', 'dinner') },
      snacks: meals.snacks?.map(s => ({ ...s, image: getMealImage(s.meal || '', 'snack') }))
    };
  });
  return enriched;
};

module.exports.enrichExercisesWithMedia = enrichExercisesWithMedia;
module.exports.enrichMealsWithImages = enrichMealsWithImages;
module.exports.generateGroceryList = generateGroceryList;
