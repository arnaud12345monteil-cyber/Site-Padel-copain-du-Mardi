# Installer sa propre version : présences, inscriptions, matchs, classements

Ce dossier contient tout ce qu'il faut pour qu'un groupe ait son propre site, avec sa propre base de données. Rien n'est partagé avec un autre groupe : ni les joueurs, ni les scores, ni les accès.

Il faut un compte Google (pour Firebase) et un compte GitHub (pour héberger les pages). Les deux sont gratuits pour cet usage. Compte une demi-heure.

## Ce que contient le dossier

- `Padel-tracke-firebase.html` : le site principal (présences, classements, statistiques)
- `padel-inscription.html` : la page où chaque joueur s'inscrit à une séance
- `padel-matchs.html` : la page de saisie des matchs, réservée à l'admin
- `config.js` : **le seul fichier à modifier**
- `sw.js`, `manifest.json`, `icons/` : pour installer le site comme une appli sur le téléphone

La réservation automatique de terrains n'est pas incluse : elle dépend du site d'un club précis et d'un PC allumé en permanence. Les onglets correspondants sont masqués.

## Étape 1 : créer la base Firebase

1. Va sur console.firebase.google.com et clique sur « Ajouter un projet ». Donne-lui un nom (par exemple `padel-lundi`), désactive Google Analytics, puis crée le projet.
2. Dans le menu de gauche, ouvre « Firestore Database » et clique sur « Créer une base de données ». Choisis un emplacement en Europe, puis le mode **production** (on met les bonnes règles à l'étape 2).
3. Clique sur la roue dentée, en haut à gauche, puis « Paramètres du projet ». Dans l'onglet « Général », descends jusqu'à « Vos applications » et clique sur l'icône `</>` (Web). Donne un nom, ne coche pas Firebase Hosting, clique sur « Enregistrer l'application ».
4. Firebase affiche un bloc `firebaseConfig` avec six valeurs (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`). Recopie-les dans `config.js`, à la place des `A_REMPLIR`, en gardant les guillemets.

## Étape 2 : les règles de la base

Dans Firestore, ouvre l'onglet « Règles », remplace tout le contenu par ce qui suit, puis clique sur « Publier » :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /padel/tracker {
      allow read, create, update: if true;
      allow delete: if false;
    }
  }
}
```

Ces règles n'expirent pas. Elles n'autorisent que le document utilisé par le site et interdisent sa suppression. En revanche, quiconque connaît l'adresse du site peut lire et modifier les données : le mot de passe admin ne protège que l'interface. Pour un groupe d'amis c'est suffisant, mais ne mets rien de sensible dans la base.

## Étape 3 : régler `config.js`

Ouvre le fichier avec un éditeur de texte simple (Bloc-notes convient) et modifie :

- `groupName` : le nom du groupe, affiché dans l'onglet du navigateur et sur le téléphone
- `headerTitle` : le grand titre en haut du site
- `sessionLabel` : le nom donné aux séances créées
- `sessionWeekday` : le jour de séance, 0 pour dimanche, 1 lundi, 2 mardi, 3 mercredi, 4 jeudi, 5 vendredi, 6 samedi
- `adminPassword` : le mot de passe admin que tu choisis (le site refuse de démarrer tant que tu laisses `CHANGE-MOI`)
- le bloc `firebase` rempli à l'étape 1

Dans `manifest.json`, tu peux aussi changer `name` et `short_name`, qui servent de nom à l'icône sur l'écran d'accueil.

## Étape 4 : mettre le site en ligne avec GitHub Pages

**Cas A : dans un dépôt GitHub qui héberge déjà un autre site.** Dépose le dossier `groupe2` tel quel à la racine du dépôt (le nom du dossier est libre, tout est relatif). Le site sera à l'adresse `https://COMPTE.github.io/DEPOT/groupe2/Padel-tracke-firebase.html`. Les deux sites ne se gênent pas : stockage du navigateur, service worker et identité de l'appli installée sont séparés. Pour que ça tienne, remplace aussi le `sw.js` de la racine par la version fournie à part (voir « Cohabitation » plus bas).

**Cas B : dans un dépôt à soi.**
1. Crée un compte sur github.com, puis un nouveau dépôt **public** (par exemple `padel`).
2. Clique sur « uploading an existing file » et glisse-y tout le contenu du dossier, sans oublier le dossier `icons`. Valide avec « Commit changes ».
3. Dans « Settings », puis « Pages », choisis « Deploy from a branch », la branche `main` et le dossier `/ (root)`, puis enregistre.
4. Après une ou deux minutes, le site est disponible à l'adresse `https://TON-COMPTE.github.io/padel/Padel-tracke-firebase.html`.

Dans les deux cas, la page d'inscription est `padel-inscription.html` dans le même dossier.

## Étape 5 : premier lancement

1. Ouvre le site et clique sur « Admin » en haut à droite. Saisis ton mot de passe.
2. Ouvre l'onglet « Actions » et ajoute chaque joueur avec « + Joueur » (prénom et nom).
3. Crée une séance avec « + Nouvelle séance » : date, joueurs présents, nombre de places.
4. Envoie ensuite le lien de la page d'inscription au groupe. Fais-le **après** avoir ajouté les joueurs, sinon ils ne se trouvent pas dans la liste.

Au tout premier chargement, le site crée lui-même le document vide dans Firebase. Si un message indique que la création est impossible, les règles de l'étape 2 ne sont pas publiées.

## Installer comme une appli

Sur iPhone, ouvre le site dans Safari, appuie sur Partager puis « Sur l'écran d'accueil ». Sur Android, ouvre-le dans Chrome et choisis « Installer l'application » dans le menu.

## Versions de ce kit

Le kit a sa propre numérotation (v1.0 au départ), indépendante du site dont il est issu. Chaque page porte en tête un historique des versions : ajoute-y une ligne à chaque modification, et change `APP_VERSION` et `APP_VERSION_DATE` dans le code. Les trois pages sont issues du tracker v1.84, de padel-matchs v1.22 et de padel-inscription v1.13, et évoluent désormais séparément de ces versions.

## Cohabitation avec un autre site sur le même domaine

Le kit préfixe ses clés de navigateur par `g2_` (réglage `storagePrefix` dans le code, à changer pour un troisième site), utilise le cache `padel-g2-v1` et son propre service worker, limité à son dossier, et déclare l'identité d'appli `padel-groupe2`. Si tu héberges un autre site sur le même domaine, son `sw.js` ne doit supprimer que ses propres caches (c'est le cas du `sw.js` fourni à part).

## Entretien

- **Sauvegarde** : dans « Actions », le bouton « Sauvegarde JSON » télécharge toutes les données. Fais-le de temps en temps.
- **Mise à jour des pages** : remplace les fichiers `.html` sur GitHub, mais garde ton `config.js`.

## Si ça ne marche pas

- **« Configuration incomplète »** à l'écran : `config.js` est mal rempli (une valeur `A_REMPLIR` ou `CHANGE-MOI` est restée), ou le fichier n'a pas été envoyé sur GitHub.
- **Message sur la création de la base** : reprends l'étape 2 et vérifie que les règles sont bien publiées.
- **Page blanche ou 404** : attends deux minutes après l'activation de Pages, et vérifie l'orthographe de l'adresse, majuscules comprises (`Padel-tracke-firebase.html`).
