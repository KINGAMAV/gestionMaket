// Middleware de gestion des rôles
const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Utilisateur non authentifié' });
    }

    if (allowedRoles.includes(req.user.role)) {
      next();
    } else {
      res.status(403).json({ 
        message: 'Accès refusé. Rôle insuffisant.',
        required: allowedRoles,
        current: req.user.role 
      });
    }
  };
};

// Rôles spécifiques
exports.adminOnly = checkRole(['admin']);
exports.adminOrGerant = checkRole(['admin', 'gerant']);
exports.gerantOnly = checkRole(['gerant']);

// Export principal aussi
module.exports = checkRole;