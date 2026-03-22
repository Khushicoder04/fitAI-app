const User = require('../models/User');

/**
 * AI Fitness Chatbot Controller
 * Uses Anthropic Claude API via the built-in fetch
 * Falls back to rule-based responses if no API key set
 */

// Rule-based fallback responses (works without any API key)
const getRuleBasedResponse = (message, user) => {
  const msg = message.toLowerCase();
  const goal = user?.fitnessGoal || 'maintain';
  const name = user?.name?.split(' ')[0] || 'there';

  // Greetings
  if (msg.match(/^(hi|hello|hey|good morning|good evening)/)) {
    return `Hey ${name}! 💪 I'm your FitAI coach. Ask me anything about fitness, diet, or workouts. What's on your mind today?`;
  }

  // Weight loss
  if (msg.includes('lose weight') || msg.includes('weight loss') || msg.includes('fat loss')) {
    return `Great goal, ${name}! For weight loss:\n\n🔥 **Key principles:**\n- Calorie deficit of 300-500 kcal/day\n- 40% protein, 30% carbs, 30% fat macros\n- Cardio 4-5x per week (HIIT is most efficient)\n- Strength training 3x per week to preserve muscle\n\n💡 **Quick tip:** Don't cut more than 500 kcal/day — it leads to muscle loss and rebound weight gain. Slow and steady wins!`;
  }

  // Muscle gain
  if (msg.includes('muscle') || msg.includes('gain weight') || msg.includes('bulk') || msg.includes('build')) {
    return `Let's build some muscle, ${name}! 💪\n\n**For muscle gain:**\n- Calorie surplus of 250-500 kcal/day\n- 1.6-2.2g protein per kg bodyweight daily\n- Progressive overload: increase weight every 1-2 weeks\n- Train each muscle group 2x per week\n- Sleep 8+ hours — muscles grow during recovery!\n\n🥩 **Protein sources:** Chicken breast, eggs, Greek yogurt, whey protein, lentils`;
  }

  // Diet / nutrition
  if (msg.includes('diet') || msg.includes('eat') || msg.includes('food') || msg.includes('nutrition') || msg.includes('meal')) {
    return `Nutrition is 70% of your results, ${name}! 🥗\n\n**Golden rules:**\n- Eat whole foods 80% of the time\n- Never skip breakfast — it sets your metabolism\n- Drink 2-3L water daily\n- Eat protein with every meal\n- Time your carbs around workouts\n\n**Quick meal idea:** Grilled chicken + brown rice + steamed broccoli = perfect post-workout meal with ~500 kcal and 40g protein!`;
  }

  // Workout / exercise
  if (msg.includes('workout') || msg.includes('exercise') || msg.includes('training') || msg.includes('gym')) {
    return `Let's talk training, ${name}! 🏋️\n\n**Based on your goal (${goal.replace('_', ' ')}):**\n${goal === 'weight_loss' ? '- HIIT + cardio 4-5x/week\n- Strength 2-3x/week\n- Keep rest periods short (30-60s)' : goal === 'weight_gain' ? '- Heavy compound lifts 4-5x/week\n- Progressive overload is key\n- Rest 2-3 min between sets' : '- Mix of cardio + strength 3-4x/week\n- Variety keeps it interesting\n- Listen to your body'}\n\n💡 **Tip:** Consistency beats intensity. 3 workouts per week every week > 7 workouts one week then nothing.`;
  }

  // Protein
  if (msg.includes('protein')) {
    const weight = user?.profile?.weight || 70;
    const recommended = Math.round(weight * 1.8);
    return `Great question about protein, ${name}! 🥩\n\nFor your weight (~${weight}kg), aim for **${recommended}g protein/day**.\n\n**Best sources:**\n- Chicken breast: 31g per 100g\n- Eggs: 6g per egg\n- Greek yogurt: 17g per 100g\n- Tuna: 30g per 100g\n- Whey protein: 25g per scoop\n- Lentils: 9g per 100g (great for vegetarians!)\n\n**Tip:** Spread protein evenly across 4-5 meals for best muscle protein synthesis.`;
  }

  // Sleep
  if (msg.includes('sleep') || msg.includes('rest') || msg.includes('recovery')) {
    return `Recovery is where the magic happens, ${name}! 😴\n\n**Why sleep matters:**\n- Growth hormone released during deep sleep\n- Muscle repair happens overnight\n- Poor sleep increases cortisol (fat-storing hormone)\n- Sleep deprivation kills workout performance\n\n**Tips for better sleep:**\n- Stick to a consistent sleep/wake time\n- No screens 1 hour before bed\n- Keep room cool (18-20°C ideal)\n- Avoid caffeine after 2pm\n\nAim for **7-9 hours** every night!`;
  }

  // Motivation
  if (msg.includes('motivat') || msg.includes('give up') || msg.includes('tired') || msg.includes('hard') || msg.includes('struggle')) {
    const quotes = [
      `Don't stop when you're tired, ${name}. Stop when you're done. 💪 Every rep you do today is an investment in the person you're becoming. You've got this!`,
      `Progress isn't always visible day to day, ${name} — but it's always happening. Trust the process, stay consistent, and the results WILL come. Keep going! 🔥`,
      `The hardest step is always the first one, ${name}. You've already taken it by showing up. That puts you ahead of everyone who didn't. Now finish what you started! 💪`
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  }

  // BMI
  if (msg.includes('bmi')) {
    const bmi = user?.history?.[user.history.length - 1]?.bmi;
    return bmi
      ? `Your last recorded BMI is **${bmi}**. ${bmi < 18.5 ? 'You\'re underweight — focus on calorie surplus and strength training.' : bmi < 25 ? 'You\'re in the healthy range! Keep maintaining your current habits.' : bmi < 30 ? 'You\'re slightly overweight — a moderate calorie deficit + cardio will help.' : 'Your BMI suggests obesity — I recommend consulting a doctor and starting with low-impact cardio like walking or swimming.'}`
      : `BMI = weight(kg) / height(m)². Go to your Dashboard, enter your measurements, and I'll calculate it for you! Values:\n- Under 18.5: Underweight\n- 18.5-24.9: Normal ✅\n- 25-29.9: Overweight\n- 30+: Obese`;
  }

  // Water
  if (msg.includes('water') || msg.includes('hydrat')) {
    const weight = user?.profile?.weight || 70;
    const waterGoal = (weight * 0.033).toFixed(1);
    return `Hydration is crucial, ${name}! 💧\n\nFor your weight, aim for **${waterGoal}L of water daily**.\n\n**Hydration tips:**\n- Start your morning with 500ml water\n- Drink 500ml 30 min before workout\n- Sip water every 15-20 min during exercise\n- Your urine should be pale yellow — dark yellow means dehydrated\n- Add lemon or mint if plain water feels boring\n\nStay hydrated! Even 2% dehydration can reduce workout performance by 10%.`;
  }

  // Cardio
  if (msg.includes('cardio') || msg.includes('running') || msg.includes('jogging')) {
    return `Cardio tips for you, ${name}! 🏃\n\n**Best cardio for fat loss:**\n1. HIIT (20-30 min) — burns 25% more calories than steady-state\n2. Incline walking — low impact, great fat burner\n3. Cycling — easy on joints, high calorie burn\n4. Swimming — full body, great for recovery days\n\n**How much:**\n- Weight loss: 4-5x per week, 30-45 min\n- Maintain: 2-3x per week, 20-30 min\n- Muscle gain: 1-2x per week (don't overdo it!)\n\n💡 Do cardio AFTER weights, not before — you'll have more energy for lifting.`;
  }

  // Default
  return `Good question, ${name}! 🤔 I can help you with:\n\n- 🏋️ **Workout plans** — "what's a good chest workout?"\n- 🥗 **Nutrition advice** — "how much protein do I need?"\n- 📊 **BMI & health** — "what's my ideal weight?"\n- 💧 **Hydration** — "how much water should I drink?"\n- 😴 **Recovery & sleep** — "how important is rest?"\n- 💪 **Motivation** — "I need motivation to keep going"\n\nWhat would you like to know?`;
};

// POST /api/chat
const chat = async (req, res, next) => {
  try {
    const { message, history = [] } = req.body;
    const user = req.user;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Message is required.' });
    }

    // Check if Anthropic API key is available
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      // Use Claude API for intelligent responses
      try {
        const systemPrompt = `You are FitAI Coach, an expert AI fitness and nutrition coach built into the FitAI app. You are encouraging, knowledgeable, and motivating.

User profile:
- Name: ${user?.name || 'User'}
- Goal: ${user?.fitnessGoal?.replace('_', ' ') || 'not set'}
- Weight: ${user?.profile?.weight || 'unknown'}kg
- Height: ${user?.profile?.height || 'unknown'}cm
- Activity level: ${user?.profile?.activityLevel || 'unknown'}
- Plan: ${user?.isPro ? 'Pro' : 'Free'}

Guidelines:
- Keep responses concise (max 200 words) but actionable
- Use emojis sparingly for readability
- Always give specific numbers when possible (calories, grams, minutes)
- Be motivating and positive
- If asked about medical conditions, recommend consulting a doctor
- Format with **bold** for key points and line breaks for lists`;

        const messages = [
          ...history.slice(-6).map(h => ({ role: h.role, content: h.content })),
          { role: 'user', content: message }
        ];

        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01'
          },
          body: JSON.stringify({
            model: 'claude-haiku-4-5-20251001',
            max_tokens: 400,
            system: systemPrompt,
            messages
          })
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data.content[0].text;
          return res.json({ success: true, reply, source: 'ai' });
        }
      } catch (apiErr) {
        console.log('[Chat] Claude API failed, using rule-based fallback:', apiErr.message);
      }
    }

    // Rule-based fallback
    const reply = getRuleBasedResponse(message, user);
    res.json({ success: true, reply, source: 'rule-based' });

  } catch (err) {
    next(err);
  }
};

module.exports = { chat };
