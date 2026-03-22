const express = require('express');
const { createCheckoutSession, handleWebhook, verifySession } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/create-checkout-session', protect, createCheckoutSession);
router.post('/verify-session', protect, verifySession);
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

module.exports = router;
