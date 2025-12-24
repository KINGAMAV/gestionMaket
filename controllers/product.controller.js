// Product CRUD controller - Version base temporaire
const db = require('../config/db');

let nextId = 5;

// Create a product
exports.createProduct = async (req, res) => {
  try {
    console.log("✅ Create product called", req.body);
    
    const { name, category, price, quantity, description } = req.body;
    
    if (!name || !price) {
      return res.status(400).json({ message: 'Nom et prix requis' });
    }

    const newProduct = {
      _id: nextId.toString(),
      id: nextId,
      name,
      category: category || 'Général',
      price: parseFloat(price),
      quantity: parseInt(quantity) || 0,
      description: description || '',
      createdAt: new Date()
    };

    nextId++;
    db.products.push(newProduct);
    res.status(201).json(newProduct);
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all products
exports.getProducts = async (req, res) => {
  try {
    res.json(db.products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single product
exports.getProduct = async (req, res) => {
  try {
    const product = db.products.find(p => p._id == req.params.id || p.id == req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const index = db.products.findIndex(p => p._id == req.params.id || p.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Product not found' });

    db.products[index] = { ...db.products[index], ...req.body };
    res.json(db.products[index]);
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const index = db.products.findIndex(p => p._id == req.params.id || p.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Product not found' });

    db.products.splice(index, 1);
    res.json({ message: 'Product deleted' });
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};