# Explication de `contact.html` — page contact

Fichier étudié : [contact.html](../html/contact.html). Nombre de lignes : **137**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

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
    <title>Contact — Mounir develops.</title>
```

`<title>` : titre de l’onglet et du document.  Texte affiché : « Contact — Mounir develops. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</title>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 7

```html
    <link rel="stylesheet" href="../css/contact.css" />
```

`<link>` : référence à une ressource externe. `rel="stylesheet"` indique que la ressource liée est une feuille de style, afin que le navigateur l’applique. `href="../css/contact.css"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe.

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
          <a href="../../projects/html/projects.html">projects</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../projects/html/projects.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « projects ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 39

```html
          <a class="active" href="../../contact/html/contact.html">contact</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `class="active"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `href="../../contact/html/contact.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « contact ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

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
        <p class="tag">// let's talk</p>
```

`<p>` : paragraphe de texte. `class="tag"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « // let's talk ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 47

```html
        <h1>Get in <span class="hl">touch</span>.</h1>
```

`<h1>` : titre principal de la page.  Texte affiché : « Get in ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="hl"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « touch ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « . ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h1>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 48

```html
        <p class="lead">
```

`<p>` : paragraphe de texte. `class="lead"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 49

```html
          Have a project, a question or just want to say hi? Fill in the form
```

Texte affiché : « Have a project, a question or just want to say hi? Fill in the form ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 50

```html
          and I'll get back to you within 24 hours — usually much sooner.
```

Texte affiché : « and I'll get back to you within 24 hours — usually much sooner. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 51

```html
        </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 52

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 53

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 54

```html
      <section class="contact-grid">
```

`<section>` : groupe thématique de contenu. `class="contact-grid"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 55

```html
        <div class="info">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="info"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 56

```html
          <div class="info-card">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="info-card"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 57

```html
            <div class="ico">@</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « @ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 58

```html
            <div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. 

### Ligne 59

```html
              <h2>EMAIL</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « EMAIL ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 60

```html
              <a href="mailto:hello@mounirdevelops.com" >hello@mounirdevelops.com</a >
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="mailto:hello@mounirdevelops.com"` propose d’ouvrir le logiciel de messagerie configuré chez le visiteur. Texte affiché : « hello@mounirdevelops.com ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 61

```html
              <small>Best for detailed briefs and project inquiries.</small>
```

`<small>` : mention secondaire.  Texte affiché : « Best for detailed briefs and project inquiries. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</small>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 62

```html
            </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 63

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 64

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 65

```html
          <div class="info-card">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="info-card"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 66

```html
            <div class="ico">◉</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ◉ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 67

```html
            <div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. 

### Ligne 68

```html
              <h2>LOCATION</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « LOCATION ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 69

```html
              <p>Remote — worldwide</p>
```

`<p>` : paragraphe de texte.  Texte affiché : « Remote — worldwide ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 70

```html
              <small >Based in UTC+1, available for overlapping hours with most time
```

`<small>` : mention secondaire.  Texte affiché : « Based in UTC+1, available for overlapping hours with most time ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 71

```html
                zones.</small >
```

Texte affiché : « zones. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</small>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 72

```html
            </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 73

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 74

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 75

```html
          <div class="info-card">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="info-card"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 76

```html
            <div class="ico">◆</div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="ico"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « ◆ ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 77

```html
            <div>
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. 

### Ligne 78

```html
              <h2>ELSEWHERE</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « ELSEWHERE ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 79

```html
              <p>
```

`<p>` : paragraphe de texte. 

### Ligne 80

```html
                <a href="#">github.com/mounir</a><br />
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « github.com/mounir ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. `<br>` : retour à la ligne explicite, utilisé lorsqu’une coupure fait partie du contenu. 

### Ligne 81

```html
                <a href="#">linkedin.com/in/mounir</a>
```

`<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="#"` est un lien provisoire vers le haut de la page ; ce n’est pas encore une véritable destination externe. Texte affiché : « linkedin.com/in/mounir ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 82

```html
              </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 83

```html
              <small >Open to freelance work and interesting collaborations.</small >
