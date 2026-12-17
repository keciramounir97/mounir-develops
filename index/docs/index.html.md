# Explication de `index.html` — page index

Fichier étudié : [index.html](../html/index.html). Nombre de lignes : **131**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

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
    <title>Mounir develops. — Full-Stack Developer</title>
```

`<title>` : titre de l’onglet et du document.  Texte affiché : « Mounir develops. — Full-Stack Developer ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</title>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 7

```html
    <link rel="stylesheet" href="../css/index.css" />
```

`<link>` : référence à une ressource externe. `rel="stylesheet"` indique que la ressource liée est une feuille de style, afin que le navigateur l’applique. `href="../css/index.css"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe.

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
          <a class="active" href="../../index/html/index.html">home</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="active"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../index/html/index.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « home ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 37

```html
          <a href="../../services/html/services.html">services</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../services/html/services.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « services ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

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
      <section class="hero">
```

`<section>` : groupe thématique de contenu. `class="hero"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 46

```html
        <div class="hero-text">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="hero-text"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 47

```html
          <p class="tag">// full-stack developer</p>
```

`<p>` : paragraphe de texte. `class="tag"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « // full-stack developer ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 48

```html
          <h1>
```

`<h1>` : titre principal de la page. 

### Ligne 49

```html
            Hello, I'm <span class="hl">Mounir</span>.<br />I build things for
```

Texte affiché : « Hello, I'm ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="hl"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Mounir ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « . ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<br>` : retour à la ligne explicite, utilisé lorsqu’une coupure fait partie du contenu.  Texte affiché : « I build things for ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 50

```html
            the web.
```

Texte affiché : « the web. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 51

```html
          </h1>
```

`</h1>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 52

```html
          <p class="sub">
```

`<p>` : paragraphe de texte. `class="sub"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 53

```html
            I design and engineer fast, accessible and beautiful digital
```

Texte affiché : « I design and engineer fast, accessible and beautiful digital ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 54

```html
            products — from landing pages to complete platforms. Clean code,
```

Texte affiché : « products — from landing pages to complete platforms. Clean code, ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 55

```html
            sharp interfaces, zero fluff.
```

Texte affiché : « sharp interfaces, zero fluff. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 56

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 57

```html
          <div class="cta">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="cta"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 58

```html
            <a class="btn primary" href="../../projects/html/projects.html">view projects</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="btn primary"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../projects/html/projects.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « view projects ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 59

```html
            <a class="btn ghost" href="../../contact/html/contact.html">contact me</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="btn ghost"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../contact/html/contact.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « contact me ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 60

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 61

```html
        </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 62

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 63

```html
        <div class="terminal">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="terminal"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 64

```html
          <div class="bar">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="bar"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 65

```html
            <span class="dot r"></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="dot r"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 66

```html
            <span class="dot y"></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="dot y"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 67

```html
            <span class="dot g"></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="dot g"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 68

```html
            <span class="title">~/Mounir — bash</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="title"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ~/Mounir — bash ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 69

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 70

```html
          <pre><span class="c-green">$</span> <span class="c-red">whoami</span>
```

`<pre>` : texte préformaté, utile pour présenter le faux terminal.  `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-green"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « $ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-red"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « whoami ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 71

```html
<span class="c-muted">Mounir — full-stack developer</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-muted"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « Mounir — full-stack developer ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 72

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 73

```html
<span class="c-green">$</span> <span class="c-red">cat</span> skills.txt
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-green"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « $ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-red"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « cat ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « skills.txt ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 74

```html
<span class="c-muted">javascript · typescript · react
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-muted"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « javascript · typescript · react ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 75

```html
node.js · python · postgresql
```

Texte affiché : « node.js · python · postgresql ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 76

```html
docker · aws · git</span>
```

Texte affiché : « docker · aws · git ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 77

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 78

```html
<span class="c-green">$</span> <span class="c-red">./ship</span> --project
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-green"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « $ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-red"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ./ship ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « --project ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 79

```html
<span class="c-green">✔ build passed</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-green"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ✔ build passed ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 80

