/* ==========================================================================
   Portfolio-Book — Pierrick Bapicot
   Navigation, Modales accessibles & Validation du formulaire
   ========================================================================== */

(() => {
  /* 1. Menu mobile */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Mise en avant du lien actif au scroll */
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));

  /* 3. Modales accessibles (Projets & Veille) */
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  let lastFocused = null;

  const modalContent = {
    "proj-arabelle": {
      title: "Arabelle Solutions — Plateforme interne de suivi de projet",
      html: `
        <p><span class="badge badge--dark">Stage S4 (avr.–juin 2026) &amp; Alternance (depuis août 2026)</span></p>
        <p><strong>Contexte :</strong> Au sein du service informatique d'Arabelle Solutions (Belfort), je contribue au développement d'une plateforme interne de suivi avancé des projets liés aux centrales.</p>
        <p><em>Pour des raisons de confidentialité industrielle, aucune capture interne ni code source ne peut être publié.</em></p>
        <h3>Missions réalisées</h3>
        <ul>
          <li><strong>Stage de BUT2 (avril – juin 2026) :</strong> Conception et développement d'un <strong>graphe dynamique de relations</strong> permettant de visualiser clairement les dépendances entre les différents modules de la plateforme.</li>
          <li><strong>Alternance (depuis août 2026) :</strong> Travail de fond sur la <strong>base de données MySQL</strong> — conception d'un nouveau schéma, écriture des procédures de migration et validation complète par tests avant bascule en production.</li>
        </ul>
        <h3>Défis techniques &amp; compétences mobilisées</h3>
        <ul>
          <li>Garantir l'intégrité des données existantes lors de la migration de schéma.</li>
          <li>S'intégrer dans une architecture existante mêlant <strong>front PHP</strong>, <strong>back Java</strong> et <strong>MySQL</strong>.</li>
          <li>Travailler en autonomie tout en échangeant régulièrement avec l'équipe pour valider les choix techniques.</li>
        </ul>
      `
    },
    "proj-popcon": {
      title: "Belfort Pop Con — Plateforme de gestion d'événement",
      html: `
        <p><span class="badge">BUT2 · SAÉ S3-S4 · Équipe de 4</span></p>
        <img src="assets/popcon_map.jpg" alt="Carte interactive de Belfort Pop Con" width="960" height="600" style="width:100%; max-height:380px; object-fit:cover; border-radius:8px; border:2px solid var(--border); box-shadow:var(--shadow-sm); margin:12px 0 16px;">
        <p><strong>Objectif :</strong> Créer une plateforme web complète pour organiser une convention pop culture, utilisable par trois profils : visiteurs, prestataires et administrateurs.</p>
        <h3>Fonctionnalités clés</h3>
        <ul>
          <li><strong>Carte interactive (OpenLayers) :</strong> repérage des stands et zones de l'événement.</li>
          <li><strong>Programmation &amp; activités :</strong> consultation du planning, inscriptions et gestion d'équipes.</li>
          <li><strong>Billetterie &amp; boutiques :</strong> panier, achat de billets et gestion des boutiques prestataires.</li>
          <li><strong>Administration &amp; multilingue :</strong> suivi des ventes/statistiques, support et interface traduite (Vue I18n).</li>
        </ul>
        <h3>Architecture &amp; Stack</h3>
        <p><strong>Frontend :</strong> Vue 3, Vite, Pinia, Vue Router, Tailwind CSS, OpenLayers.<br>
        <strong>Backend :</strong> Node.js, Express, MySQL, authentification JWT + bcrypt, documentation Swagger.</p>
        <p><a href="https://github.com/Pierrick-B/SAE-S3-S4" target="_blank" rel="noopener noreferrer">Voir le dépôt GitHub &amp; le README complet ↗</a></p>
      `
    },
    "proj-quixo": {
      title: "Quixo — Jeu de plateau numérique en Java",
      html: `
        <p><span class="badge badge--year">BUT1 (1re année) · SAÉ S2 · Équipe de 5</span></p>
        <img src="assets/quixo_menu.png" alt="Menu principal du jeu Quixo" style="width:100%; max-height:380px; object-fit:contain; border-radius:8px; border:2px solid var(--border); box-shadow:var(--shadow-sm); background:var(--bg); margin:12px 0 16px;">
        <p><strong>Objectif :</strong> Adapter numériquement le jeu de stratégie Quixo (plateau 5×5 où les joueurs déplacent et poussent des rangées de cubes pour aligner 5 symboles).</p>
        <h3>Démarche &amp; contribution</h3>
        <ul>
          <li>Rédaction du cahier des charges, des spécifications fonctionnelles/techniques et du diagramme de Gantt.</li>
          <li>Développement en <strong>Java</strong> avec le framework <strong>Boardifier</strong> (architecture MVC et interface graphique).</li>
          <li><strong>Intelligence de jeu (Hard Bot) :</strong> conception de la logique décisionnelle du bot difficile pour évaluer les coups possibles et privilégier les alignements stratégiques ou le blocage de l'adversaire.</li>
        </ul>
        <p><a href="https://github.com/Pierrick-B/Quixo" target="_blank" rel="noopener noreferrer">Voir le dépôt GitHub ↗</a></p>
      `
    },
    "proj-sae345": {
      title: "Site e-commerce de boissons — SAÉ 345",
      html: `
        <p><span class="badge badge--year">BUT1 (1re année) · SAÉ 345 · Équipe de 4</span></p>
        <img src="assets/sae345_commandes.png" alt="Suivi des commandes clients sur le site e-commerce SAÉ 345" style="width:100%; max-height:380px; object-fit:contain; border-radius:8px; border:2px solid var(--border); box-shadow:var(--shadow-sm); background:var(--bg); margin:12px 0 16px;">
        <p><strong>Objectif :</strong> Concevoir une première application web dynamique de vente en ligne reliée à une base de données relationnelle.</p>
        <h3>Ce que j'y ai appris</h3>
        <ul>
          <li>Structuration MVC avec <strong>Python / Flask</strong> (contrôleurs, templates Jinja2, fichiers statiques).</li>
          <li>Modélisation et requêtage <strong>SQL</strong> (script d'initialisation, gestion des articles et commandes).</li>
        </ul>
        <p><a href="https://github.com/Pierrick-B/sae345" target="_blank" rel="noopener noreferrer">Voir le dépôt GitHub ↗</a></p>
      `
    },
    "veille-ia": {
      title: "IA générative & assistants de code (Claude Code, Codex, Antigravity)",
      html: `
        <p><span class="badge">Veille continue · IA &amp; Outils Dev</span></p>
        <p>Les assistants de développement évoluent très vite : on passe de la simple autocomplétion à de véritables <strong>agents capables de lire un dépôt, exécuter des tests et proposer des refactorings</strong>.</p>
        <h3>Ce que je surveille particulièrement</h3>
        <ul>
          <li>Les workflows agentiques (<strong>Claude Code</strong>, <strong>Codex</strong>, <strong>Antigravity</strong>) et leur intégration dans un cycle de dev propre (revue de code, tests, garde-fous).</li>
          <li>L'équilibre entre gain de productivité et maîtrise réelle du code produit : garder un esprit critique et comprendre chaque ligne validée.</li>
        </ul>
        <p><strong>Sources :</strong> Podcast <a href="https://www.youtube.com/@Underscore_" target="_blank" rel="noopener noreferrer">Underscore_ ↗</a>, et sur Reddit : <code>r/ClaudeAI</code>, <code>r/Anthropic</code>, <code>r/google_antigravity</code>, <code>r/GithubCopilot</code>, <code>r/MistralAI</code>, <code>r/ArtificialInteligence</code>.</p>
      `
    },
    "veille-cyber": {
      title: "Cybersécurité & failles applicatives",
      html: `
        <p><span class="badge">Veille continue · Sécurité</span></p>
        <p>En tant que développeur travaillant sur des applications web et des bases de données, suivre l'actualité des failles (injections, mauvaise gestion des droits, dépendances compromises) est indispensable.</p>
        <h3>Points d'attention au quotidien</h3>
        <ul>
          <li>Hygiène de base en développement : requêtes préparées, hachage des mots de passe, principe du moindre privilège et gestion stricte des secrets.</li>
          <li>Analyse de retours d'expérience et de post-mortems partagés dans <strong>Underscore_</strong> et sur <code>r/cybersecurity</code> et <code>r/developpeurs</code>.</li>
        </ul>
      `
    },
    "veille-data": {
      title: "Données, statistiques & tendances de l'écosystème IT",
      html: `
        <p><span class="badge">Veille continue · Data &amp; Écosystème</span></p>
        <p>En lien avec ma coloration <strong>parcours C (gestion des données &amp; IA)</strong>, je m'intéresse aux études chiffrées sur l'évolution du secteur informatique : adoption des langages, performances web, tendances du marché et usages réels des développeurs.</p>
        <p>Croiser ces données avec des retours terrain (Reddit, enquêtes annuelles, podcasts) permet de prendre du recul au-delà des effets de mode.</p>
      `
    }
  };

  function openModal(key) {
    const data = modalContent[key];
    if (!data || !modalBackdrop) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-modal")));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("open")) {
        closeLightbox();
      } else if (modalBackdrop?.classList.contains("open")) {
        closeModal();
      }
    }
  });

  /* 3b. Lightbox pour agrandir les images (cartes & modales) */
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox-backdrop";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Aperçu agrandi de l'image");
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Fermer l'aperçu">×</button>
    <img class="lightbox-img" src="" alt="">
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector(".lightbox-img");
  const lightboxClose = lightbox.querySelector(".lightbox-close");

  function openLightbox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || "";
    lightbox.classList.add("open");
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
  }

  document.addEventListener("click", (e) => {
    const img = e.target.closest(".project-thumb-visual img, .modal-body img");
    if (img) openLightbox(img);
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* 4. Validation & envoi du formulaire de contact (Formspree / Web3Forms) */
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";

      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const message = form.querySelector("#message").value.trim();
      const rgpd = form.querySelector("#rgpd").checked;

      if (!name || !email || !message) {
        statusEl.textContent = "Merci de remplir tous les champs obligatoires (*).";
        statusEl.classList.add("error");
        return;
      }

      if (!rgpd) {
        statusEl.textContent = "Merci de cocher la case RGPD pour autoriser le traitement de votre message.";
        statusEl.classList.add("error");
        return;
      }

      const action = form.getAttribute("action");
      if (!action || action.includes("VOTRE_ID_FORMSPREE")) {
        statusEl.textContent = "Formulaire prêt ! Il ne reste qu'à renseigner votre endpoint Formspree/Web3Forms dans index.html.";
        statusEl.classList.add("success");
        return;
      }

      try {
        statusEl.textContent = "Envoi en cours…";
        const res = await fetch(action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (res.ok) {
          form.reset();
          statusEl.textContent = "Message envoyé avec succès ! Je vous répondrai rapidement.";
          statusEl.classList.add("success");
        } else {
          throw new Error("Erreur serveur");
        }
      } catch {
        statusEl.textContent = "Une erreur est survenue. Vous pouvez m'écrire directement à pierrickbapicot@gmail.com.";
        statusEl.classList.add("error");
      }
    });
  }
})();