```

`<small>` : mention secondaire.  Texte affiché : « Open to freelance work and interesting collaborations. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</small>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 84

```html
            </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 85

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 86

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 87

```html
          <div class="avail">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="avail"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 88

```html
            <span class="pulse"></span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="pulse"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 89

```html
            <p><b>Available</b> for new projects — starting from next week.</p>
```

`<p>` : paragraphe de texte.  `<b>` : mise en évidence visuelle sans ajouter la notion d’importance forte de strong.  Texte affiché : « Available ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</b>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « for new projects — starting from next week. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 90

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 91

```html
        </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 92

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 93

```html
        <div class="form-wrap">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="form-wrap"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 94

```html
          <h2>Send a message</h2>
```

`<h2>` : titre de section de deuxième niveau.  Texte affiché : « Send a message ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</h2>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 95

```html
          <p class="hint">
```

`<p>` : paragraphe de texte. `class="hint"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent.

### Ligne 96

```html
            Tell me a bit about what you need. The more context, the better the
```

Texte affiché : « Tell me a bit about what you need. The more context, the better the ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 97

```html
            reply.
```

Texte affiché : « reply. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 98

```html
          </p>
```

`</p>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 99

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 100

```html
          <form id="contactForm" novalidate>
```

`<form>` : formulaire regroupant les champs à valider. `id="contactForm"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément. `novalidate` désactive le blocage natif à la soumission afin que le script affiche ses propres erreurs ; il faut alors assurer une validation suffisante.

### Ligne 101

```html
            <div class="field" id="fieldName">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="field"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `id="fieldName"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément.

### Ligne 102

```html
              <label for="name">YOUR NAME</label>
```

`<label>` : libellé associé à un champ pour son accessibilité. `for="name"` relie le label au champ dont l’id vaut `name` : cliquer sur le texte active ce champ. Texte affiché : « YOUR NAME ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</label>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 103

```html
              <input type="text" id="name" name="name" placeholder="e.g. Jane Doe" autocomplete="name" />
```

`<input>` : champ de saisie sur une ligne. `type="text"` choisit le comportement natif : text pour du texte, email pour une adresse et submit pour soumettre le formulaire. novalidate désactive toutefois la validation automatique à la soumission. `id="name"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément. `name="name"` nomme la métadonnée dans meta ou la clé du champ dans les données d’un formulaire ; id sert plutôt à repérer l’élément dans le DOM. `placeholder="e.g. Jane Doe"` fournit un exemple visible lorsque le champ est vide ; le label reste nécessaire car cet exemple disparaît pendant la saisie. `autocomplete="name"` autorise une suggestion adaptée du navigateur pour réduire la saisie.

### Ligne 104

```html
              <span class="err-msg">please enter your name</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="err-msg"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « please enter your name ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 105

```html
            </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 106

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 107

```html
            <div class="field" id="fieldEmail">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="field"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `id="fieldEmail"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément.

### Ligne 108

```html
              <label for="email">EMAIL ADDRESS</label>
```

`<label>` : libellé associé à un champ pour son accessibilité. `for="email"` relie le label au champ dont l’id vaut `email` : cliquer sur le texte active ce champ. Texte affiché : « EMAIL ADDRESS ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</label>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 109

```html
              <input type="email" id="email" name="email" placeholder="e.g. jane@company.com" autocomplete="email" />
```

`<input>` : champ de saisie sur une ligne. `type="email"` choisit le comportement natif : text pour du texte, email pour une adresse et submit pour soumettre le formulaire. novalidate désactive toutefois la validation automatique à la soumission. `id="email"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément. `name="email"` nomme la métadonnée dans meta ou la clé du champ dans les données d’un formulaire ; id sert plutôt à repérer l’élément dans le DOM. `placeholder="e.g. jane@company.com"` fournit un exemple visible lorsque le champ est vide ; le label reste nécessaire car cet exemple disparaît pendant la saisie. `autocomplete="email"` autorise une suggestion adaptée du navigateur pour réduire la saisie.

### Ligne 110

```html
              <span class="err-msg">please enter a valid email</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="err-msg"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « please enter a valid email ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 111

