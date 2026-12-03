/* Module 0 : Fond spatial étoilé optimisé GPU (fluide sur mobile & desktop) */
(function () {
  const canvas = document.getElementById("spaceBg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let isMobile = false;
  let dpr = 1;
  let stars = [];
  let shootingStars = [];
  let rafId = null;
  let lastFrameAt = 0;
  let nextMeteorAt = 3200;
  let smoothScrollY = window.scrollY || 0;

  function isLight() {
    return document.documentElement.getAttribute("data-theme") === "light";
  }

  function initStars() {
    const maxStars = isMobile ? 42 : 90;
    const minStars = isMobile ? 28 : 55;
    const count = Math.min(maxStars, Math.max(minStars, Math.floor((width * height) / 18000)));
    stars = Array.from({ length: count }, () => {
      const depth = Math.random();
      const tintPick = Math.random();
      let color = "248, 250, 252";
      if (tintPick > 0.88) color = "248, 113, 113";
      else if (tintPick > 0.66) color = "186, 210, 245";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        r: 0.5 + depth * 1.35,
        vy: -(0.035 + depth * 0.10),
        vx: (depth - 0.5) * 0.03,
        alphaBase: 0.28 + depth * 0.58,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.0008 + Math.random() * 0.0014,
        color,
      };
    });
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    isMobile = width < 960;
    dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }

  function spawnShootingStar() {
    const startX = width * (0.15 + Math.random() * 0.75);
    const startY = height * (0.04 + Math.random() * 0.32);
    const angle = Math.PI * (0.68 + Math.random() * 0.14);
    const speed = 7 + Math.random() * 3.5;
    shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 45,
      life: 1,
      decay: 0.02 + Math.random() * 0.012,
    });
  }

  function drawFrame(ts) {
    if (!reduceMotion) {
      const minDelta = isMobile ? 33 : 16; // ~30 FPS économes sur mobile, 60 FPS desktop
      if (lastFrameAt && ts - lastFrameAt < minDelta) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      lastFrameAt = ts;
    }

    ctx.clearRect(0, 0, width, height);
    const light = isLight();
    smoothScrollY += ((window.scrollY || 0) - smoothScrollY) * 0.12;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (!reduceMotion) {
        s.y += s.vy;
        s.x += s.vx;
        if (s.y < -4) { s.y = height + 4; s.x = Math.random() * width; }
        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;
      }

      const parallaxOffset = reduceMotion ? 0 : (smoothScrollY * (0.04 + s.depth * 0.16));
      const drawY = ((s.y - parallaxOffset) % height + height) % height;

      const twinkle = reduceMotion ? 1 : 0.65 + 0.35 * Math.sin(ts * s.twinkleSpeed + s.phase);
      const alpha = light ? s.alphaBase * twinkle * 0.2 : s.alphaBase * twinkle;

      ctx.fillStyle = light
        ? `rgba(100, 116, 139, ${alpha.toFixed(2)})`
        : `rgba(${s.color}, ${alpha.toFixed(2)})`;
      const size = s.r * 2;
      ctx.fillRect(s.x - s.r, drawY - s.r, size, size);
    }

    if (!isMobile && !light && !reduceMotion) {
      if (ts > nextMeteorAt) {
        spawnShootingStar();
        nextMeteorAt = ts + 4500 + Math.random() * 4800;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const m = shootingStars[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;

        if (m.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }

        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.len;
        const tailY = m.y - (m.vy / mag) * m.len;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(m.life * 0.85).toFixed(2)})`);
        grad.addColorStop(0.35, `rgba(239, 68, 68, ${(m.life * 0.5).toFixed(2)})`);
        grad.addColorStop(1, "rgba(239, 68, 68, 0)");

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    if (!reduceMotion) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!reduceMotion && !rafId) {
      lastFrameAt = 0;
      rafId = requestAnimationFrame(drawFrame);
    }
  });

  window.addEventListener("resize", resize);
  resize();
  if (reduceMotion) {
    drawFrame(0);
  } else {
    rafId = requestAnimationFrame(drawFrame);
  }
})();
