// ==========================
// TRADUCCIONES COMPLETAS
// ==========================
const translations = {
  es: {
    menu: ["Inicio", "Evento", "Conferencias", "Glosario", "Ética"],

    heroTitle: "Evolucionamos, Somos Colombia 5.0",
    heroText: "Tecnología, innovación e inteligencia artificial para transformar el futuro.",

    eventoTitle: "¿Qué es Colombia 5.0?",
    eventoText: "Colombia 5.0 es uno de los eventos tecnológicos más importantes del país.",
    quienesTitle: "¿Quiénes Somos?",
    quienesText: "Somos Colombia 5.0 y trabajamos para acercar la tecnología a las personas.",

    confTitle: "Conferencias Destacadas",
    conf1Title: "Monetización en Redes Sociales",
    conf1Text: "Estrategias para crear marca personal.",
    conf2Title: "Transformación Digital",
    conf2Text: "Evolución mediante tecnología.",

    confTag1: "EVENTO REALIZADO",
    confTag2: "TECNOLOGÍA",
    confBtn: "Ver conferencia →",

    glossaryTitle: "Glosario Tecnológico",

    ethicsTitle: "Reflexión Ética",
    ethicsText:
      "Los eventos tecnológicos permiten adquirir conocimiento, comprender las TIC y aprovechar la tecnología de forma responsable para crear oportunidades y proyectos propios."
  },

  en: {
    menu: ["Home", "Event", "Conferences", "Glossary", "Ethics"],

    heroTitle: "We Evolve, We Are Colombia 5.0",
    heroText: "Technology, innovation and AI to transform the future.",

    eventoTitle: "What is Colombia 5.0?",
    eventoText: "Colombia 5.0 is one of the most important tech events in the country.",
    quienesTitle: "Who Are We?",
    quienesText: "We are Colombia 5.0 and we bring technology closer to people.",

    confTitle: "Featured Conferences",
    conf1Title: "Social Media Monetization",
    conf1Text: "Strategies to build personal brand.",
    conf2Title: "Digital Transformation",
    conf2Text: "Evolution through technology.",

    confTag1: "COMPLETED EVENT",
    confTag2: "TECHNOLOGY",
    confBtn: "View conference →",

    glossaryTitle: "Tech Glossary",

    ethicsTitle: "Ethical Reflection",
    ethicsText:
      "Technology events help people learn, understand ICT and use digital tools responsibly to create opportunities."
  }
};

// ==========================
// TRADUCTOR
// ==========================
window.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("translateBtn");
  let lang = "es";

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function applyLanguage(l) {
    const t = translations[l];

    // MENU
    document.querySelectorAll(".menu a").forEach((el, i) => {
      if (t.menu[i]) el.textContent = t.menu[i];
    });

    // HERO
    setText("hero-title", t.heroTitle);
    setText("hero-text", t.heroText);

    // EVENTO
    setText("evento-title", t.eventoTitle);
    setText("evento-text", t.eventoText);
    setText("quienes-title", t.quienesTitle);
    setText("quienes-text", t.quienesText);

    // CONFERENCIAS
    setText("conf-title", t.confTitle);
    setText("conf1-title", t.conf1Title);
    setText("conf1-text", t.conf1Text);
    setText("conf2-title", t.conf2Title);
    setText("conf2-text", t.conf2Text);

    // TAGS
    const tags = document.querySelectorAll(".tag");
    if (tags[0]) tags[0].textContent = t.confTag1;
    if (tags[1]) tags[1].textContent = t.confTag2;

    // BOTONES
    document.querySelectorAll(".btn-card").forEach(b => {
      b.textContent = t.confBtn;
    });

    // GLOSARIO
    setText("glossary-title", t.glossaryTitle);

    // ÉTICA
    setText("ethics-title", t.ethicsTitle);
    setText("ethics-text", t.ethicsText);

    // BOTÓN IDIOMA
    if (btn) btn.textContent = l === "es" ? "EN" : "ES";
  }

  // idioma inicial SIEMPRE
  applyLanguage(lang);

  // botón idioma
  if (btn) {
    btn.addEventListener("click", () => {
      lang = lang === "es" ? "en" : "es";
      applyLanguage(lang);
    });
  }
});

// NAVBAR SCROLL
const navbar = document.querySelector(".navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.style.background =
      window.scrollY > 50 ? "rgba(4,30,66,.95)" : "rgba(4,30,66,.75)";
  });
}

// ANIMACIÓN
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});