# Explication de `style-original.css` — page index

Fichier étudié : [style-original.css](../css/style-original.css). Nombre de lignes : **486**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

**Ancienne variante conservée :** ce fichier était présent à la racine mais n’était lié à aucune page. Sa palette cyan/bleu diffère du thème rouge actif. Il est conservé pour référence et n’est pas chargé par le site.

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
  --bg: #06080d;
```

Définit `--bg` à `#06080d` : fond général. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 11

```css
  --panel: rgba(13, 17, 23, 0.72);
```

Définit `--panel` à `rgba(13, 17, 23, 0.72)` : fond translucide des panneaux. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 12

```css
  --line: rgba(56, 240, 216, 0.18);
```

Définit `--line` à `rgba(56, 240, 216, 0.18)` : bordures discrètes. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 13

```css
  --cyan: #38f0d8;
```

Définit `--cyan` à `#38f0d8` : accent cyan de l’ancienne palette. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 14

```css
  --blue: #4f9dff;
```

Définit `--blue` à `#4f9dff` : accent bleu de l’ancienne palette. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 15

```css
  --green: #7ee787;
```

Définit `--green` à `#7ee787` : indications vertes. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 16

```css
  --text: #c9d1d9;
```

Définit `--text` à `#c9d1d9` : texte principal. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

### Ligne 17

```css
  --muted: #7d8590;
```

Définit `--muted` à `#7d8590` : texte secondaire. Une variable CSS sépare ce paramètre des règles qui l’utilisent et permet sa réutilisation avec var(). 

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
  font-family:
```

Dans `body`, `font-family: ` choisit une liste de polices par ordre de préférence. Choix adapté ici : les alternatives locales conservent une police lisible même si la première manque.  

### Ligne 26

```css
    ui-monospace, SFMono-Regular, Menlo, Consolas, "Courier New", monospace;
```

Poursuit la valeur de `font-family` commencée plus haut : `ui-monospace, SFMono-Regular, Menlo, Consolas, "Courier New", monospace;`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. 

### Ligne 27

```css
  background: var(--bg);
```

Dans `body`, `background: var(--bg)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 28

```css
  color: var(--text);
```

Dans `body`, `color: var(--text)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 29

```css
  min-height: 100vh;
```

Dans `body`, `min-height: 100vh` impose une hauteur minimale. Choix adapté ici : laisse le bloc grandir si son contenu exige davantage de place.  Unités : vh : centième de hauteur de fenêtre.

### Ligne 30

```css
  overflow-x: hidden;