```html
<span class="c-red">→ ready to deploy</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-red"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « → ready to deploy ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 81

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 82

```html
<span class="c-green">$</span> <span class="caret"></span></pre>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="c-green"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « $ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="caret"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `</pre>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 83

```html
        </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 84

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 85

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 86

```html
      <section class="stats">
```

`<section>` : groupe thématique de contenu. `class="stats"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 87

```html
        <div class="stat"><b>8+</b><span>years experience</span></div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="stat"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « 8+ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor.  Texte affiché : « years experience ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 88

```html
        <div class="stat"><b>240+</b><span>projects shipped</span></div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="stat"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « 240+ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor.  Texte affiché : « projects shipped ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 89

```html
        <div class="stat"><b>325+</b><span>happy clients</span></div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="stat"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « 325+ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor.  Texte affiché : « happy clients ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 90

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 91

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 92

```html
      <section class="pages">
```

`<section>` : groupe thématique de contenu. `class="pages"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 93

```html
        <a class="card" href="../../services/html/services.html">
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="card"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../services/html/services.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe.

### Ligne 94

```html
          <div class="ico">&lt;/&gt;</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `&lt;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « / ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `&gt;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 95

```html
          <h3>services</h3>
```

`<h3>` : titre de sous-section de troisième niveau.  Texte affiché : « services ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h3>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 96

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 97

```html
            What I can build for you — from landing pages to full platforms and
```

Texte affiché : « What I can build for you — from landing pages to full platforms and ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 98

```html
            everything between.
```

Texte affiché : « everything between. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 99

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 100

```html
          <span class="more">explore →</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="more"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « explore → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 101

```html
        </a>
```

`</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 102

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 103

```html
        <a class="card" href="../../projects/html/projects.html">
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="card"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../projects/html/projects.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe.

### Ligne 104

```html
          <div class="ico">{ }</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « { } ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 105

```html
          <h3>projects</h3>
```

`<h3>` : titre de sous-section de troisième niveau.  Texte affiché : « projects ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h3>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 106

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 107

```html
            A selection of recent work: dashboards, CLIs, libraries and
```

Texte affiché : « A selection of recent work: dashboards, CLIs, libraries and ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 108

```html
            developer tools.
```

Texte affiché : « developer tools. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 109

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 110

```html
          <span class="more">explore →</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="more"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « explore → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 111

```html
        </a>
```

`</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 112

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 113

```html
        <a class="card" href="../../contact/html/contact.html">
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="card"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../contact/html/contact.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe.

### Ligne 114

```html
          <div class="ico">&gt;_</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `&gt;` est une entité HTML : elle représente un caractère réservé ou spécial sans être interprétée comme une balise. Texte affiché : « _ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 115

```html
          <h3>contact</h3>
```

`<h3>` : titre de sous-section de troisième niveau.  Texte affiché : « contact ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h3>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 116

```html
          <p>
```

`<p>` : paragraphe de texte. 

### Ligne 117

```html
            Have an idea? Let's talk about it. I usually reply within 24 hours.
```

Texte affiché : « Have an idea? Let's talk about it. I usually reply within 24 hours. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 118

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 119

```html
          <span class="more">explore →</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="more"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « explore → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 120

```html
        </a>
```

`</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 121

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 122

```html
    </main>
```

`</main>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 123

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 124

```html
    <footer>
```

`<footer>` : pied de page avec crédits et navigation secondaire. 

### Ligne 125

```html
      built with <a href="../../index/html/index.html">html · css · js</a> — © 2024 Mounir
```

Texte affiché : « built with ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../index/html/index.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « html · css · js ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « — © 2024 Mounir ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 126

```html
      develops.
```

Texte affiché : « develops. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 127

```html
    </footer>
```

`</footer>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 128

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 129

```html
    <script src="../js/index.js"></script>
```

`<script>` : chargement du comportement JavaScript externe. `src="../js/index.js"` charge le fichier JavaScript relatif à cette page ; placé en fin de body, il peut accéder aux éléments déjà analysés. `</script>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 130

```html
  </body>
```

`</body>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 131

```html
</html>
```

`</html>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.
