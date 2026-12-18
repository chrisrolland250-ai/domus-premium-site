// Footer year
document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

// Menu burger (responsive)
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  // Fermer au clic d’un lien
  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
});


// EmailJS submit handler with redirect to merci.html
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  if (!form) return;

  let sending = false;
  const submitButton = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending || !form.reportValidity()) return;
    if (msg) { msg.textContent = "Envoi en cours…"; msg.style.color = "#bcd0ea"; }

    // honeypot
    const honey = form.querySelector('input[name="company"]');
    if (honey && honey.value.trim() !== "") {
      if (msg) { msg.textContent = "Envoi bloqué (anti-spam)."; msg.style.color = "#ffb4b4"; }
      return false;
    }

    const getVal = (name) => {
      const el = form.querySelector(`[name="${name}"]`);
      return el ? (el.type === "checkbox" ? (el.checked ? "on" : "off") : el.value.trim()) : "";
    };

    const payload = {
      from_name: getVal("Nom") || getVal("name") || "Visiteur",
      reply_to:  getVal("email"),
      message:   getVal("Message") || getVal("message"),
      phone:     getVal("Téléphone") || getVal("telephone") || getVal("phone") || "",
      consent:   getVal("Consentement"),
      subject:   "Nouveau message – Domus Premium",
      site:      window.location.hostname
    };

    sending = true;
    if (submitButton) submitButton.disabled = true;
    try {
      await emailjs.send("service_4358zpr", "template_5mfkcwg", payload);
      window.location.href = "merci.html";
    } catch (err) {
      if (msg) { msg.textContent = "Impossible d’envoyer le message. Réessayez ou écrivez directement à contact@domuspremium.fr."; msg.style.color = "#ffb4b4"; }
      console.error("EmailJS error:", err);
    } finally {
      sending = false;
      if (submitButton) submitButton.disabled = false;
    }
  });
});
