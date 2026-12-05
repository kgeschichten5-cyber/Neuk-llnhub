// HIER deine echte Firmen-E-Mail-Adresse eintragen:
const COMPANY_EMAIL = "DEINE-EMAIL@BEISPIEL.DE";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  if (COMPANY_EMAIL === "DEINE-EMAIL@BEISPIEL.DE") {
    document.getElementById("formNote").textContent =
      "Bitte trage zuerst deine echte Firmen-E-Mail oben in der Datei script.js ein.";
    return;
  }

  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Anfrage über die Website – " + data.get("service"));
  const body = encodeURIComponent(
    "Name / Unternehmen: " + data.get("name") + "\\n" +
    "E-Mail: " + data.get("email") + "\\n" +
    "Leistung: " + data.get("service") + "\\n\\n" +
    data.get("message")
  );
  window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
});