```html
            </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 112

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 113

```html
            <div class="field" id="fieldMessage">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="field"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `id="fieldMessage"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément.

### Ligne 114

```html
              <label for="message">MESSAGE</label>
```

`<label>` : libellé associé à un champ pour son accessibilité. `for="message"` relie le label au champ dont l’id vaut `message` : cliquer sur le texte active ce champ. Texte affiché : « MESSAGE ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</label>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 115

```html
              <textarea id="message" name="message" placeholder="Tell me about your project, timeline and budget..." ></textarea>
```

`<textarea>` : champ de saisie multiligne pour le message. `id="message"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément. `name="message"` nomme la métadonnée dans meta ou la clé du champ dans les données d’un formulaire ; id sert plutôt à repérer l’élément dans le DOM. `placeholder="Tell me about your project, timeline and budget..."` fournit un exemple visible lorsque le champ est vide ; le label reste nécessaire car cet exemple disparaît pendant la saisie. `</textarea>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 116

```html
              <span class="err-msg">please write a short message</span>
```

`<span>` : conteneur en ligne pour cibler un fragment de texte ou un décor. `class="err-msg"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « please write a short message ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</span>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 117

```html
            </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 118

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 119

```html
            <button type="submit" class="btn primary">send message →</button>
```

`<button>` : bouton natif qui prend en charge le clavier. `type="submit"` choisit le comportement natif : text pour du texte, email pour une adresse et submit pour soumettre le formulaire. novalidate désactive toutefois la validation automatique à la soumission. `class="btn primary"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. Texte affiché : « send message → ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</button>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 120

```html
          </form>
```

`</form>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 121

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 122

```html
          <div class="success" id="successBox">
```

`<div>` : conteneur générique sans signification sémantique particulière, utile pour regrouper des éléments de mise en page. `class="success"` associe les classes CSS réutilisables ; les noms séparés par des espaces se cumulent. `id="successBox"` identifie cet élément de façon unique ; le JavaScript ou un label peut le retrouver précisément.

### Ligne 123

```html
            ✔ message sent — thanks for reaching out! I'll reply within 24
```

Texte affiché : « ✔ message sent — thanks for reaching out! I'll reply within 24 ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 124

```html
            hours.
```

Texte affiché : « hours. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 125

```html
          </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 126

```html
        </div>
```

`</div>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 127

```html
      </section>
```

`</section>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 128

```html
    </main>
```

`</main>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 129

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 130

```html
    <footer>
```

`<footer>` : pied de page avec crédits et navigation secondaire. 

### Ligne 131

```html
      built with <a href="../../index/html/index.html">html · css · js</a> — © 2024 Mounir
```

Texte affiché : « built with ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `<a>` : lien de navigation, utilisable au clavier sans gestionnaire JavaScript. `href="../../index/html/index.html"` donne la destination relative au HTML courant ; chaque `..` remonte d’un dossier, ce qui permet de déplacer le projet sans nom de domaine fixe. Texte affiché : « html · css · js ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet. `</a>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte. Texte affiché : « — © 2024 Mounir ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 132

```html
      develops.
```

Texte affiché : « develops. ». Le conserver dans le HTML rend le contenu disponible sans exécution JavaScript ; dans title, il nomme l’onglet.

### Ligne 133

```html
    </footer>
```

`</footer>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 134

```html

```

Ligne vide : aère la structure du fichier ; dans pre, les espaces et retours peuvent participer à la mise en forme.

### Ligne 135

```html
    <script src="../js/contact.js"></script>
```

`<script>` : chargement du comportement JavaScript externe. `src="../js/contact.js"` charge le fichier JavaScript relatif à cette page ; placé en fin de body, il peut accéder aux éléments déjà analysés. `</script>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 136

```html
  </body>
```

`</body>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.

### Ligne 137

```html
</html>
```

`</html>` ferme cet élément et délimite son contenu, afin de conserver une arborescence HTML correcte.
