const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'Authentification requise' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');

    if (!user || !user.estActif) {
      return res.status(401).json({ message: 'Utilisateur non autorisé' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalide' });
  }
};

const adminMiddleware = async (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Accès réservé aux administrateurs' });
  }
  next();
};

const annonceurMiddleware = async (req, res, next) => {
  if (req.user.role !== 'annonceur' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Accès réservé aux annonceurs' });
  }
  next();
};

module.exports = { authMiddleware, adminMiddleware, annonceurMiddleware };
