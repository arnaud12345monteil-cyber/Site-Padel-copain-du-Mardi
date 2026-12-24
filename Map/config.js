// config.js — réglages de TON groupe. C'est le seul fichier à modifier.
// Enregistre-le en UTF-8 (l'éditeur de GitHub le fait déjà).

window.PADEL_CONFIG = {

  // ── Nom et libellés ──────────────────────────────────────────────────
  groupName: "Padel",                  // affiché dans l'onglet du navigateur et sur l'écran d'accueil du téléphone
  headerTitle: "LE RDV PADEL",         // grand titre en haut du tracker
  sessionLabel: "Séance de padel",     // nom donné aux séances créées
  sessionWeekday: 2,                   // jour de la séance : 0 dimanche, 1 lundi, 2 mardi, 3 mercredi, 4 jeudi, 5 vendredi, 6 samedi
  clubLabel: "",                       // optionnel : nom du club, affiché devant "Terrain N" quand un terrain est renseigné

  // ── Accès administrateur ─────────────────────────────────────────────
  // Choisis-en un à toi. Attention : ce fichier est lisible par quiconque ouvre
  // le site, ce mot de passe empêche les fausses manipulations, pas les curieux.
  adminPassword: "CHANGE-MOI",

  // ── Base Firebase (voir le guide, étape 1) ──────────────────────────
  firebase: {
    apiKey: "A_REMPLIR",
    authDomain: "A_REMPLIR",
    projectId: "A_REMPLIR",
    storageBucket: "A_REMPLIR",
    messagingSenderId: "A_REMPLIR",
    appId: "A_REMPLIR"
  }
};
