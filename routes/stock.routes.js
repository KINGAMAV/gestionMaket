const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stock.controller');
const auth = require('../middlewares/auth');

// Create stock movement
router.post('/', auth, stockController.createMovement);

// Get all movements
router.get('/', auth, stockController.getMovements);

// Get low stock alerts
router.get('/alerts', auth, stockController.alerts);

// Get statistics
router.get('/stats', auth, stockController.stats);

module.exports = router;