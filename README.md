# Portfolio Mounir — index du projet

Le projet contient quatre pages statiques. La page d?accueil `index.html` se trouve ? la racine, ? c?t? de ce README ; ses styles, scripts et documents restent dans `index/css`, `index/js` et `index/docs`. Les trois autres pages conservent leurs dossiers `html`, `css`, `js` et `docs`. La présentation et les interactions existantes ont été conservées ; les styles et scripts embarqués ont été externalisés, y compris les paramètres fixes des particules.

## Ouvrir le site

Ouvrir [la page d’accueil](index.html) dans un navigateur. Les liens relatifs fonctionnent également en ouvrant les fichiers directement. Il n’y a plus de `index.html` à la racine : pour un hébergement, utiliser `/index.html` comme point d’entrée ou configurer la route d’accueil.

Pour servir le projet localement depuis ce dossier : `python -m http.server 8000`, puis ouvrir `http://localhost:8000/index.html`.

## Pages et documentation

| Page | HTML | CSS | JavaScript | Cours et documentation |
| --- | --- | --- | --- | --- |
| index | [index.html](index.html) | [index.css](index/css/index.css) | [index.js](index/js/index.js) | [docs](index/docs/README.md) |
| services | [services.html](services/html/services.html) | [services.css](services/css/services.css) | [services.js](services/js/services.js) | [docs](services/docs/README.md) |
| projects | [projects.html](projects/html/projects.html) | [projects.css](projects/css/projects.css) | [projects.js](projects/js/projects.js) | [docs](projects/docs/README.md) |
| contact | [contact.html](contact/html/contact.html) | [contact.css](contact/css/contact.css) | [contact.js](contact/js/contact.js) | [docs](contact/docs/README.md) |

## Organisation

```text
README.md
index.html
index/
  css/index.css
  css/style-original.css
  js/index.js
  docs/README.md
  docs/index.html.md
  docs/index.css.md
  docs/index.js.md
  docs/style-original.css.md
services/  (même organisation, sans style-original.css)
projects/  (même organisation, sans style-original.css)
contact/   (même organisation, sans style-original.css)
```

Chaque fichier de code possède son document Markdown en français : rôle, justification des choix, rappel de cours et explication de chaque ligne, y compris les fermetures et les lignes vides. Les noms de classes et les textes affichés du site sont conservés. Les documents expliquent les compromis plutôt que de présenter tous les choix comme universellement optimaux.

## Particularités du code d’origine

- `index/css/style-original.css` conserve l’ancienne feuille indépendante à palette cyan/bleu. Elle n’était pas utilisée et reste non chargée ; le thème actif provient des styles initialement intégrés aux pages.
- Le formulaire de contact réalise uniquement une validation locale. Aucun serveur ni service d’envoi n’est connecté, même si le texte existant affiche « message sent ». Le contrôle de l’adresse vérifie seulement la présence de `@` et d’un point après le premier caractère.
- Les liens `href="#"` sont des destinations provisoires conservées, notamment pour les réseaux sociaux et certains projets.
- Les scripts de particules sont volontairement autonomes dans chaque page, comme demandé. Une bibliothèque commune serait envisageable si le projet grandit.

## Vérifications effectuées

- Comparaison des captures Chromium avant et après réorganisation : rendu identique pour les quatre pages à 1 440 px et 390 px de largeur, animations et transitions neutralisées pour stabiliser la comparaison.
- Vérification des liens locaux et des ressources, de la navigation entre dossiers, des 16 particules et du déplacement du halo.
- Vérification du formulaire vide, de la correction des erreurs, de l’affichage du succès local et de la réinitialisation des champs.
- Vérification de la syntaxe des quatre fichiers JavaScript avec `node --check`, sans erreur.
- Vérification de la correspondance exacte des numéros de ligne : 13 fichiers de code et 3 790 lignes documentées, ancienne feuille CSS comprise.
