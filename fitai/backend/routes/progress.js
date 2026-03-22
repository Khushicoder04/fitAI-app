const express = require('express');
const { body } = require('express-validator');
const { saveProgress, getProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/',
  protect,
  [body('weight').isFloat({ min: 20, max: 500 }).withMessage('Valid weight required')],
  validate,
  saveProgress
);

router.get('/', protect, getProgress);

module.exports = router;
