/**
 * Nutrition & Meal Image Database
 * Images from Unsplash (free, no API key)
 */

const mealImages = {
  // Breakfast
  "Greek yogurt with berries & chia seeds": {
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80",
    tags: ["vegetarian", "high-protein", "quick"]
  },
  "Oatmeal with banana & protein powder": {
    image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=400&q=80",
    tags: ["vegetarian", "high-carb", "filling"]
  },
  "Scrambled eggs (3) with spinach & whole-grain toast": {
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80",
    tags: ["high-protein", "quick", "low-carb"]
  },
  "Avocado toast with poached egg": {
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&q=80",
    tags: ["vegetarian", "healthy-fats", "trendy"]
  },
  "Smoothie: spinach, banana, protein powder, almond milk": {
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&q=80",
    tags: ["vegan", "quick", "high-protein"]
  },
  "Whole-grain pancakes with fresh fruit (no syrup)": {
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80",
    tags: ["vegetarian", "high-carb", "weekend"]
  },
  "Oats with full-fat milk, banana, peanut butter & honey": {
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80",
    tags: ["vegetarian", "high-calorie", "bulking"]
  },
  "Whole-grain toast with eggs (4), cheese & avocado": {
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80",
    tags: ["high-protein", "high-calorie", "bulking"]
  },

  // Lunch
  "Grilled chicken salad with olive oil dressing": {
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
    tags: ["non-veg", "low-carb", "high-protein"]
  },
  "Turkey wrap with lettuce, tomato, hummus": {
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80",
    tags: ["non-veg", "balanced", "quick"]
  },
  "Lentil soup with a side salad": {
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
    tags: ["vegan", "high-fiber", "budget-friendly"]
  },
  "Tuna salad on whole-grain bread": {
    image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&q=80",
    tags: ["non-veg", "high-protein", "quick"]
  },
  "Black bean bowl with salsa & low-fat cheese": {
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
    tags: ["vegetarian", "high-fiber", "Mexican"]
  },
  "Chicken rice bowl with avocado & cheese": {
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80",
    tags: ["non-veg", "high-calorie", "bulking"]
  },
  "Quinoa bowl with chickpeas, roasted veg & feta": {
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
    tags: ["vegetarian", "balanced", "Mediterranean"]
  },

  // Dinner
  "Baked salmon with steamed broccoli & quinoa": {
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80",
    tags: ["non-veg", "omega-3", "high-protein"]
  },
  "Stir-fried tofu with vegetables & brown rice": {
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80",
    tags: ["vegan", "balanced", "Asian"]
  },
  "Grilled turkey breast with roasted sweet potato": {
    image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80",
    tags: ["non-veg", "high-protein", "clean-eating"]
  },
  "Chicken stir-fry with vegetables & cauliflower rice": {
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80",
    tags: ["non-veg", "low-carb", "keto-friendly"]
  },
  "Baked cod with asparagus & wild rice": {
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80",
    tags: ["non-veg", "low-fat", "lean"]
  },
  "Pasta with ground beef bolognese & garlic bread": {
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80",
    tags: ["non-veg", "high-calorie", "bulking"]
  },
  "Grilled steak with mashed potato & creamy sauce": {
    image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=400&q=80",
    tags: ["non-veg", "high-protein", "high-calorie"]
  },

  // Generic fallbacks by category
  "default_breakfast": { image: "https://images.unsplash.com/photo-1533089860892-a7c6f10a081a?w=400&q=80", tags: [] },
  "default_lunch": { image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80", tags: [] },
  "default_dinner": { image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80", tags: [] },
  "default_snack": { image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80", tags: [] },
};

const getMealImage = (mealName, mealType = 'default_lunch') => {
  if (mealImages[mealName]) return mealImages[mealName].image;
  // Try partial match
  const key = Object.keys(mealImages).find(k =>
    k.toLowerCase().includes(mealName.toLowerCase().split(' ')[0])
  );
  if (key) return mealImages[key].image;
  return mealImages[`default_${mealType}`]?.image || mealImages['default_lunch'].image;
};

// Grocery list generator from meal plan
const generateGroceryList = (mealPlan) => {
  const groceries = {
    proteins: new Set(),
    vegetables: new Set(),
    grains: new Set(),
    dairy: new Set(),
    fruits: new Set(),
    condiments: new Set(),
    other: new Set()
  };

  const keywords = {
    proteins: ['chicken','salmon','tuna','beef','turkey','tofu','eggs','cod','shrimp','pork','fish','lentil','bean','chickpea'],
    vegetables: ['broccoli','spinach','asparagus','cauliflower','tomato','lettuce','cucumber','kale','pepper','onion','garlic','celery'],
    grains: ['rice','quinoa','oats','bread','pasta','wrap','naan','toast','pancake','noodle'],
    dairy: ['yogurt','cheese','milk','cottage','cream','feta','butter'],
    fruits: ['banana','berries','apple','orange','avocado','mango','lemon'],
    condiments: ['olive oil','hummus','salsa','pesto','tahini','honey','maple syrup','soy sauce'],
  };

  const allMeals = Object.values(mealPlan).flatMap(day =>
    [day.breakfast?.meal, day.lunch?.meal, day.dinner?.meal, ...(day.snacks?.map(s => s.meal) || [])]
  ).filter(Boolean);

  allMeals.forEach(meal => {
    const lower = meal.toLowerCase();
    Object.entries(keywords).forEach(([cat, words]) => {
      words.forEach(word => {
        if (lower.includes(word)) groceries[cat].add(word);
      });
    });
  });

  return Object.fromEntries(
    Object.entries(groceries).map(([k, v]) => [k, [...v]])
  );
};

module.exports = { getMealImage, generateGroceryList, mealImages };
