// Auth controller avec gestion des rôles
const db = require('../config/db');

let nextUserId = 3;
// Register - Admin seulement
exports.register = async (req, res) => {
  try {
    console.log("✅ Register called", req.body);
    
    const { username, password, role, email, storeId } = req.body;
    
    if (!username || !password || !role) {
      return res.status(400).json({ message: 'Username, password et role requis' });
    }

    // Vérifier si l'utilisateur existe déjà
    const existing = db.users.find(u => u.username === username);
    if (existing) return res.status(409).json({ message: 'Username déjà utilisé' });

    // Créer le nouvel utilisateur
    const newUser = {
      id: db.users.length + 1,
      username,
      password, // En prod, tu hasheras le mot de passe
      role: role,
      email: email || '',
      createdAt: new Date(),
      createdBy: req.user ? req.user.id : 1,
      storeId: role === 'gerant' ? (storeId || null) : null
    };

    db.users.push(newUser);
    
    res.status(201).json({ 
      message: 'Utilisateur créé avec succès',
      user: { 
        id: newUser.id, 
        username: newUser.username, 
        role: newUser.role,
        email: newUser.email,
        storeId: newUser.storeId
      } 
    });
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// Login
exports.login = async (req, res) => {
  try {
    console.log("✅ Login called");
    
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username et password requis' });
    }

    // Trouver l'utilisateur
    const user = db.users.find(u => u.username === username);
    if (!user) return res.status(401).json({ message: 'Identifiants incorrects' });

    // Vérifier le mot de passe
    if (password !== user.password) {
      return res.status(401).json({ message: 'Identifiants incorrects' });
    }

    // Token temporaire
    const token = 'token-' + user.id + '-' + Date.now();

    res.json({
      token,
      user: { 
        id: user.id,
        _id: user._id,
        username: user.username, 
        role: user.role,
        email: user.email,
        storeId: user.storeId
      }
    });
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all users (Admin seulement)
exports.getUsers = async (req, res) => {
  try {
    console.log("✅ GetUsers called");
    
    const users = db.users.map(user => ({
      id: user.id,
      _id: user._id,
      username: user.username,
      role: user.role,
      email: user.email,
      createdAt: user.createdAt,
      createdBy: user.createdBy,
      storeId: user.storeId
    }));

    res.json(users);
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete user (Admin seulement)
exports.deleteUser = async (req, res) => {
  try {
    console.log("✅ DeleteUser called");
    
    const userId = req.params.id;
    const userIndex = db.users.findIndex(u => u._id == userId || u.id == parseInt(userId));
    
    if (userIndex === -1) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Vérifier que c'est pas un admin
    if (db.users[userIndex].role === 'admin') {
      return res.status(403).json({ message: 'Impossible de supprimer un administrateur' });
    }

    db.users.splice(userIndex, 1);
    
    res.json({ message: 'Utilisateur supprimé avec succès' });
    
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};