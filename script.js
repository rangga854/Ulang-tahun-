const intro = document.getElementById("intro");
const birthday = document.getElementById("birthday");
const startButton = document.getElementById("startButton");
const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");
const flame = document.getElementById("flame");
const blowButton = document.getElementById("blowButton");
const wishNote = document.getElementById("wishNote");
const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const toast = document.getElementById("toast");

let musicPlaying = false;
let candleBlown = false;

function createStars() {
  const container = document.getElementById("stars");
  for (let i = 0; i < 95; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = Math.random() > 0.75 ? "✦" : "·";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.fontSize = `${8 + Math.random() * 13}px`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    star.style.animationDuration = `${1.5 + Math.random() * 2.5}s`;
    container.appendChild(star);
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  window.setTimeout(() => toast.classList.add("hidden"), 2300);
}

function createHearts(amount = 12) {
  const container = document.getElementById("floating-hearts");
  const symbols = ["♡", "♥", "✦", "💜"];
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${13 + Math.random() * 19}px`;
    heart.style.color = Math.random() > 0.5 ? "#f1caff" : "#ffffff";
    heart.style.animationDuration = `${4 + Math.random() * 4}s`;
    container.appendChild(heart);
    window.setTimeout(() => heart.remove(), 8200);
  }
}

startButton.addEventListener("click", async () => {
  intro.classList.add("hidden");
  birthday.classList.remove("hidden");
  createHearts(24);
  showToast("A little surprise, just for Haiyfa 💜");

  // Browser biasanya mensyaratkan interaksi pengguna sebelum audio diputar.
  try {
    await music.play();
    musicPlaying = true;
    updateMusicButton();
  } catch (error) {
    showToast("Tekan tombol Musik untuk memutar lagu 🎵");
  }
});

function updateMusicButton() {
  musicButton.classList.toggle("playing", musicPlaying);
  musicIcon.textContent = musicPlaying ? "♫" : "♪";
  musicLabel.textContent = musicPlaying ? "Pause" : "Musik";
  musicButton.setAttribute("aria-label", musicPlaying ? "Jeda musik" : "Putar musik");
}

musicButton.addEventListener("click", async () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
  } else {
    try {
      await music.play();
      musicPlaying = true;
    } catch (error) {
      showToast("Tambahkan file music.mp3 ke folder website dulu 🎵");
    }
  }
  updateMusicButton();
});

blowButton.addEventListener("click", () => {
  if (candleBlown) {
    flame.classList.remove("out");
    candleBlown = false;
    blowButton.textContent = "Tiup lilinnya ✨";
    wishNote.classList.add("hidden");
    return;
  }
  flame.classList.add("out");
  candleBlown = true;
  blowButton.textContent = "Nyalakan lagi 🕯️";
  wishNote.classList.remove("hidden");
  createHearts(18);
  showToast("Make a wish, Haiyfa! 🌙");
});

letterButton.addEventListener("click", () => {
  const isOpen = !letterContent.classList.contains("hidden");
  letterContent.classList.toggle("hidden");
  letterButton.setAttribute("aria-expanded", String(!isOpen));
  letterButton.querySelector(".letter-arrow").textContent = isOpen ? "＋" : "−";
});

surpriseButton.addEventListener("click", () => {
  surpriseMessage.classList.remove("hidden");
  createHearts(35);
  showToast("Sending a galaxy full of hugs and wishes ✨");
  surpriseButton.textContent = "Kejutan terkirim 💜";
});

createStars();
window.setInterval(() => createHearts(2), 2600);
