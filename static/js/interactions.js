/* Module 3 : Frappe Hero, Scroll Reveal, Stack avec barres animées, Accordéon, Configurateur & Contact */
(function () {
  // 1. Texte dynamique Hero
  const typingEl = document.getElementById("dynamicTyping");
  if (typingEl) {
    const phrases = [
      "des applications web sur mesure",
      "des plateformes SaaS & fintech",
      "des boutiques e-commerce WhatsApp",
      "des logiciels métiers rapides"
    ];
    let pIdx = 0, cIdx = phrases[0].length, deleting = true;

    function tickTyping() {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(tickTyping, 2200);
          return;
        }
        setTimeout(tickTyping, 46);
      } else {
        cIdx--;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tickTyping, 300);
          return;
        }
        setTimeout(tickTyping, 26);
      }
    }
    setTimeout(tickTyping, 1800);
  }

  // 2. Scroll Reveal chorégraphié
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = Math.min((i % 3) * 65, 160) + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }

  // 3. Explorateur de Stack Interactif avec barres animées
  const STACK_DATA = {
    backend: {
      intro: "Développement d'APIs REST sécurisées, logique métier structurée et intégrations de paiements.",
      items: [
        { name: "Python · Flask", desc: "Applications web, SaaS multi-tenant & consoles admin", level: 94 },
        { name: "Node.js · Fastify 5", desc: "Backends rapides, webhooks et passerelles fintech", level: 88 },
        { name: "Sécurité & Auth", desc: "OAuth Google, 2FA, Bearer/Sessions, CSRF, HMAC", level: 90 },
        { name: "Workflow AI-Assisted", desc: "Livraison accélérée, code propre et tests Pytest", level: 96 }
      ]
    },
    frontend: {
      intro: "Interfaces web modernes, responsives et fluides sur ordinateur comme sur smartphone.",
      items: [
        { name: "HTML5 · CSS3 · Tailwind", desc: "Design soigné, responsive et thèmes clair/sombre", level: 93 },
        { name: "JavaScript Modulaire", desc: "Interactions rapides, filtres dynamiques, Fetch API", level: 91 },
        { name: "Web Apps & PWA", desc: "Expérience fluide et installable directement depuis le navigateur", level: 89 },
        { name: "Intégration APIs & UI", desc: "Tableaux de bord temps réel et parcours utilisateurs optimisés", level: 92 }
      ]
    },
    data: {
      intro: "Bases de données relationnelles fiables et déploiement production maîtrisé.",
      items: [
        { name: "MySQL & SQLAlchemy", desc: "Modélisation multi-tables, migrations & performances", level: 92 },
        { name: "SQLite ACID (WAL)", desc: "Persistance locale robuste et temps de réponse immédiat", level: 94 },
        { name: "Docker & Nginx", desc: "Conteneurisation reproductible et déploiement VPS", level: 86 },
        { name: "Intégrations Externes", desc: "SasPay, Paystack, Stripe, Twilio SMS, TMDB", level: 90 }
      ]
    }
  };

  const stackWrap = document.getElementById("stackTabs");
  const stackIndicator = document.getElementById("stackIndicator");
  const stackPanel = document.getElementById("stackDetailPanel");
  const stackBtns = stackWrap ? stackWrap.querySelectorAll("[data-stack-tab]") : [];

  function syncStackIndicator() {
    window.syncSlidingIndicator?.(stackWrap, stackIndicator);
  }

  function renderStack(key) {
    const data = STACK_DATA[key];
    if (!data || !stackPanel) return;
    stackPanel.style.opacity = "0";
    setTimeout(() => {
      stackPanel.innerHTML = `
        <p style="margin:0; color:var(--ink-secondary); font-size:0.92rem;">${data.intro}</p>
        <div class="stack-grid-mini">
          ${data.items.map((it) => `
            <div class="tech-tile">
              <strong>${it.name}</strong>
              <span>${it.desc}</span>
              <div class="skill-bar"><div class="skill-fill" data-level="${it.level}"></div></div>
            </div>
          `).join("")}
        </div>
      `;
      stackPanel.style.opacity = "1";
      requestAnimationFrame(() => {
        stackPanel.querySelectorAll(".skill-fill").forEach((bar) => {
          bar.style.width = bar.dataset.level + "%";
        });
      });
    }, 90);
  }

  stackBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stackBtns.forEach((b) => b.classList.toggle("active", b === btn));
      syncStackIndicator();
      renderStack(btn.dataset.stackTab);
    });
  });

  // Synchronisation Pipeline Architecture Animé -> Explorateur de Stack
  const archNodes = document.querySelectorAll("[data-arch-tab]");
  archNodes.forEach((node) => {
    node.addEventListener("click", () => {
      archNodes.forEach((n) => n.classList.toggle("active", n === node));
      const targetTab = node.dataset.archTab;
      const matchingBtn = stackWrap && stackWrap.querySelector(`[data-stack-tab="${targetTab}"]`);
      if (matchingBtn) {
        stackBtns.forEach((b) => b.classList.toggle("active", b === matchingBtn));
        syncStackIndicator();
        renderStack(targetTab);
      }
    });
  });

  // Spotlight Bento GPU léger : uniquement sur appareils avec pointeur souris précis (zéro surcoût tactile)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let spotRaf = null;
    document.querySelectorAll(".surface-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (spotRaf) return;
        spotRaf = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
          spotRaf = null;
        });
      }, { passive: true });
    });
  }

  renderStack("backend");
  window.addEventListener("load", syncStackIndicator);
  window.addEventListener("resize", syncStackIndicator);
  document.fonts?.ready?.then(syncStackIndicator);
  setTimeout(syncStackIndicator, 80);

  // 4. Accordéon Interactif Méthode
  const accItems = document.querySelectorAll("#methodAccordion .acc-item");
  accItems.forEach((item) => {
    const trigger = item.querySelector(".acc-trigger");
    const content = item.querySelector(".acc-content");
    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      accItems.forEach((other) => {
        other.classList.remove("open");
        const oc = other.querySelector(".acc-content");
        if (oc) oc.style.maxHeight = "0px";
      });
      if (!isOpen && content) {
        item.classList.add("open");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  // 5. Configurateur de Projet Web (sans prix, sans stack ni délai -> badges live + brief WhatsApp)
  const typeBtns = document.querySelectorAll("[data-est-type]");
  const addonBtns = document.querySelectorAll("[data-addon-label]");
  const estBadgesEl = document.getElementById("estSummaryBadges");
  const estWaBtn = document.getElementById("estWhatsappBtn");

  function updateEstimator() {
    const activeType = document.querySelector("[data-est-type].active");
    if (!activeType) return;

    const typeName = activeType.querySelector("strong").textContent.trim();
    const selectedAddons = [];
    addonBtns.forEach((btn) => {
      if (btn.classList.contains("active")) {
        selectedAddons.push(btn.dataset.addonLabel);
      }
    });

    if (estBadgesEl) {
      estBadgesEl.innerHTML =
        `<span class="est-chip-main">${typeName}</span>` +
        selectedAddons.map((a) => `<span class="est-chip-addon">+ ${a}</span>`).join("");
    }

    if (estWaBtn) {
      const msg =
        `Bonjour NGOMA Global Tech (M. Delicat Ngoma Lawrence),\n\n` +
        `Je souhaite obtenir une proposition personnalisée pour le projet web suivant :\n` +
        `• Solution envisagée : ${typeName}\n` +
        (selectedAddons.length ? `• Modules souhaités : ${selectedAddons.join(", ")}\n` : "") +
        `\nMerci par avance pour votre retour et vos disponibilités afin d'en échanger.\n\nCordialement.`;
      estWaBtn.href = window.buildWhatsAppUrl(msg);
    }
  }

  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      typeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateEstimator();
    });
  });

  addonBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      updateEstimator();
    });
  });

  updateEstimator();

  // 6. Copie rapide Téléphone / Email + Formulaire Contact
  function bindCopy(btnId, labelId, value, toastMsg) {
    document.getElementById(btnId)?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(value);
        const lbl = document.getElementById(labelId);
        if (lbl) {
          lbl.textContent = "Copié ✓";
          lbl.style.color = "var(--emerald)";
          setTimeout(() => { lbl.textContent = "Copier"; lbl.style.color = ""; }, 1800);
        }
        window.showToast(toastMsg);
      } catch (err) {
        window.showToast(value);
      }
    });
  }

  bindCopy("copyPhoneBtn", "copyPhoneLabel", window.NGOMA_BRAND.whatsappDisplay, "Numéro copié !");
  bindCopy("copyEmailBtn", "copyEmailLabel", window.NGOMA_BRAND.email, "Email copié !");

  const scopeChips = document.querySelectorAll("[data-scope]");
  const leadServiceInput = document.getElementById("leadService");
  scopeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      scopeChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      if (leadServiceInput) leadServiceInput.value = chip.dataset.scope;
    });
  });

  document.getElementById("leadForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      full_name: document.getElementById("leadName").value.trim(),
      company: document.getElementById("leadCompany").value.trim(),
      whatsapp: document.getElementById("leadWhatsapp").value.trim(),
      service_type: leadServiceInput ? leadServiceInput.value : "Application Web",
      message: document.getElementById("leadMessage").value.trim(),
    };
    const leadMsg =
      `Bonjour NGOMA Global Tech (M. Delicat Ngoma Lawrence),\n\n` +
      `Je vous contacte depuis votre portfolio NG TECH au sujet d'un projet web :\n` +
      `• Nom : ${payload.full_name}\n` +
      (payload.company ? `• Structure / Activité : ${payload.company}\n` : "") +
      `• WhatsApp : ${payload.whatsapp}\n` +
      `• Type de projet : ${payload.service_type}\n` +
      (payload.message ? `• Précisions : ${payload.message}\n` : "") +
      `\nMerci par avance pour votre retour et vos disponibilités.\n\nCordialement.`;
    const waHref = window.buildWhatsAppUrl(leadMsg);
    const revealSuccess = (toastText) => {
      document.getElementById("leadWaLink").href = waHref;
      document.getElementById("leadSuccess").style.display = "block";
      e.target.reset();
      window.showToast(toastText);
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 404 || res.status === 405) {
        revealSuccess("Demande prête : cliquez ci-dessous pour envoyer sur WhatsApp.");
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        window.showToast(data.error || "Erreur lors de l'envoi.");
        return;
      }
      revealSuccess("Votre message a bien été enregistré.");
    } catch (err) {
      revealSuccess("Demande prête : cliquez ci-dessous pour envoyer sur WhatsApp.");
    }
  });
})();
