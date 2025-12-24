# 📁 Structure du Projet Stock API

```
c:\stock-api\
│
├── 📄 server.js                 # Point d'entrée serveur (Node.js)
├── 📄 package.json              # Dépendances et scripts npm
├── 📄 README.md                 # Documentation générale
├── 📄 SETUP.md                  # Guide de démarrage ⭐
├── 📄 CHANGELOG.md              # Résumé des modifications ⭐
│
├── 📁 frontend/                 # Interface utilisateur (client-side)
│   ├── 📄 index.html            # Page principale (HTML structure) ⭐
│   │
│   ├── 📁 styles/               # Feuilles de style CSS
│   │   └── 📄 index.css         # CSS complet (séparé du HTML) ⭐
│   │
│   └── 📁 js/                   # Scripts JavaScript
│       ├── 📄 auth.js           # Authentification et gestion session ⭐
│       ├── 📄 admin.js          # Logique dashboard admin ⭐
│       └── 📄 manager.js        # Logique dashboard gérant ⭐
│
├── 📁 routes/                   # Définition des endpoints API
│   ├── 📄 auth.routes.js        # Routes authentification
│   ├── 📄 product.routes.js     # Routes produits
│   └── 📄 stock.routes.js       # Routes mouvements de stock ⭐
│
├── 📁 controllers/              # Logique métier (business logic)
│   ├── 📄 auth.controller.js    # Gestion authentification ⭐
│   ├── 📄 product.controller.js # CRUD produits ⭐
│   └── 📄 stock.controller.js   # Mouvements de stock ⭐
│
├── 📁 middlewares/              # Middleware Express
│   ├── 📄 auth.js               # Vérification authentification
│   └── 📄 roles.js              # Contrôle d'accès par rôle
│
├── 📁 models/                   # Schémas de données (Mongoose)
│   ├── 📄 User.js               # Modèle utilisateur
│   ├── 📄 Product.js            # Modèle produit
│   └── 📄 StockMovement.js      # Modèle mouvement de stock
│
└── 📁 config/                   # Configuration
    └── 📄 db.js                 # Base de données (mémoire temp) ⭐

⭐ = Fichier modifié/créé récemment
```

## 🔍 Description Détaillée des Fichiers

### Frontend (Client-side)

#### `frontend/index.html` ⭐
**Type** : HTML structure
**Contient** :
- Formulaire de connexion
- Dashboard admin (gestion gérants, produits, stock)
- Dashboard gérant (inventaire, mouvements)
- Tous les éléments structurels et formulaires

#### `frontend/styles/index.css` ⭐
**Type** : CSS styling
**Contient** :
- Variables CSS (couleurs, ombres, etc.)
- Styles authentification
- Styles dashboard admin et gérant
- Responsive design (mobile, tablet, desktop)
- Animations et transitions
- 1000+ lignes de CSS complet

#### `frontend/js/auth.js` ⭐
**Type** : JavaScript - Authentification
**Fonctions principales** :
- `handleLogin()` - Traiter la connexion
- `handleLogout()` - Déconnexion
- `showDashboard()` - Afficher le bon dashboard
- `apiCall()` - Requêtes API authentifiées
- Gestion localStorage pour token/user

#### `frontend/js/admin.js` ⭐
**Type** : JavaScript - Dashboard Admin
**Fonctions principales** :
- `loadAdminDashboard()` - Initialiser le dashboard
- `loadUsersList()` - Récupérer les gérants
- `handleCreateUser()` - Créer un gérant
- `deleteUser()` - Supprimer un gérant
- `loadProductsList()` - Récupérer les produits
- `handleCreateProduct()` - Créer un produit
- `deleteProduct()` - Supprimer un produit
- `loadStatistics()` - Afficher les stats

#### `frontend/js/manager.js` ⭐
**Type** : JavaScript - Dashboard Gérant
**Fonctions principales** :
- `loadManagerDashboard()` - Initialiser le dashboard
- `loadManagerProducts()` - Récupérer l'inventaire
- `loadProductsForStock()` - Remplir le select produits
- `handleAddStock()` - Enregistrer entrée/sortie stock
- `loadManagerMovements()` - Récupérer l'historique

### Backend API (Server-side)

#### `server.js`
**Type** : Node.js - Point d'entrée
**Contient** :
- Configuration Express
- Middlewares (CORS, JSON, Morgan)
- Montage des routes
- Gestion d'erreurs globale

