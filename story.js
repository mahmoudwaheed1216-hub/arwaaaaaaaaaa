const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const lockBtn = document.getElementById("lockBtn");
const secretHeart = document.getElementById("secretHeart");
const secretHint = document.getElementById("secretHint");

if (musicBtn) {
  musicBtn.addEventListener("click", async () => {
    try {
      if (music.paused) {
        await music.play();
        musicBtn.textContent = "❚❚ إيقاف";
      } else {
        music.pause();
        musicBtn.textContent = "♪ موسيقى";
      }
    } catch {
      musicBtn.textContent = "شغّلي «معايا» 🎵";
    }
  });
}

if (lockBtn) {
  lockBtn.addEventListener("click", () => {
    sessionStorage.removeItem("our-love-unlocked");
    window.location.href = "index.html";
  });
}

let taps = 0;
let resetTimer;

secretHeart.addEventListener("click", () => {
  taps++;
  clearTimeout(resetTimer);

  if (taps === 1) {
    secretHint.classList.remove("hidden");
    secretHint.textContent = "أول واحدة… فاضل اتنين. 🤭";
  } else if (taps === 2) {
    secretHint.textContent = "قربتي… فاضلة واحدة بس. ❤️";
  } else if (taps === 3) {
    secretHint.textContent = "لقيتيها… ✨";
    createHearts(12);
    setTimeout(() => window.location.href = "secret.html", 650);
  }

  resetTimer = setTimeout(() => {
    taps = 0;
    secretHint.classList.add("hidden");
  }, 2500);
});

document.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button, input, a")) return;
  const symbols = ["♥", "♡", "✦", "🌹"];
  const particle = document.createElement("span");
  particle.className = "particle";
  particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  particle.style.left = `${event.clientX}px`;
  particle.style.top = `${event.clientY}px`;
  particle.style.setProperty("--x", `${(Math.random() - .5) * 130}px`);
  particle.style.setProperty("--y", `${-70 - Math.random() * 100}px`);
  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), 950);
});

function createHearts(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.textContent = "♥";
      particle.style.left = `${20 + Math.random() * 60}vw`;
      particle.style.top = `${60 + Math.random() * 20}vh`;
      particle.style.setProperty("--x", `${(Math.random() - .5) * 220}px`);
      particle.style.setProperty("--y", `${-120 - Math.random() * 180}px`);
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 950);
    }, i * 45);
  }
}
