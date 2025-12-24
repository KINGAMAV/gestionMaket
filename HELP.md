# 🆘 AIDE CONTEXTUELLE - JE SUIS PERDU!

Si vous ne savez pas quoi faire, c'est normal! Suivez ce guide.

---

## 🎯 SITUATION 1: Je viens de télécharger le projet

✅ **Vous êtes ici** 👈

Que faire?
1. Lisez `WELCOME.txt` ou `SPLASH.txt` (affichage ASCII, c'est fun!)
2. Puis lisez `QUICKSTART.md`
3. Lancez `npm start`
4. Ouvrez `http://localhost:3000`

---

## 🎯 SITUATION 2: npm start ne fonctionne pas

❌ **Erreur au démarrage**

Solutions:
1. Avez-vous Node.js installé? Tapez `node --version`
2. Avez-vous lancé `npm install`? Tapez-le maintenant
3. Consultez `SETUP.md` section "Troubleshooting"
4. Ouvrez DevTools (F12) et regardez la console
5. Cherchez l'erreur sur Google

---

## 🎯 SITUATION 3: L'app ne charge pas

❌ **Page blanche ou erreur**

Solutions:
1. Vérifiez que vous êtes à `http://localhost:3000`
2. Vérifiez que `npm start` tourne dans le terminal
3. Faites Ctrl+F5 (hard refresh)
4. Ouvrez DevTools (F12) → Console → cherchez les erreurs
5. Redémarrez le serveur (Ctrl+C puis npm start)

---

## 🎯 SITUATION 4: Je veux utiliser l'app maintenant

✅ **Cool!**

Étapes:
1. Connectez-vous avec `admin` / `admin123`
2. Explorez le dashboard admin
3. Créez un produit
4. Créez un gérant
5. Déconnectez-vous
6. Connectez-vous en tant que gérant
7. Enregistrez un mouvement de stock
8. Voyez le résultat dans l'historique

Consultez `QUICKSTART.md` pour plus de détails.

---

## 🎯 SITUATION 5: Je veux comprendre le code

📖 **C'est bon signe!**

Étapes:
1. Lisez `RESUME.md` (vue d'ensemble)
2. Lisez `READING_GUIDE.md` (par où lire)
3. Consultez `STRUCTURE.md` (architecture)
4. Explorez les fichiers recommandés
5. Ouvrez `frontend/js/auth.js` (le plus simple)
6. Progressez vers les fichiers plus complexes

---

## 🎯 SITUATION 6: Je veux modifier le design

🎨 **Super!**

Étapes:
1. Ouvrez `frontend/styles/index.css`
2. Modifiez les **variables CSS** en haut (lignes 1-20)
3. Ou modifiez le CSS directement
4. Sauvegardez (Ctrl+S)
5. Faites Ctrl+F5 pour voir les changements
6. Répétez jusqu'à satisfaction

Consultez `READING_GUIDE.md` pour modifier le HTML.

---

## 🎯 SITUATION 7: Je veux ajouter une feature

⚙️ **Cool projet!**

Étapes:
1. Planifiez ce que vous voulez faire
2. Lisez `READING_GUIDE.md`
3. Identifiez le fichier à modifier
4. Consultez les commentaires du code
5. Implémentez votre feature
6. Testez avec `npm start`
7. Ouvrez DevTools pour les erreurs

---

## 🎯 SITUATION 8: J'ai une erreur

🐛 **Pas de panique!**

Étapes:
1. Ouvrez DevTools: **F12**
2. Allez à l'onglet **Console**
3. Lisez le message d'erreur
4. Notez le message
5. Cherchez sur Google
6. Consultez `TEST.md` section "Troubleshooting"
7. Relancez `npm start`

Messages courants:
- "Cannot GET /": Le serveur ne tourne pas → lancez npm start
- "Failed to fetch": L'API n'est pas accessible → vérifiez le serveur
- "Undefined variable": Erreur dans le code → vérifiez la syntaxe

---

## 🎯 SITUATION 9: Je veux passer à MongoDB

🗄️ **Prochaine étape!**

Étapes:
1. Lisez `SETUP.md` section "Pour migrer vers MongoDB"
2. Installez MongoDB
3. Modifiez `config/db.js`
4. Adaptez les contrôleurs
5. Testez

Consultez `STRUCTURE.md` pour les détails de l'architecture.

---

## 🎯 SITUATION 10: Je ne trouve pas un fichier

📁 **Cherchez ici**

Liste complète:
- HTML: `frontend/index.html`
- CSS: `frontend/styles/index.css`
- JS Auth: `frontend/js/auth.js`
- JS Admin: `frontend/js/admin.js`
- JS Manager: `frontend/js/manager.js`
- Routes: `routes/*.js`
- Controllers: `controllers/*.js`
- Config: `config/db.js`
- Serveur: `server.js`

Consultez `STRUCTURE_FILES.md` pour la liste complète.

---

## 🎯 SITUATION 11: Documentation?

📚 **Lisez dans cet ordre:**

| Fichier | Temps | Pour |
|---------|-------|------|
| WELCOME.txt | 1 min | Bienvenue visuel |
| TL_DR.md | 30 sec | Résumé ultra-rapide |
| QUICKSTART.md | 2 min | Démarrer maintenant |
| RESUME.md | 5 min | Vue d'ensemble |
| SETUP.md | 10 min | Installation détaillée |
| TEST.md | 15 min | Tester complètement |
| READING_GUIDE.md | 10 min | Comprendre le code |
| STRUCTURE.md | 10 min | Architecture complète |

Total: ~50 minutes pour tout lire

---

## 🆘 AIDE RAPIDE

### "Ça ne marche pas!"
→ Lisez cette aide + `SETUP.md` + `TEST.md`

### "Je suis complètement perdu"
→ Lisez `QUICKSTART.md` + lancez `npm start`

### "J'ai un bug"
→ Ouvrez DevTools (F12) → Console → cherchez l'erreur

### "Je veux modifier quelque chose"
→ Lisez `READING_GUIDE.md` + explorez le code

### "Les fichiers ne sont pas où je les attendais"
→ Lisez `STRUCTURE_FILES.md` ou `STRUCTURE.md`

### "Je comprends rien"
→ Lisez `RESUME.md` puis `SETUP.md` puis testez

---

## 🎓 APPRENDRE PAR L'EXEMPLE

### Tâche 1: Créer un produit (Admin)
1. Connectez-vous en admin
2. Allez à "Gérer Produits"
3. Cliquez "+ Ajouter un Produit"
4. Remplissez le formulaire
5. Cliquez "Ajouter"
6. ✅ Produit créé!

### Tâche 2: Enregistrer un mouvement (Gérant)
1. Connectez-vous en gérant
2. Cliquez "+ Ajouter du Stock"
3. Sélectionnez un produit
4. Entrez la quantité
5. Choisissez Entrée ou Sortie
6. Cliquez "Enregistrer"
7. ✅ Mouvement enregistré!

### Tâche 3: Modifier le CSS
1. Ouvrez `frontend/styles/index.css`
2. Modifiez une couleur (ligne ~10)
3. Sauvegardez
4. Actualisez le navigateur (Ctrl+F5)
5. Voyez le changement
6. ✅ Modification réussie!

---

## 🚀 PROCHAINES ÉTAPES

Selon votre situation:

- **Je veux juste l'utiliser** → `QUICKSTART.md`
- **Je veux comprendre** → `RESUME.md`
- **Je veux modifier** → `READING_GUIDE.md`
- **Je veux tester** → `TEST.md`
- **Je veux apprendre** → `SETUP.md`
- **Je suis perdu** → Lisez cet aide + `QUICKSTART.md`

---

**Besoin d'aide supplémentaire? Lisez les fichiers recommandés! 📚**

**Bon courage! Vous allez y arriver! 💪**