#### `config/db.js` ⭐
**Type** : Configuration - Base de données
**Contient** :
- Array `products` : 4 produits test
- Array `users` : admin + gerant1
- Array `stockMovements` : vide (rempli à l'usage)
- Données avec IDs MongoDB-like (_id)

#### `routes/auth.routes.js`
**Type** : Routes Express - Authentification
**Endpoints** :
- `POST /login` - Se connecter
- `POST /register` - Créer user (admin only)
- `GET /users` - Lister users (admin only)
- `DELETE /users/:id` - Supprimer user (admin only) ⭐

#### `routes/product.routes.js`
**Type** : Routes Express - Produits
**Endpoints** :
- `GET /` - Lister produits
- `POST /` - Créer produit
- `GET /:id` - Obtenir produit
- `PUT /:id` - Modifier produit
- `DELETE /:id` - Supprimer produit

#### `routes/stock.routes.js` ⭐
**Type** : Routes Express - Stock
**Endpoints** :
- `GET /` - Lister mouvements
- `POST /` - Créer mouvement
- `GET /alerts` - Produits en rupture
- `GET /stats` - Statistiques

#### `controllers/auth.controller.js` ⭐
**Type** : Logique métier - Authentification
**Fonctions** :
- `login()` - Authentifier utilisateur
- `register()` - Créer nouvel utilisateur
- `getUsers()` - Lister tous les utilisateurs
- `deleteUser()` - Supprimer utilisateur ⭐

#### `controllers/product.controller.js` ⭐
**Type** : Logique métier - Produits
**Fonctions** :
- `createProduct()` - Créer un produit
- `getProducts()` - Lister les produits
- `getProduct()` - Obtenir détail produit
- `updateProduct()` - Modifier produit
- `deleteProduct()` - Supprimer produit

#### `controllers/stock.controller.js` ⭐
**Type** : Logique métier - Stock
**Fonctions** :
- `createMovement()` - Enregistrer entrée/sortie
- `getMovements()` - Lister mouvements
- `alerts()` - Produits en rupture
- `stats()` - Statistiques stock

#### `middlewares/auth.js`
**Type** : Middleware Express
**Contient** :
- Vérification du token JWT
- Extraction de l'utilisateur depuis token
- Rejet si non authentifié

#### `middlewares/roles.js`
**Type** : Middleware Express
**Contient** :
- Vérification du rôle utilisateur
- Rejet si rôle insuffisant

#### `models/User.js`
**Type** : Schéma Mongoose
**Champs** :
- username (unique)
- password
- role (admin, employee)
- timestamps

#### `models/Product.js`
**Type** : Schéma Mongoose
**Champs** :
- name
- price
- quantity
- description
- category
- timestamps

#### `models/StockMovement.js`
**Type** : Schéma Mongoose
**Champs** :
- product (ref Product)
- quantity
- type (IN, OUT)
- user (ref User)
- timestamps

### Documentation

#### `SETUP.md` ⭐
**Type** : Guide utilisateur
**Contient** :
- Instructions de démarrage
- Identifiants de test
- Structure du projet
- Documentation API
- Troubleshooting

#### `CHANGELOG.md` ⭐
**Type** : Résumé des modifications
**Contient** :
- Améliorations principales
- Avant/Après
- Fichiers créés/modifiés
- Fonctionnalités actuelles
- Prochaines étapes

## 🚀 Flow de l'Application

```
1. Utilisateur ouvre index.html
   ↓
2. auth.js charge → vérifie localStorage (token + user)
   ↓
3. Si pas connecté → affiche login page
   ├─→ Utilisateur rentre credentials
   ├─→ Appel POST /api/auth/login
   ├─→ Serveur envoie token + user data
   ├─→ auth.js sauvegarde en localStorage
   ├─→ Redirect au dashboard approprié
   ↓
4. Si connecté → vérifie le rôle
   ├─→ Si admin → affiche adminDashboard
   │   └─→ admin.js charge les données
   │       ├─→ Utilisateurs
   │       ├─→ Produits
   │       ├─→ Mouvements stock
   │       └─→ Statistiques
   │
   └─→ Si gérant → affiche managerDashboard
       └─→ manager.js charge les données
           ├─→ Inventaire produits
           └─→ Historique mouvements
   ↓
5. Utilisateur interagit avec le dashboard
   ├─→ Clique sur un bouton action
   ├─→ Form submit/event listener
   ├─→ apiCall() envoie requête authentifiée
   ├─→ Serveur traite et répond
   ├─→ JS met à jour l'interface
   └─→ showNotification() affiche résultat
   ↓
6. Utilisateur clique "Déconnexion"
   ├─→ handleLogout()
   ├─→ Efface localStorage
   ├─→ Revient à login page
```

## 📊 Matrices d'Accès

### Admin
| Action | Accès |
|--------|-------|
| Voir dashboard | ✅ |
| Créer gérant | ✅ |
| Supprimer gérant | ✅ |
| Créer produit | ✅ |
| Supprimer produit | ✅ |
| Voir stock | ✅ |
| Enregistrer mouvement | ✅ |

### Gérant
| Action | Accès |
|--------|-------|
| Voir dashboard | ✅ |
| Créer gérant | ❌ |
| Supprimer gérant | ❌ |
| Créer produit | ❌ |
| Supprimer produit | ❌ |
| Voir stock | ✅ |
| Enregistrer mouvement | ✅ |

---

**Tout est organisé et prêt! 🎉**
