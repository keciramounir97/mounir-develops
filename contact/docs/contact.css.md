# Explication de `contact.css` — page contact

Fichier étudié : [contact.css](../css/contact.css). Nombre de lignes : **620**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

## Rôle et choix de conception

Ce fichier contient la présentation de la page : palette, disposition, décor, états interactifs et adaptation aux petits écrans. Chaque page possède sa feuille autonome pour faciliter son étude ; cela duplique des règles communes, qu’un plus grand projet pourrait mutualiser.

Les justifications expliquent pourquoi le choix convient à ce projet, sans prétendre qu’il est toujours le meilleur. Les limites et alternatives utiles sont précisées.

## Petit rappel de cours

Une règle CSS associe un sélecteur à des déclarations propriété: valeur;. Les accolades délimitent les blocs et le point-virgule termine chaque déclaration. La cascade combine origine, importance, spécificité et ordre des règles : une classe est plus spécifique qu’un nom de balise. Les styles individuels extraits utilisent deux classes (.particle.particle-position-N), ce qui suffit ici à conserver leurs valeurs sans !important.

Le modèle de boîte comprend contenu, padding, border et margin. border-box inclut padding et border dans les dimensions fixées. Flexbox dispose les éléments sur un axe ; Grid répartit des zones en lignes et colonnes. Les media queries adaptent les règles à la largeur disponible.

Les variables --nom sont déclarées sur :root ou un élément puis lues avec var(--nom). Elles centralisent la palette et les paramètres des particules. px est une unité CSS fixe, em dépend de la police, ch du caractère zéro, vw/vh de la fenêtre et fr partage l’espace d’une grille. Les pourcentages dépendent du repère de chaque propriété.

Les pseudo-classes :hover et :focus désignent des états ; ::before et ::after créent du contenu décoratif avec content. transition interpole un changement d’état ; @keyframes et animation décrivent une séquence. transform déplace visuellement sans réorganiser les voisins. Ici translate porte la dérive CSS et transform porte la réaction calculée par JavaScript.

Ce style conserve le rendu initial. Ce n’est pas une preuve que chaque choix est optimal : les effets continus mériteraient un mode prefers-reduced-motion, will-change doit rester mesuré, et la visibilité du focus doit être vérifiée dès qu’un outline natif est retiré.

## Explication ligne par ligne

### Ligne 1

```css
*,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. * cible tous les éléments concernés par la remise à zéro.

### Ligne 2

```css
*::before,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. * cible tous les éléments concernés par la remise à zéro. ::before crée un pseudo-élément avant le contenu.

### Ligne 3

```css
*::after {
```

Ouvre la règle ciblant `*::after` ; les déclarations du bloc s’appliquent aux éléments correspondants. * cible tous les éléments concernés par la remise à zéro. ::after crée un pseudo-élément après le contenu.

### Ligne 4

```css
  box-sizing: border-box;
```

Dans `*::after`, `box-sizing: border-box` définit le calcul des dimensions. Choix adapté ici : border-box inclut bordures et padding dans width/height, ce qui simplifie les tailles.  

### Ligne 5

```css
  margin: 0;
```

Dans `*::after`, `margin: 0` règle les marges extérieures. Choix adapté ici : sépare ou centre les blocs sans agrandir leur fond ; auto répartit la place disponible.  

### Ligne 6

```css
  padding: 0;
```

Dans `*::after`, `padding: 0` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  

### Ligne 7

```css
}
```

Ferme le bloc `*::after` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 8

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 9

```css
:root {
```

Ouvre la règle ciblant `:root` ; les déclarations du bloc s’appliquent aux éléments correspondants. :root cible la racine du document pour partager les variables du thème.

### Ligne 10

```css
  --bg: #0b0607;
```

Définit `--bg` à `#0b0607` : fond général. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 11

```css
  --panel: rgba(20, 10, 12, 0.72);
```

Définit `--panel` à `rgba(20, 10, 12, 0.72)` : fond translucide des panneaux. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 12

```css
  --line: rgba(255, 60, 80, 0.2);
```

Définit `--line` à `rgba(255, 60, 80, 0.2)` : bordures discrètes. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 13

```css
  --red: #ff3b4e;
```

Définit `--red` à `#ff3b4e` : accent rouge principal. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 14

```css
  --red-2: #ff7a45;
```

Définit `--red-2` à `#ff7a45` : accent orangé secondaire. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 15

```css
  --green: #7ee787;
```

Définit `--green` à `#7ee787` : indications vertes. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 16

```css
  --text: #e6d5d7;
```

Définit `--text` à `#e6d5d7` : texte principal. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 17

```css
  --muted: #8f7d80;
```

Définit `--muted` à `#8f7d80` : texte secondaire. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 18

```css
}
```

Ferme le bloc `:root` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 19

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 20

```css
html {
```

Ouvre la règle ciblant `html` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 21

```css
  scroll-behavior: smooth;
```

Dans `html`, `scroll-behavior: smooth` règle le mouvement du défilement déclenché par navigation ou API. Choix adapté ici : smooth rend les déplacements progressifs ; un mode de mouvement réduit serait un complément utile.  

### Ligne 22

```css
}
```

Ferme le bloc `html` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 23

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 24

```css
body {
```

Ouvre la règle ciblant `body` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 25

```css
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Courier New", monospace;
```

Dans `body`, `font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Courier New", monospace` choisit une liste de polices par ordre de préférence. Choix adapté ici : les alternatives locales conservent une police lisible même si la première manque.  

### Ligne 26

```css
  background: var(--bg);
```

Dans `body`, `background: var(--bg)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 27

```css
  color: var(--text);
```

Dans `body`, `color: var(--text)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 28

```css
  min-height: 100vh;
```

Dans `body`, `min-height: 100vh` impose une hauteur minimale. Choix adapté ici : laisse le bloc grandir si son contenu exige davantage de place.  Unités : vh : centième de hauteur de fenêtre.

### Ligne 29

```css
  overflow-x: hidden;
```

Dans `body`, `overflow-x: hidden` règle le débordement horizontal. Choix adapté ici : hidden masque les débordements décoratifs ; attention à ne pas cacher du contenu utile.  

### Ligne 30

```css
}
```

Ferme le bloc `body` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 31

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 32

