/* ============================================================
   GHOSTZ223 — Portfolio de Zoumana Mariko
   Script principal : rendu des données, interactions,
   animations, formulaire de contact.
   ============================================================ */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Rendu des sections à partir des données ---------- */
  renderSkills();
  renderProjects();
  renderFilters();
  renderServices();
  renderTimeline();
  renderTechnologies();
  renderSocials();
  initForm();

  /* ---------- Interactions globales ---------- */
  initNav();
  initAppMode();
  initReveal();
  initParticles();
  initTerminal();
});

/* ============================================================
   RENDU DES DONNÉES
   ============================================================ */

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = SKILLS.map(
    (s, i) => `
    <article class="skill-card reveal" style="--d:${(i % 3) * 0.08}s">
      <div class="skill-head">
        <span class="skill-ico">${s.icon}</span>
        <div>
          <h3>${s.title}</h3>
          <span class="count">${s.count} compétences</span>
        </div>
      </div>
      <div class="skill-badges">
        ${s.badges.map((b) => `<span class="skill-badge">${b}</span>`).join("")}
      </div>
      ${s.note ? `<p class="skill-note"><span>🛡️</span>${s.note}</p>` : ""}
    </article>`
  ).join("");
}

function renderFilters() {
  const wrap = document.getElementById("filters");
  wrap.innerHTML = FILTERS.map(
    (f, i) => `
    <button class="filter-btn ${f.key === "all" ? "active" : ""}" data-filter="${f.key}" ${i === 0 ? 'aria-label="Filtrer : Tous les projets"' : ""}>
      ${f.label}
    </button>`
  ).join("");

  wrap.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      wrap.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      filterProjects(btn.dataset.filter);
    });
  });
}

const STATUS_STYLE = {
  building: "st-building",
  concept: "st-concept",
  lab: "st-lab",
  exp: "st-exp",
};

function projectCard(p) {
  const st = STATUS_STYLE[p.status.tone] || STATUS_STYLE.building;
  const githubBtn = p.github
    ? `<a class="btn btn-ghost btn-sm" href="${p.github}" target="_blank" rel="noopener" aria-label="GitHub — ${p.title}">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
        GitHub
      </a>`
    : "";
  const external = /^https?:\/\//.test(p.link);
  const targetAttr = external ? ' target="_blank" rel="noopener"' : "";
  return `
  <article class="project-card" data-cats="${p.categories.join(" ")}">
    <div class="project-media">
      <img src="${p.image}" alt="Visuel du projet ${p.title}" loading="lazy">
      <span class="project-status ${st}"><span class="st-dot"></span>${p.status.label}</span>
    </div>
    <div class="project-body">
      <span class="project-cat">${p.categoryLabel}</span>
      <h3>${p.title}</h3>
      <p class="project-desc">${p.description}</p>
      <div class="project-tech">${p.technologies.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="project-actions">
        <a class="btn btn-primary btn-sm" href="${p.link}"${targetAttr} aria-label="Voir le projet ${p.title}">Voir le projet
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
        </a>
        ${githubBtn}
      </div>
    </div>
  </article>`;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = PROJECTS.map(projectCard).join("");
}

function filterProjects(filter) {
  document.querySelectorAll(".project-card").forEach((card) => {
    const show = filter === "all" || card.dataset.cats.split(" ").includes(filter);
    card.classList.toggle("hide", !show);
    if (show) {
      card.classList.remove("fade-in");
      void card.offsetWidth; // relance l'animation
      card.classList.add("fade-in");
    }
  });
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map(
    (s, i) => `
    <article class="service-card reveal" style="--d:${i * 0.08}s">
      <div class="service-head">
        <span class="service-ico">${s.icon}</span>
        <h3>${s.title}</h3>
      </div>
      <p>${s.text}</p>
      <div class="service-tags">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <a class="btn btn-primary btn-sm" href="${s.link}" target="_blank" rel="noopener">${s.linkLabel}
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
      </a>
    </article>`
  ).join("");
}

