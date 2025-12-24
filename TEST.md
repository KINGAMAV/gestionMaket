# 🧪 Guide de Test - Stock Manager

## ✅ Checklist de Démarrage

### 1. Préparer l'environnement
- [ ] Ouvrir le terminal dans `c:\stock-api\`
- [ ] Vérifier que Node.js est installé : `node --version`
- [ ] Installer les dépendances : `npm install`

### 2. Lancer le serveur
```bash
npm start
```
ou avec rechargement automatique :
```bash
npm run dev
```

Vous devez voir :
```
✅ Base de données temporaire chargée
Server listening on port 3000
```

### 3. Ouvrir l'application
Ouvrez votre navigateur et allez à :
```
http://localhost:3000/
```

ou directement au fichier HTML :
```
file:///c:/stock-api/frontend/index.html
```

---

## 🧑‍💼 Scénario Test 1 : Admin

### Connexion Admin
1. **Page de connexion** devrait s'afficher
2. Entrez :
   - Utilisateur : `admin`
   - Mot de passe : `admin123`
3. Cliquez **Connexion**
4. Vous devriez voir le **Dashboard Admin** (rouge)

### Test : Vue d'ensemble
✅ Vous devez voir :
- 1 Gérant
- 4 Produits
- 0 Mouvements (pour l'instant)

### Test : Créer un Gérant
1. Cliquez sur l'onglet **"Gérer Gérants"**
2. Cliquez **"+ Créer un Gérant"**
3. Formulaire apparaît
4. Remplissez :
   - Nom d'utilisateur : `gerant2`
   - Mot de passe : `test123`
5. Cliquez **Créer**
6. ✅ Message succès et nouveau gérant dans la liste

### Test : Créer un Produit
1. Cliquez sur l'onglet **"Gérer Produits"**
2. Cliquez **"+ Ajouter un Produit"**
3. Formulaire apparaît
4. Remplissez :
   - Nom : `Webcam HD`
   - Prix : `79.99`
   - Quantité : `25`
   - Description : `Webcam Full HD 1080p`
5. Cliquez **Ajouter**
6. ✅ Message succès et produit dans la liste

### Test : Voir les Mouvements
1. Cliquez sur l'onglet **"Mouvements Stock"**
2. ✅ Tableau vide (aucun mouvement enregistré)

### Test : Supprimer un Gérant
1. Allez à l'onglet **"Gérer Gérants"**
2. Cliquez **Supprimer** sur un gérant
3. Confirmez la suppression
4. ✅ Gérant disparaît de la liste

### Test : Déconnexion
1. Cliquez le bouton **Déconnexion** (haut droit)
2. Confirmez
3. ✅ Retour à la page de connexion

---

## 🧑‍💻 Scénario Test 2 : Gérant

### Connexion Gérant
1. **Page de connexion** devrait s'afficher
2. Entrez :
   - Utilisateur : `gerant1`
   - Mot de passe : `gerant123`
3. Cliquez **Connexion**
4. Vous devriez voir le **Dashboard Gérant** (bleu)

### Test : Voir l'Inventaire
1. Vous êtes à l'onglet **"Inventaire"**
2. ✅ Vous devez voir tous les produits avec :
   - Nom
   - Quantité en stock
   - Prix
   - Description

### Test : Ajouter du Stock (Entrée)
1. Cliquez **"+ Ajouter du Stock"**
2. Formulaire apparaît
3. Sélectionnez un produit (ex: "Ordinateur Portable")
4. Quantité : `10`
5. Type : **Entrée** (IN)
6. Cliquez **Enregistrer**
7. ✅ Message succès et mouvement enregistré
8. ✅ Quantité du produit augmente de 10

### Test : Enregistrer une Sortie
1. Cliquez **"+ Ajouter du Stock"**
2. Sélectionnez un produit
3. Quantité : `5`
4. Type : **Sortie** (OUT)
5. Cliquez **Enregistrer**
6. ✅ Message succès
7. ✅ Quantité du produit diminue de 5

### Test : Voir l'Historique
1. Cliquez sur l'onglet **"Mouvements"**
2. ✅ Vous devez voir le tableau avec :
   - Produit
   - Type (Entrée ➕ ou Sortie ➖)
   - Quantité
   - Date et heure

### Test : Vérifier les Restrictions
Essayez de faire (vous ne pouvez pas) :
- ❌ Accéder à "Gérer Gérants"
- ❌ Accéder à "Gérer Produits"

Ces sections sont masquées pour les gérants.

### Test : Déconnexion
1. Cliquez **Déconnexion**
2. Confirmez
3. ✅ Retour à la page de connexion

---

## 🔄 Test d'Intégration

### Scénario Complet
1. **Admin crée un produit** → "Test Widget"
2. **Admin crée un gérant** → "testuser"
3. **Nouveau gérant se connecte**
4. **Gérant voit le nouveau produit** dans son inventaire
5. **Gérant ajoute 50 unités** → Stock passe à 50
6. **Gérant retire 20 unités** → Stock passe à 30
7. **Gérant voit les 2 mouvements** dans l'historique
8. **Admin voit aussi les mouvements** dans son dashboard

---

## 🔧 Cas de Test Spécifiques

### Test : Authentification Invalide
```
Utilisateur: admin
Mot de passe: wrongpassword
```
✅ Devrait afficher erreur rouge

### Test : Utilisateur Inexistant
```
Utilisateur: nonexistent
Mot de passe: any
```
✅ Devrait afficher erreur

### Test : Champs Vides
1. Cliquez Connexion sans remplir les champs
✅ HTML5 validation devrait bloquer

### Test : Fermer l'onglet et Rouvrir
1. Connectez-vous
2. Fermez le navigateur
3. Rouvrez `http://localhost:3000/`
✅ Vous devez rester connecté (localStorage)

