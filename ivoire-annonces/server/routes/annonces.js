const express = require('express');
const router = express.Router();
const Annonce = require('../models/Annonce');
const { authMiddleware, annonceurMiddleware, adminMiddleware } = require('../middleware/auth');

// Créer une annonce
router.post('/', authMiddleware, annonceurMiddleware, async (req, res) => {
  try {
    const { titre, description, categorie, prix, ville, quartier, images, estBooste } = req.body;

    let dateExpiration = new Date();
    const userAbonnement = req.user.abonnement;
    
    // Durée selon l'abonnement
    if (userAbonnement === 'gratuit') {
      dateExpiration.setDate(dateExpiration.getDate() + 30); // 30 jours
    } else if (userAbonnement === 'premium') {
      dateExpiration.setDate(dateExpiration.getDate() + 60); // 60 jours
    } else if (userAbonnement === 'boost') {
      dateExpiration.setDate(dateExpiration.getDate() + 90); // 90 jours
    }

    const annonce = new Annonce({
      titre,
      description,
      categorie,
      prix,
      ville,
      quartier,
      images: images || [],
      annonceur: req.user.id,
      estBooste: estBooste && userAbonnement === 'boost',
      dateExpiration
    });

    await annonce.save();
    res.status(201).json({ message: 'Annonce créée avec succès', annonce });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la création', error: error.message });
  }
});

// Obtenir toutes les annonces (avec filtres)
router.get('/', async (req, res) => {
  try {
    const { categorie, ville, search, statut } = req.query;
    
    let query = { statut: statut || 'actif' };
    
    if (categorie) query.categorie = categorie;
    if (ville) query.ville = ville;
    if (search) {
      query.$or = [
        { titre: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Trier: boostés en premier, puis par date
    const annonces = await Annonce.find(query)
      .populate('annonceur', 'nom prenom telephone email')
      .sort({ estBooste: -1, datePublication: -1 })
      .limit(50);

    res.json(annonces);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération', error: error.message });
  }
});

// Annonces boostées
router.get('/boosted', async (req, res) => {
  try {
    const annonces = await Annonce.find({ 
      statut: 'actif', 
      estBooste: true 
    })
      .populate('annonceur', 'nom prenom telephone')
      .sort({ datePublication: -1 })
      .limit(10);

    res.json(annonces);
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Annonces premium
router.get('/premium', async (req, res) => {
  try {
    const premiumUsers = await require('../models/User').find({ abonnement: 'premium' }).select('_id');
    const userIds = premiumUsers.map(u => u._id);

    const annonces = await Annonce.find({ 
      statut: 'actif',
      annonceur: { $in: userIds }
    })
      .populate('annonceur', 'nom prenom telephone')
      .sort({ datePublication: -1 })
      .limit(15);

    res.json(annonces);
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Annonces gratuites
router.get('/gratuit', async (req, res) => {
  try {
    const gratuitUsers = await require('../models/User').find({ abonnement: 'gratuit' }).select('_id');
    const userIds = gratuitUsers.map(u => u._id);

    const annonces = await Annonce.find({ 
      statut: 'actif',
      annonceur: { $in: userIds },
      estBooste: false
    })
      .populate('annonceur', 'nom prenom telephone')
      .sort({ datePublication: -1 })
      .limit(20);

    res.json(annonces);
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Obtenir une annonce par ID
router.get('/:id', async (req, res) => {
  try {
    const annonce = await Annonce.findById(req.params.id)
      .populate('annonceur', 'nom prenom telephone email ville');
    
    if (!annonce) {
      return res.status(404).json({ message: 'Annonce non trouvée' });
    }

    // Incrémenter les vues
    annonce.vues += 1;
    await annonce.save();

    res.json(annonce);
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Mes annonces (pour l'annonceur)
router.get('/mes-annonces', authMiddleware, annonceurMiddleware, async (req, res) => {
  try {
    const annonces = await Annonce.find({ annonceur: req.user.id })
      .sort({ datePublication: -1 });

    res.json(annonces);
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Mettre à jour une annonce
router.put('/:id', authMiddleware, annonceurMiddleware, async (req, res) => {
  try {
    const annonce = await Annonce.findOne({ 
      _id: req.params.id, 
      annonceur: req.user.id 
    });

    if (!annonce) {
      return res.status(404).json({ message: 'Annonce non trouvée' });
    }

    Object.assign(annonce, req.body);
    await annonce.save();

    res.json({ message: 'Annonce mise à jour', annonce });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

// Supprimer une annonce
router.delete('/:id', authMiddleware, annonceurMiddleware, async (req, res) => {
  try {
    const annonce = await Annonce.findOne({ 
      _id: req.params.id, 
      annonceur: req.user.id 
    });

    if (!annonce) {
      return res.status(404).json({ message: 'Annonce non trouvée' });
    }

    await annonce.deleteOne();
    res.json({ message: 'Annonce supprimée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur', error: error.message });
  }
});

module.exports = router;
