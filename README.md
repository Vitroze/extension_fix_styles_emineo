# Style Emineo / Cesar

Une extension simple qui améliore la lecture et l’utilisation de l’ENT Emineo/Cesar.

Elle corrige automatiquement certains affichages qui sont peu lisibles, en réécrivant certains libellés, en ajustant les styles et en rendant le calendrier plus clair pour les étudiants.

## Pourquoi cette extension ?

L’ENT n’est pas toujours très agréable à lire : certains textes sont trop denses, certains intitulés sont mal formatés et l’agencement du calendrier peut être difficile à utiliser. Cette extension vise à rendre la plateforme plus fluide et plus lisible, sans modifier le fond du service.

Elle permet de :

- mieux lire les intitulés de cours,
- simplifier certains noms de salles et de lieux,
- améliorer la présentation du calendrier,
- rendre la page d’accueil plus claire,
- ajouter un accès rapide vers le portfolio.

## Principe de fonctionnement

L’extension utilise un `content script` déclaré dans `manifest.json`.

Elle s’exécute uniquement sur le domaine :

- `https://cesar.emineo-education.fr/*`

Une fois chargée, elle surveille les changements du DOM avec un `MutationObserver`, puis applique des corrections selon la page ouverte :

- si l’URL contient `emploi-du-temps`, elle ajuste le calendrier,
- si l’URL est `/`, elle corrige la page d’accueil,
- dans tous les cas, elle ajoute un accès rapide vers le portfolio.

## Ce que l’extension corrige

### 1. Nettoyage des textes

Certains intitulés sont réécrits pour devenir plus lisibles et plus cohérents, notamment :

- `Bâtiment principal` → `BP`
- `CPI 1-28 A` → `B1 A`
- `SDV ISI PARIS` → `SDV Défense`
- suppression de détails inutiles comme `- planning` ou `[B1]`

### 2. Amélioration du calendrier

L’extension :

- réduit la taille du texte pour éviter un affichage trop dense,
- améliore la lisibilité des blocs de cours,
- reformate les descriptions,
- calcule les heures totales par matière,
- affiche un résumé clair des cours et de leurs durées.

### 3. Amélioration de la page d’accueil

Elle :

- rend les textes plus faciles à lire,
- corrige l’agencement visuel,
- supprime les éléments visuellement inutiles.

### 4. Ajout d’un lien utile

Un lien simple est ajouté dans le menu pour accéder au portfolio.

---

## Installation rapide

### Sur Chrome / Edge

1. Ouvrez votre navigateur.
2. Allez dans `chrome://extensions` ou `edge://extensions`.
3. Activez le mode `Développeur`.
4. Cliquez sur `Charger l’extension non empaquetée`.
5. Sélectionnez le dossier du projet.
6. L’extension apparaît alors dans votre navigateur.

### Sur Firefox

1. Ouvrez Firefox.
2. Allez dans `about:addons`.
3. Cliquez sur l’onglet `Extensions`.
4. Activez le mode `Développeur`.
5. Cliquez sur `Charger un module complémentaire temporaire`.
6. Sélectionnez le dossier du projet.
7. L’extension est alors installée temporairement pour le test.

### Vérification

Pour utiliser l’extension, ouvrez simplement :

- `https://cesar.emineo-education.fr`

Elle se charge automatiquement sur ce site.

---

## Utilisation

Une fois installée, rien de compliqué à faire :

- ouvrez le site de l’ENT,
- l’extension applique les corrections automatiquement,
- profitez d’une interface plus lisible et plus agréable.

La correction s’applique dès que la page charge, sans intervention manuelle.

---

## Structure du projet

```text
extension_fix_styles_emineo/
├── manifest.json
├── vitroze_style_fix.js
├── README.md
└── icons/
```

- `manifest.json` : configuration de l’extension Chromium.
- `vitroze_style_fix.js` : logique de correction des styles et du texte.
- `README.md` : documentation de l’extension.

---

## Navigation

L’extension ne s’exécute que sur le domaine de l’ENT :

- `cesar.emineo-education.fr`

Si vous ouvrez un autre site, le script ne fera rien.

---

## Utilisation

Une fois installée :

- ouvrez le site `https://cesar.emineo-education.fr`
- l’extension injecte automatiquement les correctifs,
- la page se met à jour sans action supplémentaire.

Le script est conçu pour être réactif : il observe les changements de la page et applique les corrections dès que le contenu est affiché.