### Test : Supprimer le Token
1. Ouvrez DevTools (F12)
2. Console : `localStorage.clear()`
3. Rafraîchir la page
✅ Retour à login page

---

## 📊 Données de Test Initiales

### Produits Pré-créés
| Nom | Prix | Quantité | Catégorie |
|-----|------|----------|-----------|
| Ordinateur Portable | 899.99€ | 15 | Électronique |
| Souris Sans Fil | 29.99€ | 100 | Accessoires |
| Clavier Mécanique | 129.99€ | 42 | Accessoires |
| Écran 4K | 499.99€ | 8 | Électronique |

### Utilisateurs Pré-créés
| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | Admin |
| gerant1 | gerant123 | Gérant |

---

## 🚨 Troubleshooting

### Problème : Page blanche
**Cause** : Serveur pas lancé ou URL incorrecte
**Solution** :
- Vérifier que `npm start` est lancé
- Vérifier l'URL : `http://localhost:3000/`

### Problème : 404 ou Erreur de connexion
**Cause** : API non disponible
**Solution** :
- Vérifier que le serveur tourne : `node server.js`
- Vérifier le port 3000 est libre
- Consulter DevTools → Console pour les erreurs

### Problème : Token expiré
**Cause** : Token invalide en localStorage
**Solution** :
- Rafraîchir la page et se reconnecter
- Ou effacer localStorage : `localStorage.clear()`

### Problème : Formulaires ne soumettent pas
**Cause** : Serveur ne répond pas
**Solution** :
- Ouvrir DevTools → Network
- Voir si la requête va au serveur
- Vérifier les erreurs en console

### Problème : Styles cassés
**Cause** : CSS non chargé
**Solution** :
- Vérifier le chemin : `styles/index.css`
- Hard refresh : `Ctrl+F5`

---

## 🎯 Checklist Finale

Avant de dire "C'est bon!" :

- [ ] Login page s'affiche correctement
- [ ] Admin peut se connecter
- [ ] Admin voit son dashboard (rouge)
- [ ] Admin peut créer un gérant
- [ ] Admin peut créer un produit
- [ ] Admin peut supprimer un gérant
- [ ] Admin peut supprimer un produit
- [ ] Gérant peut se connecter
- [ ] Gérant voit son dashboard (bleu)
- [ ] Gérant peut voir l'inventaire
- [ ] Gérant peut ajouter du stock
- [ ] Gérant peut retirer du stock
- [ ] Gérant peut voir l'historique
- [ ] Mouvements stock mettent à jour les quantités
- [ ] Les deux peuvent se déconnecter
- [ ] Les styles sont responsive (testez en mobile)
- [ ] Pas d'erreurs dans la console (F12)

---

## 📸 Screenshots Attendus

### Page de Connexion
- Titre "📦 Stock Manager"
- Formulaire avec 2 champs
- Bouton bleu "Connexion"
- Fond dégradé violet

### Dashboard Admin
- Titre "👨‍💼 Tableau de bord Admin"
- 4 onglets : Vue d'ensemble, Gérants, Produits, Stock
- Barre rouge en haut
- 3 cartes statistiques
- Bouton "Déconnexion" rouge

### Dashboard Gérant
- Titre "👔 Tableau de bord Gérant"
- 2 onglets : Inventaire, Mouvements
- Barre bleue en haut
- Tableau des produits
- Bouton "Déconnexion" rouge

---

**Bon testing! 🚀 Si tout fonctionne, vous êtes prêt pour la production!**
