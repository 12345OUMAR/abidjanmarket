const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  telephone: { type: String, required: true },
  ville: { type: String, required: true, enum: ['Abidjan', 'Yamoussoukro', 'Bouaké', 'San-Pédro', 'Korhogo', 'Daloa', 'Autre'] },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['user', 'annonceur', 'admin'], 
    default: 'user' 
  },
  abonnement: {
    type: String,
    enum: ['gratuit', 'premium', 'boost'],
    default: 'gratuit'
  },
  dateInscription: { type: Date, default: Date.now },
  estActif: { type: Boolean, default: true }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
