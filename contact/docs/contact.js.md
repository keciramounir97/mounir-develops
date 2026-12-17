# Explication de `contact.js` — page contact

Fichier étudié : [contact.js](../js/contact.js). Nombre de lignes : **128**. Chaque numéro ci-dessous correspond à une ligne réelle, y compris les lignes vides.

## Rôle et choix de conception

Ce fichier porte le comportement de la page : halo et répulsion des particules ainsi que validation locale du formulaire. Le code existant est conservé pour que la séparation des fichiers ne modifie pas les interactions.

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

### Ligne 51

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 52

```js
/* ---------- simple form validation (functions only) ---------- */
```

Commentaire de section, ignoré à l’exécution : regroupe le comportement des particules ou la validation du formulaire.

### Ligne 53

```js
var form = document.getElementById("contactForm");
```

Déclare `form` et mémorise l’élément dont l’id est `contactForm` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 54

```js
var nameInput = document.getElementById("name");
```

Déclare `nameInput` et mémorise l’élément dont l’id est `name` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 55

```js
var emailInput = document.getElementById("email");
```

Déclare `emailInput` et mémorise l’élément dont l’id est `email` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 56

```js
var messageInput = document.getElementById("message");
```

Déclare `messageInput` et mémorise l’élément dont l’id est `message` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 57

```js
var fieldName = document.getElementById("fieldName");
```

Déclare `fieldName` et mémorise l’élément dont l’id est `fieldName` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 58

```js
var fieldEmail = document.getElementById("fieldEmail");
```

Déclare `fieldEmail` et mémorise l’élément dont l’id est `fieldEmail` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 59

```js
var fieldMessage = document.getElementById("fieldMessage");
```

Déclare `fieldMessage` et mémorise l’élément dont l’id est `fieldMessage` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 60

```js
var successBox = document.getElementById("successBox");
```

Déclare `successBox` et mémorise l’élément dont l’id est `successBox` via getElementById(). Cette référence évite de rechercher le DOM à chaque événement. var est conservé du code initial ; const serait adapté si la référence ne change pas.

### Ligne 61

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 62

```js
function isEmailValid(value) {
```

Déclare la fonction `isEmailValid` ; paramètres : `value`. Reçoit value et renvoie un booléen de validation rudimentaire. Une fonction dédiée rend la règle réutilisable ; une validation native plus complète et un contrôle serveur seraient nécessaires en production.

### Ligne 63

```js
  return value.indexOf("@") > 0 && value.indexOf(".") > 0;
```

indexOf() renvoie l’indice de la première occurrence ou -1. Les tests exigent @ et un point après le premier caractère ; && combine les deux booléens et return renvoie le résultat. Ce contrôle d’origine est rudimentaire : il accepte certaines adresses invalides et n’est pas le meilleur choix pour un vrai formulaire.

### Ligne 64

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 65

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 66

```js
function markField(field, valid) {
```

Déclare la fonction `markField` ; paramètres : `field, valid`. Reçoit un conteneur field et un booléen valid pour ajouter ou retirer la classe d’erreur ; partage la logique visuelle des trois champs.

### Ligne 67

```js
  if (valid) {
```

Teste le booléen valid ; le bloc suivant concerne un champ jugé valide. Passer la validité en paramètre rend markField réutilisable.

### Ligne 68

```js
    field.classList.remove("error");
```

Retire la classe error avec classList.remove() ; le CSS masque alors le message et restaure la bordure. Modifier une classe centralise la présentation dans le CSS.

### Ligne 69

```js
  } else {
```

Ferme le bloc if et ouvre le cas contraire. Les comportements restent exclusifs et lisibles.

### Ligne 70

```js
    field.classList.add("error");
```

Ajoute la classe error au conteneur du champ avec classList.add() ; les sélecteurs CSS affichent l’erreur sans reconstruire le HTML.

### Ligne 71

