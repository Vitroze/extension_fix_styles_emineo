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

## Installation

### Sur Chrome / Edge

1. Ouvrez le navigateur.
2. Allez dans `chrome://extensions` ou `edge://extensions`.
3. Activez le mode `Développeur` ou `Developer mode`.
4. Cliquez sur `Charger l’extension non empaquetée`.
5. Sélectionnez le dossier contenant cette extension.
6. Vérifiez que l’extension apparaît dans la liste.

### Navigation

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

---

## Limites et points importants

- L’extension fonctionne uniquement sur le site `cesar.emineo-education.fr`.
- Si le site change de structure, il peut falloir mettre à jour le code.
- Elle est conçue pour un usage personnel et pratique, pas pour remplacer une application complète.
- Elle agit directement dans le navigateur pour améliorer l’affichage sans modifier le site officiel.

---

## Développement

Pour modifier le comportement :

1. ouvrez `vitroze_style_fix.js`,
2. adaptez les règles de remplacement ou les styles,
3. rechargez l’extension dans Chrome/Edge pour tester.

Vous pouvez aussi modifier `manifest.json` pour ajuster :

- le domaine ciblé,
- les scripts injectés,
- la version de l’extension.

---

## Exemple de configuration manifest

```json
{
  "manifest_version": 2,
  "name": "Style Emineo/Cesar",
  "version": "1.0",
  "description": "Correctif de styles pour le Emineo/Cesar.",
  "content_scripts": [
    {
      "matches": ["*://cesar.emineo-education.fr/*"],
      "js": ["vitroze_style_fix.js"]
    }
  ]
}
```

---

## Licence

Ce projet est fourni tel quel, sans garantie explicite ou implicite. Il est destiné à un usage interne ou personnel.

---

## Auteur

Projet créé pour améliorer l’expérience sur l’ENT Emineo/Cesar.
