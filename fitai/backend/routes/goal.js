const express = require('express');
const { body } = require('express-validator');
const { createGoalPlan } = require('../controllers/goalController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/plan',
  protect,
  [
    body('targetWeight').isFloat({ min: 20, max: 500 }).withMessage('Valid target weight required'),
    body('timeframeWeeks').isInt({ min: 2, max: 52 }).withMessage('Timeframe must be 2–52 weeks'),
  ],
  validate,
  createGoalPlan
);

module.exports = router;