```js
  }
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 72

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 73

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 74

```js
function validateName() {
```

Déclare la fonction `validateName` ; paramètres : `aucun`. Contrôle le nom, actualise son état visuel et retourne sa validité ; regroupe les opérations propres à ce champ.

### Ligne 75

```js
  var ok = nameInput.value.trim().length > 0;
```

Lit value, retire les espaces aux extrémités avec trim(), puis vérifie que length est supérieure à zéro. Le booléen empêche qu’un nom composé uniquement d’espaces soit accepté.

### Ligne 76

```js
  markField(fieldName, ok);
```

Transmet le conteneur du nom et son résultat de validation à la fonction d’affichage commune ; sépare le contrôle de la présentation.

### Ligne 77

```js
  return ok;
```

Renvoie le booléen calculé au code appelant afin que handleSubmit puisse combiner les résultats des champs.

### Ligne 78

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 79

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 80

```js
function validateEmail() {
```

Déclare la fonction `validateEmail` ; paramètres : `aucun`. Contrôle l’adresse avec isEmailValid, actualise le conteneur et renvoie un booléen.

### Ligne 81

```js
  var ok = isEmailValid(emailInput.value.trim());
```

Lit l’adresse, retire les espaces périphériques et appelle le validateur commun. La réutilisation garde le même contrôle à la saisie et à la soumission, avec les limites du validateur existant.

### Ligne 82

```js
  markField(fieldEmail, ok);
```

Transmet le conteneur de l’adresse et son booléen de validation à markField pour actualiser la classe error.

### Ligne 83

```js
  return ok;
```

Renvoie le booléen calculé au code appelant afin que handleSubmit puisse combiner les résultats des champs.

### Ligne 84

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 85

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 86

```js
function validateMessage() {
```

Déclare la fonction `validateMessage` ; paramètres : `aucun`. Contrôle que le message n’est pas vide, actualise son état et renvoie un booléen.

### Ligne 87

```js
  var ok = messageInput.value.trim().length > 0;
```

Vérifie que le message contient au moins un caractère après suppression des espaces périphériques ; trim() ne modifie pas le champ original.

### Ligne 88

```js
  markField(fieldMessage, ok);
```

Transmet le conteneur du message et sa validité à markField pour partager le même mécanisme d’affichage.

### Ligne 89

```js
  return ok;
```

Renvoie le booléen calculé au code appelant afin que handleSubmit puisse combiner les résultats des champs.

### Ligne 90

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 91

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 92

```js
function handleSubmit(event) {
```

Déclare la fonction `handleSubmit` ; paramètres : `event`. Reçoit l’événement de soumission et coordonne les trois validations, l’affichage du résultat et la réinitialisation.

### Ligne 93

```js
  event.preventDefault();
```

Empêche la soumission HTML normale et le rechargement de page afin de montrer les erreurs localement. Aucun appel réseau d’envoi n’est effectué ensuite.

### Ligne 94

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 95

```js
  var okName = validateName();
```

Valide le nom, actualise son apparence et conserve le résultat. Appeler chaque validateur séparément permet d’afficher toutes les erreurs, même si le premier champ échoue.

### Ligne 96

```js
  var okEmail = validateEmail();
```

Valide l’adresse et stocke le résultat indépendamment du nom, afin de signaler simultanément plusieurs erreurs.

### Ligne 97

```js
  var okMessage = validateMessage();
```

Valide le message et mémorise son résultat pour la décision finale de soumission.

### Ligne 98

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 99

```js
  if (okName && okEmail && okMessage) {
```

Ouvre le cas où les trois booléens sont vrais. && exprime que tous les champs doivent passer les contrôles avant de montrer le message de succès.

### Ligne 100

```js
    successBox.classList.add("show");
```

Ajoute show pour rendre le message de succès visible via CSS. Limite du projet existant : ce message ne prouve aucun envoi, car le script ne contacte pas de serveur.

### Ligne 101

```js
    form.reset();
```

Appelle la méthode native reset() pour rétablir les valeurs initiales des champs. Dans un vrai service, il faudrait attendre la confirmation de l’envoi avant d’effacer le message.

### Ligne 102

```js
  } else {
```

Ferme le bloc if et ouvre le cas contraire. Les comportements restent exclusifs et lisibles.

### Ligne 103

```js
    successBox.classList.remove("show");
```

Retire show pour cacher le message de succès quand la validation échoue ; l’affichage reste piloté par les classes CSS.

### Ligne 104

```js
  }
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 105

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 106

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 107

```js
function clearErrorName() {
```

Déclare la fonction `clearErrorName` ; paramètres : `aucun`. Retire l’erreur du nom lors d’une saisie devenue non vide, pour un retour immédiat.

### Ligne 108

```js
  if (nameInput.value.trim().length > 0) {
```

À la saisie, vérifie que le nom n’est plus vide après trim() ; cela permet de retirer une erreur dès qu’elle est corrigée.

### Ligne 109

```js
    fieldName.classList.remove("error");
```

Retire la classe d’erreur du nom lorsque son contenu devient non vide ; la feuille CSS restaure l’état visuel normal.

### Ligne 110

```js
  }
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 111

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 112

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 113

```js
function clearErrorEmail() {
```

Déclare la fonction `clearErrorEmail` ; paramètres : `aucun`. Retire l’erreur d’adresse lors d’une saisie acceptée par le validateur commun.

### Ligne 114

```js
  if (isEmailValid(emailInput.value.trim())) {
```

À la saisie, réutilise la validation d’adresse sur sa valeur nettoyée pour décider si l’erreur doit disparaître.

### Ligne 115

```js
    fieldEmail.classList.remove("error");
```

Retire l’erreur d’adresse lorsque le contrôle existant réussit ; cette réaction immédiate guide la correction.

### Ligne 116

```js
  }
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 117

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 118

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 119

```js
function clearErrorMessage() {
```

Déclare la fonction `clearErrorMessage` ; paramètres : `aucun`. Retire l’erreur du message dès que le contenu n’est plus vide.

### Ligne 120

```js
  if (messageInput.value.trim().length > 0) {
```

À la saisie, vérifie qu’un message non vide est présent avant de masquer l’erreur.

### Ligne 121

```js
    fieldMessage.classList.remove("error");
```

Retire l’erreur du message dès qu’un contenu non vide est saisi, sans attendre une nouvelle soumission.

### Ligne 122

```js
  }
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 123

```js
}
```

Ferme le bloc de fonction ou de condition ouvert plus haut ; les variables var gardent une portée de fonction, et non une portée limitée à ce bloc.

### Ligne 124

```js

```

Ligne vide : sépare les étapes du programme pour la lecture ; aucune instruction exécutée.

### Ligne 125

```js
form.addEventListener("submit", handleSubmit);
```

Inscrit `handleSubmit` comme gestionnaire de l’événement `submit` sur `form`. addEventListener() attend une fonction sans parenthèses d’appel et la déclenche au moment de l’événement. Couvre le clic sur le bouton et la soumission au clavier.

### Ligne 126

```js
nameInput.addEventListener("input", clearErrorName);
```

Inscrit `clearErrorName` comme gestionnaire de l’événement `input` sur `nameInput`. addEventListener() attend une fonction sans parenthèses d’appel et la déclenche au moment de l’événement. Réagit aux modifications de valeur, y compris celles faites au clavier et par collage.

### Ligne 127

```js
emailInput.addEventListener("input", clearErrorEmail);
```

Inscrit `clearErrorEmail` comme gestionnaire de l’événement `input` sur `emailInput`. addEventListener() attend une fonction sans parenthèses d’appel et la déclenche au moment de l’événement. Réagit aux modifications de valeur, y compris celles faites au clavier et par collage.

### Ligne 128

```js
messageInput.addEventListener("input", clearErrorMessage);
```

Inscrit `clearErrorMessage` comme gestionnaire de l’événement `input` sur `messageInput`. addEventListener() attend une fonction sans parenthèses d’appel et la déclenche au moment de l’événement. Réagit aux modifications de valeur, y compris celles faites au clavier et par collage.
