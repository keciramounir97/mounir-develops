# Explication de `services.js` — page services

Fichier étudié : [services.js](../js/services.js). Nombre de lignes : **50**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

## Rôle et choix de conception

Ce fichier porte le comportement de la page : halo et répulsion des particules. Le code existant est conservé pour que la séparation des fichiers ne modifie pas les interactions.

Les justifications expliquent pourquoi le choix convient à ce projet, sans prétendre qu’il est toujours le meilleur. Les limites et alternatives utiles sont précisées.

## Petit rappel de cours

JavaScript manipule le DOM et réagit aux événements. document représente le document ; getElementById renvoie un élément ou null, getElementsByClassName une collection vivante. Une propriété se lit avec un point ; une méthode se lance avec des parenthèses. Les références existent ici parce que le script est chargé après le contenu HTML.

Une fonction reçoit des paramètres, exécute son bloc et peut renvoyer une valeur avec return. var a une portée de fonction ; const conviendrait aux références non réaffectées et let aux valeurs réaffectées. Les opérateurs +, -, *, / calculent ; + concatène aussi des chaînes. Les comparaisons donnent un booléen, && exige que les deux conditions soient vraies. if/else choisit un chemin d’exécution.

La récursion consiste à rappeler la même fonction sur un problème réduit. Le cas i >= list.length arrête le parcours et i + 1 le fait progresser. Les tableaux et collections s’indexent depuis zéro. Pour ces 16 particules la profondeur est faible ; pour une grande liste, une boucle serait plus adaptée.

addEventListener associe un événement à une fonction. event.clientX/clientY donnent la position dans la fenêtre. Math.sqrt applique Pythagore pour obtenir la distance ; toFixed(1) produit une chaîne à une décimale. Le style dynamique utilise transform, tandis que les styles fixes résident dans le CSS externe.

Dans le formulaire de contact, value lit la saisie, trim retire les espaces périphériques, length mesure la longueur, indexOf recherche un caractère et classList.add/remove contrôle les classes CSS. preventDefault bloque la soumission native et reset rétablit les valeurs initiales. Le contrôle d’adresse d’origine est incomplet et aucun message n’est réellement envoyé : le succès affiché est une simulation locale.

## Explication ligne par ligne

### Ligne 1

```js
/* ---------- particles reacting to the cursor ---------- */
```

Commentaire de section, ignoré à l’exécution : regroupe le comportement des particules ou la validation du formulaire.

### Ligne 2

```js
var glow = document.getElementById("glow");
```

Déclare `glow` et mémorise l’élément dont l’id est `glow` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 3

```js
var particles = document.getElementsByClassName("particle");
```

