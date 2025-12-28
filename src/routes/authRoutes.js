const express = require('express');
const router = express.Router();
const { signup, login, getProfile } = require('../controllers/authController');
const { signupValidation, loginValidation } = require('../middleware/validation');
const auth = require('../middleware/auth');

router.post('/signup', signupValidation, signup);
router.post('/login', loginValidation, login);
router.get('/profile', auth, getProfile);

module.exports = router;