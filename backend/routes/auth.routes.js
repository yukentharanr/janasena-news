const express = require('express');
const router = express.Router();
const { login, getMe, updatePassword } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const { loginValidation, validate } = require('../middleware/validation.middleware');

// Public routes
router.post('/login', loginValidation, validate, login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/password', protect, updatePassword);

module.exports = router;
