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

/* ---------- simple form validation (functions only) ---------- */
var form = document.getElementById("contactForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var messageInput = document.getElementById("message");
var fieldName = document.getElementById("fieldName");
var fieldEmail = document.getElementById("fieldEmail");
var fieldMessage = document.getElementById("fieldMessage");
var successBox = document.getElementById("successBox");

function isEmailValid(value) {
  return value.indexOf("@") > 0 && value.indexOf(".") > 0;
}

function markField(field, valid) {
  if (valid) {
    field.classList.remove("error");
  } else {
    field.classList.add("error");
  }
}

function validateName() {
  var ok = nameInput.value.trim().length > 0;
  markField(fieldName, ok);
  return ok;
}

function validateEmail() {
  var ok = isEmailValid(emailInput.value.trim());
  markField(fieldEmail, ok);
  return ok;
}

function validateMessage() {
  var ok = messageInput.value.trim().length > 0;
  markField(fieldMessage, ok);
  return ok;
}

function handleSubmit(event) {
  event.preventDefault();

  var okName = validateName();
  var okEmail = validateEmail();
  var okMessage = validateMessage();

  if (okName && okEmail && okMessage) {
    successBox.classList.add("show");
    form.reset();
  } else {
    successBox.classList.remove("show");
  }
}

function clearErrorName() {
  if (nameInput.value.trim().length > 0) {
    fieldName.classList.remove("error");
  }
}

function clearErrorEmail() {
  if (isEmailValid(emailInput.value.trim())) {
    fieldEmail.classList.remove("error");
  }
}

function clearErrorMessage() {
  if (messageInput.value.trim().length > 0) {
    fieldMessage.classList.remove("error");
  }
}

form.addEventListener("submit", handleSubmit);
nameInput.addEventListener("input", clearErrorName);
emailInput.addEventListener("input", clearErrorEmail);
messageInput.addEventListener("input", clearErrorMessage);
