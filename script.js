const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const reservationForm = document.querySelector("[data-reservation-form]");

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 20);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  navToggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

reservationForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = new FormData(reservationForm);
  const body = [
    `Name: ${form.get("name")}`,
    `Telefon: ${form.get("phone")}`,
    `Datum: ${form.get("date")}`,
    `Uhrzeit: ${form.get("time")}`,
    `Personen: ${form.get("guests")}`,
    "",
    `Nachricht: ${form.get("message") || "-"}`
  ].join("\n");

  window.location.href =
    "mailto:office@kulinarische-sackgasse.at" +
    `?subject=${encodeURIComponent("Reservierungsanfrage Kulinarische Sackgasse")}` +
    `&body=${encodeURIComponent(body)}`;
});

window.addEventListener("load", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
