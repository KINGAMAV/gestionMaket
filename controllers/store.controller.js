// Store Management Controller
const db = require('../config/db');

let nextStoreId = 4;

// Create a store
exports.createStore = async (req, res) => {
  try {
    const { name, city, address, phone, manager } = req.body;
    
    if (!name || !city) {
      return res.status(400).json({ message: 'Nom et ville requis' });
    }

    const newStore = {
      id: nextStoreId,
      name,
      city,
      address: address || '',
      phone: phone || '',
      manager: manager || '',
      createdAt: new Date()
    };

    nextStoreId++;
    db.stores.push(newStore);
    res.status(201).json(newStore);
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all stores
exports.getStores = async (req, res) => {
  try {
    res.json(db.stores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single store
exports.getStore = async (req, res) => {
  try {
    const store = db.stores.find(s => s.id == req.params.id);
    if (!store) return res.status(404).json({ message: 'Store not found' });
    res.json(store);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update store
exports.updateStore = async (req, res) => {
  try {
    const index = db.stores.findIndex(s => s.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Store not found' });

    db.stores[index] = { ...db.stores[index], ...req.body };
    res.json(db.stores[index]);
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete store
exports.deleteStore = async (req, res) => {
  try {
    const index = db.stores.findIndex(s => s.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Store not found' });

    db.stores.splice(index, 1);
    res.json({ message: 'Store deleted' });
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get store by manager
exports.getStoreByManager = async (req, res) => {
  try {
    const username = req.params.username;
    const store = db.stores.find(s => s.manager === username);
    if (!store) return res.status(404).json({ message: 'No store assigned to this manager' });
    res.json(store);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Record a sale
exports.recordSale = async (req, res) => {
  try {
    const { storeId, items, totalAmount, paymentMethod } = req.body;
    
    if (!storeId || !items || items.length === 0) {
      return res.status(400).json({ message: 'Store ID et items requis' });
    }

    // Enrich items with product names
    const itemsWithNames = items.map(item => {
      const product = db.products.find(p => p.id == item.id);
      return {
        ...item,
        name: product?.name || 'Produit inconnu'
      };
    });

    const newSale = {
      id: db.sales.length + 1,
      storeId,
      items: itemsWithNames,
      totalAmount,
      paymentMethod: paymentMethod || 'cash',
      createdAt: new Date()
    };

    db.sales.push(newSale);

    // Update product quantities
    items.forEach(item => {
      const product = db.products.find(p => p.id == item.id);
      if (product) {
        product.quantity -= item.quantity;
      }
    });

    res.status(201).json({
      message: 'Sale recorded successfully',
      sale: newSale
    });
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get sales by store
exports.getSalesByStore = async (req, res) => {
  try {
    const storeId = parseInt(req.params.storeId);
    const sales = db.sales.filter(s => s.storeId === storeId);
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all sales
exports.getAllSales = async (req, res) => {
  try {
    const sales = db.sales.map(sale => ({
      ...sale,
      storeName: db.stores.find(s => s.id === sale.storeId)?.name || 'Unknown'
    }));
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get sales statistics
exports.getSalesStats = async (req, res) => {
  try {
    const storeId = req.query.storeId ? parseInt(req.query.storeId) : null;
    
    let sales = db.sales;
    if (storeId) {
      sales = sales.filter(s => s.storeId === storeId);
    }

    const totalRevenue = sales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
    const totalTransactions = sales.length;
    const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

    res.json({
      totalRevenue: totalRevenue.toFixed(2),
      totalTransactions,
      averageTransaction: averageTransaction.toFixed(2),
      salesCount: sales.length
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