function renderTimeline() {
  const tl = document.getElementById("timeline");
  tl.innerHTML = TIMELINE.map(
    (t) => `
    <li class="${t.current ? "is-current" : ""}">
      <span class="j-num">étape ${t.num}</span>
      <h3>${t.title}</h3>
      <p>${t.text}</p>
    </li>`
  ).join("");
}

function renderTechnologies() {
  const grid = document.getElementById("tech-chips");
  if (!grid) return;
  grid.innerHTML = TECHNOLOGIES.map((t) => {
    const img = t.icon
      ? `<img src="https://cdn.simpleicons.org/${t.icon}/${encodeURIComponent(t.color)}" alt="" width="14" height="14" loading="lazy" onerror="this.remove()">`
      : `<span class="t-dot" style="background:${t.color}"></span>`;
    return `<span class="tech-chip">${img}${t.name}</span>`;
  }).join("");
}

const SOCIAL_ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.94 0A12 12 0 1 0 24 12 12 12 0 0 0 11.94 0Zm5.87 8.16-1.97 9.3c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.4a.76.76 0 0 1-.6.29l.21-3.05 5.56-5.02c.24-.21-.05-.33-.37-.12l-6.87 4.33-2.96-.93c-.64-.2-.66-.64.14-.95l11.57-4.46c.53-.2 1 .12.83.91Z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.42-.07-.12-.27-.2-.57-.35ZM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.9c0 5.45-4.44 9.87-9.89 9.87Zm8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.9 0-3.18-1.24-6.16-3.47-8.4Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 7 8.4 5.6a1.5 1.5 0 0 0 1.2 0L21 7"/></svg>`,
};

function renderSocials() {
  const socials = [
    { key: "github", label: "GitHub", url: CONFIG.github },
    { key: "telegram", label: "Telegram", url: CONFIG.telegram },
    { key: "whatsapp", label: "Chaîne WhatsApp", url: CONFIG.whatsappChannel },
  ];

  /* Hero + menu mobile : boutons icônes */
  const hero = document.getElementById("hero-socials");
  const mobile = document.getElementById("menu-socials");
  const html = socials
    .map(
      (s) => `
    <a class="social-btn" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">
      ${SOCIAL_ICONS[s.key]}
    </a>`
    )
    .join("");
  hero.innerHTML = html;
  mobile.innerHTML = html;

  /* Canaux de contact (rendus depuis CONFIG) */
  const channels = document.getElementById("contact-channels");
  if (channels) {
    const items = [
      { key: "github", label: "GitHub", sub: "Mes projets et expérimentations", url: CONFIG.github },
      { key: "telegram", label: "Telegram", sub: "Réponse rapide", url: CONFIG.telegram },
      { key: "whatsapp", label: "WhatsApp", sub: CONFIG.whatsappNumber, url: waLink(CONFIG.whatsappContactMessage) },
      { key: "whatsapp", label: "Chaîne WhatsApp", sub: "Mes actualités et projets", url: CONFIG.whatsappChannel },
      { key: "mail", label: "Email", sub: CONFIG.email, url: `mailto:${CONFIG.email}` },
    ];
    channels.innerHTML = items
      .map(
        (c) => `
      <a class="contact-channel" href="${c.url}" ${c.key !== "mail" ? 'target="_blank" rel="noopener"' : ""}>
        <span class="c-ico">${SOCIAL_ICONS[c.key]}</span>
        <div><b>${c.label}</b><small>${c.sub}</small></div>
      </a>`
      )
      .join("");
  }

  /* Liens du footer (rendus depuis CONFIG) */
  const footerLinks = document.getElementById("footer-links");
  if (footerLinks) {
    footerLinks.innerHTML = `
      <li><a href="${CONFIG.github}" target="_blank" rel="noopener">GitHub</a></li>
      <li><a href="${CONFIG.telegram}" target="_blank" rel="noopener">Telegram</a></li>
      <li><a href="#contact">Contact</a></li>`;
  }
}

