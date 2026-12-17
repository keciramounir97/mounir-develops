/* ---------- particles reacting to the cursor ---------- */
var glow = document.getElementById("glow");
var particles = document.getElementsByClassName("particle");
var RANGE = 150;
var POWER = 70;

function moveParticle(p, mx, my) {
  var cx = p.offsetLeft + p.offsetWidth / 2;
  var cy = p.offsetTop + p.offsetHeight / 2;
  var dx = cx - mx;
  var dy = cy - my;
  var dist = Math.sqrt(dx * dx + dy * dy);

  if (dist > 1 && dist < RANGE) {
    var force = (RANGE - dist) / RANGE;
    var tx = (dx / dist) * force * POWER;
    var ty = (dy / dist) * force * POWER;
    p.style.transform =
      "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px)";
  } else {
    p.style.transform = "translate(0px,0px)";
  }
}

/* recursive instead of a loop */
function repelAll(list, i, mx, my) {
  if (i >= list.length) return;
  moveParticle(list[i], mx, my);
  repelAll(list, i + 1, mx, my);
}

function resetAll(list, i) {
  if (i >= list.length) return;
  list[i].style.transform = "translate(0px,0px)";
  resetAll(list, i + 1);
}

function onMove(event) {
  glow.style.transform =
    "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
  repelAll(particles, 0, event.clientX, event.clientY);
}

function onLeave() {
  glow.style.transform = "translate3d(-999px,-999px,0)";
  resetAll(particles, 0);
}

document.addEventListener("mousemove", onMove);
document.documentElement.addEventListener("mouseleave", onLeave);
