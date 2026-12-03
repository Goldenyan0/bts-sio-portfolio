# BTS SIO1 - Projet Epsilon et portfolio

Travaux du module **Responsive Web Design** puis du module **Fondamentaux du développement informatique** (BTS SIO1, 2026-2028).

## 1. Projet Epsilon (terminé)

Boutique d'affiches de films, responsive et mobile first, alimentée par l'[API Studio Ghibli](https://ghibliapi.vercel.app/films).

| Fichier | Rôle |
|---|---|
| `index.html` | en-tête (navbar Bootstrap avec burger), bannière, carrousel « À la une », grille « Nos affiches », pied de page |
| `styles.css` | reset, flexbox, grid, media queries 576 / 768 / 992 px, mode paysage |
| `index.js` | `fetch` de l'API, création des cartes et du carrousel, compteur du panier |

Points de rupture : 1 colonne sur téléphone, puis 2, 3 et 4 colonnes ; menu burger jusqu'à 991 px.

À vérifier : la media query `576px` contient `repeat(4, 1fr)` alors que le cours attend 2 colonnes (`repeat(2, 1fr)`).

Lancer : ouvrir le dossier dans VS Code, puis clic droit sur `index.html` > **Open with Live Server**.

## 2. Portfolio (à faire)

On transforme le site Epsilon en portfolio pour l'épreuve E5 : **une card = un projet** (titre, image, compétences du bloc 1). Un clic sur la card ouvre la documentation technique du projet (PDF) dans un nouvel onglet. Les projets sont stockés dans MySQL et gérés en PHP (CRUD).

| Ch. | Notions | Résultat |
|---|---|---|
| 0 | les 3 parties d'une application web, le CRUD, installer WAMP / XAMPP | le serveur local fonctionne (`test.php`) |
| 1 | UML : cas d'utilisation, classes (plusieurs-à-plusieurs), séquence | les plans du portfolio |
| 2 | phpMyAdmin : tables, clés primaires et étrangères, table de liaison, import | la base `portfolio` (tables `projet`, `competence`, `projet_competence`) |
| 3 | SQL : lire et écrire des requêtes, jointures | savoir interroger la base |
| 4 | PHP et algorithmique : afficher les cards, le lien vers le PDF, les compétences (R) | `index.php`, `commun.php` |
| 5 | formulaire et requête préparée : créer une card (C) | `ajouter.php` |
| 6 | modifier et supprimer une card (U et D) | `modifier.php`, `supprimer.php` |
| 7 | plan de tests, version à présenter | le portfolio final |

### À préparer sur le poste de travail

- WAMP (Windows) ou XAMPP, démarré. Le PHP s'ouvre toujours par `http://localhost/...`, jamais par double-clic ni Live Server.
- Dossier `portfolio` dans `C:\wamp64\www` (ou `C:\xampp\htdocs`) avec :
  - `index.html` et `styles.css` de ce dépôt (pas `index.js`, remplacé par PHP) ;
  - `img/epsilon-ordinateur.png` : capture du site Epsilon (fournie dans ce dépôt) ;
  - `doc/epsilon.pdf` : sa documentation technique (fournie dans ce dépôt) ;
  - `sql/competences.sql` : fourni par l'enseignant (non publié ici).
- Le PDF du cours n'est pas publié dans ce dépôt (support de l'école).