/* ============================================================
   NAVIGATION
   ============================================================ */

function initNav() {
  const navbar = document.getElementById("navbar");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobile-menu");
  const progress = document.getElementById("scroll-progress");
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* État au scroll : fond, progression, bouton retour haut */
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    document.getElementById("back-top").classList.toggle("show", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  const closeMenu = () => {
    menu.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    navbar.classList.remove("menu-open");
    document.body.style.overflow = "";
  };
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("open");
    menu.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    navbar.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

  /* Lien actif selon la section visible */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[data-target], .mobile-menu a[data-target]");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) => {
            const active = l.dataset.target === id;
            l.classList.toggle("active", active);
            if (active) l.setAttribute("aria-current", "true");
            else l.removeAttribute("aria-current");
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* Bouton CV : lien réel s'il existe, sinon message "bientôt" */
  document.querySelectorAll("#cv-btn, #cv-btn-mobile").forEach((cvBtn) => {
    if (CONFIG.cvUrl) {
      cvBtn.setAttribute("href", CONFIG.cvUrl);
      const soon = cvBtn.querySelector(".soon");
      if (soon) soon.remove();
    } else {
      cvBtn.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Le CV sera bientôt disponible 👀");
      });
    }
  });

  /* Retour en haut */
  document.getElementById("back-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ============================================================
   ANIMATIONS AU SCROLL
   ============================================================ */

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ============================================================
   PARTICULES (hero)
   ============================================================ */

function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ctx = canvas.getContext("2d");
  const hero = document.getElementById("home");
  let particles = [];
  let w, h, raf;
  const N = 46;

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    w = canvas.width = rect.width;
    h = canvas.height = rect.height;
    particles = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d = Math.hypot(dx, dy);
        if (d < 120) {
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.12 * (1 - d / 120)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(34, 211, 238, 0.5)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };

  /* Pause quand le hero n'est pas visible (perf) */
  let visible = true;
  const heroIO = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { raf = requestAnimationFrame(draw); } else { cancelAnimationFrame(raf); }
  }, { threshold: 0 });
  heroIO.observe(hero);

  resize();
  draw();
  window.addEventListener("resize", resize);
}

/* ============================================================
   TERMINAL (hero)
   ============================================================ */

const TERMINAL_LINES = [
  { cls: "p", text: "ghostz223@ghost-lab:~$ whoami" },
  { cls: "", text: "zoumana_mariko" },
  { cls: "p", text: "ghostz223@ghost-lab:~$ echo $PASSION" },
  { cls: "c", text: "tech • code • ia • linux • cybersécurité" },
  { cls: "p", text: "ghostz223@ghost-lab:~$ ls ~/projects" },
  { cls: "k", text: "ghosthub/  edunote/  firechat/  nexusai/  lab/" },
];

function initTerminal() {
  const body = document.getElementById("terminal-body");
  if (!body || window.matchMedia("(max-width: 1024px)").matches) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) {
    body.innerHTML = TERMINAL_LINES.map((l) => `<div class="line ${l.cls}">${l.text}</div>`).join("");
    return;
  }

  const cursorEl = document.createElement("span");
  cursorEl.className = "terminal-cursor";
  body.innerHTML = `<div class="line ${TERMINAL_LINES[0].cls}">${TERMINAL_LINES[0].text}</div>`;
  body.appendChild(cursorEl);
  let li = 1;

  const typeLine = () => {
    if (li >= TERMINAL_LINES.length) return; // le curseur continue de clignoter
    const line = TERMINAL_LINES[li];
    const div = document.createElement("div");
    div.className = `line ${line.cls}`;
    body.insertBefore(div, cursorEl);
    const text = line.text;
    let i = 0;
    const t = setInterval(() => {
      div.textContent = text.slice(0, ++i);
      body.appendChild(cursorEl); // le curseur suit la frappe
      if (i >= text.length) {
        clearInterval(t);
        li++;
        setTimeout(typeLine, 320);
      }
    }, 18);
  };
  setTimeout(typeLine, 700);
}

