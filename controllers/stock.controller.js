// Stock movement controller
const db = require('../config/db');

let nextMovementId = 1;

// POST /stock - create stock movement
exports.createMovement = async (req, res) => {
  try {
    const { productId, quantity, type } = req.body;
    
    if (!productId || !quantity || !type) {
      return res.status(400).json({ message: 'productId, quantity et type requis' });
    }

    // Find product
    const productIndex = db.products.findIndex(p => p._id == productId || p.id == productId);
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }

    // Update product quantity
    const quantityNum = parseInt(quantity);
    if (type === 'OUT' && db.products[productIndex].quantity < quantityNum) {
      return res.status(400).json({ message: 'Stock insuffisant' });
    }

    if (type === 'IN') {
      db.products[productIndex].quantity += quantityNum;
    } else if (type === 'OUT') {
      db.products[productIndex].quantity -= quantityNum;
    }

    // Create movement record
    const movement = {
      _id: (nextMovementId++).toString(),
      id: (nextMovementId - 1),
      product: db.products[productIndex],
      productId: db.products[productIndex]._id || db.products[productIndex].id,
      quantity: quantityNum,
      type: type,
      userId: req.user ? req.user.id : 1,
      createdAt: new Date()
    };

    db.stockMovements.push(movement);
    
    res.status(201).json(movement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /stock - list movements
exports.getMovements = async (req, res) => {
  try {
    const movements = db.stockMovements.map(movement => ({
      ...movement,
      product: db.products.find(p => p._id == movement.productId || p.id == movement.productId)
    }));
    res.json(movements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /stock/alerts - products where stock <= minStock
exports.alerts = async (req, res) => {
  try {
    const lowStockProducts = db.products.filter(p => p.quantity <= (p.minStock || 5));
    res.json(lowStockProducts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /stock/stats - summary statistics
exports.stats = async (req, res) => {
  try {
    const totalProducts = db.products.length;
    const outOfStock = db.products.filter(p => p.quantity <= 0).length;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentMovements = db.stockMovements.filter(m => new Date(m.createdAt) >= sevenDaysAgo);
    
    let totalIn = 0;
    let totalOut = 0;
    recentMovements.forEach(m => {
      if (m.type === 'IN') totalIn += m.quantity;
      else if (m.type === 'OUT') totalOut += m.quantity;
    });

    res.json({ 
      totalProducts, 
      outOfStock, 
      totalIn7Days: totalIn, 
      totalOut7Days: totalOut 
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};