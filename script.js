// Add your real destination URLs here.
const PROFILE_LINKS = {
  whatsapp: "https://wa.me/21629138281",
  instagram: "https://www.instagram.com/rekik_raafet/",
  email: "rekikraafet17@gmail.com",
  discord: "https://discord.com/users/752948812284297258",
  github: "https://github.com/rooufa",
  linkedin: "https://www.linkedin.com/in/raafet-rekik-1530ba17a"
};

const LINK_DEFS = [
  ["whatsapp", "WA", "WhatsApp", "Message me", "+216 29 138 281 · +216 24 237 141"],
  ["instagram", "IG", "Instagram", "Social profile", "@rekik_raafet"],
  ["email", "@", "Email", "Get in touch", "rekikraafet17@gmail.com"],
  ["discord", "DS", "Discord", "Connect with me", "ID: 752948812284297258"],
  ["github", "GH", "GitHub", "Code & projects", "github.com/rooufa"],
  ["linkedin", "in", "LinkedIn", "Professional profile", "in/raafet-rekik-1530ba17a"]
];

const grid = document.getElementById("socialLinks");
const toast = document.getElementById("toast");
let toastTimer;

function notify(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

LINK_DEFS.forEach(([key, icon, label, sub, detail]) => {
  const a = document.createElement("a");
  a.className = "social";
  a.href = PROFILE_LINKS[key] || "#";
  a.innerHTML = `<span class="ico">${icon}</span><span class="social-body"><b>${label}</b><small class="social-sub">${sub}</small><small class="social-detail">${detail}</small></span><span class="social-arrow">↗</span>`;

  a.addEventListener("click", (e) => {
    if (!PROFILE_LINKS[key]) {
      e.preventDefault();
      notify(`Add your ${label} destination URL in PROFILE_LINKS inside script.js.`);
    } else if (key !== "email") {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  });

  if (key === "email" && PROFILE_LINKS.email && !PROFILE_LINKS.email.startsWith("mailto:")) {
    a.href = "mailto:" + PROFILE_LINKS.email;
  }

  grid.appendChild(a);
});

document.getElementById("emailCta").addEventListener("click", (e) => {
  if (!PROFILE_LINKS.email) {
    e.preventDefault();
    notify("Add your email address in PROFILE_LINKS inside script.js.");
  } else {
    e.preventDefault();
    location.href = PROFILE_LINKS.email.startsWith("mailto:")
      ? PROFILE_LINKS.email
      : "mailto:" + PROFILE_LINKS.email;
  }
});

// Optional: add a Formspree or Web3Forms endpoint here for direct submissions.
// If left empty, the form opens the visitor's email client with their message pre-filled.
const CONTACT_FORM_ENDPOINT = "";

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!CONTACT_FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      location.href = `mailto:${PROFILE_LINKS.email}?subject=${subject}&body=${body}`;
      notify("Opening your email client...");
      return;
    }

    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message })
      });
      if (res.ok) {
        contactForm.reset();
        notify("Message sent! Thank you for reaching out.");
      } else {
        notify("Could not send message. Please use the email link instead.");
      }
    } catch {
      notify("Network error. Please use the email link instead.");
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    });
  });
}

// Copy-to-clipboard buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.getAttribute("data-copy");
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      notify(`Copied: ${value}`);
    } catch {
      notify(`Copy failed — ${value}`);
    }
  });
});

// Scroll-reveal animations
const revealTargets = document.querySelectorAll(".section-head, .card, .social, .contact");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// Active nav link highlight on scroll
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".navlinks a");
window.addEventListener(
  "scroll",
  () => {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 140) {
        current = sec.getAttribute("id") || "";
      }
    });
    navItems.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  },
  { passive: true }
);

// EN / FR language toggle
const TRANSLATIONS = {
  en: {
    nav_about: "About",
    nav_links: "Links",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_contact: "Contact",
    certs_title: "Education & Coursework"
  },
  fr: {
    nav_about: "À propos",
    nav_links: "Liens",
    nav_experience: "Expérience",
    nav_projects: "Projets",
    nav_contact: "Contact",
    certs_title: "Formation & Cours"
  }
};

let currentLang = "en";
const langToggle = document.getElementById("langToggle");
if (langToggle) {
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "fr" : "en";
    langToggle.textContent = currentLang === "en" ? "FR" : "EN";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && TRANSLATIONS[currentLang][key]) {
        el.textContent = TRANSLATIONS[currentLang][key];
      }
    });
    notify(currentLang === "fr" ? "Langue : Français" : "Language: English");
  });
}
