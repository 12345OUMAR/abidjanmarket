# Ivoire Annonces - Plateforme de Petites Annonces en Côte d'Ivoire

Une application web complète de petites annonces développée avec React (frontend) et Node.js (backend).

## 🌟 Fonctionnalités

### Pour les Utilisateurs
- **Page d'accueil** avec affichage des annonces par type d'abonnement:
  - 🚀 Section Annonces Boostées
  - ⭐ Section Annonces Premium
  - 📋 Section Annonces Gratuites
- Système d'authentification complet (inscription/connexion)
- Navigation bilingue (Français/Anglais) - Français par défaut
- Adapté aux villes de Côte d'Ivoire (Abidjan, Yamoussoukro, Bouaké, San-Pédro, Korhogo, Daloa, etc.)

### Pour les Annonceurs
- **Tableau de bord personnalisé** avec:
  - Statistiques (nombre d'annonces, vues, etc.)
  - Gestion complète des annonces (créer, modifier, supprimer)
  - Suivi du statut des annonces (en attente, actif, rejeté)
- Page d'accueil personnelle
- Possibilité de booster ses annonces (selon abonnement)

### Pour les Administrateurs
- **Panneau d'administration complet** avec:
  - Vue d'ensemble des statistiques de la plateforme
  - Gestion des utilisateurs (rôles, abonnements, activation/désactivation)
  - Validation/rejet des annonces
  - Suppression d'utilisateurs et d'annonces
  - Tableau de bord avec graphiques

## 🏗️ Architecture

### Backend (Node.js/Express)
- API RESTful
- Authentification JWT
- MongoDB avec Mongoose
- Middleware d'autorisation (admin, annonceur, user)
- Modèles: User, Annonce

### Frontend (React/Vite)
- React 19
- React Router pour la navigation
- Context API pour l'état global (Auth, Language)
- Composants réutilisables
- Styles CSS-in-JS

## 📁 Structure du Projet

```
ivoire-annonces/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   ├── context/       # Contextes (Auth, Language)
│   │   ├── pages/         # Pages de l'application
│   │   ├── services/      # Services API et traductions
│   │   └── main.jsx       # Point d'entrée
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                # Backend Node.js
    ├── middleware/        # Middleware d'authentification
    ├── models/            # Modèles MongoDB
    ├── routes/            # Routes API
    ├── index.js           # Point d'entrée
    ├── .env               # Variables d'environnement
    └── package.json
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (v16+)
- MongoDB
- npm ou yarn

### Backend

```bash
cd server
npm install
# Créez un fichier .env avec:
# MONGODB_URI=mongodb://localhost:27017/ivoire-annonces
# JWT_SECRET=votre_secret_jwt_tres_securise
# PORT=5000
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## 🔑 Comptes par Défaut

Pour créer un compte administrateur, inscrivez-vous via l'interface puis modifiez le rôle dans la base de données ou via l'API admin.

## 🌍 Langues Supportées

- 🇫🇷 Français (par défaut)
- 🇬🇧 Anglais

## 💼 Types d'Abonnement

1. **Gratuit**: 30 jours de publication
2. **Premium**: 60 jours de publication, visibilité accrue
3. **Boost**: 90 jours, annonces en premier plan, option de boost

## 📍 Villes de Côte d'Ivoire

- Abidjan
- Yamoussoukro
- Bouaké
- San-Pédro
- Korhogo
- Daloa
- Autre

## 📂 Catégories d'Annonces

- Immobilier
- Véhicules
- Emploi
- Services
- Électronique
- Maison
- Mode
- Sport
- Autre

## 🔐 Sécurité

- Hashage des mots de passe avec bcryptjs
- Authentification JWT
- Protection des routes par middleware
- Validation des données

## 📝 Licence

MIT

---

Développé pour la Côte d'Ivoire 🇨🇮
