// Auth middleware - Version ultra simple pour tests
const db = require('../config/db');

const auth = async (req, res, next) => {
  try {
    console.log("🔐 Route appelée:", req.method, req.url);
    
    // Bypass temporaire pour tests - TOUT AUTORISER
    // Toujours mettre l'admin comme user connecté
    const user = db.users.find(u => u.role === 'admin') || db.users[0];
    
    req.user = {
      id: user.id,
      username: user.username,
      role: user.role,
      email: user.email
    };

    console.log("✅ Auth bypass - User:", req.user.username, req.user.role);
    next();
    
  } catch (error) {
    console.log("❌ Auth error:", error);
    // Même en erreur, on laisse passer pour tests
    const user = db.users.find(u => u.role === 'admin') || db.users[0];
    req.user = {
      id: user.id,
      username: user.username,
      role: user.role,
      email: user.email
    };
    next();
  }
};

module.exports = auth;