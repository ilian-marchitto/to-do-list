# Documentation Utilisateur - Gestionnaire de Taches

Ce document decrit les fonctionnalites et le mode d'utilisation de l'application de gestion de taches.

---

## 1. Fonctionnalites principales

### Gestion des taches
* Ajout de taches : Creation de nouvelles taches avec attribution automatique d'un numero d'ordre.
* Modification : Edition complete des informations (titre, description, etat, priorite, echeance).
* Suppression : Retrait definitif d'une tache apres confirmation.
* Validation rapide : Bouton permettant de passer instantanement une tache a l'etat Reussi.

### Organisation et Visualisation
* Tri : Classement par date (proche ou lointaine) ou par niveau de priorite.
* Filtrage multicritere : Recherche par texte, par etat, par niveau de priorite, par categorie ou par echeance temporelle.
* Indicateurs : Affichage du nombre total de taches et du nombre de taches restant a accomplir dans l'en-tete.

### Gestion des donnees
* Persistance locale : Sauvegarde automatique dans le cache du navigateur pour ne pas perdre les modifications au rafraichissement de la page.
* Exportation : Generation d'un fichier JSON structure (taches, dossiers, relations) pour sauvegarder son travail sur disque.
* Reinitialisation : Restauration des donnees d'origine a partir du fichier source.

---

## 2. Guide d'utilisation

### Ajouter une tache
1.  Cliquez sur le bouton Nouvelle Tache.
2.  Le titre est pre-rempli avec le numero suivant. Completez le titre.
3.  Saisissez une description (optionnel).
4.  Selectionnez la priorite et la categorie.
5.  Choisissez une date d'echeance (l'heure est fixee par defaut a 23:59).
6.  Validez la creation. Le titre et l'echeance sont obligatoires.

### Modifier ou Valider une tache
* Pour modifier : Cliquez sur l'icone du crayon sur la ligne de la tache.
* Pour valider : Cliquez sur l'icone de coche verte. Cette option disparait si la tache est deja marquee comme Reussi.
* Pour voir le detail : Cliquez sur le titre ou la petite fleche pour deplier la carte.

### Filtrer la liste
* Utilisez la barre de recherche pour trouver un mot-cle dans les titres.
* Utilisez les menus deroulants pour cumuler des filtres (exemple : voir uniquement les taches Critiques et en cours).
* Cliquez sur Effacer les filtres pour revenir a l'affichage complet.

### Sauvegarder son travail
* Les modifications sont enregistrees en temps reel dans votre navigateur.
* Pour obtenir un fichier physique, utilisez le bouton Sauvegarder. Cela telechargera un fichier nommé backup.json respectant la structure originale du projet.

---

## 3. Informations techniques

* Format des donnees : JSON.
* Stockage : LocalStorage et fichiers plats.
* Champs obligatoires : Titre, Date d'echeance.
* Etats possibles : Nouveau, En attente, Reussi, Abandonne.