/* ============================================================
   MODE APP (mobile) : une section par onglet
   ============================================================ */

const APP_QUERY = window.matchMedia("(max-width: 768px)");
const APP_SCREENS = ["home", "apropos", "projets", "services", "contact"];

function initAppMode() {
  const tabs = document.querySelectorAll(".app-tab");
  const sections = document.querySelectorAll("main > section[id]");
  if (!tabs.length) return;

  const show = (id, push = false) => {
    if (!APP_SCREENS.includes(id)) id = "home";
    document.body.dataset.screen = id;
    sections.forEach((s) => s.classList.toggle("app-active", s.id === id));
    tabs.forEach((t) => {
      if (t.dataset.target === id) t.setAttribute("aria-current", "page");
      else t.removeAttribute("aria-current");
    });
    if (push && location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const apply = () => {
    const on = APP_QUERY.matches;
    document.body.classList.toggle("app-mode", on);
    if (on) {
      show((location.hash || "#home").slice(1));
    } else {
      sections.forEach((s) => s.classList.remove("app-active"));
    }
  };

  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.target, true)));

  /* Les liens internes (#section) changent d'écran au lieu de faire défiler */
  document.addEventListener("click", (e) => {
    if (!APP_QUERY.matches) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!APP_SCREENS.includes(id)) return;
    e.preventDefault();
    show(id, true);
  });

  APP_QUERY.addEventListener("change", apply);
  apply();
}

/* ============================================================
   FORMULAIRE DE CONTACT (validation + anti-spam honeypot)
   ============================================================ */

function initForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const name = document.getElementById("cf-name");
  const email = document.getElementById("cf-email");
  const message = document.getElementById("cf-message");
  const honey = document.getElementById("cf-website");
  const status = document.getElementById("form-status");

  const setInvalid = (field, invalid) => field.closest(".field").classList.toggle("invalid", invalid);

  const validate = () => {
    let ok = true;
    const nameOk = name.value.trim().length >= 2;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    const msgOk = message.value.trim().length >= 10;
    setInvalid(name, !nameOk); setInvalid(email, !emailOk); setInvalid(message, !msgOk);
    if (!nameOk || !emailOk || !msgOk) ok = false;
    return ok;
  };

  [name, email, message].forEach((f) =>
    f.addEventListener("input", () => {
      setInvalid(f, false);
      status.textContent = "";
      status.className = "form-status";
    })
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    /* Anti-spam : champ caché rempli par les bots */
    if (honey.value.trim() !== "") {
      showToast("Message détecté comme spam — non envoyé.");
      form.reset();
      return;
    }
    if (!validate()) {
      status.textContent = "⚠️ Merci de vérifier les champs du formulaire.";
      status.className = "form-status bad";
      return;
    }

    /* Le site est statique : le message est préparé dans le client mail.
       Pour un envoi automatique, brancher ici un fetch() vers un service. */
    const subject = encodeURIComponent(`[Portfolio] Message de ${name.value.trim()}`);
    const body = encodeURIComponent(
      `${message.value.trim()}\n\n— ${name.value.trim()} (${email.value.trim()})`
    );
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;

    status.textContent = "Ton application mail s'ouvre avec le message prérempli — il ne reste plus qu'à l'envoyer.";
    status.className = "form-status ok";
    showToast("Ouverture de ton client mail…");
  });
}

/* ============================================================
   TOASTS
   ============================================================ */

function showToast(text) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    wrap.setAttribute("aria-live", "polite");
    document.body.appendChild(wrap);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="t-ico">✦</span><span>${text}</span>`;
  wrap.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("out");
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}
