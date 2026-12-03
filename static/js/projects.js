/* Module 1 : Scène Hero, Vitrine Studio Interactive (style Awwwards/Linear), Tiroir & Lightbox HD */
(function () {
  const projects = window.REAL_PROJECTS || [];

  // 1. Hero Live Stage Switcher (flèches + pastilles + badge stack live)
  const stageImg = document.getElementById("heroStageImg");
  const stageTitle = document.getElementById("heroStageTitle");
  const stageSub = document.getElementById("heroStageSub");
  const stageStackTag = document.getElementById("stageStackTag");
  const stageIndexLabel = document.getElementById("stageIndexLabel");
  const stageBtn = document.getElementById("heroStageBtn");
  const stageOpenArea = document.getElementById("stageOpenArea");
  const stageDotBtns = document.querySelectorAll("[data-stage-idx]");
  const stageCard = document.getElementById("heroStageCard");
  const stageProgressBar = document.getElementById("stageProgressBar");

  let stageIdx = 0;
  let stagePaused = false;
  let stageTimer = null;
  const STAGE_DURATION = 5000;

  function restartProgressBar() {
    if (!stageProgressBar) return;
    stageProgressBar.style.transition = "none";
    stageProgressBar.style.width = "0%";
    void stageProgressBar.offsetWidth;
    stageProgressBar.style.transition = `width ${STAGE_DURATION}ms linear`;
    stageProgressBar.style.width = "100%";
  }

  function setStage(idx) {
    if (!projects.length || !stageImg) return;
    stageIdx = (idx + projects.length) % projects.length;
    const p = projects[stageIdx];
    stageImg.style.opacity = "0.2";
    setTimeout(() => {
      stageImg.src = p.image;
      stageImg.alt = "Capture " + p.name;
      stageTitle.textContent = p.name;
      stageSub.textContent = `${p.category_label} · ${p.location}`;
      if (stageStackTag) stageStackTag.textContent = p.stack.slice(0, 2).join(" · ");
      if (stageIndexLabel) stageIndexLabel.textContent = p.name.toUpperCase();
      stageBtn.dataset.openProject = p.id;
      stageOpenArea.dataset.openProject = p.id;
      stageImg.style.opacity = "1";
    }, 120);
    stageDotBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.stageIdx) === stageIdx));
    restartProgressBar();
  }

  function scheduleStage() {
    clearInterval(stageTimer);
    restartProgressBar();
    stageTimer = setInterval(() => {
      if (!stagePaused) setStage(stageIdx + 1);
    }, STAGE_DURATION);
  }

  stageDotBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setStage(Number(btn.dataset.stageIdx));
      scheduleStage();
    });
  });

  document.getElementById("stagePrevBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    setStage(stageIdx - 1);
    scheduleStage();
  });

  document.getElementById("stageNextBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    setStage(stageIdx + 1);
    scheduleStage();
  });

  if (stageCard) {
    stageCard.addEventListener("mouseenter", () => { stagePaused = true; });
    stageCard.addEventListener("mouseleave", () => { stagePaused = false; });
    scheduleStage();
  }

  // 2. Vitrine Studio Interactive (#projets) : Index architectural + Scène unique haute définition
  const studioRows = document.querySelectorAll(".studio-row");
  const scUrl = document.getElementById("showcaseUrl");
  const scImg = document.getElementById("showcaseImg");
  const scScreens = document.getElementById("showcaseScreens");
  const scKicker = document.getElementById("showcaseKicker");
  const scTitle = document.getElementById("showcaseTitle");
  const scDesc = document.getElementById("showcaseDesc");
  const scStack = document.getElementById("showcaseStack");
  const scOpenBtn = document.getElementById("showcaseOpenBtn");
  let activeShowcaseId = projects[0] ? projects[0].id : null;

  function selectStudioProject(projectId, immediate) {
    const p = projects.find((item) => item.id === projectId);
    if (!p || !scImg) return;
    if (activeShowcaseId === projectId && !immediate) return;
    activeShowcaseId = projectId;

    studioRows.forEach((row) => {
      const isAct = row.dataset.projectId === projectId;
      row.classList.toggle("active", isAct);
      row.setAttribute("aria-selected", isAct ? "true" : "false");
    });

    const gallery = p.gallery && p.gallery.length ? p.gallery : [{ src: p.image, label: "Aperçu" }];

    const applyContent = () => {
      scImg.src = gallery[0].src;
      scImg.alt = `${p.name} — ${gallery[0].label}`;
      if (scUrl) scUrl.textContent = `ng-tech.app / ${p.id}`;
      if (scKicker) scKicker.textContent = `${p.category_label} · ${p.location}`;
      if (scTitle) scTitle.textContent = p.name;
      if (scDesc) scDesc.textContent = p.short_desc;
      if (scStack) scStack.innerHTML = p.stack.slice(0, 4).map((s) => `<span class="pill">${s}</span>`).join("");
      if (scOpenBtn) scOpenBtn.dataset.openProject = p.id;

      if (scScreens) {
        if (gallery.length > 1) {
          scScreens.style.display = "flex";
          scScreens.innerHTML = gallery.map((g, i) => `
            <button type="button" class="showcase-screen-pill ${i === 0 ? "active" : ""}" data-sc-src="${g.src}" data-sc-label="${p.name} — ${g.label}">${g.label}</button>
          `).join("");
        } else {
          scScreens.style.display = "none";
          scScreens.innerHTML = "";
        }
      }
      scImg.style.opacity = "1";
    };

    if (immediate) {
      applyContent();
    } else {
      scImg.style.opacity = "0.25";
      setTimeout(applyContent, 110);
    }
  }

  studioRows.forEach((row) => {
    row.addEventListener("mouseenter", () => {
      selectStudioProject(row.dataset.projectId, false);
    });
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-project]")) return;
      const id = row.dataset.projectId;
      if (activeShowcaseId === id) {
        window.openProjectDrawer?.(id);
      } else {
        selectStudioProject(id, false);
      }
    });
  });

  scScreens?.addEventListener("click", (e) => {
    const pill = e.target.closest(".showcase-screen-pill");
    if (!pill || !scImg) return;
    e.stopPropagation();
    scScreens.querySelectorAll(".showcase-screen-pill").forEach((b) => b.classList.toggle("active", b === pill));
    scImg.style.opacity = "0.3";
    setTimeout(() => {
      scImg.src = pill.dataset.scSrc;
      scImg.alt = pill.dataset.scLabel;
      scImg.style.opacity = "1";
    }, 95);
  });

  if (projects.length) {
    selectStudioProject(projects[0].id, true);
  }

  // 3. Filtres projets avec pilule glissante (synchronisés sur la Vitrine Studio)
  const filterWrap = document.getElementById("projectFilters");
  const filterIndicator = document.getElementById("filterIndicator");
  const filterBtns = filterWrap ? filterWrap.querySelectorAll("[data-filter]") : [];

  function syncFilterIndicator() {
    window.syncSlidingIndicator?.(filterWrap, filterIndicator);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      syncFilterIndicator();
      let firstVisibleId = null;
      let currentStillVisible = false;
      studioRows.forEach((row) => {
        const show = f === "all" || row.dataset.category === f;
        row.style.display = show ? "flex" : "none";
        if (show) {
          if (!firstVisibleId) firstVisibleId = row.dataset.projectId;
          if (row.dataset.projectId === activeShowcaseId) currentStillVisible = true;
        }
      });
      if (!currentStillVisible && firstVisibleId) {
        selectStudioProject(firstVisibleId, false);
      }
    });
  });

  window.addEventListener("load", syncFilterIndicator);
  window.addEventListener("resize", syncFilterIndicator);
  document.fonts?.ready?.then(syncFilterIndicator);
  setTimeout(syncFilterIndicator, 80);

  // 4. Tiroir latéral d'étude de cas + Galerie multi-écrans + Onglets
  const drawer = document.getElementById("projectDrawer");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const drawerTabBtns = document.querySelectorAll("[data-drawer-tab]");
  let activeProject = null;
  let activeTab = "highlights";

  function renderDrawerList() {
    if (!activeProject) return;
    const list = activeTab === "architecture"
      ? (activeProject.architecture || [])
      : (activeProject.highlights || []);
    document.getElementById("drawerList").innerHTML = list.map((item) => `<li>${item}</li>`).join("");
  }

  window.openProjectDrawer = function (projectId) {
    const p = projects.find((item) => item.id === projectId);
    if (!p || !drawer) return;
    activeProject = p;
    activeTab = "highlights";

    document.getElementById("drawerMeta").textContent = `${p.category_label} · ${p.year}`;
    document.getElementById("drawerTitle").textContent = p.name;
    document.getElementById("drawerLocation").textContent = p.location;
    document.getElementById("drawerContext").textContent = p.context;
    document.getElementById("drawerStack").innerHTML = p.stack.map((s) => `<span class="pill">${s}</span>`).join("");

    const gallery = p.gallery && p.gallery.length ? p.gallery : [{ src: p.image, label: "Aperçu" }];
    const imgEl = document.getElementById("drawerImg");
    imgEl.src = gallery[0].src;
    imgEl.alt = `${p.name} — ${gallery[0].label}`;

    const gBar = document.getElementById("drawerGalleryBar");
    if (gallery.length > 1) {
      gBar.style.display = "flex";
      gBar.innerHTML = gallery.map((g, i) => `
        <button type="button" class="gallery-thumb-btn ${i === 0 ? "active" : ""}" data-gsrc="${g.src}" data-glabel="${p.name} — ${g.label}">${g.label}</button>
      `).join("");
    } else {
      gBar.style.display = "none";
      gBar.innerHTML = "";
    }

    drawerTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.drawerTab === "highlights"));
    renderDrawerList();

    const waMsg = encodeURIComponent(
      `Bonjour Delicat (NG TECH), j'ai consulté votre projet « ${p.name} » et j'aimerais échanger sur un projet similaire.`
    );
    document.getElementById("drawerWaBtn").href = `https://wa.me/${window.NGOMA_BRAND.whatsapp}?text=${waMsg}`;

    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.closeProjectDrawer = function () {
    if (!drawer) return;
    drawer.classList.remove("open");
    document.body.style.overflow = "";
  };

  document.getElementById("drawerGalleryBar")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".gallery-thumb-btn");
    if (!btn) return;
    document.querySelectorAll(".gallery-thumb-btn").forEach((b) => b.classList.toggle("active", b === btn));
    const imgEl = document.getElementById("drawerImg");
    imgEl.style.opacity = "0.25";
    setTimeout(() => {
      imgEl.src = btn.dataset.gsrc;
      imgEl.alt = btn.dataset.glabel;
      imgEl.style.opacity = "1";
    }, 100);
  });

  drawerTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.drawerTab;
      drawerTabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderDrawerList();
    });
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) {
      e.stopPropagation();
      window.openProjectDrawer(trigger.dataset.openProject);
    }
  });

  drawerCloseBtn?.addEventListener("click", window.closeProjectDrawer);
  drawer?.addEventListener("click", (e) => { if (e.target === drawer) window.closeProjectDrawer(); });

  // 5. Lightbox Plein Écran HD (accessible depuis la Vitrine Studio ET depuis le Tiroir)
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function openLightboxWith(src, alt) {
    if (!lightbox || !src) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) lightboxCaption.textContent = alt || "";
    lightbox.classList.add("open");
  }

  window.closeLightbox = function () {
    lightbox?.classList.remove("open");
  };

  document.getElementById("showcaseZoomBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (scImg) openLightboxWith(scImg.src, scImg.alt);
  });
  document.getElementById("showcaseViewport")?.addEventListener("click", (e) => {
    if (e.target.closest(".showcase-screen-pill")) return;
    if (scImg) openLightboxWith(scImg.src, scImg.alt);
  });
  document.getElementById("drawerZoomBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const imgEl = document.getElementById("drawerImg");
    if (imgEl) openLightboxWith(imgEl.src, imgEl.alt);
  });
  document.getElementById("drawerImg")?.addEventListener("click", () => {
    const imgEl = document.getElementById("drawerImg");
    if (imgEl) openLightboxWith(imgEl.src, imgEl.alt);
  });
  document.getElementById("lightboxCloseBtn")?.addEventListener("click", window.closeLightbox);
  lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) window.closeLightbox(); });
})();
