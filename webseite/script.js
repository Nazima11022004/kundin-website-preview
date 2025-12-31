const $ = (s) => document.querySelector(s);

// -------------------- Mobile Menü --------------------
const burger = $("#burger");
const nav = $("#nav");

burger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// -------------------- Jahr im Footer --------------------
$("#year").textContent = new Date().getFullYear();

// -------------------- Booking Modal (Terminfunktion) --------------------
// Hier trägst du später den echten Buchungslink ein (Calendly/SimplyBook/etc.)
const BOOKING_URL = "https://example.com"; // <- ERSETZEN

const bookingModal = $("#bookingModal");
const bookingFrame = $("#bookingFrame");
const modalOverlay = $("#modalOverlay");
const modalClose = $("#modalClose");

function openBooking() {
  // iframe nur setzen, wenn URL sinnvoll ist
  bookingFrame.src = BOOKING_URL;
  bookingModal.classList.add("open");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // verhindert scroll im Hintergrund
}

function closeBooking() {
  bookingModal.classList.remove("open");
  bookingModal.setAttribute("aria-hidden", "true");
  bookingFrame.src = ""; // stoppt Laden / reset
  document.body.style.overflow = "";
}

// Buttons, die Termin öffnen
["#bookBtnTop", "#bookBtnHero", "#bookBtnWelcome", "#bookBtnContact"].forEach((id) => {
  const btn = $(id);
  if (btn) btn.addEventListener("click", openBooking);
});

// schließen
modalOverlay.addEventListener("click", closeBooking);
modalClose.addEventListener("click", closeBooking);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bookingModal.classList.contains("open")) closeBooking();
});

// -------------------- Kontaktformular Validierung (Frontend) --------------------
const form = $("#contactForm");
const success = $("#formSuccess");

function setError(id, msg) { $(id).textContent = msg; }
function clearErrors() {
  setError("#nameError", "");
  setError("#emailError", "");
  setError("#messageError", "");
  success.textContent = "";
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const message = $("#message").value.trim();

  let ok = true;

  if (name.length < 2) { setError("#nameError", "Bitte mindestens 2 Zeichen."); ok = false; }
  if (!isValidEmail(email)) { setError("#emailError", "Bitte gültige E-Mail."); ok = false; }
  if (message.length < 10) { setError("#messageError", "Bitte mindestens 10 Zeichen."); ok = false; }

  if (!ok) return;

  // Demo-Erfolg: echtes Senden braucht Backend oder Form-Anbieter
  success.textContent = "Danke! Nachricht wurde geprüft ✅ (Demo – noch kein echter Versand)";
  form.reset();
});
