# FreshJus - Gestion de Boutique

FreshJus est une application complète pour la gestion d'une boutique de jus, permettant de suivre les produits, les ventes, les dépenses et les statistiques globales.

## Fonctionnalités

### Frontend
- **Tableau de bord** : Vue d'ensemble des ventes, dépenses, bénéfices, transactions et produits en stock.
- **Gestion des produits** : Ajouter, modifier, supprimer et suivre les produits avec leurs stocks.
- **Gestion des ventes** : Enregistrer les ventes, gérer le panier et suivre les transactions.
- **Gestion des dépenses** : Ajouter, modifier et supprimer les dépenses.
- **Interface utilisateur moderne** : Conçue avec React et TailwindCSS pour une expérience fluide.

### Backend
- **API REST** : Fournit des endpoints pour gérer les produits, ventes, dépenses et statistiques.
- **Base de données MongoDB** : Stockage des données avec Mongoose.
- **Séparation des responsabilités** : Routes, contrôleurs et modèles bien structurés.

## Installation

### Prérequis
- Node.js
- MongoDB

### Étapes
1. Clonez le dépôt :
   ```bash
   git clone <URL_DU_DEPOT>
   cd freshjus

   Configurez les variables d'environnement :

Créez un fichier .env dans le dossier backend :
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/freshjus


Installez les dépendances :
# Backend
cd backend
npm install
# Frontend
cd ../frontend
npm install
Accédez à l'application :
Frontend : http://localhost:5173
Backend API : http://localhost:5000

## Structure du Projet
Backend
src/models : Définit les schémas MongoDB pour les produits, ventes et dépenses.
src/controllers : Contient la logique métier pour chaque ressource.
src/routes : Définit les routes API.
src/server.js : Point d'entrée du serveur.
Frontend
src/pages : Contient les pages principales (Dashboard, Produits, Ventes, Dépenses).
src/components : Composants réutilisables pour l'interface utilisateur.
src/layouts : Composants de mise en page (Navbar, Sidebar, etc.).
src/services : Configuration des appels API.

Technologies Utilisées
Frontend
React
React Router
TailwindCSS
Vite
Backend
Node.js
Express
MongoDB
Mongoose
Auteur
Développé par [Votre Nom].

Licence
Ce projet est sous licence MIT. ```