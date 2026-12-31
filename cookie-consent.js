/* Mamjiz: un choix pour les traceurs facultatifs des formulaires du site.
   Ce choix ne vaut PAS consentement à la prospection ni au suivi des e-mails. */
(() => {
  "use strict";
  const KEY = "mamjiz_cookie_preferences_v1";
  const VERSION = 1;
  const MAX_AGE = 183 * 24 * 60 * 60 * 1000;
  let memory = null;
  let started = false;
  let expiryTimer;
  let previousFocus = null;
  const forms = [...document.querySelectorAll(".ml-embedded[data-form]")];
  const prompts = [...document.querySelectorAll(".mamjiz-form-consent")];
  const read = () => {
    let candidate = memory;
    for (const storageName of ["localStorage", "sessionStorage"]) {
      try {
        const raw = window[storageName].getItem(KEY);
        const stored = raw ? JSON.parse(raw) : null;
        if (stored && (!candidate || stored.at > candidate.at)) candidate = stored;
      } catch (_) {}
    }
    if (!candidate || candidate.version !== VERSION ||
        typeof candidate.forms !== "boolean" ||
        !Number.isFinite(candidate.at) || candidate.at > Date.now() ||
        Date.now() - candidate.at >= MAX_AGE) return null;
    return candidate;
  };
  const save = (allow) => {
    memory = {version:VERSION, forms:allow, at:Date.now()};
    try {
      localStorage.setItem(KEY, JSON.stringify(memory));
      try { sessionStorage.removeItem(KEY); } catch (_) {}
    } catch (_) {
      try { localStorage.removeItem(KEY); } catch (_) {}
      try { sessionStorage.setItem(KEY, JSON.stringify(memory)); } catch (_) {}
    }
  };
  const banner = document.createElement("section");
  banner.className = "mamjiz-cookie-banner";
  banner.id = "mamjiz-cookie-banner";
  banner.hidden = true;
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-labelledby", "mamjiz-cookie-title");
  banner.innerHTML = '<h2 id="mamjiz-cookie-title" tabindex="-1">Tes choix de cookies</h2>' +
    '<p>Mamjiz utilise les cookies nécessaires au fonctionnement du site. Avec ton accord, les formulaires intégrés MailerLite et Google reCAPTCHA peuvent charger leurs traceurs non nécessaires. Tu peux refuser et demander tes cadeaux par e-mail.</p>' +
    '<p>Ton choix ne concerne pas les e-mails marketing ni leur suivi. <a href="/politique-confidentialite/#cookies">En savoir plus</a>.</p>' +
    '<div class="mamjiz-cookie-actions"><button type="button" data-choice="refuse">Tout refuser</button><button type="button" data-choice="accept">Tout accepter</button></div>';
  document.body.append(banner);
  function show(focus) {
    previousFocus = focus ? document.activeElement : null;
    banner.hidden = false;
    if (focus) banner.querySelector("h2").focus();
  }
  function hide() {
    banner.hidden = true;
    if (previousFocus && previousFocus.isConnected) previousFocus.focus();
    previousFocus = null;
  }
  function loadForms() {
    if (started || !forms.length) return;
    started = true;
    window.ml = window.ml || function() { (window.ml.q = window.ml.q || []).push(arguments); };
    window.ml("account", "2702521");
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://assets.mailerlite.com/js/universal.js";
    script.id = "mamjiz-mailerlite-loader";
    script.onerror = () => {
      forms.forEach(form => form.hidden = true);
      prompts.forEach(prompt => {
        prompt.hidden = false;
        prompt.textContent = "Le formulaire ne se charge pas. Tu peux utiliser le lien de demande par e-mail ci-dessous.";
      });
    };
    document.head.append(script);
  }
  function apply() {
    const choice = read();
    const allowed = choice?.forms === true;
    forms.forEach(form => form.hidden = !allowed);
    prompts.forEach(prompt => prompt.hidden = allowed);
    if (!allowed && started) {
      // Remove any previously started embedded service by reloading with default-deny.
      window.location.reload();
      return;
    }
    if (allowed) loadForms();
    clearTimeout(expiryTimer);
    if (choice) {
      expiryTimer = setTimeout(apply, Math.min(2147483647, Math.max(1000, MAX_AGE - (Date.now() - choice.at))));
      hide();
    } else show(false);
  }
  banner.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
    save(button.dataset.choice === "accept");
    apply();
  }));
  document.querySelectorAll("[data-mamjiz-cookie-settings]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => show(true));
  });
  window.addEventListener("storage", event => {
    if (event.key === KEY || event.key === null) {
      memory = null;
      try { sessionStorage.removeItem(KEY); } catch (_) {}
      apply();
    }
  });
  window.addEventListener("pageshow", event => { if (event.persisted) apply(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !read()) apply();
  });
  apply();
})();