```

Dans `body`, `overflow-x: hidden` règle le débordement horizontal. Choix adapté ici : hidden masque les débordements décoratifs ; attention à ne pas cacher du contenu utile.  

### Ligne 31

```css
}
```

Ferme le bloc `body` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 32

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 33

```css
/* ---------- animated grid backdrop ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 34

```css
body::before {
```

Ouvre la règle ciblant `body::before` ; les déclarations du bloc s’appliquent aux éléments correspondants. ::before crée un pseudo-élément avant le contenu.

### Ligne 35

```css
  content: "";
```

Dans `body::before`, `content: ""` fournit le contenu d’un pseudo-élément. Choix adapté ici : une chaîne vide crée une surface décorative sans texte ni élément HTML supplémentaire.  

### Ligne 36

```css
  position: fixed;
```

Dans `body::before`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 37

```css
  inset: 0;
```

Dans `body::before`, `inset: 0` règle ensemble top, right, bottom et left. Choix adapté ici : la valeur 0 couvre toute la surface du bloc de référence.  

### Ligne 38

```css
  background-image:
```

Dans `body::before`, `background-image: ` définit les images ou dégradés du fond. Choix adapté ici : dessine ici un décor CSS adaptable à la taille de la fenêtre.  

### Ligne 39

```css
    linear-gradient(rgba(56, 240, 216, 0.055) 1px, transparent 1px),
```

Poursuit la valeur de `background-image` commencée plus haut : `linear-gradient(rgba(56, 240, 216, 0.055) 1px, transparent 1px),`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. linear-gradient() interpole les couleurs sur une direction ; deg exprime l’angle. Unités : px : pixels CSS.

### Ligne 40

```css
    linear-gradient(90deg, rgba(56, 240, 216, 0.055) 1px, transparent 1px);
```

Poursuit la valeur de `background-image` commencée plus haut : `linear-gradient(90deg, rgba(56, 240, 216, 0.055) 1px, transparent 1px);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. linear-gradient() interpole les couleurs sur une direction ; deg exprime l’angle. Unités : px : pixels CSS.

### Ligne 41

```css
  background-size: 48px 48px;
```

Dans `body::before`, `background-size: 48px 48px` dimensionne les motifs de fond. Choix adapté ici : contrôle la répétition de la grille indépendamment des dimensions du bloc.  Unités : px : pixels CSS.

### Ligne 42

```css
  -webkit-mask-image: radial-gradient(
```

Dans `body::before`, `-webkit-mask-image: radial-gradient(` fournit la variante préfixée du masque. Choix adapté ici : conserve une compatibilité avec des moteurs qui demandent le préfixe ; la propriété standard reste présente.  radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé.

### Ligne 43

```css
    circle at 50% 25%,
```

Poursuit la valeur de `-webkit-mask-image` commencée plus haut : `circle at 50% 25%,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : % : proportion du repère propre à la propriété.

### Ligne 44

```css
    #000 0%,
```

Poursuit la valeur de `-webkit-mask-image` commencée plus haut : `#000 0%,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : % : proportion du repère propre à la propriété.

### Ligne 45

```css
    transparent 78%
```

Poursuit la valeur de `-webkit-mask-image` commencée plus haut : `transparent 78%`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : % : proportion du repère propre à la propriété.

### Ligne 46

```css
  );
```

Poursuit la valeur de `-webkit-mask-image` commencée plus haut : `);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. 

### Ligne 47

```css
  mask-image: radial-gradient(circle at 50% 25%, #000 0%, transparent 78%);
```

Dans `body::before`, `mask-image: radial-gradient(circle at 50% 25%, #000 0%, transparent 78%)` applique un masque de transparence. Choix adapté ici : estompe progressivement le décor au lieu de le couper brutalement.  radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 48

```css
  pointer-events: none;
```

Dans `body::before`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 49

```css
  z-index: 0;
```

Dans `body::before`, `z-index: 0` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 50

```css
}
```

Ferme le bloc `body::before` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 51

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 52

```css
body::after {
```

Ouvre la règle ciblant `body::after` ; les déclarations du bloc s’appliquent aux éléments correspondants. ::after crée un pseudo-élément après le contenu.

### Ligne 53

```css
  content: "";
```

Dans `body::after`, `content: ""` fournit le contenu d’un pseudo-élément. Choix adapté ici : une chaîne vide crée une surface décorative sans texte ni élément HTML supplémentaire.  

### Ligne 54

```css
  position: fixed;
```

Dans `body::after`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 55

```css
  inset: 0;
```

Dans `body::after`, `inset: 0` règle ensemble top, right, bottom et left. Choix adapté ici : la valeur 0 couvre toute la surface du bloc de référence.  

### Ligne 56

```css
  background:
```

Dans `body::after`, `background: ` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  

### Ligne 57

```css
    radial-gradient(circle at 50% 0%, rgba(56, 240, 216, 0.1), transparent 55%),
```

Poursuit la valeur de `background` commencée plus haut : `radial-gradient(circle at 50% 0%, rgba(56, 240, 216, 0.1), transparent 55%),`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 58

```css
    radial-gradient(circle at 85% 85%, rgba(79, 157, 255, 0.1), transparent 55%);
```

Poursuit la valeur de `background` commencée plus haut : `radial-gradient(circle at 85% 85%, rgba(79, 157, 255, 0.1), transparent 55%);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé. Unités : % : proportion du repère propre à la propriété.

### Ligne 59

```css
  pointer-events: none;
```

Dans `body::after`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 60

```css
  z-index: 0;
```

Dans `body::after`, `z-index: 0` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 61

```css
}
```

Ferme le bloc `body::after` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 62

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 63

```css
/* ---------- particles ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 64

```css
.particles {
```

Ouvre la règle ciblant `.particles` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particles` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 65

```css
  position: fixed;
```

Dans `.particles`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 66

```css
  inset: 0;
```

Dans `.particles`, `inset: 0` règle ensemble top, right, bottom et left. Choix adapté ici : la valeur 0 couvre toute la surface du bloc de référence.  

### Ligne 67

```css
  z-index: 1;
```

Dans `.particles`, `z-index: 1` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 68

```css
  pointer-events: none;
```

Dans `.particles`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 69

```css
  overflow: hidden;
```

Dans `.particles`, `overflow: hidden` règle le débordement du contenu. Choix adapté ici : hidden découpe le décor aux limites du composant.  

### Ligne 70

```css
}
```

Ferme le bloc `.particles` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 71

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 72

```css
.particle {
```

Ouvre la règle ciblant `.particle` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `particle` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 73

```css
  position: absolute;
```

Dans `.particle`, `position: absolute` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 74

```css
  width: var(--s);
```

Dans `.particle`, `width: var(--s)` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 75

```css
  height: var(--s);
```

Dans `.particle`, `height: var(--s)` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 76

```css
  border-radius: 50%;
```

Dans `.particle`, `border-radius: 50%` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : % : proportion du repère propre à la propriété.

### Ligne 77

```css
  background: radial-gradient(
```

Dans `.particle`, `background: radial-gradient(` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé.

### Ligne 78

```css
    circle at 35% 35%,
```

Poursuit la valeur de `background` commencée plus haut : `circle at 35% 35%,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : % : proportion du repère propre à la propriété.

### Ligne 79

```css
    #c8fff7,
```

Poursuit la valeur de `background` commencée plus haut : `#c8fff7,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. 

### Ligne 80

```css
    var(--cyan) 45%,
```

Poursuit la valeur de `background` commencée plus haut : `var(--cyan) 45%,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : % : proportion du repère propre à la propriété.

### Ligne 81

```css
    rgba(79, 157, 255, 0.35) 100%
```

Poursuit la valeur de `background` commencée plus haut : `rgba(79, 157, 255, 0.35) 100%`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : % : proportion du repère propre à la propriété.

### Ligne 82

```css
  );
```

Poursuit la valeur de `background` commencée plus haut : `);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. 

### Ligne 83

```css
  box-shadow:
```

Dans `.particle`, `box-shadow: ` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  

### Ligne 84

```css
    0 0 10px rgba(56, 240, 216, 0.7),
```

Poursuit la valeur de `box-shadow` commencée plus haut : `0 0 10px rgba(56, 240, 216, 0.7),`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 85

```css
    0 0 24px rgba(56, 240, 216, 0.25);
```

Poursuit la valeur de `box-shadow` commencée plus haut : `0 0 24px rgba(56, 240, 216, 0.25);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 86

```css
  opacity: 0.75;
```

Dans `.particle`, `opacity: 0.75` règle l’opacité de tout le bloc et de ses descendants. Choix adapté ici : permet de faire apparaître progressivement un décor ; 0 masque visuellement, 1 rend opaque.  

### Ligne 87

```css
  translate: 0 0;
```

Dans `.particle`, `translate: 0 0` applique une translation indépendante de transform. Choix adapté ici : la dérive CSS peut ainsi coexister avec la répulsion calculée en JavaScript.  

### Ligne 88

```css
  animation: drift var(--d) ease-in-out var(--dl) infinite alternate;
```

Dans `.particle`, `animation: drift var(--d) ease-in-out var(--dl) infinite alternate` associe une animation nommée, sa durée et ses options. Choix adapté ici : automatise une variation répétée sans minuterie JavaScript.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. infinite répète sans fin ; alternate inverse le sens à chaque cycle si cette option est présente.

### Ligne 89

```css
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
```

Dans `.particle`, `transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  cubic-bezier() définit la courbe d’accélération à l’aide de deux points de contrôle. Unités : s : secondes.

### Ligne 90

```css
  will-change: transform, translate;
```

Dans `.particle`, `will-change: transform, translate` signale au navigateur des changements probables. Choix adapté ici : peut faciliter la préparation du rendu ; à limiter car ces optimisations peuvent consommer de la mémoire.  

### Ligne 91

```css
}
```

Ferme le bloc `.particle` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 92

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 93

```css
@keyframes drift {
```

Déclare les étapes de l’animation nommée `drift` ; animation peut ensuite la réutiliser, ce qui sépare mouvement et composant.

### Ligne 94

```css
  from {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 95

```css
    translate: 0 0;
```

Dans `from`, `translate: 0 0` applique une translation indépendante de transform. Choix adapté ici : la dérive CSS peut ainsi coexister avec la répulsion calculée en JavaScript.  

### Ligne 96

```css
  }
```

Ferme le bloc `from` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 97

```css
  to {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 98

```css
    translate: var(--dx) var(--dy);
```

Dans `to`, `translate: var(--dx) var(--dy)` applique une translation indépendante de transform. Choix adapté ici : la dérive CSS peut ainsi coexister avec la répulsion calculée en JavaScript.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 99

```css
  }
```

Ferme le bloc `to` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 100

```css
}
```

Ferme le bloc `@keyframes drift` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 101

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 102

```css
/* ---------- cursor glow ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 103

```css
.cursor-glow {
```

Ouvre la règle ciblant `.cursor-glow` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `cursor-glow` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 104

```css
  position: fixed;
```

Dans `.cursor-glow`, `position: fixed` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 105

```css
  top: 0;
```

Dans `.cursor-glow`, `top: 0` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  

### Ligne 106

```css
  left: 0;
```

Dans `.cursor-glow`, `left: 0` règle le décalage gauche d’un élément positionné. Choix adapté ici : place précisément les particules et le halo.  

### Ligne 107

```css
  width: 440px;
```

Dans `.cursor-glow`, `width: 440px` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : px : pixels CSS.

### Ligne 108

```css
  height: 440px;
```

Dans `.cursor-glow`, `height: 440px` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  Unités : px : pixels CSS.

### Ligne 109

```css
  margin: -220px 0 0 -220px;
```

Dans `.cursor-glow`, `margin: -220px 0 0 -220px` règle les marges extérieures. Choix adapté ici : sépare ou centre les blocs sans agrandir leur fond ; auto répartit la place disponible.  Unités : px : pixels CSS.

### Ligne 110

```css
  border-radius: 50%;
```

Dans `.cursor-glow`, `border-radius: 50%` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : % : proportion du repère propre à la propriété.

### Ligne 111

```css
  background: radial-gradient(
```

Dans `.cursor-glow`, `background: radial-gradient(` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé.

### Ligne 112

```css
    circle,
```

Poursuit la valeur de `background` commencée plus haut : `circle,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. 

### Ligne 113

```css
    rgba(56, 240, 216, 0.12),
```

Poursuit la valeur de `background` commencée plus haut : `rgba(56, 240, 216, 0.12),`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 114

```css
    rgba(56, 240, 216, 0.04) 45%,
```

Poursuit la valeur de `background` commencée plus haut : `rgba(56, 240, 216, 0.04) 45%,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : % : proportion du repère propre à la propriété.

### Ligne 115

```css
    transparent 70%
```

Poursuit la valeur de `background` commencée plus haut : `transparent 70%`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : % : proportion du repère propre à la propriété.

### Ligne 116

```css
  );
```

Poursuit la valeur de `background` commencée plus haut : `);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. 

### Ligne 117

```css
  pointer-events: none;
```

Dans `.cursor-glow`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 118

```css
  z-index: 2;
```

Dans `.cursor-glow`, `z-index: 2` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 119

```css
  transform: translate3d(-999px, -999px, 0);
```

Dans `.cursor-glow`, `transform: translate3d(-999px, -999px, 0)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translate3d(x, y, z) déplace sur trois axes ; les coordonnées négatives éloignent ici le halo de la fenêtre. Unités : px : pixels CSS.

### Ligne 120

```css
  transition: transform 0.12s ease-out;
```

Dans `.cursor-glow`, `transition: transform 0.12s ease-out` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  Unités : s : secondes.

### Ligne 121

```css
}
```

Ferme le bloc `.cursor-glow` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 122

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 123

```css
/* ---------- header ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 124

```css
header {
```

Ouvre la règle ciblant `header` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 125

```css
  position: sticky;
```

Dans `header`, `position: sticky` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 126

```css
  top: 0;
```

Dans `header`, `top: 0` règle le décalage supérieur d’un élément positionné. Choix adapté ici : place le décor ou définit le seuil d’accrochage sticky.  

### Ligne 127

```css
  z-index: 20;
```

Dans `header`, `z-index: 20` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 128

```css
  background: rgba(6, 8, 13, 0.78);
```

Dans `header`, `background: rgba(6, 8, 13, 0.78)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 129

```css
  backdrop-filter: blur(12px);
```

Dans `header`, `backdrop-filter: blur(12px)` filtre ce qui se trouve derrière le bloc. Choix adapté ici : blur crée l’aspect vitré de l’en-tête lorsque son fond est translucide.  blur() définit le rayon du flou en pixels. Unités : px : pixels CSS.

### Ligne 130

```css
  -webkit-backdrop-filter: blur(12px);
```

Dans `header`, `-webkit-backdrop-filter: blur(12px)` fournit la variante préfixée du filtre arrière. Choix adapté ici : complète la propriété standard pour les moteurs concernés.  blur() définit le rayon du flou en pixels. Unités : px : pixels CSS.

### Ligne 131

```css
  border-bottom: 1px solid var(--line);
```

Dans `header`, `border-bottom: 1px solid var(--line)` définit la bordure inférieure. Choix adapté ici : sépare l’en-tête ou la barre du terminal du contenu suivant.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 132

```css
}
```

Ferme le bloc `header` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 133

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 134

```css
.nav {
```

Ouvre la règle ciblant `.nav` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `nav` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 135

```css
  max-width: 1100px;
```

Dans `.nav`, `max-width: 1100px` limite la largeur maximale. Choix adapté ici : évite des blocs trop étirés sur grand écran tout en autorisant leur réduction.  Unités : px : pixels CSS.

### Ligne 136

```css
  margin: 0 auto;
```

Dans `.nav`, `margin: 0 auto` règle les marges extérieures. Choix adapté ici : sépare ou centre les blocs sans agrandir leur fond ; auto répartit la place disponible.  

### Ligne 137

```css
  padding: 14px 24px;
```

Dans `.nav`, `padding: 14px 24px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 138

```css
  display: flex;
```

Dans `.nav`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 139

```css
  align-items: center;
```

Dans `.nav`, `align-items: center` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 140

```css
  justify-content: space-between;
```

Dans `.nav`, `justify-content: space-between` répartit les éléments sur l’axe principal en Flexbox ou les pistes en Grid. Choix adapté ici : space-between sépare les extrémités et center rassemble les éléments au centre.  

### Ligne 141

```css
  gap: 16px;
```

Dans `.nav`, `gap: 16px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 142

```css
  flex-wrap: wrap;
```

Dans `.nav`, `flex-wrap: wrap` autorise ou interdit le retour à la ligne Flexbox. Choix adapté ici : wrap permet aux liens et boutons de tenir sur les petits écrans.  

### Ligne 143

```css
}
```

Ferme le bloc `.nav` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 144

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 145

```css
.logo {
```

Ouvre la règle ciblant `.logo` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `logo` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 146

```css
  color: var(--cyan);
```

Dans `.logo`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 147

```css
  text-decoration: none;
```

Dans `.logo`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 148

```css
  font-weight: 700;
```

Dans `.logo`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 149

```css
  font-size: 15px;
```

Dans `.logo`, `font-size: 15px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 150

```css
  letter-spacing: 0.04em;
```

Dans `.logo`, `letter-spacing: 0.04em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 151

```css
}
```

Ferme le bloc `.logo` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 152

```css
.logo span {
```

Ouvre la règle ciblant `.logo span` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `logo` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 153

```css
  color: var(--green);
```

Dans `.logo span`, `color: var(--green)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 154

```css
}
```

Ferme le bloc `.logo span` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 155

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 156

```css
.menu {
```

Ouvre la règle ciblant `.menu` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `menu` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 157

```css
  display: flex;
```

Dans `.menu`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 158

```css
  gap: 6px;
```

Dans `.menu`, `gap: 6px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 159

```css
  flex-wrap: wrap;
```

Dans `.menu`, `flex-wrap: wrap` autorise ou interdit le retour à la ligne Flexbox. Choix adapté ici : wrap permet aux liens et boutons de tenir sur les petits écrans.  

### Ligne 160

```css
}
```

Ferme le bloc `.menu` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 161

```css
.menu a {
```

Ouvre la règle ciblant `.menu a` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `menu` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 162

```css
  color: var(--muted);
```

Dans `.menu a`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 163

```css
  text-decoration: none;
```

Dans `.menu a`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 164

```css
  font-size: 13px;
```

Dans `.menu a`, `font-size: 13px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 165

```css
  padding: 8px 13px;
```

Dans `.menu a`, `padding: 8px 13px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 166

```css
  border-radius: 9px;
```

Dans `.menu a`, `border-radius: 9px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 167

```css
  transition:
```

Dans `.menu a`, `transition: ` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  

### Ligne 168

```css
    color 0.2s,
```

Poursuit la valeur de `transition` commencée plus haut : `color 0.2s,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 169

```css
    background 0.2s;
```

Poursuit la valeur de `transition` commencée plus haut : `background 0.2s;`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 170

```css
}
```

Ferme le bloc `.menu a` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 171

```css
.menu a:hover {
```

Ouvre la règle ciblant `.menu a:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `menu` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 172

```css
  color: var(--cyan);
```

Dans `.menu a:hover`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 173

```css
  background: rgba(56, 240, 216, 0.08);
```

Dans `.menu a:hover`, `background: rgba(56, 240, 216, 0.08)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 174

```css
}
```

Ferme le bloc `.menu a:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 175

```css
.menu a.active {
```

Ouvre la règle ciblant `.menu a.active` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `menu`, `active` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 176

```css
  color: var(--cyan);
```

Dans `.menu a.active`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 177

```css
  background: rgba(56, 240, 216, 0.1);
```

Dans `.menu a.active`, `background: rgba(56, 240, 216, 0.1)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 178

```css
  box-shadow: inset 0 0 0 1px var(--line);
```

Dans `.menu a.active`, `box-shadow: inset 0 0 0 1px var(--line)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 179

```css
}
```

Ferme le bloc `.menu a.active` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 180

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 181

```css
/* ---------- layout ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 182

```css
main {
```

Ouvre la règle ciblant `main` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 183

```css
  position: relative;
```

Dans `main`, `position: relative` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 184

```css
  z-index: 10;
```

Dans `main`, `z-index: 10` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 185

```css
  max-width: 1100px;
```

Dans `main`, `max-width: 1100px` limite la largeur maximale. Choix adapté ici : évite des blocs trop étirés sur grand écran tout en autorisant leur réduction.  Unités : px : pixels CSS.

### Ligne 186

```css
  margin: 0 auto;
```

Dans `main`, `margin: 0 auto` règle les marges extérieures. Choix adapté ici : sépare ou centre les blocs sans agrandir leur fond ; auto répartit la place disponible.  

### Ligne 187

```css
  padding: 70px 24px 100px;
```

Dans `main`, `padding: 70px 24px 100px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 188

```css
}
```

Ferme le bloc `main` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 189

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 190

```css
/* ---------- hero ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 191

```css
.hero {
```

Ouvre la règle ciblant `.hero` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `hero` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 192

```css
  display: grid;
```

Dans `.hero`, `display: grid` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 193

```css
  grid-template-columns: 1.1fr 0.9fr;
```

Dans `.hero`, `grid-template-columns: 1.1fr 0.9fr` définit les colonnes de la grille. Choix adapté ici : fr partage l’espace disponible ; repeat évite les répétitions ; minmax borne les tailles.  Unités : fr : part de l’espace disponible en Grid.

### Ligne 194

```css
  gap: 48px;
```

Dans `.hero`, `gap: 48px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 195

```css
  align-items: center;
```

Dans `.hero`, `align-items: center` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 196

```css
  min-height: 64vh;
```

Dans `.hero`, `min-height: 64vh` impose une hauteur minimale. Choix adapté ici : laisse le bloc grandir si son contenu exige davantage de place.  Unités : vh : centième de hauteur de fenêtre.

### Ligne 197

```css
}
```

Ferme le bloc `.hero` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 198

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 199

```css
.tag {
```

Ouvre la règle ciblant `.tag` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `tag` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 200

```css
  color: var(--green);
```

Dans `.tag`, `color: var(--green)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 201

```css
  font-size: 13px;
```

Dans `.tag`, `font-size: 13px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 202

```css
  letter-spacing: 0.1em;
```

Dans `.tag`, `letter-spacing: 0.1em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 203

```css
  margin-bottom: 14px;
```

Dans `.tag`, `margin-bottom: 14px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 204

```css
}
```

Ferme le bloc `.tag` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 205

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 206

```css
h1 {
```

Ouvre la règle ciblant `h1` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 207

```css
  font-size: clamp(30px, 5vw, 52px);
```

Dans `h1`, `font-size: clamp(30px, 5vw, 52px)` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  clamp(minimum, valeur préférée, maximum) adapte la taille à la fenêtre tout en bornant le résultat. Unités : px : pixels CSS ; vw : centième de largeur de fenêtre.

### Ligne 208

```css
  line-height: 1.15;
```

Dans `h1`, `line-height: 1.15` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 209

```css
  font-weight: 700;
```

Dans `h1`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 210

```css
  letter-spacing: -0.02em;
```

Dans `h1`, `letter-spacing: -0.02em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 211

```css
}
```

Ferme le bloc `h1` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 212

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 213

```css
.hl {
```

Ouvre la règle ciblant `.hl` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `hl` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 214

```css
  color: var(--cyan);
```

Dans `.hl`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 215

```css
  text-shadow: 0 0 30px rgba(56, 240, 216, 0.45);
```

Dans `.hl`, `text-shadow: 0 0 30px rgba(56, 240, 216, 0.45)` ajoute une ombre aux caractères. Choix adapté ici : donne un halo au texte mis en évidence.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 216

```css
}
```

Ferme le bloc `.hl` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 217

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 218

```css
.sub {
```

Ouvre la règle ciblant `.sub` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `sub` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 219

```css
  color: var(--muted);
```

Dans `.sub`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 220

```css
  margin-top: 18px;
```

Dans `.sub`, `margin-top: 18px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 221

```css
  font-size: 15px;
```

Dans `.sub`, `font-size: 15px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 222

```css
  line-height: 1.8;
```

Dans `.sub`, `line-height: 1.8` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 223

```css
  max-width: 52ch;
```

Dans `.sub`, `max-width: 52ch` limite la largeur maximale. Choix adapté ici : évite des blocs trop étirés sur grand écran tout en autorisant leur réduction.  Unités : ch : largeur du caractère zéro de la police.

### Ligne 224

```css
}
```

Ferme le bloc `.sub` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 225

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 226

```css
.cta {
```

Ouvre la règle ciblant `.cta` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `cta` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 227

```css
  display: flex;
```

Dans `.cta`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 228

```css
  gap: 14px;
```

Dans `.cta`, `gap: 14px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 229

```css
  flex-wrap: wrap;
```

Dans `.cta`, `flex-wrap: wrap` autorise ou interdit le retour à la ligne Flexbox. Choix adapté ici : wrap permet aux liens et boutons de tenir sur les petits écrans.  

### Ligne 230

```css
  margin-top: 32px;
```

Dans `.cta`, `margin-top: 32px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 231

```css
}
```

Ferme le bloc `.cta` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 232

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 233

```css
.btn {
```

Ouvre la règle ciblant `.btn` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `btn` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 234

```css
  display: inline-block;
```

Dans `.btn`, `display: inline-block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 235

```css
  padding: 13px 22px;
```

Dans `.btn`, `padding: 13px 22px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 236

```css
  border-radius: 10px;
```

Dans `.btn`, `border-radius: 10px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 237

```css
  font-size: 14px;
```

Dans `.btn`, `font-size: 14px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 238

```css
  font-family: inherit;
```

Dans `.btn`, `font-family: inherit` choisit une liste de polices par ordre de préférence. Choix adapté ici : les alternatives locales conservent une police lisible même si la première manque.  

### Ligne 239

```css
  text-decoration: none;
```

Dans `.btn`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 240

```css
  cursor: pointer;
```

Dans `.btn`, `cursor: pointer` choisit la forme du pointeur. Choix adapté ici : pointer signale une action possible sur les boutons.  

### Ligne 241

```css
  border: 1px solid transparent;
```

Dans `.btn`, `border: 1px solid transparent` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  Unités : px : pixels CSS.

### Ligne 242

```css
  transition:
```

Dans `.btn`, `transition: ` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  

### Ligne 243

```css
    transform 0.25s,
```

Poursuit la valeur de `transition` commencée plus haut : `transform 0.25s,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 244

```css
    box-shadow 0.25s,
```

Poursuit la valeur de `transition` commencée plus haut : `box-shadow 0.25s,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 245

```css
    color 0.25s,
```

Poursuit la valeur de `transition` commencée plus haut : `color 0.25s,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 246

```css
    border-color 0.25s;
```

Poursuit la valeur de `transition` commencée plus haut : `border-color 0.25s;`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 247

```css
}
```

Ferme le bloc `.btn` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 248

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 249

```css
.btn.primary {
```

Ouvre la règle ciblant `.btn.primary` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `btn`, `primary` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 250

```css
  background: linear-gradient(135deg, var(--cyan), var(--blue));
```

Dans `.btn.primary`, `background: linear-gradient(135deg, var(--cyan), var(--blue))` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. linear-gradient() interpole les couleurs sur une direction ; deg exprime l’angle.

### Ligne 251

```css
  color: #04121a;
```

Dans `.btn.primary`, `color: #04121a` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  

### Ligne 252

```css
  font-weight: 700;
```

Dans `.btn.primary`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 253

```css
  box-shadow: 0 8px 30px rgba(56, 240, 216, 0.28);
```

Dans `.btn.primary`, `box-shadow: 0 8px 30px rgba(56, 240, 216, 0.28)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 254

```css
}
```

Ferme le bloc `.btn.primary` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 255

```css
.btn.primary:hover {
```

Ouvre la règle ciblant `.btn.primary:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `btn`, `primary` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 256

```css
  transform: translateY(-2px);
```

Dans `.btn.primary:hover`, `transform: translateY(-2px)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translateY() déplace verticalement ; une valeur négative soulève le composant. Unités : px : pixels CSS.

### Ligne 257

```css
  box-shadow: 0 12px 36px rgba(56, 240, 216, 0.42);
```

Dans `.btn.primary:hover`, `box-shadow: 0 12px 36px rgba(56, 240, 216, 0.42)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 258

```css
}
```

Ferme le bloc `.btn.primary:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 259

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 260

```css
.btn.ghost {
```

Ouvre la règle ciblant `.btn.ghost` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `btn`, `ghost` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 261

```css
  border-color: var(--line);
```

Dans `.btn.ghost`, `border-color: var(--line)` change la couleur des bordures. Choix adapté ici : accentue un état interactif sans modifier les dimensions du composant.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 262

```css
  color: var(--text);
```

Dans `.btn.ghost`, `color: var(--text)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 263

```css
  background: rgba(56, 240, 216, 0.04);
```

Dans `.btn.ghost`, `background: rgba(56, 240, 216, 0.04)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 264

```css
}
```

Ferme le bloc `.btn.ghost` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 265

```css
.btn.ghost:hover {
```

Ouvre la règle ciblant `.btn.ghost:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `btn`, `ghost` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 266

```css
  color: var(--cyan);
```

Dans `.btn.ghost:hover`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 267

```css
  border-color: rgba(56, 240, 216, 0.5);
```

Dans `.btn.ghost:hover`, `border-color: rgba(56, 240, 216, 0.5)` change la couleur des bordures. Choix adapté ici : accentue un état interactif sans modifier les dimensions du composant.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 268

```css
  transform: translateY(-2px);
```

Dans `.btn.ghost:hover`, `transform: translateY(-2px)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translateY() déplace verticalement ; une valeur négative soulève le composant. Unités : px : pixels CSS.

### Ligne 269

```css
}
```

Ferme le bloc `.btn.ghost:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 270

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 271

```css
/* ---------- terminal ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 272

```css
.terminal {
```

Ouvre la règle ciblant `.terminal` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `terminal` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 273

```css
  background: var(--panel);
```

Dans `.terminal`, `background: var(--panel)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 274

```css
  border: 1px solid var(--line);
```

Dans `.terminal`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 275

```css
  border-radius: 14px;
```

Dans `.terminal`, `border-radius: 14px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 276

```css
  overflow: hidden;
```

Dans `.terminal`, `overflow: hidden` règle le débordement du contenu. Choix adapté ici : hidden découpe le décor aux limites du composant.  

### Ligne 277

```css
  box-shadow:
```

Dans `.terminal`, `box-shadow: ` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  

### Ligne 278

```css
    0 20px 60px rgba(0, 0, 0, 0.55),
```

Poursuit la valeur de `box-shadow` commencée plus haut : `0 20px 60px rgba(0, 0, 0, 0.55),`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 279

```css
    inset 0 0 60px rgba(56, 240, 216, 0.04);
```

Poursuit la valeur de `box-shadow` commencée plus haut : `inset 0 0 60px rgba(56, 240, 216, 0.04);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 280

```css
}
```

Ferme le bloc `.terminal` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 281

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 282

```css
.terminal .bar {
```

Ouvre la règle ciblant `.terminal .bar` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `terminal`, `bar` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 283

```css
  display: flex;
```

Dans `.terminal .bar`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 284

```css
  align-items: center;
```

Dans `.terminal .bar`, `align-items: center` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 285

```css
  gap: 8px;
```

Dans `.terminal .bar`, `gap: 8px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 286

```css
  padding: 12px 14px;
```

Dans `.terminal .bar`, `padding: 12px 14px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 287

```css
  border-bottom: 1px solid var(--line);
```

Dans `.terminal .bar`, `border-bottom: 1px solid var(--line)` définit la bordure inférieure. Choix adapté ici : sépare l’en-tête ou la barre du terminal du contenu suivant.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 288

```css
  background: rgba(255, 255, 255, 0.02);
```

Dans `.terminal .bar`, `background: rgba(255, 255, 255, 0.02)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 289

```css
}
```

Ferme le bloc `.terminal .bar` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 290

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 291

```css
.dot {
```

Ouvre la règle ciblant `.dot` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `dot` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 292

```css
  width: 11px;
```

Dans `.dot`, `width: 11px` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : px : pixels CSS.

### Ligne 293

```css
  height: 11px;
```

Dans `.dot`, `height: 11px` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  Unités : px : pixels CSS.

### Ligne 294

```css
  border-radius: 50%;
```

Dans `.dot`, `border-radius: 50%` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : % : proportion du repère propre à la propriété.

### Ligne 295

```css
}
```

Ferme le bloc `.dot` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 296

```css
.dot.r {
```

Ouvre la règle ciblant `.dot.r` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `dot`, `r` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 297

```css
  background: #ff5f57;
```

Dans `.dot.r`, `background: #ff5f57` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  

### Ligne 298

```css
}
```

Ferme le bloc `.dot.r` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 299

```css
.dot.y {
```

Ouvre la règle ciblant `.dot.y` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `dot`, `y` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 300

```css
  background: #febc2e;
```

Dans `.dot.y`, `background: #febc2e` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  

### Ligne 301

```css
}
```

Ferme le bloc `.dot.y` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 302

```css
.dot.g {
```

Ouvre la règle ciblant `.dot.g` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `dot`, `g` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Deux classes accolées doivent être présentes sur le même élément.

### Ligne 303

```css
  background: #28c840;
```

Dans `.dot.g`, `background: #28c840` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  

### Ligne 304

```css
}
```

Ferme le bloc `.dot.g` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 305

```css
.bar .title {
```

Ouvre la règle ciblant `.bar .title` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `bar`, `title` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 306

```css
  margin-left: 8px;
```

Dans `.bar .title`, `margin-left: 8px` règle la marge extérieure du côté gauche. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 307

```css
  font-size: 12px;
```

Dans `.bar .title`, `font-size: 12px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 308

```css
  color: var(--muted);
```

Dans `.bar .title`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 309

```css
}
```

Ferme le bloc `.bar .title` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 310

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 311

```css
.terminal pre {
```

Ouvre la règle ciblant `.terminal pre` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `terminal` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 312

```css
  padding: 20px;
```

Dans `.terminal pre`, `padding: 20px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 313

```css
  font-family: inherit;
```

Dans `.terminal pre`, `font-family: inherit` choisit une liste de polices par ordre de préférence. Choix adapté ici : les alternatives locales conservent une police lisible même si la première manque.  

### Ligne 314

```css
  font-size: 13px;
```

Dans `.terminal pre`, `font-size: 13px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 315

```css
  line-height: 1.85;
```

Dans `.terminal pre`, `line-height: 1.85` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 316

```css
  color: var(--text);
```

Dans `.terminal pre`, `color: var(--text)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 317

```css
  white-space: pre-wrap;
```

Dans `.terminal pre`, `white-space: pre-wrap` règle la conservation des espaces et des retours à la ligne. Choix adapté ici : pre-wrap garde la mise en forme du terminal tout en permettant le retour automatique.  

### Ligne 318

```css
  word-break: break-word;
```

Dans `.terminal pre`, `word-break: break-word` règle les coupures dans les mots. Choix adapté ici : break-word limite les débordements de longues chaînes ; overflow-wrap est une alternative à envisager.  

### Ligne 319

```css
}
```

Ferme le bloc `.terminal pre` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 320

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 321

```css
.c-green {
```

Ouvre la règle ciblant `.c-green` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `c-green` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 322

```css
  color: var(--green);
```

Dans `.c-green`, `color: var(--green)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 323

```css
}
```

Ferme le bloc `.c-green` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 324

```css
.c-cyan {
```

Ouvre la règle ciblant `.c-cyan` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `c-cyan` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 325

```css
  color: var(--cyan);
```

Dans `.c-cyan`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 326

```css
}
```

Ferme le bloc `.c-cyan` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 327

```css
.c-muted {
```

Ouvre la règle ciblant `.c-muted` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `c-muted` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 328

```css
  color: var(--muted);
```

Dans `.c-muted`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 329

```css
}
```

Ferme le bloc `.c-muted` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 330

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 331

```css
.caret {
```

Ouvre la règle ciblant `.caret` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `caret` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 332

```css
  display: inline-block;
```

Dans `.caret`, `display: inline-block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 333

```css
  width: 8px;
```

Dans `.caret`, `width: 8px` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : px : pixels CSS.

### Ligne 334

```css
  height: 15px;
```

Dans `.caret`, `height: 15px` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  Unités : px : pixels CSS.

### Ligne 335

```css
  background: var(--cyan);
```

Dans `.caret`, `background: var(--cyan)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 336

```css
  vertical-align: middle;
```

Dans `.caret`, `vertical-align: middle` aligne un élément en ligne par rapport à la ligne de texte. Choix adapté ici : middle ajuste ici le curseur du terminal au texte adjacent.  

### Ligne 337

```css
  animation: blink 1.1s steps(1) infinite;
```

Dans `.caret`, `animation: blink 1.1s steps(1) infinite` associe une animation nommée, sa durée et ses options. Choix adapté ici : automatise une variation répétée sans minuterie JavaScript.  steps() découpe l’animation en sauts : le curseur clignote au lieu de disparaître progressivement. infinite répète sans fin ; alternate inverse le sens à chaque cycle si cette option est présente. Unités : s : secondes.

### Ligne 338

```css
}
```

Ferme le bloc `.caret` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 339

```css
@keyframes blink {
```

Déclare les étapes de l’animation nommée `blink` ; animation peut ensuite la réutiliser, ce qui sépare mouvement et composant.

### Ligne 340

```css
  0%,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. 

### Ligne 341

```css
  49% {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 342

```css
    opacity: 1;
```

Dans `49%`, `opacity: 1` règle l’opacité de tout le bloc et de ses descendants. Choix adapté ici : permet de faire apparaître progressivement un décor ; 0 masque visuellement, 1 rend opaque.  

### Ligne 343

```css
  }
```

Ferme le bloc `49%` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 344

```css
  50%,
```

Continue une liste de sélecteurs ou d’étapes séparés par des virgules : le même bloc sera partagé, ce qui évite de répéter ses déclarations. 

### Ligne 345

```css
  100% {
```

Définit une étape temporelle de l’animation : from vaut 0%, to vaut 100% et un pourcentage désigne une position dans le cycle. Les propriétés du bloc donnent l’état à cette étape.

### Ligne 346

```css
    opacity: 0;
```

Dans `100%`, `opacity: 0` règle l’opacité de tout le bloc et de ses descendants. Choix adapté ici : permet de faire apparaître progressivement un décor ; 0 masque visuellement, 1 rend opaque.  

### Ligne 347

```css
  }
```

Ferme le bloc `100%` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 348

```css
}
```

Ferme le bloc `@keyframes blink` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 349

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 350

```css
/* ---------- stats ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 351

```css
.stats {
```

Ouvre la règle ciblant `.stats` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `stats` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 352

```css
  display: grid;
```

Dans `.stats`, `display: grid` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 353

```css
  grid-template-columns: repeat(3, 1fr);
```

Dans `.stats`, `grid-template-columns: repeat(3, 1fr)` définit les colonnes de la grille. Choix adapté ici : fr partage l’espace disponible ; repeat évite les répétitions ; minmax borne les tailles.  repeat() répète une définition de piste ; auto-fit ajuste le nombre de colonnes disponibles. Unités : fr : part de l’espace disponible en Grid.

### Ligne 354

```css
  gap: 16px;
```

Dans `.stats`, `gap: 16px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 355

```css
  margin-top: 72px;
```

Dans `.stats`, `margin-top: 72px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 356

```css
}
```

Ferme le bloc `.stats` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 357

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 358

```css
.stat {
```

Ouvre la règle ciblant `.stat` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `stat` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 359

```css
  background: var(--panel);
```

Dans `.stat`, `background: var(--panel)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 360

```css
  border: 1px solid var(--line);
```

Dans `.stat`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 361

```css
  border-radius: 14px;
```

Dans `.stat`, `border-radius: 14px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 362

```css
  padding: 24px 18px;
```

Dans `.stat`, `padding: 24px 18px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 363

```css
  text-align: center;
```

Dans `.stat`, `text-align: center` aligne le contenu en ligne dans son bloc. Choix adapté ici : centre les textes sans déplacer le bloc lui-même.  

### Ligne 364

```css
  transition:
```

Dans `.stat`, `transition: ` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  

### Ligne 365

```css
    transform 0.3s,
```

Poursuit la valeur de `transition` commencée plus haut : `transform 0.3s,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 366

```css
    border-color 0.3s;
```

Poursuit la valeur de `transition` commencée plus haut : `border-color 0.3s;`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 367

```css
}
```

Ferme le bloc `.stat` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 368

```css
.stat:hover {
```

Ouvre la règle ciblant `.stat:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `stat` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 369

```css
  transform: translateY(-4px);
```

Dans `.stat:hover`, `transform: translateY(-4px)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translateY() déplace verticalement ; une valeur négative soulève le composant. Unités : px : pixels CSS.

### Ligne 370

```css
  border-color: rgba(56, 240, 216, 0.45);
```

Dans `.stat:hover`, `border-color: rgba(56, 240, 216, 0.45)` change la couleur des bordures. Choix adapté ici : accentue un état interactif sans modifier les dimensions du composant.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 371

```css
}
```

Ferme le bloc `.stat:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 372

```css
.stat b {
```

Ouvre la règle ciblant `.stat b` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `stat` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 373

```css
  display: block;
```

Dans `.stat b`, `display: block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 374

```css
  font-size: 28px;
```

Dans `.stat b`, `font-size: 28px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 375

```css
  color: var(--cyan);
```

Dans `.stat b`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 376

```css
  margin-bottom: 6px;
```

Dans `.stat b`, `margin-bottom: 6px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 377

```css
}
```

Ferme le bloc `.stat b` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 378

```css
.stat span {
```

Ouvre la règle ciblant `.stat span` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `stat` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 379

```css
  font-size: 12px;
```

Dans `.stat span`, `font-size: 12px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 380

```css
  color: var(--muted);
```

Dans `.stat span`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 381

```css
  letter-spacing: 0.06em;
```

Dans `.stat span`, `letter-spacing: 0.06em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 382

```css
}
```

Ferme le bloc `.stat span` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 383

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 384

```css
/* ---------- cards ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 385

```css
.card {
```

Ouvre la règle ciblant `.card` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `card` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 386

```css
  display: block;
```

Dans `.card`, `display: block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 387

```css
  text-decoration: none;
```

Dans `.card`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 388

```css
  color: inherit;
```

Dans `.card`, `color: inherit` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  

### Ligne 389

```css
  background: var(--panel);
```

Dans `.card`, `background: var(--panel)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 390

```css
  border: 1px solid var(--line);
```

Dans `.card`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 391

```css
  border-radius: 16px;
```

Dans `.card`, `border-radius: 16px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 392

```css
  padding: 26px;
```

Dans `.card`, `padding: 26px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 393

```css
  position: relative;
```

Dans `.card`, `position: relative` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 394

```css
  overflow: hidden;
```

Dans `.card`, `overflow: hidden` règle le débordement du contenu. Choix adapté ici : hidden découpe le décor aux limites du composant.  

### Ligne 395

```css
  transition:
```

Dans `.card`, `transition: ` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  

### Ligne 396

```css
    transform 0.3s,
```

Poursuit la valeur de `transition` commencée plus haut : `transform 0.3s,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 397

```css
    border-color 0.3s,
```

Poursuit la valeur de `transition` commencée plus haut : `border-color 0.3s,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 398

```css
    box-shadow 0.3s;
```

Poursuit la valeur de `transition` commencée plus haut : `box-shadow 0.3s;`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : s : secondes.

### Ligne 399

```css
}
```

Ferme le bloc `.card` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 400

```css
.card::before {
```

Ouvre la règle ciblant `.card::before` ; les déclarations du bloc s’appliquent aux éléments correspondants. ::before crée un pseudo-élément avant le contenu. Les classes `card` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 401

```css
  content: "";
```

Dans `.card::before`, `content: ""` fournit le contenu d’un pseudo-élément. Choix adapté ici : une chaîne vide crée une surface décorative sans texte ni élément HTML supplémentaire.  

### Ligne 402

```css
  position: absolute;
```

Dans `.card::before`, `position: absolute` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 403

```css
  inset: 0;
```

Dans `.card::before`, `inset: 0` règle ensemble top, right, bottom et left. Choix adapté ici : la valeur 0 couvre toute la surface du bloc de référence.  

### Ligne 404

```css
  background: radial-gradient(
```

Dans `.card::before`, `background: radial-gradient(` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  radial-gradient() diffuse les couleurs depuis un centre ; les pourcentages marquent les étapes du dégradé.

### Ligne 405

```css
    circle at 0% 0%,
```

Poursuit la valeur de `background` commencée plus haut : `circle at 0% 0%,`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : % : proportion du repère propre à la propriété.

### Ligne 406

```css
    rgba(56, 240, 216, 0.1),
```

Poursuit la valeur de `background` commencée plus haut : `rgba(56, 240, 216, 0.1),`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 407

```css
    transparent 60%
```

Poursuit la valeur de `background` commencée plus haut : `transparent 60%`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. Unités : % : proportion du repère propre à la propriété.

### Ligne 408

```css
  );
```

Poursuit la valeur de `background` commencée plus haut : `);`. Le retour à la ligne ne coupe pas la déclaration ; le point-virgule la termine. 

### Ligne 409

```css
  opacity: 0;
```

Dans `.card::before`, `opacity: 0` règle l’opacité de tout le bloc et de ses descendants. Choix adapté ici : permet de faire apparaître progressivement un décor ; 0 masque visuellement, 1 rend opaque.  

### Ligne 410

```css
  transition: opacity 0.3s;
```

Dans `.card::before`, `transition: opacity 0.3s` définit les propriétés animées entre deux états et leurs durées. Choix adapté ici : adoucit les changements de survol ou de position ; cibler les propriétés évite transition: all.  Unités : s : secondes.

### Ligne 411

```css
  pointer-events: none;
```

Dans `.card::before`, `pointer-events: none` règle la réception des événements de pointage. Choix adapté ici : none laisse les clics traverser le décor vers les vrais liens et boutons.  

### Ligne 412

```css
}
```

Ferme le bloc `.card::before` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 413

```css
.card:hover {
```

Ouvre la règle ciblant `.card:hover` ; les déclarations du bloc s’appliquent aux éléments correspondants. :hover s’active au survol du pointeur. Les classes `card` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 414

```css
  transform: translateY(-6px);
```

Dans `.card:hover`, `transform: translateY(-6px)` transforme visuellement l’élément. Choix adapté ici : déplace le décor sans recalculer la disposition normale des blocs voisins.  translateY() déplace verticalement ; une valeur négative soulève le composant. Unités : px : pixels CSS.

### Ligne 415

```css
  border-color: rgba(56, 240, 216, 0.45);
```

Dans `.card:hover`, `border-color: rgba(56, 240, 216, 0.45)` change la couleur des bordures. Choix adapté ici : accentue un état interactif sans modifier les dimensions du composant.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 416

```css
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
```

Dans `.card:hover`, `box-shadow: 0 18px 50px rgba(0, 0, 0, 0.55)` ajoute des ombres au bloc. Choix adapté ici : crée profondeur et halo sans image ; inset dessine une ombre intérieure.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente. Unités : px : pixels CSS.

### Ligne 417

```css
}
```

Ferme le bloc `.card:hover` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 418

```css
.card:hover::before {
```

Ouvre la règle ciblant `.card:hover::before` ; les déclarations du bloc s’appliquent aux éléments correspondants. ::before crée un pseudo-élément avant le contenu. :hover s’active au survol du pointeur. Les classes `card` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 419

```css
  opacity: 1;
```

Dans `.card:hover::before`, `opacity: 1` règle l’opacité de tout le bloc et de ses descendants. Choix adapté ici : permet de faire apparaître progressivement un décor ; 0 masque visuellement, 1 rend opaque.  

### Ligne 420

```css
}
```

Ferme le bloc `.card:hover::before` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 421

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 422

```css
.ico {
```

Ouvre la règle ciblant `.ico` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `ico` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 423

```css
  width: 44px;
```

Dans `.ico`, `width: 44px` fixe la largeur. Choix adapté ici : dimensionne le composant ou la particule de manière explicite.  Unités : px : pixels CSS.

### Ligne 424

```css
  height: 44px;
```

Dans `.ico`, `height: 44px` fixe la hauteur. Choix adapté ici : dimensionne les éléments décoratifs ou interactifs.  Unités : px : pixels CSS.

### Ligne 425

```css
  border-radius: 12px;
```

Dans `.ico`, `border-radius: 12px` arrondit les coins. Choix adapté ici : 50% crée un cercle pour un carré ; les pixels donnent des coins arrondis aux cartes.  Unités : px : pixels CSS.

### Ligne 426

```css
  display: flex;
```

Dans `.ico`, `display: flex` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 427

```css
  align-items: center;
```

Dans `.ico`, `align-items: center` aligne les éléments sur l’axe transversal en Flexbox ou dans leur zone Grid. Choix adapté ici : centre les contenus de hauteurs différentes sans marges approximatives.  

### Ligne 428

```css
  justify-content: center;
```

Dans `.ico`, `justify-content: center` répartit les éléments sur l’axe principal en Flexbox ou les pistes en Grid. Choix adapté ici : space-between sépare les extrémités et center rassemble les éléments au centre.  

### Ligne 429

```css
  font-size: 15px;
```

Dans `.ico`, `font-size: 15px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 430

```css
  font-weight: 700;
```

Dans `.ico`, `font-weight: 700` règle la graisse des caractères. Choix adapté ici : renforce les éléments importants sans ajouter de balise uniquement décorative.  

### Ligne 431

```css
  color: var(--cyan);
```

Dans `.ico`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 432

```css
  background: rgba(56, 240, 216, 0.08);
```

Dans `.ico`, `background: rgba(56, 240, 216, 0.08)` définit le fond, éventuellement avec plusieurs couches. Choix adapté ici : regroupe couleur et dégradés pour obtenir le décor sans image à télécharger.  rgba() combine rouge, vert, bleu (0–255) et alpha (0–1) pour une couleur éventuellement transparente.

### Ligne 433

```css
  border: 1px solid var(--line);
```

Dans `.ico`, `border: 1px solid var(--line)` définit épaisseur, style et couleur de bordure. Choix adapté ici : matérialise les limites des composants en une déclaration.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 434

```css
  margin-bottom: 18px;
```

Dans `.ico`, `margin-bottom: 18px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 435

```css
}
```

Ferme le bloc `.ico` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 436

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 437

```css
.card h3 {
```

Ouvre la règle ciblant `.card h3` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `card` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 438

```css
  font-size: 16px;
```

Dans `.card h3`, `font-size: 16px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 439

```css
  margin-bottom: 10px;
```

Dans `.card h3`, `margin-bottom: 10px` règle la marge extérieure du côté bas. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 440

```css
}
```

Ferme le bloc `.card h3` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 441

```css
.card p {
```

Ouvre la règle ciblant `.card p` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `card` relient cette règle aux attributs class du HTML ; elles sont réutilisables. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 442

```css
  color: var(--muted);
```

Dans `.card p`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 443

```css
  font-size: 13.5px;
```

Dans `.card p`, `font-size: 13.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 444

```css
  line-height: 1.75;
```

Dans `.card p`, `line-height: 1.75` règle la hauteur de ligne. Choix adapté ici : améliore la lisibilité ; une valeur sans unité suit la taille de police.  

### Ligne 445

```css
}
```

Ferme le bloc `.card p` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 446

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 447

```css
.more {
```

Ouvre la règle ciblant `.more` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `more` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 448

```css
  display: inline-block;
```

Dans `.more`, `display: inline-block` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 449

```css
  margin-top: 18px;
```

Dans `.more`, `margin-top: 18px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 450

```css
  color: var(--cyan);
```

Dans `.more`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 451

```css
  font-size: 12.5px;
```

Dans `.more`, `font-size: 12.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 452

```css
  letter-spacing: 0.06em;
```

Dans `.more`, `letter-spacing: 0.06em` règle l’écart entre les caractères. Choix adapté ici : ajuste la densité visuelle des titres et petites étiquettes.  Unités : em : unité relative à la taille de police.

### Ligne 453

```css
}
```

Ferme le bloc `.more` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 454

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 455

```css
.pages {
```

Ouvre la règle ciblant `.pages` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `pages` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 456

```css
  display: grid;
```

Dans `.pages`, `display: grid` choisit le type de boîte et son modèle de disposition. Choix adapté ici : grid organise des colonnes, flex aligne des éléments, block occupe une ligne, inline-block reste dans le flux du texte et none masque le bloc.  

### Ligne 457

```css
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
```

Dans `.pages`, `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` définit les colonnes de la grille. Choix adapté ici : fr partage l’espace disponible ; repeat évite les répétitions ; minmax borne les tailles.  repeat() répète une définition de piste ; auto-fit ajuste le nombre de colonnes disponibles. minmax(minimum, maximum) borne la largeur d’une piste de grille. Unités : px : pixels CSS ; fr : part de l’espace disponible en Grid.

### Ligne 458

```css
  gap: 20px;
```

Dans `.pages`, `gap: 20px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 459

```css
  margin-top: 64px;
```

Dans `.pages`, `margin-top: 64px` règle la marge extérieure du côté haut. Choix adapté ici : ajuste un seul espacement sans modifier les autres côtés.  Unités : px : pixels CSS.

### Ligne 460

```css
}
```

Ferme le bloc `.pages` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 461

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 462

```css
/* ---------- footer ---------- */
```

Commentaire CSS : annonce un groupe de règles ou rappelle leur origine ; il est ignoré par le navigateur.

### Ligne 463

```css
footer {
```

Ouvre la règle ciblant `footer` ; les déclarations du bloc s’appliquent aux éléments correspondants. 

### Ligne 464

```css
  position: relative;
```

Dans `footer`, `position: relative` choisit le mode de positionnement. Choix adapté ici : relative crée un repère ; absolute place dans un ancêtre positionné ; fixed suit la fenêtre ; sticky reste accroché lors du défilement.  

### Ligne 465

```css
  z-index: 10;
```

Dans `footer`, `z-index: 10` règle le niveau d’empilement. Choix adapté ici : ordonne décor, contenu et navigation dans leur contexte d’empilement.  

### Ligne 466

```css
  border-top: 1px solid var(--line);
```

Dans `footer`, `border-top: 1px solid var(--line)` définit la bordure supérieure. Choix adapté ici : sépare visuellement le pied de page du contenu.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent. Unités : px : pixels CSS.

### Ligne 467

```css
  padding: 26px 24px;
```

Dans `footer`, `padding: 26px 24px` règle les espaces intérieurs. Choix adapté ici : éloigne le contenu des bords tout en conservant le fond du composant.  Unités : px : pixels CSS.

### Ligne 468

```css
  text-align: center;
```

Dans `footer`, `text-align: center` aligne le contenu en ligne dans son bloc. Choix adapté ici : centre les textes sans déplacer le bloc lui-même.  

### Ligne 469

```css
  color: var(--muted);
```

Dans `footer`, `color: var(--muted)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 470

```css
  font-size: 12.5px;
```

Dans `footer`, `font-size: 12.5px` règle la taille des caractères. Choix adapté ici : établit la hiérarchie visuelle des titres et du texte.  Unités : px : pixels CSS.

### Ligne 471

```css
}
```

Ferme le bloc `footer` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 472

```css
footer a {
```

Ouvre la règle ciblant `footer a` ; les déclarations du bloc s’appliquent aux éléments correspondants. Un espace entre sélecteurs exprime une relation de descendance, sans exiger un enfant direct.

### Ligne 473

```css
  color: var(--cyan);
```

Dans `footer a`, `color: var(--cyan)` définit la couleur du texte. Choix adapté ici : applique la palette au contenu et permet son héritage par les enfants.  var() lit une propriété personnalisée : une modification du thème se propage aux règles qui la consultent.

### Ligne 474

```css
  text-decoration: none;
```

Dans `footer a`, `text-decoration: none` règle la décoration du texte. Choix adapté ici : none retire le soulignement des liens stylisés ; leur caractère interactif doit rester identifiable.  

### Ligne 475

```css
}
```

Ferme le bloc `footer a` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 476

```css

```

Ligne vide : sépare les règles pour faciliter la lecture ; aucun effet sur le rendu.

### Ligne 477

```css
@media (max-width: 860px) {
```

Ouvre une condition responsive : ces règles ne s’appliquent que si la largeur de fenêtre respecte le max-width indiqué. Cela adapte la disposition aux écrans étroits. Unités : px : pixels CSS.

### Ligne 478

```css
  .hero {
```

Ouvre la règle ciblant `.hero` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `hero` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 479

```css
    grid-template-columns: 1fr;
```

Dans `.hero`, `grid-template-columns: 1fr` définit les colonnes de la grille. Choix adapté ici : fr partage l’espace disponible ; repeat évite les répétitions ; minmax borne les tailles.  Unités : fr : part de l’espace disponible en Grid.

### Ligne 480

```css
    min-height: auto;
```

Dans `.hero`, `min-height: auto` impose une hauteur minimale. Choix adapté ici : laisse le bloc grandir si son contenu exige davantage de place.  

### Ligne 481

```css
    gap: 36px;
```

Dans `.hero`, `gap: 36px` définit l’espace entre éléments Grid ou Flexbox. Choix adapté ici : évite d’ajouter une marge particulière au dernier enfant.  Unités : px : pixels CSS.

### Ligne 482

```css
  }
```

Ferme le bloc `.hero` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 483

```css
  .stats {
```

Ouvre la règle ciblant `.stats` ; les déclarations du bloc s’appliquent aux éléments correspondants. Les classes `stats` relient cette règle aux attributs class du HTML ; elles sont réutilisables.

### Ligne 484

```css
    grid-template-columns: 1fr;
```

Dans `.stats`, `grid-template-columns: 1fr` définit les colonnes de la grille. Choix adapté ici : fr partage l’espace disponible ; repeat évite les répétitions ; minmax borne les tailles.  Unités : fr : part de l’espace disponible en Grid.

### Ligne 485

```css
  }
```

Ferme le bloc `.stats` ; les déclarations suivantes ne lui appartiennent plus.

### Ligne 486

```css
}
```

Ferme le bloc `@media (max-width: 860px)` ; les déclarations suivantes ne lui appartiennent plus.
