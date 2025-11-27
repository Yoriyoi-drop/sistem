const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Register route
router.post('/register', authController.register);

// Login route
router.post('/login', authController.login);

// Profile route (requires authentication)
router.get('/profile', authController.authenticateToken, authController.getProfile);

// Refresh token route
router.post('/refresh-token', authController.refreshToken);

// Logout route
router.post('/logout', authController.authenticateToken, authController.logout);

module.exports = router;