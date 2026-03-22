const express = require('express');
const { chat } = require('../controllers/chatController');
const { protect, requirePro } = require('../middleware/auth');

const router = express.Router();

// Pro-only chatbot
router.post('/', protect, requirePro, chat);

module.exports = router;