```css
/* ---------- animated grid backdrop ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 33

```css
body::before {
```

Ouvre la règle ciblant `body::before` ; les déclarations du bloc s’appliquent aux éléments correspondants. ::before crée un pseudo-élément avant le contenu.

### Ligne 34

```css
  content: "";
```

Dans `body::before`, `content: ""` fournit le contenu d’un pseudo-élément. Choix adapté ici : une chaîne vide crée une surface décorative sans texte ni élément HTML supplémentaire.  

### Ligne 35

```css
  position: fixed;
```

Dans `body::before`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 36

```css
  inset: 0;
```

Dans `body::before`, `inset: 0` règle ensemble top, right, bottom et left. Choix adapté ici : la valeur 0 couvre toute la surface du bloc de référence.  

### Ligne 37

```css
  background-image: linear-gradient(rgba(255, 60, 80, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 60, 80, 0.055) 1px, transparent 1px);
```

Dans `body::before`, `background-image: linear-gradient(rgba(255, 60, 80, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 60, 80, 0.055) 1px, transparent 1px)` définit les images ou dégradés du fond. Choix adapté ici : dessine ici un décor CSS adaptable à la taille de la fenêtre.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. linear-gradient() interpole les couleurs sur une direction ; deg exprime l’angle. Unités : px : pixels CSS.

### Ligne 38

```css
  background-size: 48px 48px;
```

Dans `body::before`, `background-size: 48px 48px` dimensionne les motifs de fond. Choix adapté ici : contrôle la répétition de la grille indépendamment des dimensions du bloc.  Unités : px : pixels CSS.

### Ligne 39

```css
  -webkit-mask-image: radial-gradient( circle at 50% 25%, #000 0%, transparent 78% );
```

Dans `body::before`, `-webkit-mask-image: radial-gradient( circle at 50% 25%, #000 0%, transparent 78% )` fournit la variante préfixée du masque. Choix adapté ici : conserve une compatibilité avec des moteurs qui demandent le préfixe ; la propriété standard reste présente.  radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 40

```css
  mask-image: radial-gradient( circle at 50% 25%, #000 0%, transparent 78% );
```

Dans `body::before`, `mask-image: radial-gradient( circle at 50% 25%, #000 0%, transparent 78% )` applique un masque de transparence. Choix adapté ici : estompe progressivement le décor au lieu de le couper brutalement.  radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 41

```css
  pointer-events: none;
```

Dans `body::before`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 42

```css
  z-index: 0;
```

Dans `body::before`, `z-index: 0` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 43

```css
}
```

Ferme le bloc `body::before` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 44

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 45

```css
body::after {
```

Ouvre la règle ciblant `body::after` ; les déclarations du bloc s’appliquent aux éléments correspondants. ::after crée un pseudo-élément après le contenu.

### Ligne 46

```css
  content: "";
```

Dans `body::after`, `content: ""` fournit le contenu d’un pseudo-élément. Choix adapté ici : une chaîne vide crée une surface décorative sans texte ni élément HTML supplémentaire.  

### Ligne 47

```css
  position: fixed;
```

Dans `body::after`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 48

```css
  inset: 0;
```

Dans `body::after`, `inset: 0` règle ensemble top, right, bottom et left. Choix adapté ici : la valeur 0 couvre toute la surface du bloc de référence.  

### Ligne 49

```css
  background: radial-gradient( circle at 50% 0%, rgba(255, 60, 80, 0.12), transparent 55% ), radial-gradient( circle at 85% 85%, rgba(255, 122, 69, 0.1), transparent 55% );
```

Dans `body::after`, `background: radial-gradient( circle at 50% 0%, rgba(255, 60, 80, 0.12), transparent 55% ), radial-gradient( circle at 85% 85%, rgba(255, 122, 69, 0.1), transparent 55% )` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 50

```css
  pointer-events: none;
```

Dans `body::after`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 51

```css
  z-index: 0;
```

Dans `body::after`, `z-index: 0` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 52

```css
}
```

Ferme le bloc `body::after` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 53

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 54

```css
/* ---------- particles ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 55

```css
.particles {
```

Ouvre la règle ciblant `.particles` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particles` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 56

```css
  position: fixed;
```

Dans `.particles`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 57

```css
  inset: 0;
```

Dans `.particles`, `inset: 0` règle ensemble top, right, bottom et left. Choix adapté ici : la valeur 0 couvre toute la surface du bloc de référence.  

### Ligne 58

```css
  z-index: 1;
```

Dans `.particles`, `z-index: 1` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 59

```css
  pointer-events: none;
```

Dans `.particles`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 60

```css
  overflow: hidden;
```

Dans `.particles`, `overflow: hidden` règle le débordement du contenu. Choix adapté ici : hidden découpe le décor aux limites du composant.  

### Ligne 61

```css
}
```

Ferme le bloc `.particles` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 62

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 63

```css
.particle {
```

Ouvre la règle ciblant `.particle` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 64

```css
  position: absolute;
```

Dans `.particle`, `position: absolute` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 65

```css
  width: var(--s);
```

Dans `.particle`, `width: var(--s)` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 66

```css
  height: var(--s);
```

Dans `.particle`, `height: var(--s)` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 67

```css
  border-radius: 50%;
```

Dans `.particle`, `border-radius: 50%` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : % : proportion du repère propre à la propriété.

### Ligne 68

```css
  background: radial-gradient( circle at 35% 35%, #ffe0d8, var(--red) 45%, rgba(255, 122, 69, 0.35) 100% );
```

Dans `.particle`, `background: radial-gradient( circle at 35% 35%, #ffe0d8, var(--red) 45%, rgba(255, 122, 69, 0.35) 100% )` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 69

```css
  box-shadow: 0 0 10px rgba(255, 60, 80, 0.75), 0 0 24px rgba(255, 60, 80, 0.28);
```

Dans `.particle`, `box-shadow: 0 0 10px rgba(255, 60, 80, 0.75), 0 0 24px rgba(255, 60, 80, 0.28)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 70

```css
  opacity: 0.8;
```

Dans `.particle`, `opacity: 0.8` règle l’opacité de tout le bloc et de ses descendants. Choix adapté ici : permet de faire apparaître progressivement un décor ; 0 masque visuellement, 1 rend opaque.  

### Ligne 71

```css
  translate: 0 0;
```

Dans `.particle`, `translate: 0 0` applique une translation indépendante de transform. Choix adapté ici : la dérive CSS peut ainsi coexister avec la répulsion calculée en JavaScript.  

### Ligne 72

```css
  animation: drift var(--d) ease-in-out var(--dl) infinite alternate;
```

Dans `.particle`, `animation: drift var(--d) ease-in-out var(--dl) infinite alternate` associe une animation nommée, sa durée et ses options. Choix adapté ici : automatise une variation répétée sans minuterie JavaScript.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. infinite répète sans fin ; alternate inverse le sens à chaque cycle si cette option est présente.

### Ligne 73

```css
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
```

Dans `.particle`, `transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  cubic-bezier() définit la courbe d’accélération à l’aide de deux points de contrôle. Unités : s : secondes.

### Ligne 74

```css
  will-change: transform, translate;
```

Dans `.particle`, `will-change: transform, translate` signale au navigateur des changements probables. Choix adapté ici : peut faciliter la préparation du rendu ; à limiter car ces optimisations peuvent consommer de la mémoire.  

### Ligne 75

```css
}
```

Ferme le bloc `.particle` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 76

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 77

```css
@keyframes drift {
```

Déclare les étapes de l’animation nommée `drift` ; animation peut ensuite la réutiliser, ce qui sépare mouvement et composant.

### Ligne 78

```css
  from {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 79

```css
    translate: 0 0;
```

Dans `from`, `translate: 0 0` applique une translation indépendante de transform. Choix adapté ici : la dérive CSS peut ainsi coexister avec la répulsion calculée en JavaScript.  

### Ligne 80

```css
  }
```

Ferme le bloc `from` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 81

```css
  to {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 82

```css
    translate: var(--dx) var(--dy);
```

Dans `to`, `translate: var(--dx) var(--dy)` applique une translation indépendante de transform. Choix adapté ici : la dérive CSS peut ainsi coexister avec la répulsion calculée en JavaScript.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 83

```css
  }
```

Ferme le bloc `to` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 84

```css
}
```

Ferme le bloc `@keyframes drift` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 85

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 86

```css
/* ---------- cursor glow ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 87

```css
.cursor-glow {
```

Ouvre la règle ciblant `.cursor-glow` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `cursor-glow` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 88

```css
  position: fixed;
```

Dans `.cursor-glow`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 89

```css
  top: 0;
```

Dans `.cursor-glow`, `top: 0` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  

### Ligne 90

```css
  left: 0;
```

Dans `.cursor-glow`, `left: 0` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  

### Ligne 91

```css
  width: 440px;
```

Dans `.cursor-glow`, `width: 440px` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : px : pixels CSS.

### Ligne 92

```css
  height: 440px;
```

Dans `.cursor-glow`, `height: 440px` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  Unités : px : pixels CSS.

### Ligne 93

```css
  margin: -220px 0 0 -220px;
```

Dans `.cursor-glow`, `margin: -220px 0 0 -220px` règle les marges extérieures. Choix adapté ici : sépare ou centre les blocs sans agrandir leur fond ; auto répartit la place disponible.  Unités : px : pixels CSS.

### Ligne 94

```css
  border-radius: 50%;
```

Dans `.cursor-glow`, `border-radius: 50%` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : % : proportion du repère propre à la propriété.

### Ligne 95

```css
  background: radial-gradient( circle, rgba(255, 60, 80, 0.13), rgba(255, 60, 80, 0.05) 45%, transparent 70% );
```

Dans `.cursor-glow`, `background: radial-gradient( circle, rgba(255, 60, 80, 0.13), rgba(255, 60, 80, 0.05) 45%, transparent 70% )` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 96

```css
  pointer-events: none;
```

Dans `.cursor-glow`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 97

```css
  z-index: 2;
```

Dans `.cursor-glow`, `z-index: 2` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 98

```css
  transform: translate3d(-999px, -999px, 0);
```

Dans `.cursor-glow`, `transform: translate3d(-999px, -999px, 0)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translate3d(x, y, z) déplace sur trois axes ; les coordonnées négatives éloignent ici le halo de la fenêtre. Unités : px : pixels CSS.

### Ligne 99

```css
  transition: transform 0.12s ease-out;
```

Dans `.cursor-glow`, `transition: transform 0.12s ease-out` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  Unités : s : secondes.

### Ligne 100

```css
}
```

Ferme le bloc `.cursor-glow` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 101

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 102

```css
/* ---------- header ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 103

```css
header {
```

Ouvre la règle ciblant `header` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 104

```css
  position: sticky;
```

Dans `header`, `position: sticky` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 105

```css
  top: 0;
```

Dans `header`, `top: 0` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  

### Ligne 106

```css
  z-index: 20;
```

Dans `header`, `z-index: 20` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 107

```css
  background: rgba(11, 6, 7, 0.78);
```

Dans `header`, `background: rgba(11, 6, 7, 0.78)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 108

```css
  backdrop-filter: blur(12px);
```

Dans `header`, `backdrop-filter: blur(12px)` filtre ce qui se trouve derrière le bloc. Choix adapté ici : blur crée l’aspect vitré de l’en-tête lorsque son fond est translucide.  blur() définit le rayon du flou en pixels. Unités : px : pixels CSS.

### Ligne 109

```css
  -webkit-backdrop-filter: blur(12px);
```

Dans `header`, `-webkit-backdrop-filter: blur(12px)` fournit la variante préfixée du filtre arrière. Choix adapté ici : complète la propriété standard pour les moteurs concernés.  blur() définit le rayon du flou en pixels. Unités : px : pixels CSS.

### Ligne 110

```css
  border-bottom: 1px solid var(--line);
```

Dans `header`, `border-bottom: 1px solid var(--line)` définit la bordure inférieure. Choix adapté ici : sépare l’en-tête ou la barre du terminal du contenu suivant.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 111

```css
}
```

Ferme le bloc `header` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 112

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 113

```css
.nav {
```

Ouvre la règle ciblant `.nav` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `nav` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 114

```css
  max-width: 1100px;
```

Dans `.nav`, `max-width: 1100px` limite la largeur maximale. Choix adapté ici : évite des blocs trop étirés sur grand écran tout en autorisant leur réduction.  Unités : px : pixels CSS.

### Ligne 115

```css
  margin: 0 auto;
```

Dans `.nav`, `margin: 0 auto` règle les marges extérieures. Choix adapté ici : sépare ou centre les blocs sans agrandir leur fond ; auto répartit la place disponible.  

### Ligne 116

```css
  padding: 14px 24px;
```

Dans `.nav`, `padding: 14px 24px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 117

```css
  display: flex;
```

Dans `.nav`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 118

```css
  align-items: center;
```

Dans `.nav`, `align-items: center` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 119

```css
  justify-content: space-between;
```

Dans `.nav`, `justify-content: space-between` répartit les éléments sur l’axe principal en Flexbox ou les pistes en Grid. Choix adapté ici : space-between sépare les extrémités et center rassemble les éléments au centre.  

### Ligne 120

```css
  gap: 16px;
```

Dans `.nav`, `gap: 16px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 121

```css
  flex-wrap: wrap;
```

Dans `.nav`, `flex-wrap: wrap` autorise ou interdit le retour à la ligne Flexbox. Choix adapté ici : wrap permet aux liens et boutons de tenir sur les petits écrans.  

### Ligne 122

```css
}
```

Ferme le bloc `.nav` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 123

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 124

```css
.logo {
```

Ouvre la règle ciblant `.logo` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `logo` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 125

```css
  color: var(--red);
```

Dans `.logo`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 126

```css
  text-decoration: none;
```

Dans `.logo`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 127

```css
  font-weight: 700;
```

Dans `.logo`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 128

```css
  font-size: 15px;
```

Dans `.logo`, `font-size: 15px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 129

```css
  letter-spacing: 0.04em;
```

Dans `.logo`, `letter-spacing: 0.04em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 130

```css
}
```

Ferme le bloc `.logo` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 131

```css
.logo span {
```

Ouvre la règle ciblant `.logo span` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `logo` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 132

```css
  color: var(--red-2);
```

Dans `.logo span`, `color: var(--red-2)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 133

```css
}
```

Ferme le bloc `.logo span` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 134

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 135

```css
.menu {
```

Ouvre la règle ciblant `.menu` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `menu` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 136

```css
  display: flex;
```

Dans `.menu`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 137

```css
  gap: 6px;
```

Dans `.menu`, `gap: 6px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 138

```css
  flex-wrap: wrap;
```

Dans `.menu`, `flex-wrap: wrap` autorise ou interdit le retour à la ligne Flexbox. Choix adapté ici : wrap permet aux liens et boutons de tenir sur les petits écrans.  

### Ligne 139

```css
}
```

Ferme le bloc `.menu` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 140

```css
.menu a {
```

Ouvre la règle ciblant `.menu a` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `menu` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 141

```css
  color: var(--muted);
```

Dans `.menu a`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 142

```css
  text-decoration: none;
```

Dans `.menu a`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 143

```css
  font-size: 13px;
```

Dans `.menu a`, `font-size: 13px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 144

```css
  padding: 8px 13px;
```

Dans `.menu a`, `padding: 8px 13px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 145

```css
  border-radius: 9px;
```

Dans `.menu a`, `border-radius: 9px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 146

```css
  transition: color 0.2s, background 0.2s;
```

Dans `.menu a`, `transition: color 0.2s, background 0.2s` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  Unités : s : secondes.

### Ligne 147

```css
}
```

Ferme le bloc `.menu a` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 148

```css
.menu a:hover {
```

Ouvre la règle ciblant `.menu a:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `menu` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 149

```css
  color: var(--red);
```

Dans `.menu a:hover`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 150

```css
  background: rgba(255, 60, 80, 0.09);
```

Dans `.menu a:hover`, `background: rgba(255, 60, 80, 0.09)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 151

```css
}
```

Ferme le bloc `.menu a:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 152

```css
.menu a.active {
```

Ouvre la règle ciblant `.menu a.active` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `menu`, `active` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 153

```css
  color: var(--red);
```

Dans `.menu a.active`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 154

```css
  background: rgba(255, 60, 80, 0.11);
```

Dans `.menu a.active`, `background: rgba(255, 60, 80, 0.11)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 155

```css
  box-shadow: inset 0 0 0 1px var(--line);
```

Dans `.menu a.active`, `box-shadow: inset 0 0 0 1px var(--line)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 156

```css
}
```

Ferme le bloc `.menu a.active` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 157

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 158

```css
/* ---------- layout ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 159

```css
main {
```

Ouvre la règle ciblant `main` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 160

```css
  position: relative;
```

Dans `main`, `position: relative` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 161

```css
  z-index: 10;
```

Dans `main`, `z-index: 10` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 162

```css
  max-width: 1100px;
```

Dans `main`, `max-width: 1100px` limite la largeur maximale. Choix adapté ici : évite des blocs trop étirés sur grand écran tout en autorisant leur réduction.  Unités : px : pixels CSS.

### Ligne 163

```css
  margin: 0 auto;
```

Dans `main`, `margin: 0 auto` règle les marges extérieures. Choix adapté ici : sépare ou centre les blocs sans agrandir leur fond ; auto répartit la place disponible.  

### Ligne 164

```css
  padding: 70px 24px 100px;
```

Dans `main`, `padding: 70px 24px 100px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 165

```css
}
```

Ferme le bloc `main` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 166

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 167

```css
/* ---------- page head ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 168

```css
.page-head {
```

Ouvre la règle ciblant `.page-head` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `page-head` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 169

```css
  max-width: 720px;
```

Dans `.page-head`, `max-width: 720px` limite la largeur maximale. Choix adapté ici : évite des blocs trop étirés sur grand écran tout en autorisant leur réduction.  Unités : px : pixels CSS.

### Ligne 170

```css
  margin-bottom: 56px;
```

Dans `.page-head`, `margin-bottom: 56px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 171

```css
}
```

Ferme le bloc `.page-head` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 172

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 173

```css
.tag {
```

Ouvre la règle ciblant `.tag` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `tag` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 174

```css
  color: var(--green);
```

Dans `.tag`, `color: var(--green)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 175

```css
  font-size: 13px;
```

Dans `.tag`, `font-size: 13px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 176

```css
  letter-spacing: 0.1em;
```

Dans `.tag`, `letter-spacing: 0.1em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 177

```css
  margin-bottom: 14px;
```

Dans `.tag`, `margin-bottom: 14px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 178

```css
}
```

Ferme le bloc `.tag` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 179

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 180

```css
h1 {
```

Ouvre la règle ciblant `h1` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 181

```css
  font-size: clamp(30px, 5vw, 46px);
```

Dans `h1`, `font-size: clamp(30px, 5vw, 46px)` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  clamp(minimum, valeur préférée, maximum) adapte la taille à la fenêtre tout en bornant le résultat. Unités : px : pixels CSS ; vw : centième de largeur de fenêtre.

### Ligne 182

```css
  line-height: 1.15;
```

Dans `h1`, `line-height: 1.15` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 183

```css
  font-weight: 700;
```

Dans `h1`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 184

```css
  letter-spacing: -0.02em;
```

Dans `h1`, `letter-spacing: -0.02em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 185

```css
}
```

Ferme le bloc `h1` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 186

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 187

```css
.hl {
```

Ouvre la règle ciblant `.hl` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `hl` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 188

```css
  color: var(--red);
```

Dans `.hl`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 189

```css
  text-shadow: 0 0 30px rgba(255, 60, 80, 0.5);
```

Dans `.hl`, `text-shadow: 0 0 30px rgba(255, 60, 80, 0.5)` ajoute une ombre aux caractères. Choix adapté ici : donne un halo au texte mis en évidence.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 190

```css
}
```

Ferme le bloc `.hl` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 191

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 192

```css
.lead {
```

Ouvre la règle ciblant `.lead` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `lead` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 193

```css
  color: var(--muted);
```

Dans `.lead`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 194

```css
  margin-top: 18px;
```

Dans `.lead`, `margin-top: 18px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 195

```css
  font-size: 15px;
```

Dans `.lead`, `font-size: 15px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 196

```css
  line-height: 1.8;
```

Dans `.lead`, `line-height: 1.8` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 197

```css
  max-width: 60ch;
```

Dans `.lead`, `max-width: 60ch` limite la largeur maximale. Choix adapté ici : évite des blocs trop étirés sur grand écran tout en autorisant leur réduction.  Unités : ch : largeur du caractère zéro de la police.

### Ligne 198

```css
}
```

Ferme le bloc `.lead` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 199

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 200

```css
/* ---------- contact grid ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 201

```css
.contact-grid {
```

Ouvre la règle ciblant `.contact-grid` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `contact-grid` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 202

```css
  display: grid;
```

Dans `.contact-grid`, `display: grid` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 203

```css
  grid-template-columns: 1fr 1.2fr;
```

Dans `.contact-grid`, `grid-template-columns: 1fr 1.2fr` définit les colonnes de la grille. Choix adapté ici : fr partage l’espace disponible ; repeat évite les répétitions ; minmax borne les tailles.  Unités : fr : part de l’espace disponible en Grid.

### Ligne 204

```css
  gap: 24px;
```

Dans `.contact-grid`, `gap: 24px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 205

```css
  align-items: start;
```

Dans `.contact-grid`, `align-items: start` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 206

```css
}
```

Ferme le bloc `.contact-grid` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 207

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 208

```css
/* ---------- info cards ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 209

```css
.info {
```

Ouvre la règle ciblant `.info` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `info` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 210

```css
  display: grid;
```

Dans `.info`, `display: grid` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 211

```css
  gap: 16px;
```

Dans `.info`, `gap: 16px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 212

```css
}
```

Ferme le bloc `.info` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 213

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 214

```css
.info-card {
```

Ouvre la règle ciblant `.info-card` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `info-card` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 215

```css
  background: var(--panel);
```

Dans `.info-card`, `background: var(--panel)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 216

```css
  border: 1px solid var(--line);
```

Dans `.info-card`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 217

```css
  border-radius: 16px;
```

Dans `.info-card`, `border-radius: 16px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 218

```css
  padding: 24px;
```

Dans `.info-card`, `padding: 24px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 219

```css
  display: flex;
```

Dans `.info-card`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 220

```css
  gap: 16px;
```

Dans `.info-card`, `gap: 16px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 221

```css
  align-items: flex-start;
```

Dans `.info-card`, `align-items: flex-start` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 222

```css
  transition: transform 0.3s, border-color 0.3s;
```

Dans `.info-card`, `transition: transform 0.3s, border-color 0.3s` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  Unités : s : secondes.

### Ligne 223

```css
}
```

Ferme le bloc `.info-card` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 224

```css
.info-card:hover {
```

Ouvre la règle ciblant `.info-card:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `info-card` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 225

```css
  transform: translateY(-4px);
```

Dans `.info-card:hover`, `transform: translateY(-4px)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translateY() déplace verticalement ; une valeur négative soulève le composant. Unités : px : pixels CSS.

### Ligne 226

```css
  border-color: rgba(255, 60, 80, 0.5);
```

Dans `.info-card:hover`, `border-color: rgba(255, 60, 80, 0.5)` change la couleur des bordures. Choix adapté ici : accentue un état interactif sans modifier les dimensions du composant.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 227

```css
}
```

Ferme le bloc `.info-card:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 228

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 229

```css
.ico {
```

Ouvre la règle ciblant `.ico` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `ico` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 230

```css
  flex: 0 0 44px;
```

Dans `.ico`, `flex: 0 0 44px` règle la croissance, la réduction et la taille de base d’un enfant flexible. Choix adapté ici : répartit la place disponible entre les éléments sans largeur rigide.  Unités : px : pixels CSS.

### Ligne 231

```css
  width: 44px;
```

Dans `.ico`, `width: 44px` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : px : pixels CSS.

### Ligne 232

```css
  height: 44px;
```

Dans `.ico`, `height: 44px` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  Unités : px : pixels CSS.

### Ligne 233

```css
  border-radius: 12px;
```

Dans `.ico`, `border-radius: 12px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 234

```css
  display: flex;
```

Dans `.ico`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 235

```css
  align-items: center;
```

Dans `.ico`, `align-items: center` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 236

```css
  justify-content: center;
```

Dans `.ico`, `justify-content: center` répartit les éléments sur l’axe principal en Flexbox ou les pistes en Grid. Choix adapté ici : space-between sépare les extrémités et center rassemble les éléments au centre.  

### Ligne 237

```css
  font-size: 15px;
```

Dans `.ico`, `font-size: 15px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 238

```css
  font-weight: 700;
```

Dans `.ico`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 239

```css
  color: var(--red);
```

Dans `.ico`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 240

```css
  background: rgba(255, 60, 80, 0.09);
```

Dans `.ico`, `background: rgba(255, 60, 80, 0.09)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 241

```css
  border: 1px solid var(--line);
```

Dans `.ico`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 242

```css
}
```

Ferme le bloc `.ico` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 243

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 244

```css
.info-card h2 {
```

Ouvre la règle ciblant `.info-card h2` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `info-card` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 245

```css
  font-size: 13px;
```

Dans `.info-card h2`, `font-size: 13px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 246

```css
  letter-spacing: 0.08em;
```

Dans `.info-card h2`, `letter-spacing: 0.08em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 247

```css
  color: var(--muted);
```

Dans `.info-card h2`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 248

```css
  margin-bottom: 8px;
```

Dans `.info-card h2`, `margin-bottom: 8px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 249

```css
  font-weight: 400;
```

Dans `.info-card h2`, `font-weight: 400` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 250

```css
}
```

Ferme le bloc `.info-card h2` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 251

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 252

```css
.info-card p,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. Les classes `info-card` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 253

```css
.info-card a {
```

Ouvre la règle ciblant `.info-card a` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `info-card` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 254

```css
  font-size: 14px;
```

Dans `.info-card a`, `font-size: 14px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 255

```css
  color: var(--text);
```

Dans `.info-card a`, `color: var(--text)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 256

```css
  text-decoration: none;
```

Dans `.info-card a`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 257

```css
  line-height: 1.6;
```

Dans `.info-card a`, `line-height: 1.6` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 258

```css
  word-break: break-word;
```

Dans `.info-card a`, `word-break: break-word` règle les coupures dans les mots. Choix adapté ici : break-word limite les débordements de longues chaînes ; overflow-wrap est une alternative à envisager.  

### Ligne 259

```css
}
```

Ferme le bloc `.info-card a` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 260

```css
.info-card a:hover {
```

Ouvre la règle ciblant `.info-card a:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `info-card` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 261

```css
  color: var(--red);
```

Dans `.info-card a:hover`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 262

```css
}
```

Ferme le bloc `.info-card a:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 263

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 264

```css
.info-card small {
```

Ouvre la règle ciblant `.info-card small` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `info-card` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 265

```css
  display: block;
```

Dans `.info-card small`, `display: block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 266

```css
  color: var(--muted);
```

Dans `.info-card small`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 267

```css
  font-size: 12px;
```

Dans `.info-card small`, `font-size: 12px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 268

```css
  margin-top: 6px;
```

Dans `.info-card small`, `margin-top: 6px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 269

```css
  line-height: 1.6;
```

Dans `.info-card small`, `line-height: 1.6` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 270

```css
}
```

Ferme le bloc `.info-card small` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 271

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 272

```css
/* ---------- form ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 273

```css
.form-wrap {
```

Ouvre la règle ciblant `.form-wrap` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `form-wrap` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 274

```css
  background: var(--panel);
```

Dans `.form-wrap`, `background: var(--panel)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 275

```css
  border: 1px solid var(--line);
```

Dans `.form-wrap`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 276

```css
  border-radius: 16px;
```

Dans `.form-wrap`, `border-radius: 16px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 277

```css
  padding: 30px 28px;
```

Dans `.form-wrap`, `padding: 30px 28px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 278

```css
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
```

Dans `.form-wrap`, `box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 279

```css
}
```

Ferme le bloc `.form-wrap` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 280

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 281

```css
.form-wrap h2 {
```

Ouvre la règle ciblant `.form-wrap h2` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `form-wrap` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 282

```css
  font-size: 16px;
```

Dans `.form-wrap h2`, `font-size: 16px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 283

```css
  margin-bottom: 6px;
```

Dans `.form-wrap h2`, `margin-bottom: 6px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 284

```css
}
```

Ferme le bloc `.form-wrap h2` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 285

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 286

```css
.form-wrap .hint {
```

Ouvre la règle ciblant `.form-wrap .hint` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `form-wrap`, `hint` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 287

```css
  color: var(--muted);
```

Dans `.form-wrap .hint`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 288

```css
  font-size: 12.5px;
```

Dans `.form-wrap .hint`, `font-size: 12.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 289

```css
  line-height: 1.7;
```

Dans `.form-wrap .hint`, `line-height: 1.7` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 290

```css
  margin-bottom: 24px;
```

Dans `.form-wrap .hint`, `margin-bottom: 24px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 291

```css
}
```

Ferme le bloc `.form-wrap .hint` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 292

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 293

```css
.field {
```

Ouvre la règle ciblant `.field` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 294

```css
  margin-bottom: 18px;
```

Dans `.field`, `margin-bottom: 18px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 295

```css
}
```

Ferme le bloc `.field` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 296

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 297

```css
.field label {
```

Ouvre la règle ciblant `.field label` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 298

```css
  display: block;
```

Dans `.field label`, `display: block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 299

```css
  font-size: 12px;
```

Dans `.field label`, `font-size: 12px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 300

```css
  letter-spacing: 0.06em;
```

Dans `.field label`, `letter-spacing: 0.06em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 301

```css
  color: var(--muted);
```

Dans `.field label`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 302

```css
  margin-bottom: 8px;
```

Dans `.field label`, `margin-bottom: 8px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 303

```css
}
```

Ferme le bloc `.field label` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 304

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 305

```css
.field input,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 306

```css
.field textarea {
```

Ouvre la règle ciblant `.field textarea` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 307

```css
  width: 100%;
```

Dans `.field textarea`, `width: 100%` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : % : proportion du repère propre à la propriété.

### Ligne 308

```css
  font-family: inherit;
```

Dans `.field textarea`, `font-family: inherit` choisit une liste de polices par ordre de préférence. Choix adapté ici : les alternatives locales conservent une police lisible même si la première manque.  

### Ligne 309

```css
  font-size: 13.5px;
```

Dans `.field textarea`, `font-size: 13.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 310

```css
  color: var(--text);
```

Dans `.field textarea`, `color: var(--text)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 311

```css
  background: rgba(0, 0, 0, 0.35);
```

Dans `.field textarea`, `background: rgba(0, 0, 0, 0.35)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 312

```css
  border: 1px solid var(--line);
```

Dans `.field textarea`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 313

```css
  border-radius: 10px;
```

Dans `.field textarea`, `border-radius: 10px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 314

```css
  padding: 13px 14px;
```

Dans `.field textarea`, `padding: 13px 14px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 315

```css
  outline: none;
```

Dans `.field textarea`, `outline: none` règle le contour extérieur indépendant de la bordure. Choix adapté ici : none supprime le contour natif ; le style :focus doit conserver un repère visible au clavier.  

### Ligne 316

```css
  transition: border-color 0.2s, box-shadow 0.2s;
```

Dans `.field textarea`, `transition: border-color 0.2s, box-shadow 0.2s` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  Unités : s : secondes.

### Ligne 317

```css
  resize: vertical;
```

Dans `.field textarea`, `resize: vertical` contrôle le redimensionnement utilisateur. Choix adapté ici : vertical laisse agrandir la zone de message sans casser les colonnes.  

### Ligne 318

```css
}
```

Ferme le bloc `.field textarea` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 319

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 320

```css
.field input::placeholder,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 321

```css
.field textarea::placeholder {
```

Ouvre la règle ciblant `.field textarea::placeholder` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 322

```css
  color: rgba(143, 125, 128, 0.6);
```

Dans `.field textarea::placeholder`, `color: rgba(143, 125, 128, 0.6)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 323

```css
}
```

Ferme le bloc `.field textarea::placeholder` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 324

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 325

```css
.field input:focus,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. :focus s’active lorsque le champ reçoit le focus. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 326

```css
.field textarea:focus {
```

Ouvre la règle ciblant `.field textarea:focus` ; les déclarations du bloc s’appliquent aux éléments correspondants. :focus s’active lorsque le champ reçoit le focus. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 327

```css
  border-color: rgba(255, 60, 80, 0.6);
```

Dans `.field textarea:focus`, `border-color: rgba(255, 60, 80, 0.6)` change la couleur des bordures. Choix adapté ici : accentue un état interactif sans modifier les dimensions du composant.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 328

```css
  box-shadow: 0 0 0 3px rgba(255, 60, 80, 0.12);
```

Dans `.field textarea:focus`, `box-shadow: 0 0 0 3px rgba(255, 60, 80, 0.12)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 329

```css
}
```

Ferme le bloc `.field textarea:focus` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 330

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 331

```css
.field textarea {
```

Ouvre la règle ciblant `.field textarea` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `field` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 332

```css
  min-height: 140px;
```

Dans `.field textarea`, `min-height: 140px` impose une hauteur minimale. Choix adapté ici : laisse le bloc grandir si son contenu exige davantage de place.  Unités : px : pixels CSS.

### Ligne 333

```css
}
```

Ferme le bloc `.field textarea` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 334

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 335

```css
.field.error input,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. Les classes `field`, `error` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 336

```css
.field.error textarea {
```

Ouvre la règle ciblant `.field.error textarea` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `field`, `error` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 337

```css
  border-color: rgba(255, 60, 80, 0.85);
```

Dans `.field.error textarea`, `border-color: rgba(255, 60, 80, 0.85)` change la couleur des bordures. Choix adapté ici : accentue un état interactif sans modifier les dimensions du composant.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 338

```css
}
```

Ferme le bloc `.field.error textarea` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 339

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 340

```css
.err-msg {
```

Ouvre la règle ciblant `.err-msg` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `err-msg` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 341

```css
  display: none;
```

Dans `.err-msg`, `display: none` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 342

```css
  color: var(--red);
```

Dans `.err-msg`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 343

```css
  font-size: 11.5px;
```

Dans `.err-msg`, `font-size: 11.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 344

```css
  margin-top: 7px;
```

Dans `.err-msg`, `margin-top: 7px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 345

```css
  letter-spacing: 0.04em;
```

Dans `.err-msg`, `letter-spacing: 0.04em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 346

```css
}
```

Ferme le bloc `.err-msg` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 347

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 348

```css
.field.error .err-msg {
```

Ouvre la règle ciblant `.field.error .err-msg` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `field`, `error`, `err-msg` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 349

```css
  display: block;
```

Dans `.field.error .err-msg`, `display: block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 350

```css
}
```

Ferme le bloc `.field.error .err-msg` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 351

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 352

```css
.btn {
```

Ouvre la règle ciblant `.btn` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `btn` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 353

```css
  display: inline-block;
```

Dans `.btn`, `display: inline-block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 354

```css
  width: 100%;
```

Dans `.btn`, `width: 100%` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : % : proportion du repère propre à la propriété.

### Ligne 355

```css
  padding: 14px 22px;
```

Dans `.btn`, `padding: 14px 22px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 356

```css
  border-radius: 10px;
```

Dans `.btn`, `border-radius: 10px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 357

```css
  font-size: 14px;
```

Dans `.btn`, `font-size: 14px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 358

```css
  font-family: inherit;
```

Dans `.btn`, `font-family: inherit` choisit une liste de polices par ordre de préférence. Choix adapté ici : les alternatives locales conservent une police lisible même si la première manque.  

### Ligne 359

```css
  text-decoration: none;
```

Dans `.btn`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 360

```css
  cursor: pointer;
```

Dans `.btn`, `cursor: pointer` choisit la forme du pointeur. Choix adapté ici : pointer signale une action possible sur les boutons.  

### Ligne 361

```css
  border: 1px solid transparent;
```

Dans `.btn`, `border: 1px solid transparent` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  Unités : px : pixels CSS.

### Ligne 362

```css
  transition: transform 0.25s, box-shadow 0.25s, color 0.25s, border-color 0.25s;
```

Dans `.btn`, `transition: transform 0.25s, box-shadow 0.25s, color 0.25s, border-color 0.25s` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  Unités : s : secondes.

### Ligne 363

```css
}
```

Ferme le bloc `.btn` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 364

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 365

```css
.btn.primary {
```

Ouvre la règle ciblant `.btn.primary` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `btn`, `primary` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 366

```css
  background: linear-gradient(135deg, var(--red), var(--red-2));
```

Dans `.btn.primary`, `background: linear-gradient(135deg, var(--red), var(--red-2))` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. linear-gradient() interpole les couleurs sur une direction ; deg exprime l’angle.

### Ligne 367

```css
  color: #1a0308;
```

Dans `.btn.primary`, `color: #1a0308` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  

### Ligne 368

```css
  font-weight: 700;
```

Dans `.btn.primary`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 369

```css
  box-shadow: 0 8px 30px rgba(255, 60, 80, 0.3);
```

Dans `.btn.primary`, `box-shadow: 0 8px 30px rgba(255, 60, 80, 0.3)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 370

```css
}
```

Ferme le bloc `.btn.primary` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 371

```css
.btn.primary:hover {
```

Ouvre la règle ciblant `.btn.primary:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `btn`, `primary` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 372

```css
  transform: translateY(-2px);
```

Dans `.btn.primary:hover`, `transform: translateY(-2px)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translateY() déplace verticalement ; une valeur négative soulève le composant. Unités : px : pixels CSS.

### Ligne 373

```css
  box-shadow: 0 12px 36px rgba(255, 60, 80, 0.45);
```

Dans `.btn.primary:hover`, `box-shadow: 0 12px 36px rgba(255, 60, 80, 0.45)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 374

```css
}
```

Ferme le bloc `.btn.primary:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 375

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 376

```css
/* ---------- success message ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 377

```css
.success {
```

Ouvre la règle ciblant `.success` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `success` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 378

```css
  display: none;
```

Dans `.success`, `display: none` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 379

```css
  margin-top: 18px;
```

Dans `.success`, `margin-top: 18px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 380

```css
  padding: 14px 16px;
```

Dans `.success`, `padding: 14px 16px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 381

```css
  border-radius: 10px;
```

Dans `.success`, `border-radius: 10px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 382

```css
  border: 1px solid rgba(126, 231, 135, 0.35);
```

Dans `.success`, `border: 1px solid rgba(126, 231, 135, 0.35)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 383

```css
  background: rgba(126, 231, 135, 0.07);
```

Dans `.success`, `background: rgba(126, 231, 135, 0.07)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 384

```css
  color: var(--green);
```

Dans `.success`, `color: var(--green)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 385

```css
  font-size: 12.5px;
```

Dans `.success`, `font-size: 12.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 386

```css
  line-height: 1.7;
```

Dans `.success`, `line-height: 1.7` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 387

```css
  letter-spacing: 0.03em;
```

Dans `.success`, `letter-spacing: 0.03em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 388

```css
}
```

Ferme le bloc `.success` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 389

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 390

```css
.success.show {
```

Ouvre la règle ciblant `.success.show` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `success`, `show` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 391

```css
  display: block;
```

Dans `.success.show`, `display: block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 392

```css
}
```

Ferme le bloc `.success.show` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 393

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 394

```css
/* ---------- availability strip ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 395

```css
.avail {
```

Ouvre la règle ciblant `.avail` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `avail` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 396

```css
  margin-top: 24px;
```

Dans `.avail`, `margin-top: 24px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 397

```css
  background: var(--panel);
```

Dans `.avail`, `background: var(--panel)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 398

```css
  border: 1px solid var(--line);
```

Dans `.avail`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 399

```css
  border-radius: 16px;
```

Dans `.avail`, `border-radius: 16px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 400

```css
  padding: 22px 24px;
```

Dans `.avail`, `padding: 22px 24px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 401

```css
  display: flex;
```

Dans `.avail`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 402

```css
  align-items: center;
```

Dans `.avail`, `align-items: center` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 403

```css
  gap: 14px;
```

Dans `.avail`, `gap: 14px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 404

```css
}
```

Ferme le bloc `.avail` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 405

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 406

```css
.pulse {
```

Ouvre la règle ciblant `.pulse` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `pulse` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 407

```css
  width: 10px;
```

Dans `.pulse`, `width: 10px` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : px : pixels CSS.

### Ligne 408

```css
  height: 10px;
```

Dans `.pulse`, `height: 10px` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  Unités : px : pixels CSS.

### Ligne 409

```css
  border-radius: 50%;
```

Dans `.pulse`, `border-radius: 50%` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : % : proportion du repère propre à la propriété.

### Ligne 410

```css
  background: var(--green);
```

Dans `.pulse`, `background: var(--green)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 411

```css
  box-shadow: 0 0 0 0 rgba(126, 231, 135, 0.6);
```

Dans `.pulse`, `box-shadow: 0 0 0 0 rgba(126, 231, 135, 0.6)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 412

```css
  animation: pulse 2s ease-out infinite;
```

Dans `.pulse`, `animation: pulse 2s ease-out infinite` associe une animation nommée, sa durée et ses options. Choix adapté ici : automatise une variation répétée sans minuterie JavaScript.  infinite répète sans fin ; alternate inverse le sens à chaque cycle si cette option est présente. Unités : s : secondes.

### Ligne 413

```css
  flex: 0 0 10px;
```

Dans `.pulse`, `flex: 0 0 10px` règle la croissance, la réduction et la taille de base d’un enfant flexible. Choix adapté ici : répartit la place disponible entre les éléments sans largeur rigide.  Unités : px : pixels CSS.

### Ligne 414

```css
}
```

Ferme le bloc `.pulse` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 415

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 416

```css
@keyframes pulse {
```

Déclare les étapes de l’animation nommée `pulse` ; animation peut ensuite la réutiliser, ce qui sépare mouvement et composant.

### Ligne 417

```css
  0% {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 418

```css
    box-shadow: 0 0 0 0 rgba(126, 231, 135, 0.6);
```

Dans `0%`, `box-shadow: 0 0 0 0 rgba(126, 231, 135, 0.6)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 419

```css
  }
```

Ferme le bloc `0%` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 420

```css
  70% {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 421

```css
    box-shadow: 0 0 0 12px rgba(126, 231, 135, 0);
```

Dans `70%`, `box-shadow: 0 0 0 12px rgba(126, 231, 135, 0)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 422

```css
  }
```

Ferme le bloc `70%` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 423

```css
  100% {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 424

```css
    box-shadow: 0 0 0 0 rgba(126, 231, 135, 0);
```

Dans `100%`, `box-shadow: 0 0 0 0 rgba(126, 231, 135, 0)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 425

```css
  }
```

Ferme le bloc `100%` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 426

```css
}
```

Ferme le bloc `@keyframes pulse` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 427

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 428

```css
.avail p {
```

Ouvre la règle ciblant `.avail p` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `avail` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 429

```css
  color: var(--muted);
```

Dans `.avail p`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 430

```css
  font-size: 12.5px;
```

Dans `.avail p`, `font-size: 12.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 431

```css
  line-height: 1.6;
```

Dans `.avail p`, `line-height: 1.6` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 432

```css
}
```

Ferme le bloc `.avail p` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 433

```css
.avail b {
```

Ouvre la règle ciblant `.avail b` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `avail` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 434

```css
  color: var(--text);
```

Dans `.avail b`, `color: var(--text)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 435

```css
}
```

Ferme le bloc `.avail b` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 436

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 437

```css
/* ---------- footer ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 438

```css
footer {
```

Ouvre la règle ciblant `footer` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 439

```css
  position: relative;
```

Dans `footer`, `position: relative` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 440

```css
  z-index: 10;
```

Dans `footer`, `z-index: 10` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 441

```css
  border-top: 1px solid var(--line);
```

Dans `footer`, `border-top: 1px solid var(--line)` définit la bordure supérieure. Choix adapté ici : sépare visuellement le pied de page du contenu.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 442

```css
  padding: 26px 24px;
```

Dans `footer`, `padding: 26px 24px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 443

```css
  text-align: center;
```

Dans `footer`, `text-align: center` aligne le contenu en ligne dans son bloc. Choix adapté ici : centre les textes sans déplacer le bloc lui-même.  

### Ligne 444

```css
  color: var(--muted);
```

Dans `footer`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 445

```css
  font-size: 12.5px;
```

Dans `footer`, `font-size: 12.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 446

```css
}
```

Ferme le bloc `footer` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 447

```css
footer a {
```

Ouvre la règle ciblant `footer a` ; les déclarations du bloc s’appliquent aux éléments correspondants. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 448

```css
  color: var(--red);
```

Dans `footer a`, `color: var(--red)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 449

```css
  text-decoration: none;
```

Dans `footer a`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 450

```css
}
```

Ferme le bloc `footer a` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 451

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 452

```css
@media (max-width: 860px) {
```

Ouvre une condition responsive : ces règles ne s’appliquent que si la largeur de fenêtre respecte le max-width indiqué. Cela adapte la disposition aux écrans étroits. Unités : px : pixels CSS.

### Ligne 453

```css
  .page-head {
```

Ouvre la règle ciblant `.page-head` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `page-head` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 454

```css
    margin-bottom: 40px;
```

Dans `.page-head`, `margin-bottom: 40px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 455

```css
  }
```

Ferme le bloc `.page-head` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 456

```css
  .contact-grid {
```

Ouvre la règle ciblant `.contact-grid` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `contact-grid` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 457

```css
    grid-template-columns: 1fr;
```

Dans `.contact-grid`, `grid-template-columns: 1fr` définit les colonnes de la grille. Choix adapté ici : fr partage l’espace disponible ; repeat évite les répétitions ; minmax borne les tailles.  Unités : fr : part de l’espace disponible en Grid.

### Ligne 458

```css
  }
```

Ferme le bloc `.contact-grid` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 459

```css
}
```

Ferme le bloc `@media (max-width: 860px)` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 460

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 461

```css
/* Positions et paramètres individuels des particules, extraits du HTML. */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 462

```css
.particle.particle-position-1 {
```

Ouvre la règle ciblant `.particle.particle-position-1` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-1` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 463

```css
  left: 6%;
```

Dans `.particle.particle-position-1`, `left: 6%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 464

```css
  top: 14%;
```

Dans `.particle.particle-position-1`, `top: 14%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 465

```css
  --s: 5px;
```

Définit `--s` à `5px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 466

```css
  --d: 14s;
```

Définit `--d` à `14s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 467

```css
  --dl: -1s;
```

Définit `--dl` à `-1s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 468

```css
  --dx: 36px;
```

Définit `--dx` à `36px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 469

```css
  --dy: -52px;
```

Définit `--dy` à `-52px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 470

```css
}
```

Ferme le bloc `.particle.particle-position-1` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 471

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 472

```css
.particle.particle-position-2 {
```

Ouvre la règle ciblant `.particle.particle-position-2` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-2` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 473

```css
  left: 18%;
```

Dans `.particle.particle-position-2`, `left: 18%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 474

```css
  top: 72%;
```

Dans `.particle.particle-position-2`, `top: 72%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 475

```css
  --s: 3px;
```

Définit `--s` à `3px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 476

```css
  --d: 18s;
```

Définit `--d` à `18s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 477

```css
  --dl: -5s;
```

Définit `--dl` à `-5s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 478

```css
  --dx: -40px;
```

Définit `--dx` à `-40px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 479

```css
  --dy: -30px;
```

Définit `--dy` à `-30px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 480

```css
}
```

Ferme le bloc `.particle.particle-position-2` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 481

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 482

```css
.particle.particle-position-3 {
```

Ouvre la règle ciblant `.particle.particle-position-3` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-3` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 483

```css
  left: 27%;
```

Dans `.particle.particle-position-3`, `left: 27%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 484

```css
  top: 38%;
```

Dans `.particle.particle-position-3`, `top: 38%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 485

```css
  --s: 6px;
```

Définit `--s` à `6px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 486

```css
  --d: 16s;
```

Définit `--d` à `16s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 487

```css
  --dl: -8s;
```

Définit `--dl` à `-8s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 488

```css
  --dx: 28px;
```

Définit `--dx` à `28px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 489

```css
  --dy: 44px;
```

Définit `--dy` à `44px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 490

```css
}
```

Ferme le bloc `.particle.particle-position-3` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 491

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 492

```css
.particle.particle-position-4 {
```

Ouvre la règle ciblant `.particle.particle-position-4` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-4` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 493

```css
  left: 35%;
```

Dans `.particle.particle-position-4`, `left: 35%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 494

```css
  top: 86%;
```

Dans `.particle.particle-position-4`, `top: 86%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 495

```css
  --s: 4px;
```

Définit `--s` à `4px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 496

```css
  --d: 20s;
```

Définit `--d` à `20s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 497

```css
  --dl: -3s;
```

Définit `--dl` à `-3s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 498

```css
  --dx: -34px;
```

Définit `--dx` à `-34px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 499

```css
  --dy: -56px;
```

Définit `--dy` à `-56px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 500

```css
}
```

Ferme le bloc `.particle.particle-position-4` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 501

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 502

```css
.particle.particle-position-5 {
```

Ouvre la règle ciblant `.particle.particle-position-5` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-5` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 503

```css
  left: 44%;
```

Dans `.particle.particle-position-5`, `left: 44%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 504

```css
  top: 20%;
```

Dans `.particle.particle-position-5`, `top: 20%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 505

```css
  --s: 3px;
```

Définit `--s` à `3px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 506

```css
  --d: 15s;
```

Définit `--d` à `15s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 507

```css
  --dl: -6s;
```

Définit `--dl` à `-6s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 508

```css
  --dx: 46px;
```

Définit `--dx` à `46px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 509

```css
  --dy: 32px;
```

Définit `--dy` à `32px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 510

```css
}
```

Ferme le bloc `.particle.particle-position-5` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 511

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 512

```css
.particle.particle-position-6 {
```

Ouvre la règle ciblant `.particle.particle-position-6` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-6` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 513

```css
  left: 52%;
```

Dans `.particle.particle-position-6`, `left: 52%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 514

```css
  top: 62%;
```

Dans `.particle.particle-position-6`, `top: 62%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 515

```css
  --s: 7px;
```

Définit `--s` à `7px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 516

```css
  --d: 22s;
```

Définit `--d` à `22s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 517

```css
  --dl: -10s;
```

Définit `--dl` à `-10s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 518

```css
  --dx: -52px;
```

Définit `--dx` à `-52px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 519

```css
  --dy: -38px;
```

Définit `--dy` à `-38px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 520

```css
}
```

Ferme le bloc `.particle.particle-position-6` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 521

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 522

```css
.particle.particle-position-7 {
```

Ouvre la règle ciblant `.particle.particle-position-7` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-7` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 523

```css
  left: 61%;
```

Dans `.particle.particle-position-7`, `left: 61%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 524

```css
  top: 12%;
```

Dans `.particle.particle-position-7`, `top: 12%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 525

```css
  --s: 4px;
```

Définit `--s` à `4px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 526

```css
  --d: 17s;
```

Définit `--d` à `17s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 527

```css
  --dl: -2s;
```

Définit `--dl` à `-2s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 528

```css
  --dx: 30px;
```

Définit `--dx` à `30px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 529

```css
  --dy: 58px;
```

Définit `--dy` à `58px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 530

```css
}
```

Ferme le bloc `.particle.particle-position-7` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 531

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 532

```css
.particle.particle-position-8 {
```

Ouvre la règle ciblant `.particle.particle-position-8` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-8` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 533

```css
  left: 68%;
```

Dans `.particle.particle-position-8`, `left: 68%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 534

```css
  top: 78%;
```

Dans `.particle.particle-position-8`, `top: 78%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 535

```css
  --s: 5px;
```

Définit `--s` à `5px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 536

```css
  --d: 19s;
```

Définit `--d` à `19s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 537

```css
  --dl: -7s;
```

Définit `--dl` à `-7s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 538

```css
  --dx: -44px;
```

Définit `--dx` à `-44px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 539

```css
  --dy: 26px;
```

Définit `--dy` à `26px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 540

```css
}
```

Ferme le bloc `.particle.particle-position-8` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 541

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 542

```css
.particle.particle-position-9 {
```

Ouvre la règle ciblant `.particle.particle-position-9` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-9` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 543

```css
  left: 76%;
```

Dans `.particle.particle-position-9`, `left: 76%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 544

```css
  top: 42%;
```

Dans `.particle.particle-position-9`, `top: 42%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 545

```css
  --s: 3px;
```

Définit `--s` à `3px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 546

```css
  --d: 14s;
```

Définit `--d` à `14s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 547

```css
  --dl: -4s;
```

Définit `--dl` à `-4s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 548

```css
  --dx: 38px;
```

Définit `--dx` à `38px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 549

```css
  --dy: -48px;
```

Définit `--dy` à `-48px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 550

```css
}
```

Ferme le bloc `.particle.particle-position-9` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 551

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 552

```css
.particle.particle-position-10 {
```

Ouvre la règle ciblant `.particle.particle-position-10` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-10` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 553

```css
  left: 84%;
```

Dans `.particle.particle-position-10`, `left: 84%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 554

```css
  top: 24%;
```

Dans `.particle.particle-position-10`, `top: 24%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 555

```css
  --s: 6px;
```

Définit `--s` à `6px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 556

```css
  --d: 21s;
```

Définit `--d` à `21s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 557

```css
  --dl: -9s;
```

Définit `--dl` à `-9s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 558

```css
  --dx: -30px;
```

Définit `--dx` à `-30px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 559

```css
  --dy: 50px;
```

Définit `--dy` à `50px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 560

```css
}
```

Ferme le bloc `.particle.particle-position-10` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 561

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 562

```css
.particle.particle-position-11 {
```

Ouvre la règle ciblant `.particle.particle-position-11` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-11` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 563

```css
  left: 91%;
```

Dans `.particle.particle-position-11`, `left: 91%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 564

```css
  top: 68%;
```

Dans `.particle.particle-position-11`, `top: 68%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 565

```css
  --s: 4px;
```

Définit `--s` à `4px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 566

```css
  --d: 16s;
```

Définit `--d` à `16s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 567

```css
  --dl: -5s;
```

Définit `--dl` à `-5s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 568

```css
  --dx: 42px;
```

Définit `--dx` à `42px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 569

```css
  --dy: -34px;
```

Définit `--dy` à `-34px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 570

```css
}
```

Ferme le bloc `.particle.particle-position-11` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 571

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 572

```css
.particle.particle-position-12 {
```

Ouvre la règle ciblant `.particle.particle-position-12` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-12` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 573

```css
  left: 12%;
```

Dans `.particle.particle-position-12`, `left: 12%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 574

```css
  top: 46%;
```

Dans `.particle.particle-position-12`, `top: 46%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 575

```css
  --s: 3px;
```

Définit `--s` à `3px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 576

```css
  --d: 18s;
```

Définit `--d` à `18s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 577

```css
  --dl: -11s;
```

Définit `--dl` à `-11s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 578

```css
  --dx: -36px;
```

Définit `--dx` à `-36px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 579

```css
  --dy: 40px;
```

Définit `--dy` à `40px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 580

```css
}
```

Ferme le bloc `.particle.particle-position-12` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 581

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 582

```css
.particle.particle-position-13 {
```

Ouvre la règle ciblant `.particle.particle-position-13` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-13` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 583

```css
  left: 39%;
```

Dans `.particle.particle-position-13`, `left: 39%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 584

```css
  top: 54%;
```

Dans `.particle.particle-position-13`, `top: 54%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 585

```css
  --s: 5px;
```

Définit `--s` à `5px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 586

```css
  --d: 15s;
```

Définit `--d` à `15s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 587

```css
  --dl: -6s;
```

Définit `--dl` à `-6s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 588

```css
  --dx: 48px;
```

Définit `--dx` à `48px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 589

```css
  --dy: -28px;
```

Définit `--dy` à `-28px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 590

```css
}
```

Ferme le bloc `.particle.particle-position-13` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 591

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 592

```css
.particle.particle-position-14 {
```

Ouvre la règle ciblant `.particle.particle-position-14` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-14` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 593

```css
  left: 58%;
```

Dans `.particle.particle-position-14`, `left: 58%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 594

```css
  top: 92%;
```

Dans `.particle.particle-position-14`, `top: 92%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 595

```css
  --s: 4px;
```

Définit `--s` à `4px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 596

```css
  --d: 20s;
```

Définit `--d` à `20s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 597

```css
  --dl: -3s;
```

Définit `--dl` à `-3s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 598

```css
  --dx: -32px;
```

Définit `--dx` à `-32px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 599

```css
  --dy: -52px;
```

Définit `--dy` à `-52px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 600

```css
}
```

Ferme le bloc `.particle.particle-position-14` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 601

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 602

```css
.particle.particle-position-15 {
```

Ouvre la règle ciblant `.particle.particle-position-15` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-15` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 603

```css
  left: 72%;
```

Dans `.particle.particle-position-15`, `left: 72%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 604

```css
  top: 6%;
```

Dans `.particle.particle-position-15`, `top: 6%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 605

```css
  --s: 3px;
```

Définit `--s` à `3px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 606

```css
  --d: 17s;
```

Définit `--d` à `17s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 607

```css
  --dl: -8s;
```

Définit `--dl` à `-8s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 608

```css
  --dx: 26px;
```

Définit `--dx` à `26px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 609

```css
  --dy: 44px;
```

Définit `--dy` à `44px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 610

```css
}
```

Ferme le bloc `.particle.particle-position-15` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 611

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 612

```css
.particle.particle-position-16 {
```

Ouvre la règle ciblant `.particle.particle-position-16` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle`, `particle-position-16` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 613

```css
  left: 95%;
```

Dans `.particle.particle-position-16`, `left: 95%` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  Unités : % : proportion du repère propre à la propriété.

### Ligne 614

```css
  top: 48%;
```

Dans `.particle.particle-position-16`, `top: 48%` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  Unités : % : proportion du repère propre à la propriété.

### Ligne 615

```css
  --s: 5px;
```

Définit `--s` à `5px` : diamètre de la particule. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 616

```css
  --d: 19s;
```

Définit `--d` à `19s` : durée de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 617

```css
  --dl: -2s;
```

Définit `--dl` à `-2s` : décalage temporel de l’animation ; une valeur négative démarre à un stade déjà avancé. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : s : secondes.

### Ligne 618

```css
  --dx: -40px;
```

Définit `--dx` à `-40px` : déplacement horizontal de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 619

```css
  --dy: 36px;
```

Définit `--dy` à `36px` : déplacement vertical de dérive. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). Unités : px : pixels CSS.

### Ligne 620

```css
}
```

Ferme le bloc `.particle.particle-position-16` ; les déclarations suivantes ne lui appartiennent plus.
