const openBtn = document.getElementById("openBtn");
const modal = document.getElementById("lockModal");
const closeBtn = document.getElementById("closeBtn");
const form = document.getElementById("unlockForm");
const input = document.getElementById("password");
const error = document.getElementById("error");

const PASSWORD_SHA256 = "cddd60740de079a86853adc63ff06fd01d04dec577446ee885349d8093117640";

openBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
  setTimeout(() => input.focus(), 50);
});

closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.add("hidden");
});

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  error.textContent = "";

  const button = form.querySelector("button");
  button.disabled = true;
  button.textContent = "بفتح الباب… ✨";

  try {
    const hash = await sha256(input.value.trim());

    if (hash !== PASSWORD_SHA256) {
      error.textContent = "مش هو ده المفتاح يا روى… جربي التاريخ تاني ❤️";
      input.select();
      return;
    }

    sessionStorage.setItem("our-love-unlocked", "yes");
    window.location.href = "story.html";
  } catch {
    error.textContent = "حصلت مشكلة صغيرة… جربي تاني.";
  } finally {
    button.disabled = false;
    button.textContent = "افتحي الباب ✨";
  }
});