Déclare `particles` et mémorise la collection vivante des éléments de classe `particle` via getElementsByClassName(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 4

```js
var RANGE = 150;
```

Déclare le rayon d’action du pointeur, 150 pixels CSS. Nommer ce paramètre évite un nombre inexpliqué dans les calculs. var est conservé ; const conviendrait mieux à une valeur jamais réaffectée.

### Ligne 5

```js
var POWER = 70;
```

Déclare l’amplitude de répulsion, 70 pixels CSS. Ce paramètre permet de régler l’effet sans modifier la formule ; const serait une alternative moderne.

### Ligne 6

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 7

```js
function moveParticle(p, mx, my) {
```

Déclare la fonction `moveParticle` ; paramètres : `p, mx, my`. Calcule la répulsion d’une particule p par rapport aux coordonnées mx et my. Isoler ce calcul permet de l’appliquer à chaque particule.

### Ligne 8

```js
  var cx = p.offsetLeft + p.offsetWidth / 2;
```

Calcule le centre horizontal de p : sa position de mise en page plus la moitié de sa largeur. offsetLeft et offsetWidth ignorent les transformations, ce qui maintient un repère stable ; il ne s’agit pas du centre visuel animé exact.

### Ligne 9

```js
  var cy = p.offsetTop + p.offsetHeight / 2;
```

Calcule le centre vertical de p à partir de sa position de mise en page et de sa demi-hauteur. Ce repère est stable pendant transform, mais ignore la dérive visuelle CSS.

### Ligne 10

```js
  var dx = cx - mx;
```

Soustrait l’abscisse du pointeur mx au centre cx pour obtenir le vecteur horizontal allant du pointeur vers la particule ; son signe détermine le sens de fuite.

### Ligne 11

```js
  var dy = cy - my;
```

Soustrait l’ordonnée my au centre cy pour obtenir la composante verticale de fuite ; conserver son signe permet de repousser dans la bonne direction.

### Ligne 12

```js
  var dist = Math.sqrt(dx * dx + dy * dy);
```

Math.sqrt() prend la racine carrée ; le théorème de Pythagore donne la distance entre pointeur et centre. Les multiplications calculent les carrés. Math.hypot(dx, dy) serait une autre écriture.

### Ligne 13

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 14

```js
  if (dist > 1 && dist < RANGE) {
```

Ouvre une condition : && exige simultanément une distance supérieure à 1 et inférieure à RANGE. Le premier test évite une division par zéro ou presque ; le second limite l’effet au voisinage du pointeur.

### Ligne 15

```js
    var force = (RANGE - dist) / RANGE;
```

Normalise la proximité : la force tend vers 1 près du pointeur et vers 0 au bord du rayon. Cette décroissance linéaire donne un effet progressif simple à régler.

### Ligne 16

```js
    var tx = (dx / dist) * force * POWER;
```

Divise dx par dist pour obtenir la composante horizontale du vecteur unitaire, puis la multiplie par la force et POWER. Le déplacement est ainsi orienté et borné par l’amplitude choisie.

### Ligne 17

```js
    var ty = (dy / dist) * force * POWER;
```

Calcule de même le déplacement vertical : direction normalisée multipliée par la proximité et l’amplitude. Les deux composantes forment une répulsion radiale.

### Ligne 18

```js
    p.style.transform =
```

Prépare l’affectation de transform sur le style dynamique de la particule. La valeur est construite à la ligne suivante ; ce réglage dépend de la souris et doit donc être calculé en JavaScript.

### Ligne 19

```js
      "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px)";
```

Construit une chaîne CSS translate(xpx, ypx). + concatène les fragments ; toFixed(1) convertit chaque nombre en texte avec une décimale, une précision suffisante pour ce décor.

### Ligne 20

```js
  } else {
```

Ferme le bloc if et ouvre le cas contraire. Les comportements restent exclusifs et lisibles.

### Ligne 21

```js
    p.style.transform = "translate(0px,0px)";
```

Annule la répulsion pour cette particule lorsque le pointeur est hors de portée ; l’animation CSS translate continue indépendamment.

### Ligne 22

```js
  }
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 23

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 24

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 25

```js
/* recursive instead of a loop */
```

Commentaire de section, ignoré à l’exécution : annonce le parcours récursif à la place d’une boucle.

### Ligne 26

```js
function repelAll(list, i, mx, my) {
```

Déclare la fonction `repelAll` ; paramètres : `list, i, mx, my`. Parcourt récursivement list depuis l’indice i et applique moveParticle avec mx et my. Cette approche conserve l’exercice de récursion existant ; une boucle consommerait moins de pile.

### Ligne 27

```js
  if (i >= list.length) return;
```

Cas d’arrêt de la récursion : length donne le nombre d’éléments ; lorsque i atteint ce nombre, return quitte la fonction sans valeur. Ce garde-fou évite un accès hors limites et une récursion infinie.

### Ligne 28

```js
  moveParticle(list[i], mx, my);
```

Sélectionne la particule d’indice i (les indices commencent à zéro) et appelle le calcul de répulsion en lui passant les coordonnées du pointeur. Réutiliser la fonction évite de dupliquer la formule.

### Ligne 29

```js
  repelAll(list, i + 1, mx, my);
```

Appel récursif sur l’indice suivant, avec les mêmes coordonnées. Adapté à la petite collection existante ; une boucle serait préférable pour une grande collection afin de ne pas empiler les appels.

### Ligne 30

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 31

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 32

```js
function resetAll(list, i) {
```

Déclare la fonction `resetAll` ; paramètres : `list, i`. Parcourt récursivement list depuis i pour annuler les déplacements. Séparer la remise à zéro clarifie le comportement de sortie du pointeur.

### Ligne 33

```js
  if (i >= list.length) return;
```

Cas d’arrêt de la récursion : length donne le nombre d’éléments ; lorsque i atteint ce nombre, return quitte la fonction sans valeur. Ce garde-fou évite un accès hors limites et une récursion infinie.

### Ligne 34

```js
  list[i].style.transform = "translate(0px,0px)";
```

Remet la transformation de l’élément courant à zéro. L’accès par indice permet de traiter chaque particule de la collection.

### Ligne 35

```js
  resetAll(list, i + 1);
```

Poursuit récursivement la remise à zéro sur la particule suivante ; le cas d’arrêt placé plus haut garantit la terminaison.

### Ligne 36

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 37

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 38

```js
function onMove(event) {
```

Déclare la fonction `onMove` ; paramètres : `event`. Reçoit l’objet event du mouvement de souris, déplace le halo et repousse les particules. C’est un gestionnaire passé au navigateur, pas appelé lors de son inscription.

### Ligne 39

```js
  glow.style.transform =
```

Prépare le déplacement dynamique du halo via sa propriété transform ; son élément reste fixed et ne déplace pas le contenu de la page.

### Ligne 40

```js
    "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
```

Construit translate3d(x, y, 0) avec clientX et clientY, coordonnées du pointeur dans la fenêtre. Ce repère correspond au halo positionné en fixed ; z reste à zéro.

### Ligne 41

```js
  repelAll(particles, 0, event.clientX, event.clientY);
```

Lance le traitement des particules à partir de l’indice zéro avec les coordonnées actuelles du pointeur, pour synchroniser leur réaction.

### Ligne 42

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 43

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 44

```js
function onLeave() {
```

Déclare la fonction `onLeave` ; paramètres : `aucun`. Masque le halo et remet les particules au repos lorsque le pointeur quitte le document.

### Ligne 45

```js
  glow.style.transform = "translate3d(-999px,-999px,0)";
```

Déplace le halo hors de la zone visible lorsque le pointeur quitte le document ; cela évite qu’il reste affiché au dernier emplacement.

### Ligne 46

```js
  resetAll(particles, 0);
```

Démarre la remise à zéro de toutes les particules depuis l’indice zéro, pour restaurer leur position de base après la sortie du pointeur.

### Ligne 47

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 48

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 49

```js
document.addEventListener("mousemove", onMove);
```

Inscrit `onMove` comme gestionnaire de l’événement `mousemove` sur `document`. addEventListener() attend une fonction sans parenthèses d’appel et la déclenche au moment de l’événement. Chaque mouvement met à jour le décor ; regrouper les mises à jour avec requestAnimationFrame serait une optimisation possible.

### Ligne 50

```js
document.documentElement.addEventListener("mouseleave", onLeave);
```

Inscrit `onLeave` comme gestionnaire de l’événement `mouseleave` sur `document.documentElement`. addEventListener() attend une fonction sans parenthèses d’appel et la déclenche au moment de l’événement. Détecte la sortie du document entier pour remettre le décor au repos.
