// Elements
const switchHandle = document.getElementById("switch");
const message = document.getElementById("message");

const wires = document.querySelectorAll(".wire");
const leds = document.querySelectorAll(".led");

// Drag logic
let isDragging = false;
let circuitActivated = false;

// Mouse events
switchHandle.addEventListener("mousedown", () => {
  isDragging = true;
  switchHandle.style.cursor = "grabbing";
});

document.addEventListener("mouseup", () => {
  isDragging = false;
  switchHandle.style.cursor = "grab";
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging || circuitActivated) return;

  const track = switchHandle.parentElement.getBoundingClientRect();
  let x = e.clientX - track.left - 13;

  // Clamp movement
  x = Math.max(0, Math.min(94, x));
  switchHandle.style.left = x + "px";

  // Close circuit when switch reaches end
  if (x >= 85) {
    closeCircuit();
  }
});

// Circuit activation
function closeCircuit() {
  circuitActivated = true;

  // Power flow animation through wires
  wires.forEach((wire, index) => {
    setTimeout(() => {
      wire.classList.add("powered");
    }, index * 200);
  });

  // LEDs turn on sequentially
  leds.forEach((led, index) => {
    setTimeout(() => {
      led.classList.add("on");
    }, 1000 + index * 300);
  });

  // Final birthday message
  setTimeout(() => {
    message.classList.add("show");
  }, 1800);

  // Lock switch visually
  switchHandle.style.background = "#4dff4d";
}
