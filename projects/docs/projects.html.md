# Explication de `projects.html` — page projects

Fichier étudié : [projects.html](../html/projects.html). Nombre de lignes : **202**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

## Rôle et choix de conception

Ce fichier contient la structure et les textes de la page. Les liens relatifs relient les quatre dossiers ; le CSS et le JavaScript sont chargés depuis leurs dossiers voisins.

Les justifications expliquent pourquoi le choix convient à ce projet, sans prétendre qu’il est toujours le meilleur. Les limites et alternatives utiles sont précisées.

## Petit rappel de cours

HTML décrit la structure et le sens du contenu. Une balise ouvrante, des attributs et une balise fermante forment généralement un élément ; meta, link, input et br sont des éléments vides. Le navigateur construit l’arbre DOM à partir de cette structure.

Les titres h1/h2/h3 organisent le document ; header, nav, main, section, article et footer donnent des repères sémantiques. div et span servent aux regroupements sans sémantique plus précise. class est réutilisable, id doit être unique dans la page. Les liens a possèdent un href ; les chemins relatifs sont résolus depuis le fichier HTML.

La feuille externe est liée dans head par link rel="stylesheet". Le script externe est chargé en fin de body : les éléments qu’il recherche existent déjà. Une autre solution serait un script defer dans head. Le contenu visible reste en anglais comme dans le projet d’origine ; ce cours est en français.

Pour les formulaires : label/for et input/id relient le nom du champ à la saisie ; name désigne la clé des données. type adapte le comportement du champ. Un placeholder ne remplace jamais un label. Les contrôles JavaScript côté client ne constituent pas une validation serveur.

## Explication ligne par ligne

### Ligne 1

```html
<!doctype html>
```

`<!doctype html>` annonce HTML5 et active le mode de rendu standard du navigateur pour éviter le mode historique de compatibilité.

### Ligne 2

```html
<html lang="en">
```

`<html>` : racine du document, qui contient les métadonnées et le contenu. `lang="en"` annonce l’anglais, langue du contenu visible conservé ; cela guide la prononciation des lecteurs d’écran.

### Ligne 3

```html
  <head>
```

`<head>` : zone des métadonnées et ressources, distincte du contenu affiché. 

### Ligne 4

```html
    <meta charset="UTF-8" />
```

`<meta>` : métadonnée de configuration du document. `charset="UTF-8"` permet de décoder correctement accents et symboles.

### Ligne 5

```html
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

`<meta>` : métadonnée de configuration du document. `name="viewport"` nomme la métadonnée dans meta ou la clé du champ dans les données d’un formulaire ; id sert plutôt à repérer l’élément dans le DOM. `content="width=device-width, initial-scale=1.0"` règle ici le viewport : largeur du terminal et zoom initial 1, nécessaires à une présentation mobile correcte.

### Ligne 6

```html
    <title>Projects — Mounir develops.</title>
```

`<title>` : titre de l’onglet et du document.  Texte affiché : « Projects — Mounir develops. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</title>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 7

```html
    <link rel="stylesheet" href="../css/projects.css" />
```

`<link>` : référence à une ressource externe. `rel="stylesheet"` indique que la ressource liée est une feuille de style, afin que le navigateur l’applique. `href="../css/projects.css"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe.

### Ligne 8

```html
  </head>
```

`</head>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 9

```html
  <body>
```

`<body>` : conteneur du contenu visible. 

### Ligne 10

```html
    <!-- particles -->
```

Commentaire HTML : repère destiné au développeur ; il n’apparaît pas dans la page.

### Ligne 11

```html
    <div class="particles" id="particles">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="particles"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `id="particles"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément.

### Ligne 12

```html
      <span class="particle particle-position-1" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-1"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 13

```html
      <span class="particle particle-position-2" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-2"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 14

```html
      <span class="particle particle-position-3" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-3"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 15

```html
      <span class="particle particle-position-4" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-4"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 16

```html
      <span class="particle particle-position-5" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-5"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 17

```html
      <span class="particle particle-position-6" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-6"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 18

```html
      <span class="particle particle-position-7" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-7"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 19

```html
      <span class="particle particle-position-8" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-8"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 20

```html
      <span class="particle particle-position-9" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-9"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 21

```html
      <span class="particle particle-position-10" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-10"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 22

```html
      <span class="particle particle-position-11" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-11"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 23

```html
      <span class="particle particle-position-12" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-12"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 24

```html
      <span class="particle particle-position-13" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-13"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 25

```html
      <span class="particle particle-position-14" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-14"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 26

```html
      <span class="particle particle-position-15" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-15"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 27

```html
      <span class="particle particle-position-16" ></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="particle particle-position-16"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 28

```html
    </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 29

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 30

```html
    <div class="cursor-glow" id="glow"></div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="cursor-glow"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `id="glow"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 31

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 32

```html
    <header>
```

`<header>` : en-tête de la page. 

### Ligne 33

```html
      <div class="nav">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="nav"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 34

```html
        <a class="logo" href="../../index/html/index.html">Mounir<span>develops.</span></a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="logo"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../index/html/index.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « Mounir ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor.  Texte affiché : « develops. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 35

