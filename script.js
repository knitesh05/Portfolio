const roleElement = document.getElementById("typed-text");
const nameElement = document.getElementById("typed-name");
const roles = [
  "Aspiring Web Developer",
  "Aspiring Front-End Developer",
  "Aspiring Python Developer",
  "Aspiring Data Analyst",
  "Aspiring IT Support Professional"
];
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const translateFallback = document.getElementById("translate-fallback");

document.getElementById("year").textContent = new Date().getFullYear();

window.googleTranslateElementInit = function () {
  if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) return;
  new window.google.translate.TranslateElement(
    { pageLanguage: "en", autoDisplay: false },
    "google_translate_element"
  );
  if (translateFallback) translateFallback.hidden = true;
};

const translateScript = document.createElement("script");
translateScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
translateScript.async = true;
translateScript.onerror = () => {
  if (translateFallback) translateFallback.hidden = false;
};
document.head.appendChild(translateScript);

if (!reducedMotion) {
  function typeText(element, phrases, { startDelay, typeDelay, eraseDelay, holdDelay }) {
    let phraseIndex = 0;
    let characterIndex = 0;
    let removing = false;

    function updateText() {
      const phrase = phrases[phraseIndex];
      characterIndex += removing ? -1 : 1;
      element.textContent = phrase.slice(0, characterIndex);

      let delay = removing ? eraseDelay : typeDelay;
      if (!removing && characterIndex === phrase.length) {
        removing = true;
        delay = holdDelay;
      } else if (removing && characterIndex === 0) {
        removing = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 300;
      }

      window.setTimeout(updateText, delay);
    }

    element.textContent = "";
    window.setTimeout(updateText, startDelay);
  }

  if (nameElement) {
    typeText(nameElement, ["Nitesh Kumar"], {
      startDelay: 250,
      typeDelay: 110,
      eraseDelay: 65,
      holdDelay: 2400
    });
  }

  if (roleElement) {
    typeText(roleElement, roles, {
      startDelay: 350,
      typeDelay: 65,
      eraseDelay: 34,
      holdDelay: 1500
    });
  }
}

if (menuButton && navLinks) {
  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = `Portfolio contact from ${formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message")
    ].join("\n");

    window.location.href = `mailto:kniteshpan2005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const observedSections = [...sectionLinks]
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(link => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-25% 0px -65% 0px" });

  observedSections.forEach(section => sectionObserver.observe(section));
}
