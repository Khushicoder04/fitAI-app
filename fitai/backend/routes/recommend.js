const express = require('express');
const { body } = require('express-validator');
const { getRecommendation } = require('../controllers/recommendController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer')) {
    return protect(req, res, next);
  }
  next();
};

router.post(
  '/',
  optionalAuth,
  [
    body('age').isInt({ min: 10, max: 120 }).withMessage('Age must be between 10-120'),
    body('weight').isFloat({ min: 20, max: 500 }).withMessage('Weight must be between 20-500 kg'),
    body('height').isFloat({ min: 50, max: 280 }).withMessage('Height must be between 50-280 cm'),
    body('activityLevel')
      .isIn(['sedentary', 'light', 'moderate', 'active', 'very_active'])
      .withMessage('Invalid activity level'),
    body('goal')
      .optional()
      .isIn(['weight_loss', 'weight_gain', 'maintain', ''])
      .withMessage('Invalid goal')
  ],
  validate,
  getRecommendation
);

module.exports = router;
