const letterText =
  "Kate, you are one of the rare people who makes life easier to breathe through. " +
  "From high school until now, you have been laughter, support, mischief, courage, and the kind of friendship people quietly hope they get to keep. " +
  "Today is yours. I hope it feels loud with love, soft where you need rest, and full of reminders that you are appreciated more than words can hold.";

const forecasts = [
  "High chance of joy, laughter, and being celebrated properly.",
  "Strong probability of clean code, warm food, and suspiciously perfect timing.",
  "Expect scattered compliments, heavy friendship, and zero tolerance for boring energy.",
  "A beautiful front is moving in: peace, wins, and people who adore you.",
  "Tonight's outlook: iconic behavior with a 100% chance of main-character sparkle."
];

const confettiColors = ["#ffd166", "#f47c5d", "#4fd1b0", "#ffffff", "#ff9fbd"];

const letter = document.querySelector("#letter");
const giftButton = document.querySelector("#giftButton");
const giftModal = document.querySelector("#giftModal");
const closeGift = document.querySelector("#closeGift");
const againButton = document.querySelector("#againButton");
const musicButton = document.querySelector("#musicButton");
const musicLabel = document.querySelector("#musicLabel");
const birthdayAudio = document.querySelector("#birthdayAudio");
const complimentText = document.querySelector("#complimentText");
const complimentButton = document.querySelector("#complimentButton");
const canvas = document.querySelector("#confetti");
const context = canvas.getContext("2d");

let letterIndex = 0;
let confetti = [];
let animationFrame = null;

function typeLetter() {
  if (!letter) return;

  if (letterIndex < letterText.length) {
    letter.textContent += letterText.charAt(letterIndex);
    letterIndex += 1;
    window.setTimeout(typeLetter, 28);
    return;
  }

  letter.classList.add("is-finished");
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function makeConfettiPiece(x, y, burst = false) {
  return {
    x,
    y,
    size: Math.random() * 8 + 5,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 10 - 5,
    velocityX: burst ? Math.random() * 12 - 6 : Math.random() * 2 - 1,
    velocityY: burst ? Math.random() * -9 - 4 : Math.random() * 2 + 2.4,
    gravity: 0.18 + Math.random() * 0.04,
    life: burst ? 150 : 260
  };
}

function burstConfetti(amount = 130) {
  const originX = window.innerWidth / 2;
  const originY = window.innerHeight * 0.32;

  for (let i = 0; i < amount; i += 1) {
    confetti.push(makeConfettiPiece(originX, originY, true));
  }

  if (!animationFrame) {
    animateConfetti();
  }
}

function sprinkleConfetti() {
  for (let i = 0; i < 32; i += 1) {
    confetti.push(makeConfettiPiece(Math.random() * window.innerWidth, -20));
  }

  if (!animationFrame) {
    animateConfetti();
  }
}

function drawPiece(piece) {
  context.save();
  context.translate(piece.x, piece.y);
  context.rotate((piece.rotation * Math.PI) / 180);
  context.fillStyle = piece.color;
  context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.62);
  context.restore();
}

function animateConfetti() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confetti = confetti.filter((piece) => {
    piece.x += piece.velocityX;
    piece.y += piece.velocityY;
    piece.velocityY += piece.gravity;
    piece.rotation += piece.rotationSpeed;
    piece.life -= 1;
    drawPiece(piece);

    return piece.life > 0 && piece.y < window.innerHeight + 40;
  });

  if (confetti.length > 0) {
    animationFrame = window.requestAnimationFrame(animateConfetti);
  } else {
    animationFrame = null;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

async function toggleMusic() {
  if (birthdayAudio.paused) {
    try {
      await birthdayAudio.play();
      musicButton.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pause song";
    } catch {
      musicLabel.textContent = "Tap again";
    }
    return;
  }

  birthdayAudio.pause();
  musicButton.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Play song";
}

function openGift() {
  giftModal.hidden = false;
  burstConfetti(180);
  closeGift.focus();
}

function hideGift() {
  giftModal.hidden = true;
  giftButton.focus();
}

function newForecast() {
  const current = complimentText.textContent;
  const options = forecasts.filter((forecast) => forecast !== current);
  complimentText.textContent = options[Math.floor(Math.random() * options.length)];
  burstConfetti(52);
}

function handleModalClick(event) {
  if (event.target === giftModal) {
    hideGift();
  }
}

function handleKeydown(event) {
  if (event.key === "Escape" && !giftModal.hidden) {
    hideGift();
  }
}

window.addEventListener("resize", resizeCanvas);
document.addEventListener("keydown", handleKeydown);
giftModal.addEventListener("click", handleModalClick);
giftButton.addEventListener("click", openGift);
closeGift.addEventListener("click", hideGift);
againButton.addEventListener("click", () => burstConfetti(120));
musicButton.addEventListener("click", toggleMusic);
complimentButton.addEventListener("click", newForecast);

resizeCanvas();
typeLetter();
window.setTimeout(() => burstConfetti(110), 500);
window.setInterval(sprinkleConfetti, 7000);
