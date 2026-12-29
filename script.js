// Casual privacy gate for a static GitHub Pages site.
// Important: the password is visible in this client-side file and is NOT strong security.
const PASSWORD = "vivianamorales";

const form = document.getElementById("password-form");
const passwordInput = document.getElementById("password");
const error = document.getElementById("error");
const gate = document.getElementById("gate");
const invitation = document.getElementById("invitation");
const envelopeButton = document.getElementById("open-envelope");
const envelope = document.querySelector(".envelope");
const inviteImage = document.getElementById("invite-image");
const closeButton = document.getElementById("close-invitation");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value.trim().toLowerCase() === PASSWORD) {
    gate.classList.add("hidden");
    invitation.classList.remove("hidden");
    error.textContent = "";
  } else {
    error.textContent = "That isn't quite right. Please try again.";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

envelopeButton.addEventListener("click", () => {
  envelope.classList.add("open");
  envelopeButton.querySelector(".open-label").textContent = "Your invitation is revealed";
  document.querySelector(".music-panel").classList.remove("hidden");
  window.setTimeout(() => {
    inviteImage.classList.remove("hidden");
    inviteImage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 650);
});

closeButton.addEventListener("click", () => {
  inviteImage.classList.add("hidden");
  envelope.classList.remove("open");
  envelopeButton.querySelector(".open-label").textContent = "Open the envelope";
});
