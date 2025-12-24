# ⚡ Quick Start - Démarrage en 2 Minutes

## 🚀 Étape 1 : Lancer le Serveur (30 secondes)

Ouvrez le terminal et exécutez :
```bash
cd c:\stock-api
npm install
npm start
```

Vous devriez voir :
```
✅ Base de données temporaire chargée
Server listening on port 3000
```

## 🌐 Étape 2 : Ouvrir l'App (30 secondes)

Ouvrez votre navigateur à :
```
http://localhost:3000
```

Vous verrez la **Page de Connexion**.

## 🔐 Étape 3 : Se Connecter (30 secondes)

### Option A : Connectez-vous en tant qu'Admin
```
Utilisateur: admin
Mot de passe: admin123
Cliquez: Connexion
```

### Option B : Connectez-vous en tant que Gérant
```
Utilisateur: gerant1
Mot de passe: gerant123
Cliquez: Connexion
```

---

## 👨‍💼 Si vous êtes Admin

### Vous verrez 4 onglets :

#### 1️⃣ **Vue d'ensemble**
- Nombre de gérants
- Nombre de produits
- Nombre de mouvements stock

#### 2️⃣ **Gérer Gérants**
- Créer un nouveau gérant
- Voir la liste des gérants
- Supprimer un gérant

#### 3️⃣ **Gérer Produits**
- Ajouter un produit (nom, prix, quantité)
- Voir la liste des produits
- Supprimer un produit

#### 4️⃣ **Mouvements Stock**
- Voir tout l'historique des entrées/sorties

---

## 👔 Si vous êtes Gérant

### Vous verrez 2 onglets :

#### 1️⃣ **Inventaire**
- Voir tous les produits disponibles
- Voir les quantités
- Voir les prix
- Ajouter du stock (bouton "+ Ajouter du Stock")

#### 2️⃣ **Mouvements**
- Voir l'historique des entrées/sorties
- Voir les dates et heures
- Voir les quantités

---

## 🎯 Actions Rapides

### ✅ Créer un Produit (Admin)
1. Cliquez **"Gérer Produits"**
2. Cliquez **"+ Ajouter un Produit"**
3. Remplissez :
   - Nom : `Votre produit`
   - Prix : `99.99`
   - Quantité : `100`
4. Cliquez **"Ajouter"**

### ✅ Enregistrer du Stock (Gérant)
1. Cliquez **"+ Ajouter du Stock"**
2. Sélectionnez un produit
3. Entrez la quantité (ex: 10)
4. Choisissez :
   - **Entrée** (stock augmente)
   - **Sortie** (stock diminue)
5. Cliquez **"Enregistrer"**

### ✅ Créer un Gérant (Admin)
1. Cliquez **"Gérer Gérants"**
2. Cliquez **"+ Créer un Gérant"**
3. Remplissez :
   - Nom d'utilisateur : `newuser`
   - Mot de passe : `secure123`
4. Cliquez **"Créer"**

---

## 🎨 À Propos du Design

### Couleurs par Rôle
- 🔴 **Admin** : Interface ROUGE
- 🔵 **Gérant** : Interface BLEUE

### Icônes Utiles
- ➕ **Plus** : Créer quelque chose
- 🗑️ **Poubelle** : Supprimer quelque chose
- 📋 **Listes** : Voir les données
- 🔐 **Cadenas** : Admin only

---

## 🧪 Test Scenario (3 minutes)

### Comme Admin :
```
1. Créez un produit : "Souris Gaming" (79.99€, 20 unités)
2. Créez un gérant : "agent2" (password: test123)
3. Déconnectez-vous
```

### Connectez-vous en tant que "agent2" :
```
1. Voyez "Souris Gaming" dans l'inventaire
2. Ajoutez du stock : +15 unités (type: Entrée)
3. Retirez du stock : -5 unités (type: Sortie)
4. Voyez dans l'historique : 2 mouvements
5. Déconnectez-vous
```

### Reconnectez-vous en tant qu'Admin :
```
1. Allez à "Mouvements Stock"
2. Voyez aussi les 2 mouvements
3. Les quantités ont changé : 20 + 15 - 5 = 30
```

---

## 🔍 Affichage des Données

### Produits
```
Nom              | Prix   | Quantité | Description (optionnel)
Ordinateur       | 899.99€| 15       | Haute performance
Souris Sans Fil  | 29.99€ | 100      | Ergonomique
Clavier Mécanique| 129.99€| 42       | RGB
Écran 4K         | 499.99€| 8        | 27 pouces
```

### Mouvements Stock
```
Produit          | Type    | Quantité | Date/Heure
Ordinateur       | Entrée ➕| 10       | 26/11/2025 14:30
Souris Sans Fil  | Sortie ➖| 5        | 26/11/2025 15:45
```

---

## 🔒 À Retenir

### Admin Peut
✅ Créer/supprimer des gérants  
✅ Ajouter/retirer des produits  
✅ Voir tout l'historique  
✅ Voir les statistiques  

### Gérant Peut
✅ Voir tous les produits  
✅ Ajouter du stock  
✅ Retirer du stock  
✅ Voir son historique  

### Gérant Ne Peut Pas
❌ Créer d'autres gérants  
❌ Modifier/supprimer des produits  
❌ Voir les infos des autres  

---

## 🆘 Problèmes Courants

### "Page blanche"
→ Le serveur ne tourne pas. Lancez `npm start`

### "Impossible de se connecter"
→ Mauvais identifiants. Essayez `admin` / `admin123`

### "Les styles sont cassés"
→ Actualisez avec `Ctrl+F5` (hard refresh)

### "Les données ne s'actualisent pas"
→ Le serveur a peut-être redémarré. Reconnectez-vous.

### "Boutons qui ne répondent pas"
→ Ouvrez la console (F12) et regardez l'erreur

---

## 🎮 Commandes Utiles

```bash
# Démarrer l'app
npm start

# Démarrer avec rechargement auto (si nodemon est installé)
npm run dev

# Arrêter le serveur
Ctrl+C
```

---

## 📱 Sur Mobile

L'app fonctionne sur téléphone! Elle s'adapte automatiquement.
Testez-la sur votre smartphone en allant à :
```
http://[VOTRE_IP]:3000
```

Remplacez `[VOTRE_IP]` par l'IP de votre ordinateur.

---

## 🎓 Après le Test

- Lisez : [`RESUME.md`](./RESUME.md) pour comprendre l'architecture
- Lisez : [`READING_GUIDE.md`](./READING_GUIDE.md) pour la documentation
- Consultez : [`SETUP.md`](./SETUP.md) pour les détails
- Testez : [`TEST.md`](./TEST.md) pour les scénarios complets

---

**C'est tout! Vous êtes prêt à utiliser l'application! 🚀**
