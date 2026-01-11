
const farmer = document.getElementById("farmer");
const herb = document.getElementById("herb");
const stick = document.getElementById("stick");
const joystick = document.getElementById("joystick");

let farmerX = 150;
let farmerY = 200;
let dragging = false;

joystick.addEventListener("touchstart", () => dragging = true);
joystick.addEventListener("touchend", () => {
  dragging = false;
  stick.style.transform = "translate(0,0)";
});

joystick.addEventListener("touchmove", (e) => {
  if (!dragging) return;

  const rect = joystick.getBoundingClientRect();
  const touch = e.touches[0];

  let x = touch.clientX - rect.left - 60;
  let y = touch.clientY - rect.top - 60;

  const distance = Math.min(40, Math.sqrt(x*x + y*y));
  const angle = Math.atan2(y, x);

  const moveX = Math.cos(angle) * distance;
  const moveY = Math.sin(angle) * distance;

  stick.style.transform = `translate(${moveX}px, ${moveY}px)`;

  farmerX += moveX * 0.05;
  farmerY += moveY * 0.05;

  farmer.style.left = farmerX + "px";
  farmer.style.top = farmerY + "px";

  checkCollision();
});

function checkCollision() {
  const f = farmer.getBoundingClientRect();
  const h = herb.getBoundingClientRect();

  if (
    f.left < h.right &&
    f.right > h.left &&
    f.top < h.bottom &&
    f.bottom > h.top
  ) {
    herb.style.display = "none";
    setTimeout(() => window.location.href = "tela.html", 800);
  }
}
