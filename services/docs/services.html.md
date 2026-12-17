# Explication de `services.html` — page services

Fichier étudié : [services.html](../html/services.html). Nombre de lignes : **202**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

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
    <title>Services — Mounir develops.</title>
```

`<title>` : titre de l’onglet et du document.  Texte affiché : « Services — Mounir develops. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</title>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 7

```html
    <link rel="stylesheet" href="../css/services.css" />
```

`<link>` : référence à une ressource externe. `rel="stylesheet"` indique que la ressource liée est une feuille de style, afin que le navigateur l’applique. `href="../css/services.css"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe.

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
          <a class="active" href="../../services/html/services.html">services</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="active"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../services/html/services.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « services ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 38

```html
          <a href="../../projects/html/projects.html">projects</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../projects/html/projects.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « projects ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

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
        <p class="tag">// what i can build for you</p>
```

`<p>` : paragraphe de texte. `class="tag"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « // what i can build for you ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 47

```html
        <h1>Services that <span class="hl">ship</span>.</h1>
```

`<h1>` : titre principal de la page.  Texte affiché : « Services that ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="hl"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ship ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « . ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h1>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 48

```html
        <p class="lead">
```

`<p>` : paragraphe de texte. `class="lead"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 49

```html
          From a single landing page to a full platform — I handle design,
```

Texte affiché : « From a single landing page to a full platform — I handle design, ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 50

```html
          front-end, back-end and deployment. One developer, one clear point of
```

Texte affiché : « front-end, back-end and deployment. One developer, one clear point of ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 51

```html
          contact, no hand-offs lost in translation.
```

Texte affiché : « contact, no hand-offs lost in translation. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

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
      <section class="services">
```

`<section>` : groupe thématique de contenu. `class="services"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 56

```html
        <article class="service">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="service"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 57

```html
          <div class="ico">&lt;/&gt;</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `&lt;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « / ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&gt;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 58

```html
          <h2>Front-End Development</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Front-End Development ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 59

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 60

```html
            Fast, responsive and accessible interfaces built with modern tooling
```

Texte affiché : « Fast, responsive and accessible interfaces built with modern tooling ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 61

```html
            and pixel-level care.
```

Texte affiché : « and pixel-level care. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 62

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 63

```html
          <ul class="features">
```

`<ul>` : liste non ordonnée. `class="features"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 64

```html
            <li>React / Vue / vanilla JS</li>
```

`<li>` : élément de liste.  Texte affiché : « React / Vue / vanilla JS ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 65

```html
            <li>Responsive &amp; mobile-first</li>
```

`<li>` : élément de liste.  Texte affiché : « Responsive ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « mobile-first ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 66

```html
            <li>Accessibility (a11y) baked in</li>
```

`<li>` : élément de liste.  Texte affiché : « Accessibility (a11y) baked in ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 67

```html
            <li>Performance budgets &amp; Lighthouse checks</li>
```

`<li>` : élément de liste.  Texte affiché : « Performance budgets ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « Lighthouse checks ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 68

```html
          </ul>
```

`</ul>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 69

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 70

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 71

```html
        <article class="service">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="service"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 72

```html
          <div class="ico">{ }</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « { } ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 73

```html
          <h2>Back-End &amp; APIs</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Back-End ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « APIs ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 74

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 75

```html
            Reliable server logic, clean REST or GraphQL APIs, and databases
```

Texte affiché : « Reliable server logic, clean REST or GraphQL APIs, and databases ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 76

```html
            that scale with your product.
```

Texte affiché : « that scale with your product. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 77

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 78

```html
          <ul class="features">
```

`<ul>` : liste non ordonnée. `class="features"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 79

```html
            <li>Node.js / Python services</li>
```

`<li>` : élément de liste.  Texte affiché : « Node.js / Python services ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 80

```html
            <li>PostgreSQL, MySQL, Redis</li>
```

`<li>` : élément de liste.  Texte affiché : « PostgreSQL, MySQL, Redis ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 81

```html
            <li>Authentication &amp; authorization</li>
```

`<li>` : élément de liste.  Texte affiché : « Authentication ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « authorization ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 82

```html
            <li>Third-party API integrations</li>
```

`<li>` : élément de liste.  Texte affiché : « Third-party API integrations ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 83

```html
          </ul>
```

`</ul>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 84

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 85

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 86

```html
        <article class="service">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="service"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 87

