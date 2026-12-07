/*
  PERSONALIZE YOUR WEBSITE HERE.
  Edit the placeholder text below. Keep the final confession on the server:
  set FINAL_LETTER in your Vercel project environment variables.
*/
const CONTENT = {
  reasons: [
    " [Write your first reason here.]",
    " [Write your second reason here.]",
    " [Write your third reason here.]"
  ],
  realization: "[Write your realization after reading the paper here.]"
};

document.querySelectorAll("#reasons .note-card p").forEach((p, i) => {
  p.textContent = CONTENT.reasons[i] || "";
});
document.getElementById("realization").textContent = CONTENT.realization;

let currentChapter = 1;
const chapterCount = document.getElementById("chapterCount");
const progressFill = document.getElementById("progressFill");

function showChapter(number) {
  if (number < 1 || number > 3 || number > currentChapter + 1 || number === currentChapter) return;
  const direction = number > currentChapter ? "next" : "prev";
  currentChapter = number;
  document.querySelectorAll(".chapter").forEach((section, index) => {
    const active = index + 1 === number;
    section.hidden = !active;
    section.classList.toggle("active", active);
    section.classList.remove("slide-in-next", "slide-in-prev");
    if (active) {
      // Restart the entrance animation whenever the reader changes chapters.
      void section.offsetWidth;
      section.classList.add(direction === "next" ? "slide-in-next" : "slide-in-prev");
    }
  });
  chapterCount.innerHTML = `CHAPTER 0${number} <i></i> 03`;
  progressFill.style.width = `${number / 3 * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showChapter(Number(button.dataset.next)));
});
document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => showChapter(Number(button.dataset.back)));
});

const passkeyInput = document.getElementById("passkey");
const unlockButton = document.getElementById("unlockButton");
const passMessage = document.getElementById("passMessage");
const lockPanel = document.getElementById("lockPanel");
const unlockedPanel = document.getElementById("unlockedPanel");

async function unlockLetter() {
  const passkey = passkeyInput.value.trim();
  if (!/^\d{4,12}$/.test(passkey)) {
    passMessage.textContent = "Please enter the numeric passkey.";
    passMessage.className = "pass-message error";
    return;
  }
  unlockButton.disabled = true;
  unlockButton.textContent = "Checking...";
  passMessage.textContent = "Just a moment...";
  passMessage.className = "pass-message";
  try {
    const response = await fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passkey })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "That key didn't work. Try again.");
    document.getElementById("finalLetter").textContent = result.letter;
    lockPanel.hidden = true;
    unlockedPanel.hidden = false;
    passMessage.textContent = "";
    unlockedPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (error) {
    passMessage.textContent = error.message || "Something went wrong. Please try again.";
    passMessage.className = "pass-message error";
    passkeyInput.select();
  } finally {
    unlockButton.disabled = false;
    unlockButton.textContent = "Unlock";
  }
}
unlockButton.addEventListener("click", unlockLetter);
passkeyInput.addEventListener("keydown", event => {
  if (event.key === "Enter") unlockLetter();
});
