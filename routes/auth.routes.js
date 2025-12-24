const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const auth = require('../middlewares/auth');

// Public routes
router.post('/login', authController.login);

// Protected routes - Admin seulement
router.post('/register', auth, authController.register);
router.get('/users', auth, authController.getUsers);
router.delete('/users/:id', auth, authController.deleteUser);

module.exports = router;