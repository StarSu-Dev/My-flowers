const root = document.documentElement;
const stage = document.getElementById("stage");
const bouquet = document.getElementById("bouquet");
const flower = document.getElementById("flower");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let currentDriftX = 0;
let currentDriftY = 0;
let targetDriftX = 0;
let targetDriftY = 0;
let currentTouchX = 0;
let currentTouchY = 0;
let targetTouchX = 0;
let targetTouchY = 0;
let currentScale = 1;
let targetScale = 1;
let currentBendX = 0;
let targetBendX = 0;
let currentBendY = 0;
let targetBendY = 0;
let currentBendRotate = 0;
let targetBendRotate = 0;
let currentGlow = 1;
let targetGlow = 1;
let currentPulse = 1;
let targetPulse = 1;

function setViewportHeight() {
  root.style.setProperty("--scene-h", `${window.innerHeight}px`);
}

function setVars() {
  root.style.setProperty("--drift-x", `${currentDriftX.toFixed(2)}px`);
  root.style.setProperty("--drift-y", `${currentDriftY.toFixed(2)}px`);
  root.style.setProperty("--touch-x", `${currentTouchX.toFixed(2)}px`);
  root.style.setProperty("--touch-y", `${currentTouchY.toFixed(2)}px`);
  root.style.setProperty("--touch-scale", currentScale.toFixed(3));
  root.style.setProperty("--bend-x", `${currentBendX.toFixed(2)}px`);
  root.style.setProperty("--bend-y", `${currentBendY.toFixed(2)}px`);
  root.style.setProperty("--bend-rotate", `${currentBendRotate.toFixed(2)}deg`);
  root.style.setProperty("--glow-boost", currentGlow.toFixed(3));
  root.style.setProperty("--core-pulse", currentPulse.toFixed(3));
}

function animate() {
  currentDriftX += (targetDriftX - currentDriftX) * 0.06;
  currentDriftY += (targetDriftY - currentDriftY) * 0.06;
  currentTouchX += (targetTouchX - currentTouchX) * 0.12;
  currentTouchY += (targetTouchY - currentTouchY) * 0.12;
  currentScale += (targetScale - currentScale) * 0.1;
  currentBendX += (targetBendX - currentBendX) * 0.12;
  currentBendY += (targetBendY - currentBendY) * 0.12;
  currentBendRotate += (targetBendRotate - currentBendRotate) * 0.12;
  currentGlow += (targetGlow - currentGlow) * 0.08;
  currentPulse += (targetPulse - currentPulse) * 0.08;
  setVars();
  requestAnimationFrame(animate);
}

function setAmbientTarget(clientX, clientY) {
  const target = bouquet || stage;
  if (!target) {
    return;
  }

  const rect = target.getBoundingClientRect();
  const nx = (clientX - (rect.left + rect.width / 2)) / rect.width;
  const ny = (clientY - (rect.top + rect.height / 2)) / rect.height;
  targetDriftX = nx * 10;
  targetDriftY = ny * 8;
}

function activateTouch(clientX, clientY) {
  if (!flower) {
    return;
  }

  const rect = flower.getBoundingClientRect();
  const nx = (clientX - (rect.left + rect.width / 2)) / rect.width;
  const ny = (clientY - (rect.top + rect.height / 2)) / rect.height;
  targetTouchX = nx * 8;
  targetTouchY = ny * 4;
  targetBendX = nx * 22;
  targetBendY = Math.max(-6, ny * 10);
  targetBendRotate = nx * 10;
  targetScale = 1.02;
  targetGlow = 1.18;
  targetPulse = 1.22;
}

function relaxTouch() {
  targetTouchX = 0;
  targetTouchY = 0;
  targetBendX = 0;
  targetBendY = 0;
  targetBendRotate = 0;
  targetScale = 1;
  targetGlow = 1;
  targetPulse = 1;
}

setViewportHeight();
setVars();

window.addEventListener("resize", setViewportHeight, { passive: true });
window.addEventListener("orientationchange", setViewportHeight, { passive: true });

if (!reduceMotion.matches && stage && flower) {
  stage.addEventListener("pointermove", (event) => {
    setAmbientTarget(event.clientX, event.clientY);
  }, { passive: true });

  stage.addEventListener("pointerdown", (event) => {
    setAmbientTarget(event.clientX, event.clientY);
    activateTouch(event.clientX, event.clientY);
  }, { passive: true });

  stage.addEventListener("pointerup", relaxTouch, { passive: true });
  stage.addEventListener("pointercancel", relaxTouch, { passive: true });
  stage.addEventListener("pointerleave", () => {
    targetDriftX = 0;
    targetDriftY = 0;
    relaxTouch();
  }, { passive: true });

  stage.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    if (touch) {
      setAmbientTarget(touch.clientX, touch.clientY);
      activateTouch(touch.clientX, touch.clientY);
    }
  }, { passive: true });

  stage.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    if (touch) {
      setAmbientTarget(touch.clientX, touch.clientY);
      activateTouch(touch.clientX, touch.clientY);
    }
  }, { passive: true });

  stage.addEventListener("touchend", relaxTouch, { passive: true });

  animate();
}
