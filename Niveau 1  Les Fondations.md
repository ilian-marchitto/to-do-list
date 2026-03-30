## Niveau 1 : Les Fondations (Lecture seule)

> C'est ce qu'on a commencé à faire : on charge les données et on les affiche sans les modifier.

* **Architecture des fichiers :** Créer les dossiers et les fichiers `.jsx` / `.css` pour chaque composant (Header, Footer, List, Tache, etc.).
* **Chargement des données :** Importer le fichier JSON et le stocker dans un `useState` principal.
* **Le Header (Compteurs) :** Afficher le nombre total de tâches (`.length`) et le nombre de tâches non terminées (en utilisant `.filter()`).
* **La Liste simple :** Utiliser `.map()` pour afficher la liste des tâches avec leur titre et leur date.

---

## Niveau 2 : Interactions visuelles de base

> Ici, on ajoute de l'interactivité sur la page, mais sans modifier la "base de données" (le State principal).

* **Le composant "Tache" (Mode Simple / Complet) :** Créer un bouton (le triangle) sur chaque tâche. Au clic, on change un `useState` local pour afficher ou masquer la description et la liste complète des dossiers associés.
* **Le tri par défaut :** À l'affichage initial, trier le tableau des tâches par date d'échéance décroissante.
* **Le filtre par défaut :** S'assurer qu'à l'ouverture de l'application, les tâches avec l'état "Réussi" ou "Abandonné" sont masquées par défaut.

---

## Niveau 3 : Création et Modification (CRUD)

> On passe aux choses sérieuses : l'utilisateur va pouvoir ajouter et modifier des données.

* **Mise en place du Context API :** *(Notion obligatoire)* C'est le moment de créer un "super-State" global pour que le Footer (qui ajoute une tâche) et la List (qui affiche) puissent communiquer facilement sans s'emmêler les pinceaux.
* **Le Footer et la Modale :** Créer le bouton "+" en bas de page qui ouvre une fenêtre popup (Modale Bootstrap).
* **Formulaire d'ajout de Tâche :** Créer le formulaire avec les règles du cahier des charges (Intitulé > 5 caractères, Date d'échéance obligatoire, Génération automatique de la date de création en arrière-plan, et Ajout de la nouvelle tâche dans le State global).
* **Mode Édition d'une tâche :** Dans le "Mode Complet" d'une tâche, ajouter un bouton pour transformer le texte en champs de formulaire, permettant de modifier le titre, la description et la date, puis sauvegarder.

---

## Niveau 4 : Tris et Filtres complexes

> C'est souvent la partie qui demande le plus de logique algorithmique (beaucoup de `.filter()` et de `.sort()`).

* **Barre de Tri :** Ajouter des boutons pour réorganiser la liste dynamiquement (par Date de création, Date d'échéance, ou Nom).
* **Barre de Filtre (Statuts) :** Pouvoir cocher/décocher les statuts (Nouveau, En cours, En attente...) pour n'afficher que ceux sélectionnés.
* **Barre de Filtre (Dossiers) :** Pouvoir filtrer la liste pour ne voir que les tâches associées au dossier "Marketing" ou "Dev", par exemple.

---

## Niveau 5 : Les Options "Bonus" (Pour briller à l'évaluation)

> À ne faire que si tout le reste fonctionne parfaitement.

* **Nettoyage automatique :** Masquer automatiquement les tâches dont la date d'échéance est passée depuis plus d'une semaine.
* **Filtre rapide au clic :** Dans une tâche, faire en sorte que cliquer sur la "pastille" d'un dossier active directement le filtre sur ce dossier.
* **Gestion des Dossiers (CRUD) :** Créer une vue alternative complète pour ajouter, modifier ou supprimer des catégories/dossiers (avec leurs couleurs).
* **Le Camembert (Header) :** Intégrer la bibliothèque ChartJS pour transformer tes compteurs de statuts en un beau graphique circulaire.