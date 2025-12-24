// Store routes
const express = require('express');
const router = express.Router();
const storeController = require('../controllers/store.controller');
const authMiddleware = require('../middlewares/auth');

// Get sales statistics (must be before :id)
router.get('/stats/overview', storeController.getSalesStats);

// Get all sales
router.get('/sales/all', storeController.getAllSales);

// Create store (admin only)
router.post('/', authMiddleware, storeController.createStore);

// Get all stores
router.get('/', storeController.getStores);

// Get store by manager username
router.get('/manager/:username', storeController.getStoreByManager);

// Get store by ID
router.get('/:id', storeController.getStore);

// Update store (admin only)
router.put('/:id', authMiddleware, storeController.updateStore);

// Delete store (admin only)
router.delete('/:id', authMiddleware, storeController.deleteStore);

// Record a sale
router.post('/:storeId/sales', storeController.recordSale);

// Get sales by store
router.get('/:storeId/sales', storeController.getSalesByStore);

module.exports = router;
