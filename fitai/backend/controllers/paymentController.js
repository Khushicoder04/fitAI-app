const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const User = require('../models/User');
const Subscription = require('../models/Subscription');

// POST /api/payment/create-checkout-session
const createCheckoutSession = async (req, res, next) => {
  try {
    const user = req.user;

    if (user.isPro) {
      return res.status(400).json({ success: false, message: 'You are already a Pro member.' });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      customer_email: user.email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'FitAI Pro',
              description: 'Unlimited access to all Pro features: detailed meal plans, weekly workouts, voice coach & more.',
            },
            unit_amount: 999, // $9.99/month in cents
            recurring: { interval: 'month' }
          },
          quantity: 1
        }
      ],
      success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/pricing`,
      metadata: { userId: user._id.toString() }
    });

    res.json({ success: true, url: session.url, sessionId: session.id });
  } catch (err) {
    next(err);
  }
};

// POST /api/payment/verify-session
// Called after Stripe redirects back to success page — upgrades user to Pro
const verifySession = async (req, res, next) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({ success: false, message: 'Session ID is required.' });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === 'paid' || session.status === 'complete') {
      const userId = session.metadata.userId;

      // Upgrade user to Pro
      await User.findByIdAndUpdate(userId, { isPro: true });

      // Update subscription record
      await Subscription.findOneAndUpdate(
        { user: userId },
        {
          plan: 'pro',
          stripeSessionId: sessionId,
          startDate: new Date(),
          isActive: true
        },
        { upsert: true, new: true }
      );

      const updatedUser = await User.findById(userId).select('-password');
      return res.json({ success: true, user: updatedUser });
    }

    res.status(400).json({ success: false, message: 'Payment not completed.' });
  } catch (err) {
    next(err);
  }
};

// POST /api/payment/webhook
// OPTIONAL — only works if STRIPE_WEBHOOK_SECRET is set in .env
// Use with: stripe listen --forward-to localhost:5000/api/payment/webhook
const handleWebhook = async (req, res, next) => {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  // If no webhook secret configured, skip signature verification
  if (!webhookSecret) {
    console.log('[Webhook] STRIPE_WEBHOOK_SECRET not set — skipping. Use /verify-session instead.');
    return res.json({ received: true });
  }

  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error('[Webhook] Signature verification failed:', err.message);
    return res.status(400).json({ message: `Webhook error: ${err.message}` });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = session.metadata?.userId;

    if (userId) {
      await User.findByIdAndUpdate(userId, { isPro: true });
      await Subscription.findOneAndUpdate(
        { user: userId },
        { plan: 'pro', stripeSessionId: session.id, startDate: new Date(), isActive: true },
        { upsert: true }
      );
      console.log(`[Webhook] User ${userId} upgraded to Pro.`);
    }
  }

  res.json({ received: true });
};

module.exports = { createCheckoutSession, handleWebhook, verifySession };
