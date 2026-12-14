# Style Emineo / Cesar

Une extension simple qui améliore la lecture et l’utilisation de l’ENT Emineo/Cesar.

Elle corrige automatiquement certains affichages qui sont peu lisibles, en réécrivant certains libellés, en ajustant les styles et en rendant le calendrier plus clair pour les étudiants.

L'extension s'execute uniquement sur le domaine de cesar.emineo-education.fr.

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

## Installation

### Firefox et navigateurs compatibles avec les extensions Firefox

1. Ouvrez la [dernière Release](https://github.com/Vitroze/extension_fix_styles_emineo/releases/latest).
2. Téléchargez `style-emineo.xpi` dans la section **Assets**.
3. Ouvrez le fichier téléchargé avec Firefox et confirmez l’ajout de l’extension.

Le fichier XPI est signé par Mozilla lors de sa publication. Les navigateurs basés sur Firefox peuvent appliquer leurs propres restrictions de signature ou de compatibilité.

### Chrome, Edge, Brave, Opera et Vivaldi

Ces navigateurs ne prennent pas en charge le format XPI. Pour installer l’extension depuis les sources :

1. Téléchargez l’archive **Source code (zip)** depuis les Assets de la Release et extrayez-la.
2. Ouvrez la page des extensions du navigateur :
   - Chrome : `chrome://extensions`
   - Edge : `edge://extensions`
   - Brave : `brave://extensions`
   - Opera : `opera://extensions`
   - Vivaldi : `vivaldi://extensions`
3. Activez le mode développeur.
4. Cliquez sur **Charger l’extension non empaquetée** et sélectionnez le dossier extrait qui contient `manifest.json`.

## Utilisation

Une fois installée, rien de compliqué à faire :

- ouvrez le site de l’ENT,
- l’extension applique les corrections automatiquement,
- profitez d’une interface plus lisible et plus agréable.

La correction s’applique dès que la page charge, sans intervention manuelle.
