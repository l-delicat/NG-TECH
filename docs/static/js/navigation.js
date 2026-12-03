/* Module 2 : Navbar architecturale pleine largeur, ligne dorée glissante, thème & Ctrl+K */
(function () {
  const projects = window.REAL_PROJECTS || [];

  // 1. Bascule Mode Graphite / Mode Clair avec icônes SVG nettes
  const themeBtn = document.getElementById("themeToggleBtn");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");

  function syncThemeIcons() {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    if (iconSun) iconSun.style.display = cur === "dark" ? "block" : "none";
    if (iconMoon) iconMoon.style.display = cur === "light" ? "block" : "none";
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ngoma_theme", next);
    syncThemeIcons();
    window.showToast(next === "light" ? "Mode clair activé" : "Mode graphite activé");
  }

  themeBtn?.addEventListener("click", toggleTheme);
  syncThemeIcons();

  // 2. Compactage fluide de la navbar au scroll + ligne dorée glissante
  const header = document.getElementById("siteHeader");
  const navWrap = document.getElementById("navLinks");
  const navUnderline = document.getElementById("navUnderline");
  const navLinks = navWrap ? Array.from(navWrap.querySelectorAll("[data-nav-section]")) : [];

  function moveUnderline(link) {
    if (!navUnderline || !link) return;
    navUnderline.style.opacity = "1";
    navUnderline.style.width = (link.offsetWidth - 28) + "px";
    navUnderline.style.transform = `translateX(${link.offsetLeft + 14}px)`;
  }

  function updateScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 24);

    const bar = document.getElementById("scrollProgress");
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";

    if (!navLinks.length) return;
    const mid = y + 240;
    let active = null;
    navLinks.forEach((link) => {
      const sec = document.getElementById(link.dataset.navSection);
      if (sec && mid >= sec.offsetTop) active = link;
    });
    navLinks.forEach((l) => l.classList.toggle("active", l === active));
    if (active) {
      moveUnderline(active);
    } else if (navUnderline) {
      navUnderline.style.opacity = "0";
    }
  }

  navLinks.forEach((l) => l.addEventListener("mouseenter", () => moveUnderline(l)));
  navWrap?.addEventListener("mouseleave", updateScroll);
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  window.addEventListener("load", updateScroll);

  // 2b. Menu Mobile (tablette & smartphone <= 960px)
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileNavDrawer");
  const iconMenuOpen = document.getElementById("iconMenuOpen");
  const iconMenuClose = document.getElementById("iconMenuClose");

  function setMobileMenu(open) {
    if (!mobileDrawer || !mobileBtn) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (iconMenuOpen) iconMenuOpen.style.display = open ? "none" : "block";
    if (iconMenuClose) iconMenuClose.style.display = open ? "block" : "none";
  }

  mobileBtn?.addEventListener("click", () => {
    setMobileMenu(!mobileDrawer?.classList.contains("open"));
  });
  mobileDrawer?.addEventListener("click", (e) => {
    if (e.target === mobileDrawer || e.target.closest("a[href^='#']")) {
      setMobileMenu(false);
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setMobileMenu(false);
  });

  // 3. Palette de commandes rapide (toujours accessible au clavier Ctrl+K / Cmd+K)
  const cmdPalette = document.getElementById("cmdPalette");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");

  const COMMANDS = [
    ...projects.map((p) => ({
      label: `Projet · ${p.name}`,
      hint: p.category_label,
      run: () => window.openProjectDrawer?.(p.id)
    })),
    { label: "Aller à · Réalisations", hint: "#projets", run: () => document.getElementById("projets")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Aller à · À propos", hint: "#apropos", run: () => document.getElementById("apropos")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Aller à · Expertise & Stack", hint: "#expertise", run: () => document.getElementById("expertise")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Aller à · Configurateur de projet", hint: "#simulateur", run: () => document.getElementById("simulateur")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Aller à · Contact", hint: "#contact", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Basculer Mode Clair / Graphite", hint: "Thème", run: toggleTheme },
    {
      label: `Copier WhatsApp (${window.NGOMA_BRAND.whatsappDisplay})`,
      hint: "Action",
      run: () => {
        navigator.clipboard?.writeText(window.NGOMA_BRAND.whatsappDisplay);
        window.showToast("Numéro WhatsApp copié !");
      }
    }
  ];

  let filtered = COMMANDS;
  let selected = 0;

  function renderCmd() {
    if (!cmdList) return;
    cmdList.innerHTML = filtered.map((c, i) => `
      <button type="button" class="cmd-item ${i === selected ? "selected" : ""}" data-cmd-idx="${i}">
        <span>${c.label}</span>
        <small>${c.hint}</small>
      </button>
    `).join("") || `<div style="padding:14px; color:var(--ink-muted); font-size:0.86rem;">Aucun résultat.</div>`;
  }

  function openCmd() {
    if (!cmdPalette) return;
    cmdInput.value = "";
    filtered = COMMANDS;
    selected = 0;
    renderCmd();
    cmdPalette.classList.add("open");
    setTimeout(() => cmdInput.focus(), 15);
  }

  function closeCmd() {
    cmdPalette?.classList.remove("open");
  }

  cmdPalette?.addEventListener("click", (e) => { if (e.target === cmdPalette) closeCmd(); });
  cmdInput?.addEventListener("input", () => {
    const q = cmdInput.value.toLowerCase().trim();
    filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    selected = 0;
    renderCmd();
  });

  cmdList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const item = filtered[Number(btn.dataset.cmdIdx)];
    closeCmd();
    item?.run();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdPalette?.classList.contains("open") ? closeCmd() : openCmd();
      return;
    }
    if (e.key === "Escape") {
      if (document.getElementById("lightboxModal")?.classList.contains("open")) {
        window.closeLightbox?.();
        return;
      }
      setMobileMenu(false);
      closeCmd();
      window.closeProjectDrawer?.();
      return;
    }
    if (cmdPalette?.classList.contains("open")) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selected = (selected + 1) % Math.max(filtered.length, 1);
        renderCmd();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selected = (selected - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1);
        renderCmd();
      } else if (e.key === "Enter" && filtered[selected]) {
        e.preventDefault();
        const item = filtered[selected];
        closeCmd();
        item.run();
      }
    }
  });
})();