```html
          <div class="ico">&gt;_</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `&gt;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « _ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 88

```html
          <h2>Full-Stack Products</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Full-Stack Products ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 89

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 90

```html
            End-to-end builds — from idea to deployed product, including
```

Texte affiché : « End-to-end builds — from idea to deployed product, including ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 91

```html
            dashboards, admin panels and internal tools.
```

Texte affiché : « dashboards, admin panels and internal tools. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 92

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 93

```html
          <ul class="features">
```

`<ul>` : liste non ordonnée. `class="features"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 94

```html
            <li>SaaS dashboards &amp; admin panels</li>
```

`<li>` : élément de liste.  Texte affiché : « SaaS dashboards ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « admin panels ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 95

```html
            <li>Authentication &amp; user roles</li>
```

`<li>` : élément de liste.  Texte affiché : « Authentication ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « user roles ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 96

```html
            <li>Payments &amp; subscriptions</li>
```

`<li>` : élément de liste.  Texte affiché : « Payments ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « subscriptions ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 97

```html
            <li>Real-time features (WebSockets)</li>
```

`<li>` : élément de liste.  Texte affiché : « Real-time features (WebSockets) ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 98

```html
          </ul>
```

`</ul>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 99

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 100

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 101

```html
        <article class="service">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="service"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 102

```html
          <div class="ico">◈</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ◈ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 103

```html
          <h2>UI/UX &amp; Design</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « UI/UX ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « Design ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 104

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 105

```html
            Clean, usable interfaces that look sharp on every screen — designed
```

Texte affiché : « Clean, usable interfaces that look sharp on every screen — designed ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 106

```html
            in code, not just mockups.
```

Texte affiché : « in code, not just mockups. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 107

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 108

```html
          <ul class="features">
```

`<ul>` : liste non ordonnée. `class="features"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 109

```html
            <li>Wireframes &amp; prototypes</li>
```

`<li>` : élément de liste.  Texte affiché : « Wireframes ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « prototypes ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 110

```html
            <li>Design systems &amp; components</li>
```

`<li>` : élément de liste.  Texte affiché : « Design systems ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « components ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 111

```html
            <li>Dark-mode ready palettes</li>
```

`<li>` : élément de liste.  Texte affiché : « Dark-mode ready palettes ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 112

```html
            <li>Motion &amp; micro-interactions</li>
```

`<li>` : élément de liste.  Texte affiché : « Motion ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « micro-interactions ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 113

```html
          </ul>
```

`</ul>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 114

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 115

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 116

```html
        <article class="service">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="service"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 117

```html
          <div class="ico">⚙</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ⚙ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 118

```html
          <h2>DevOps &amp; Deployment</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « DevOps ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « Deployment ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 119

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 120

```html
            Ship with confidence — automated pipelines, containers and cloud
```

Texte affiché : « Ship with confidence — automated pipelines, containers and cloud ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 121

```html
            infrastructure configured properly.
```

Texte affiché : « infrastructure configured properly. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 122

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 123

```html
          <ul class="features">
```

`<ul>` : liste non ordonnée. `class="features"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 124

```html
            <li>Docker &amp; container setup</li>
```

`<li>` : élément de liste.  Texte affiché : « Docker ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « container setup ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 125

```html
            <li>CI/CD pipelines (GitHub Actions)</li>
```

`<li>` : élément de liste.  Texte affiché : « CI/CD pipelines (GitHub Actions) ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 126

```html
            <li>AWS / Vercel / Netlify hosting</li>
```

`<li>` : élément de liste.  Texte affiché : « AWS / Vercel / Netlify hosting ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 127

```html
            <li>Monitoring &amp; error tracking</li>
```

`<li>` : élément de liste.  Texte affiché : « Monitoring ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « error tracking ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 128

```html
          </ul>
```

`</ul>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 129

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 130

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 131

```html
        <article class="service">
```

`<article>` : contenu autonome, ici une carte de service ou de projet. `class="service"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 132

```html
          <div class="ico">✦</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ✦ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 133

```html
          <h2>Performance &amp; Refactoring</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Performance ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « Refactoring ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 134

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 135

```html
            Your product works but feels slow or messy? I audit, profile and
```

Texte affiché : « Your product works but feels slow or messy? I audit, profile and ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 136

```html
            clean up the codebase.
```

Texte affiché : « clean up the codebase. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 137

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 138

```html
          <ul class="features">
```

