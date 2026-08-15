const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Annonce = require('../models/Annonce');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Obtenir tous les utilisateurs (admin seulement)
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ dateInscription: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Obtenir toutes les annonces (admin seulement)
router.get('/annonces', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const annonces = await Annonce.find()
      .populate('annonceur', 'nom prenom email telephone')
      .sort({ datePublication: -1 });
    res.json(annonces);
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Valider une annonce
router.put('/annonces/:id/validate', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { statut } = req.body; // 'actif' ou 'rejete'
    
    const annonce = await Annonce.findByIdAndUpdate(
      req.params.id,
      { statut },
      { new: true }
    ).populate('annonceur', 'nom prenom email');

    if (!annonce) {
      return res.status(404).json({ message: 'Annonce non trouvée' });
    }

    res.json({ message: `Annonce ${statut}`, annonce });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Modifier le rôle d'un utilisateur
router.put('/users/:id/role', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { role } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json({ message: 'Rôle mis à jour', user });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Modifier l'abonnement d'un utilisateur
router.put('/users/:id/abonnement', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { abonnement } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { abonnement },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json({ message: 'Abonnement mis à jour', user });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Activer/Désactiver un utilisateur
router.put('/users/:id/active', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { estActif } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { estActif },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json({ message: `Utilisateur ${estActif ? 'activé' : 'désactivé'}`, user });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Supprimer un utilisateur
router.delete('/users/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Utilisateur supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Supprimer une annonce
router.delete('/annonces/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Annonce.findByIdAndDelete(req.params.id);
    res.json({ message: 'Annonce supprimée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Statistiques
router.get('/stats', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAnnonces = await Annonce.countDocuments();
    const annoncesActives = await Annonce.countDocuments({ statut: 'actif' });
    const annoncesEnAttente = await Annonce.countDocuments({ statut: 'en_attente' });
    
    const usersParRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    const annoncesParCategorie = await Annonce.aggregate([
      { $match: { statut: 'actif' } },
      { $group: { _id: '$categorie', count: { $sum: 1 } } }
    ]);

    res.json({
      totalUsers,
      totalAnnonces,
      annoncesActives,
      annoncesEnAttente,
      usersParRole,
      annoncesParCategorie
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

module.exports = router;
