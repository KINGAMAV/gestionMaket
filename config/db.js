// MongoDB connection helper
/*const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/stockdb';
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
// Solution temporaire - Stockage en mémoire
let products = [];
let users = [];
let stockMovements = [];

module.exports = {
  products,
  users, 
  stockMovements
};*/

// Stockage temporaire en mémoire - Plus besoin de MongoDB
const database = { 
  products: [
    {
      id: 1,
      name: "Produit Test",
      price: 29.99,
      quantity: 50,
      category: "Général",
      createdAt: new Date()
    }
  ],
  users: [
    {
      id: 1,
      username: "admin",
      password: "admin123",
      role: "admin",
      email: "admin@boutique.com",
      createdAt: new Date(),
      storeId: null
    }
  ],
  stores: [
    {
      id: 1,
      name: "SuperMarché Centre-Ville",
      city: "Paris",
      address: "123 Rue de la Paix",
      phone: "01 23 45 67 89",
      manager: null,
      createdAt: new Date()
    },
    {
      id: 2,
      name: "SuperMarché Banlieue",
      city: "Boulogne",
      address: "456 Avenue des Champs",
      phone: "01 98 76 54 32",
      manager: null,
      createdAt: new Date()
    },
    {
      id: 3,
      name: "SuperMarché Ouest",
      city: "Versailles",
      address: "789 Boulevard Royal",
      phone: "01 11 22 33 44",
      manager: null,
      createdAt: new Date()
    }
  ],
  stockMovements: [],
  sales: []
};

console.log("✅ Base de données temporaire chargée");
module.exports = database;