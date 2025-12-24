# 📦 Stock Manager - Guide de Démarrage

Bienvenue dans **Stock Manager**, une application professionnelle de gestion de stock avec authentification et contrôle d'accès basé sur les rôles.

## 🎯 Fonctionnalités Principales

### 👨‍💼 Tableau de Bord Admin
L'administrateur a accès à **toutes les fonctionnalités** :
- **Vue d'ensemble** : Statistiques et métriques clés
- **Gestion des Gérants** : Créer et supprimer des comptes gérants
- **Gestion des Produits** : Ajouter, supprimer et gérer les produits
- **Mouvements de Stock** : Voir l'historique complet des mouvements

### 👔 Tableau de Bord Gérant
Les gérants ont accès à **des fonctionnalités limitées** :
- **Inventaire** : Consulter les produits et leur stock
- **Mouvements** : Enregistrer les entrées/sorties de stock et voir l'historique

## 🔐 Identifiants de Test

### Admin
- **Utilisateur** : `admin`
- **Mot de passe** : `admin123`

### Gérant
- **Utilisateur** : `gerant1`
- **Mot de passe** : `gerant123`

## 🚀 Démarrage

### 1. Installation des dépendances
```bash
npm install
```

### 2. Lancer le serveur
```bash
npm start
```
ou en mode développement (avec rechargement automatique)
```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

### 3. Ouvrir l'application
Ouvrez votre navigateur et accédez à :
```
http://localhost:3000/
```
ou
```
file:///c:/stock-api/frontend/index.html
```

## 📁 Structure du Projet

```
stock-api/
├── frontend/
│   ├── styles/
│   │   └── index.css          # Styles CSS (séparé du HTML)
│   ├── js/
│   │   ├── auth.js            # Authentification et gestion de session
│   │   ├── admin.js           # Logique du tableau de bord admin
│   │   └── manager.js         # Logique du tableau de bord gérant
│   └── index.html             # Page principale
├── routes/
│   ├── auth.routes.js         # Routes authentification
│   ├── product.routes.js      # Routes produits
│   └── stock.routes.js        # Routes mouvements de stock
├── controllers/
│   ├── auth.controller.js     # Logique authentification
│   ├── product.controller.js  # Logique CRUD produits
│   └── stock.controller.js    # Logique mouvements de stock
├── middlewares/
│   ├── auth.js                # Middleware authentification
│   └── roles.js               # Middleware contrôle de rôles
├── models/
│   ├── User.js                # Modèle utilisateur
│   ├── Product.js             # Modèle produit
│   └── StockMovement.js       # Modèle mouvement stock
├── config/
│   └── db.js                  # Configuration base de données (temporaire)
├── server.js                  # Point d'entrée serveur
└── package.json               # Dépendances et scripts
```

## 🎨 Interface Utilisateur

### Design Moderne et Responsive
- ✨ Interface élégante et intuitive
- 📱 Entièrement responsive (mobile, tablette, desktop)
- 🎨 Séparation complète CSS/HTML/JavaScript
- 🌈 Design cohérent avec color-coding par rôle

### Thèmes de Couleur
- **Admin** : 🔴 Rouge/Danger (actions sensibles)
- **Gérant** : 🔵 Bleu (actions standards)

## 🔧 API Endpoints

### Authentification
```
POST   /api/auth/login       - Connexion
POST   /api/auth/register    - Créer un utilisateur (admin seulement)
GET    /api/auth/users       - Lister les utilisateurs (admin seulement)
DELETE /api/auth/users/:id   - Supprimer un utilisateur (admin seulement)
```

### Produits
```
GET    /api/products         - Lister tous les produits
POST   /api/products         - Créer un produit (authentifié)
GET    /api/products/:id     - Obtenir un produit
PUT    /api/products/:id     - Modifier un produit (authentifié)
DELETE /api/products/:id     - Supprimer un produit (authentifié)
```

### Stock
```
GET    /api/stock            - Lister les mouvements (authentifié)
POST   /api/stock            - Enregistrer un mouvement (authentifié)
GET    /api/stock/alerts     - Produits en rupture de stock (authentifié)
GET    /api/stock/stats      - Statistiques (authentifié)
```

## 💾 Stockage des Données

Actuellement, l'application utilise un **stockage temporaire en mémoire** (base de données fictive). 
Cela signifie que les données sont réinitialisées à chaque redémarrage du serveur.

### Pour migrer vers MongoDB
Les modèles Mongoose sont déjà définis dans le dossier `models/`. 
Vous devrez simplement :
1. Installer MongoDB
2. Décommenter le code MongoDB dans `config/db.js`
3. Adapter les contrôleurs pour utiliser Mongoose

## 🔒 Sécurité

### Points d'implémentation
- ✅ Authentification par token (JWT simplifié)
- ✅ Stockage de token en localStorage (côté client)
- ✅ Middleware d'authentification sur les routes sensibles
- ✅ Middleware de vérification de rôles
- ✅ Validation des entrées utilisateur

### À améliorer pour production
- [ ] JWT vraie implémentation avec expiration
- [ ] Hachage des mots de passe (bcrypt)
- [ ] HTTPS obligatoire
- [ ] Rate limiting
- [ ] CORS plus stricte
- [ ] Audit logging

## 🛠️ Troubleshooting

### Port 3000 déjà utilisé
```bash
# Chercher le processus
netstat -ano | findstr :3000
# Tuer le processus
taskkill /PID <PID> /F
```

### CORS errors
Vérifiez que le serveur tourne et que l'API_URL dans `js/auth.js` est correcte.

### Token expiré
Rafraîchissez la page et reconnectez-vous.

## 📝 Notes de Développement

### Fichiers modifiés récemment
- `frontend/index.html` - Interface utilisateur complète
- `frontend/styles/index.css` - Styles séparés
- `frontend/js/auth.js` - Gestion d'authentification
- `frontend/js/admin.js` - Tableau de bord admin
- `frontend/js/manager.js` - Tableau de bord gérant
- `config/db.js` - Base de données temporaire enrichie
- `controllers/auth.controller.js` - Contrôleur authentification
- `controllers/product.controller.js` - Contrôleur produits
- `controllers/stock.controller.js` - Contrôleur stock

### Prochaines étapes possibles
- [ ] Intégration MongoDB
- [ ] JWT avec véritable expiration
- [ ] Cryptage des mots de passe
- [ ] Pagination des listes
- [ ] Filtrage et recherche avancée
- [ ] Export des données (CSV/PDF)
- [ ] Notifications en temps réel (WebSockets)
- [ ] Audit des actions utilisateurs

## 📞 Support

Si vous avez des questions ou des problèmes, vérifiez :
1. Que Node.js est installé (`node --version`)
2. Que les dépendances sont installées (`npm install`)
3. Que le serveur est lancé sur le bon port
4. Que le navigateur accepte les requêtes HTTP (localhost OK)

---

**Bon développement! 🚀**
