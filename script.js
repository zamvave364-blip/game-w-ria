const gameArea = document.getElementById("gameArea");
const counter = document.getElementById("counter");
const kiss = document.getElementById("kiss");

let caught = 0;
const total = 10;

const compliments = [
  "умница",
  "goooooood",
  "красотка",
  "лучшая",
  "солнышко",
  "молодец",
  "умница",
  "горжусь!",
  "котя",
  "умничка"
];

/* СОЗДАНИЕ 10 РИЕЧЕК */

function spawnRiechkas() {
  for (let i = 0; i < total; i++) {
    createRiechka();
  }
}

/* СОЗДАНИЕ ОДНОЙ */

function createRiechka() {
  const img = document.createElement("img");
  img.src = "riechka.png";
  img.className = "riechka";

  moveRandom(img);

  img.addEventListener("click", function(e) {
    showCompliment(e.clientX, e.clientY);
    img.remove();
    caught++;
    updateCounter();

    if (caught === total) {
      showKiss();
    }
  });

  gameArea.appendChild(img);

  setInterval(() => moveRandom(img), 2000);
}

/* ХАОТИЧНОЕ ДВИЖЕНИЕ */

function moveRandom(el) {
  const maxX = window.innerWidth - 80;
  const maxY = window.innerHeight - 80;

  el.style.left = Math.random() * maxX + "px";
  el.style.top = Math.random() * maxY + "px";
}

/* КОМПЛИМЕНТ */

function showCompliment(x, y) {
  const text = document.createElement("div");
  text.className = "compliment";
  text.innerText = compliments[Math.floor(Math.random() * compliments.length)];

  text.style.left = x + "px";
  text.style.top = y + "px";

  gameArea.appendChild(text);

  setTimeout(() => text.remove(), 1200);
}

/* СЧЁТЧИК */

function updateCounter() {
  counter.innerText = `Поймано ${caught}/10 риечек`;
}

/* ПОЦЕЛУЙ И РЕСТАРТ */

function showKiss() {
  kiss.classList.remove("hidden");

  setTimeout(() => {
    kiss.classList.add("hidden");
    resetGame();
  }, 2000);
}

function resetGame() {
  gameArea.innerHTML = "";
  caught = 0;
  updateCounter();
  spawnRiechkas();
}

/* СТАРТ */

spawnRiechkas();