```html
        <nav class="menu">
```

`<nav>` : zone de navigation identifiable par les technologies d’assistance. `class="menu"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 36

```html
          <a href="../../index/html/index.html">home</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../index/html/index.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « home ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 37

```html
          <a href="../../services/html/services.html">services</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../services/html/services.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « services ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 38

```html
          <a class="active" href="../../projects/html/projects.html">projects</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="active"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../projects/html/projects.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « projects ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 39

```html
          <a href="../../contact/html/contact.html">contact</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../contact/html/contact.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « contact ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 40

```html
        </nav>
```

`</nav>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 41

```html
      </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 42

```html
    </header>
```

`</header>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 43

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 44

```html
    <main>
```

`<main>` : contenu principal de la page, distinct de la navigation. 

### Ligne 45

```html
      <section class="page-head">
```

`<section>` : groupe thématique de contenu. `class="page-head"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 46

```html
        <p class="tag">// selected work</p>
```

`<p>` : paragraphe de texte. `class="tag"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « // selected work ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 47

```html
        <h1>Things I've <span class="hl">built</span>.</h1>
```

`<h1>` : titre principal de la page.  Texte affiché : « Things I've ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="hl"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « built ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « . ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h1>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 48

```html
        <p class="lead">
```

`<p>` : paragraphe de texte. `class="lead"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 49

```html
          A mix of client work, side projects and developer tools. Each one
```

Texte affiché : « A mix of client work, side projects and developer tools. Each one ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 50

```html
          taught me something — and most of them are still running in
```

Texte affiché : « taught me something — and most of them are still running in ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 51

```html
          production.
```

Texte affiché : « production. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 52

```html
        </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 53

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 54

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 55

```html
      <section class="projects">
```

`<section>` : groupe thématique de contenu. `class="projects"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 56

```html
        <article class="project">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="project"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 57

```html
          <div class="project-top">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-top"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 58

```html
            <div class="ico">◉</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ◉ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 59

```html
            <span class="status">LIVE</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="status"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « LIVE ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 60

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 61

```html
          <h2>Pulse — Analytics Dashboard</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Pulse — Analytics Dashboard ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 62

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 63

```html
            Real-time analytics dashboard for a SaaS startup. WebSocket-powered
```

Texte affiché : « Real-time analytics dashboard for a SaaS startup. WebSocket-powered ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 64

```html
            charts, custom query builder and role-based access for teams.
```

Texte affiché : « charts, custom query builder and role-based access for teams. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 65

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 66

```html
          <div class="tags">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="tags"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 67

```html
            <span class="tag-item">React</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « React ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 68

```html
            <span class="tag-item">Node.js</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Node.js ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 69

```html
            <span class="tag-item">PostgreSQL</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « PostgreSQL ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 70

```html
            <span class="tag-item">WebSockets</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « WebSockets ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 71

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 72

```html
          <div class="project-links">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-links"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 73

```html
            <a href="#">live demo →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « live demo → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 74

```html
            <a href="#">source →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « source → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 75

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 76

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 77

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 78

```html
        <article class="project">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="project"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 79

```html
          <div class="project-top">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-top"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 80

```html
            <div class="ico">◆</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ◆ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 81

```html
            <span class="status">LIVE</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="status"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « LIVE ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 82

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 83

```html
          <h2>Forge CLI</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Forge CLI ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 84

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 85

```html
            Command-line tool that scaffolds full-stack projects with sensible
```

Texte affiché : « Command-line tool that scaffolds full-stack projects with sensible ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 86

```html
            defaults — auth, database, tests and CI included out of the box.
```

Texte affiché : « defaults — auth, database, tests and CI included out of the box. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 87

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 88

```html
          <div class="tags">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="tags"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 89

```html
            <span class="tag-item">TypeScript</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « TypeScript ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 90

```html
            <span class="tag-item">Node.js</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Node.js ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 91

```html
            <span class="tag-item">CLI</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « CLI ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 92

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 93

```html
          <div class="project-links">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-links"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 94

```html
            <a href="#">npm →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « npm → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 95

```html
            <a href="#">source →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « source → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 96

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 97

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 98

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 99

```html
        <article class="project">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="project"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 100

```html
          <div class="project-top">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-top"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 101

```html
            <div class="ico">▣</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ▣ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 102

```html
            <span class="status">LIVE</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="status"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « LIVE ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 103

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 104

```html
          <h2>Ledger — Expense Tracker</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Ledger — Expense Tracker ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 105

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 106

```html
            Personal finance app with bank integrations, smart categorization
```

Texte affiché : « Personal finance app with bank integrations, smart categorization ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 107

```html
            and monthly reports. Built for speed, works offline-first.
```

Texte affiché : « and monthly reports. Built for speed, works offline-first. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 108

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 109

```html
          <div class="tags">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="tags"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 110

```html
            <span class="tag-item">Vue</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Vue ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 111

```html
            <span class="tag-item">Python</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Python ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 112

```html
            <span class="tag-item">SQLite</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « SQLite ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 113

```html
            <span class="tag-item">PWA</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « PWA ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 114

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 115

