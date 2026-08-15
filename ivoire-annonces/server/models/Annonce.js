const mongoose = require('mongoose');

const annonceSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String, required: true },
  categorie: { 
    type: String, 
    required: true,
    enum: ['Immobilier', 'Véhicules', 'Emploi', 'Services', 'Électronique', 'Maison', 'Mode', 'Sport', 'Autre']
  },
  prix: { type: Number, required: true },
  devise: { type: String, default: 'FCFA' },
  ville: { 
    type: String, 
    required: true, 
    enum: ['Abidjan', 'Yamoussoukro', 'Bouaké', 'San-Pédro', 'Korhogo', 'Daloa', 'Autre']
  },
  quartier: { type: String },
  images: [{ type: String }],
  annonceur: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  statut: {
    type: String,
    enum: ['en_attente', 'actif', 'rejete', 'expire'],
    default: 'en_attente'
  },
  estBooste: { type: Boolean, default: false },
  dateExpiration: { type: Date },
  vues: { type: Number, default: 0 },
  datePublication: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Annonce', annonceSchema);
