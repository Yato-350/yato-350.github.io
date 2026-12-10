# Veilleuse

La page de *Veilleuse*, un RPG en pixel art triste et tendre, qui fait peur parfois. **Bientôt sur Steam.**

**https://yato-350.github.io/Veilleuse/**

Ce dépôt ne contient que cette page (du HTML et des images), pas le jeu.

*The page of Veilleuse, a sad, tender, sometimes frightening pixel-art RPG, coming soon to Steam. This repository only
holds the page, not the game.*

## Mettre la page à jour

- `Veilleuse/index.html` : les textes, en français et en anglais (`data-l="fr"` / `data-l="en"`).
- `Veilleuse/titre-fr.png`, `Veilleuse/titre-en.png` et `Veilleuse/shots/` : les images, à la taille du jeu
  (320×180).
- Ne pas supprimer `Veilleuse/sw.js` : il efface du navigateur la copie hors-ligne du jeu que gardaient les visiteurs
  d'avant la 2.3.0, y compris l'application installée sur l'écran d'accueil.
- Chaque push sur `main` met la page en ligne en une ou deux minutes (*Settings → Pages* : *Deploy from a branch*,
  `main`, `/ (root)`).

© 2026 Yasin. Tous droits réservés ([LICENSE](LICENSE)).