```html
          <div class="project-links">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-links"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 116

```html
            <a href="#">live demo →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « live demo → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 117

```html
            <a href="#">source →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « source → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 118

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 119

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 120

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 121

```html
        <article class="project">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="project"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 122

```html
          <div class="project-top">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-top"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 123

```html
            <div class="ico">◈</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ◈ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 124

```html
            <span class="status">LIVE</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="status"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « LIVE ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 125

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 126

```html
          <h2>Grid — Design System</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Grid — Design System ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 127

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 128

```html
            Open-source component library with 60+ accessible components, dark
```

Texte affiché : « Open-source component library with 60+ accessible components, dark ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 129

```html
            mode by default and a themeable token system.
```

Texte affiché : « mode by default and a themeable token system. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 130

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 131

```html
          <div class="tags">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="tags"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 132

```html
            <span class="tag-item">React</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « React ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 133

```html
            <span class="tag-item">CSS</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « CSS ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 134

```html
            <span class="tag-item">Storybook</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Storybook ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 135

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 136

```html
          <div class="project-links">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-links"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 137

```html
            <a href="#">docs →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « docs → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 138

```html
            <a href="#">source →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « source → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 139

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 140

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 141

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 142

```html
        <article class="project">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="project"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 143

```html
          <div class="project-top">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-top"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 144

```html
            <div class="ico">✦</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ✦ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 145

```html
            <span class="status wip">IN PROGRESS</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="status wip"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « IN PROGRESS ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 146

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 147

```html
          <h2>Signal — Status Monitor</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Signal — Status Monitor ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 148

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 149

```html
            Self-hosted uptime monitor that pings your services, sends alerts
```

Texte affiché : « Self-hosted uptime monitor that pings your services, sends alerts ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 150

```html
            via Slack and email, and renders a public status page.
```

Texte affiché : « via Slack and email, and renders a public status page. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 151

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 152

```html
          <div class="tags">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="tags"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 153

```html
            <span class="tag-item">Go</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Go ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 154

```html
            <span class="tag-item">Docker</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Docker ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 155

```html
            <span class="tag-item">Redis</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Redis ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 156

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 157

```html
          <div class="project-links">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-links"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 158

```html
            <a href="#">waitlist →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « waitlist → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 159

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 160

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 161

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 162

```html
        <article class="project">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="project"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 163

```html
          <div class="project-top">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-top"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 164

```html
            <div class="ico">◇</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ◇ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 165

```html
            <span class="status wip">IN PROGRESS</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="status wip"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « IN PROGRESS ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 166

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 167

```html
          <h2>Lumen — Blog Engine</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Lumen — Blog Engine ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 168

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 169

```html
            Minimal static-site blog generator with Markdown support, RSS feeds,
```

Texte affiché : « Minimal static-site blog generator with Markdown support, RSS feeds, ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 170

```html
            syntax highlighting and zero-config deployment.
```

Texte affiché : « syntax highlighting and zero-config deployment. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 171

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 172

```html
          <div class="tags">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="tags"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 173

```html
            <span class="tag-item">Node.js</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Node.js ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 174

```html
            <span class="tag-item">Markdown</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Markdown ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 175

```html
            <span class="tag-item">Static</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="tag-item"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Static ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 176

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 177

```html
          <div class="project-links">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="project-links"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 178

```html
            <a href="#">preview →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « preview → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 179

```html
            <a href="#">source →</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « source → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 180

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 181

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 182

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 183

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 184

```html
      <section class="band">
```

`<section>` : groupe thématique de contenu. `class="band"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 185

```html
        <h2>Want to see more?</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Want to see more? ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 186

```html
        <p>
```

`<p>` : paragraphe de texte. 

### Ligne 187

```html
          I've got a few more things on GitHub — experiments, libraries and
```

Texte affiché : « I've got a few more things on GitHub — experiments, libraries and ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 188

```html
          work-in-progress tools. Or let's talk about yours.
```

Texte affiché : « work-in-progress tools. Or let's talk about yours. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 189

```html
        </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 190

```html
        <a class="btn primary" href="../../contact/html/contact.html">start a project</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="btn primary"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../contact/html/contact.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « start a project ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 191

```html
        <a class="btn ghost" href="../../services/html/services.html">see services</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="btn ghost"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../services/html/services.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « see services ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 192

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 193

```html
    </main>
```

`</main>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 194

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 195

```html
    <footer>
```

`<footer>` : pied de page avec crédits et navigation secondaire. 

### Ligne 196

```html
      built with <a href="../../index/html/index.html">html · css · js</a> — © 2024 Mounir
```

Texte affiché : « built with ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../index/html/index.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « html · css · js ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « — © 2024 Mounir ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 197

```html
      develops.
```

Texte affiché : « develops. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 198

```html
    </footer>
```

`</footer>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 199

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 200

```html
    <script src="../js/projects.js"></script>
```

`<script>` : chargement du comportement JavaScript externe. `src="../js/projects.js"` charge le fichier JavaScript relatif à cette page ; placé en fin de body, il peut accéder aux éléments déjà analysés. `</script>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 201

```html
  </body>
```

`</body>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 202

```html
</html>
```

`</html>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.