`<ul>` : liste non ordonnée. `class="features"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 139

```html
            <li>Core Web Vitals optimization</li>
```

`<li>` : élément de liste.  Texte affiché : « Core Web Vitals optimization ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 140

```html
            <li>Bundle size reduction</li>
```

`<li>` : élément de liste.  Texte affiché : « Bundle size reduction ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 141

```html
            <li>Legacy code refactoring</li>
```

`<li>` : élément de liste.  Texte affiché : « Legacy code refactoring ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 142

```html
            <li>Automated testing setup</li>
```

`<li>` : élément de liste.  Texte affiché : « Automated testing setup ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</li>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 143

```html
          </ul>
```

`</ul>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 144

```html
        </article>
```

`</article>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 145

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 146

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 147

```html
      <section class="process">
```

`<section>` : groupe thématique de contenu. `class="process"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 148

```html
        <h2>// how we work together</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « // how we work together ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 149

```html
        <div class="steps">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="steps"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 150

```html
          <div class="step">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="step"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 151

```html
            <b>01 — DISCOVER</b>
```

`<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « 01 — DISCOVER ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 152

```html
            <h3>Understand the goal</h3>
```

`<h3>` : titre de sous-section de troisième niveau.  Texte affiché : « Understand the goal ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h3>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 153

```html
            <p>
```

`<p>` : paragraphe de texte. 

### Ligne 154

```html
              A short conversation to map requirements, constraints and what
```

Texte affiché : « A short conversation to map requirements, constraints and what ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 155

```html
              success looks like.
```

Texte affiché : « success looks like. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 156

```html
            </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 157

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 158

```html
          <div class="step">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="step"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 159

```html
            <b>02 — DESIGN</b>
```

`<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « 02 — DESIGN ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 160

```html
            <h3>Plan the build</h3>
```

`<h3>` : titre de sous-section de troisième niveau.  Texte affiché : « Plan the build ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h3>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 161

```html
            <p>
```

`<p>` : paragraphe de texte. 

### Ligne 162

```html
              Architecture, wireframes and a clear scope — no surprises later.
```

Texte affiché : « Architecture, wireframes and a clear scope — no surprises later. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 163

```html
            </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 164

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 165

```html
          <div class="step">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="step"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 166

```html
            <b>03 — DEVELOP</b>
```

`<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « 03 — DEVELOP ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 167

```html
            <h3>Write the code</h3>
```

`<h3>` : titre de sous-section de troisième niveau.  Texte affiché : « Write the code ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h3>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 168

```html
            <p>
```

`<p>` : paragraphe de texte. 

### Ligne 169

```html
              Clean, tested, version-controlled work with regular updates and
```

Texte affiché : « Clean, tested, version-controlled work with regular updates and ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 170

```html
              previews.
```

Texte affiché : « previews. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 171

```html
            </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 172

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 173

```html
          <div class="step">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="step"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 174

```html
            <b>04 — DEPLOY</b>
```

`<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « 04 — DEPLOY ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 175

```html
            <h3>Ship &amp; support</h3>
```

`<h3>` : titre de sous-section de troisième niveau.  Texte affiché : « Ship ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&amp;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « support ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h3>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 176

```html
            <p>
```

`<p>` : paragraphe de texte. 

### Ligne 177

```html
              Launch, monitor, and hand over documentation — plus a support
```

Texte affiché : « Launch, monitor, and hand over documentation — plus a support ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 178

```html
              window after go-live.
```

Texte affiché : « window after go-live. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 179

```html
            </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 180

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 181

```html
        </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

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
        <h2>Have a project in mind?</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Have a project in mind? ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 186

```html
        <p>
```

`<p>` : paragraphe de texte. 

### Ligne 187

```html
          Tell me about your idea and I'll get back to you within 24 hours with
```

Texte affiché : « Tell me about your idea and I'll get back to you within 24 hours with ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 188

```html
          a clear plan and estimate.
```

Texte affiché : « a clear plan and estimate. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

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
        <a class="btn ghost" href="../../projects/html/projects.html">see my work</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="btn ghost"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../projects/html/projects.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « see my work ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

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
    <script src="../js/services.js"></script>
```

`<script>` : chargement du comportement JavaScript externe. `src="../js/services.js"` charge le fichier JavaScript relatif à cette page ; placé en fin de body, il peut accéder aux éléments déjà analysés. `</script>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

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
