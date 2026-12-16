/* =========================================================
   cosmos.js — phần "Vũ trụ NQTech" trên trang chủ
   - Vẽ hệ mặt trời (quỹ đạo, hành tinh, 3 ngôi sao chính)
   - Vẽ 3 thẻ ngôi sao từ SITE.cosmos
   - Nền sao lấp lánh + sao băng thỉnh thoảng bay ngang (canvas),
     chỉ chạy khi đang thấy phần này
   Muốn thêm/bớt hành tinh hay đổi tốc độ quay: sửa ORBITS.
   Muốn sao băng nhiều/ít hơn: sửa METEORS.
   ========================================================= */
(function () {
  const section = document.querySelector(".cosmos");
  if (!section) return;

  const { lang } = SITE;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Hệ mặt trời: r = bán kính (đơn vị --u), d = giây cho 1 vòng,
     start = vị trí ban đầu trên quỹ đạo (0..1),
     star = số thứ tự ngôi sao chính (0, 1, 2), còn lại là hành tinh. */
  const ORBITS = [
    { r: 12, d: 16, start: 0.1, planet: { s: 8, c: "#b8b8c8" } },
    { r: 18, d: 24, start: 0.62, star: 0 },
    { r: 24, d: 34, start: 0.35, planet: { s: 14, c: "#38bdf8" } },
    { r: 30, d: 46, start: 0.85, star: 1 },
    { r: 36, d: 60, start: 0.2, planet: { s: 20, c: "#f59e0b", ring: true } },
    { r: 42, d: 78, start: 0.5, star: 2 },
    { r: 47, d: 96, start: 0.05, planet: { s: 10, c: "#f87171" } },
  ];

  /* Sao băng: cứ mỗi gapMin..gapMax mili-giây có một ngôi sao băng mới */
  const METEORS = { gapMin: 2000, gapMax: 5500, maxAtOnce: 2 };

  const orbitsBox = section.querySelector("[data-cosmos-orbits]");
  const scenesBox = section.querySelector("[data-cosmos-scenes]");
  const canvas = section.querySelector(".cosmos__sky");
  const ctx = canvas.getContext("2d");
  const stars = SITE.cosmos.slice(0, 3);

  /* ---------- Hệ mặt trời ---------- */
  function renderSystem() {
    orbitsBox.innerHTML = ORBITS.map((o) => {
      const vars = `--r:${o.r};--d:${o.d}s;--delay:${(-o.start * o.d).toFixed(2)}s`;
      let body = "";
      if (o.planet) {
        const p = o.planet;
        body = `<span class="planet${p.ring ? " has-ring" : ""}" style="--s:${p.s};--c:${p.c}"></span>`;
      } else if (stars[o.star]) {
        const s = stars[o.star];
        body = `
          <button class="sys-star" type="button" data-goto="${o.star}" style="--c:${s.color}">
            <span class="sys-star__core"></span>
            <span class="sys-star__label">${lang.pick(s.title)}</span>
          </button>`;
      }
      return `<div class="orbit" style="${vars}"><div class="orbit__body"><div class="orbit__upright">${body}</div></div></div>`;
    }).join("");
  }

  /* ---------- 3 thẻ ngôi sao ---------- */
  function renderScenes() {
    scenesBox.innerHTML = stars
      .map((s) => {
        const label = lang.t("cosmos.view");
        const btn = s.url
          ? `<a class="scene__btn" href="${s.url}" target="_blank" rel="noopener">${label}</a>`
          : `<a class="scene__btn" aria-disabled="true">${label}</a>`; // chưa có link
        return `
          <li class="scene" style="--c:${s.color}">
            <span class="scene__glow"></span>
            <span class="scene__star">
              <span class="scene__ring"></span><span class="scene__ring"></span>
              ${s.mystery ? "?" : ""}
            </span>
            <h3 class="scene__title">${lang.pick(s.title)}</h3>
            <p class="scene__desc">${lang.pick(s.desc)}</p>
            ${btn}
          </li>`;
      })
      .join("");
  }

  /* Bấm ngôi sao trong hệ mặt trời → cuộn tới thẻ của nó */
  orbitsBox.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-goto]");
    const card = btn && scenesBox.children[Number(btn.dataset.goto)];
    if (card) card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  });

  /* ---------- Nền sao lấp lánh (canvas) ---------- */
  let w = 0;
  let h = 0;
  let dots = [];
  let meteors = [];
  let nextMeteor = 0;
  let lastT = 0;
  let running = false;
  let rafId = 0;

  function resizeSky() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = section.clientWidth;
    h = section.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(1400, Math.round((w * h) / 2400));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() < 0.9 ? Math.random() * 1.1 + 0.3 : Math.random() * 1.6 + 1.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.8,
      tint: Math.random() < 0.12 ? "180,200,255" : Math.random() < 0.06 ? "255,220,180" : "255,255,255",
    }));
    drawSky(performance.now());
  }

  function drawSky(t) {
    ctx.clearRect(0, 0, w, h);
    const time = t / 1000;
    for (const d of dots) {
      const a = reduceMotion ? 0.8 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * d.speed + d.phase));
      ctx.fillStyle = `rgba(${d.tint},${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduceMotion) drawMeteors(t);
  }

  /* ---------- Sao băng bay chéo từ phải trên xuống trái dưới ---------- */
  function spawnMeteor() {
    const angle = (20 + Math.random() * 18) * (Math.PI / 180);
    const speed = 650 + Math.random() * 500; // px mỗi giây
    meteors.push({
      x: w * (0.35 + Math.random() * 0.75),
      y: h * Math.random() * 0.6 - 40,
      vx: -Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 120 + Math.random() * 140,
      width: 1.2 + Math.random() * 1.3,
    });
  }

  function drawMeteors(t) {
    const dt = Math.min(0.05, (t - lastT) / 1000 || 0);
    lastT = t;
    if (t >= nextMeteor) {
      if (meteors.length < METEORS.maxAtOnce) spawnMeteor();
      nextMeteor = t + METEORS.gapMin + Math.random() * (METEORS.gapMax - METEORS.gapMin);
    }
    meteors = meteors.filter((m) => {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      const speed = Math.hypot(m.vx, m.vy);
      const tx = m.x - (m.vx / speed) * m.len;
      const ty = m.y - (m.vy / speed) * m.len;
      // Đuôi: mờ dần về phía sau
      const tail = ctx.createLinearGradient(m.x, m.y, tx, ty);
      tail.addColorStop(0, "rgba(255,255,255,0.95)");
      tail.addColorStop(0.3, "rgba(190,215,255,0.45)");
      tail.addColorStop(1, "rgba(190,215,255,0)");
      ctx.strokeStyle = tail;
      ctx.lineWidth = m.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      // Đầu sao băng sáng
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.width * 1.1, 0, Math.PI * 2);
      ctx.fill();
      return m.x > -m.len && m.y < h + m.len;
    });
  }

  function loop(t) {
    drawSky(t);
    rafId = requestAnimationFrame(loop);
  }

  function setRunning(on) {
    if (reduceMotion || on === running) return;
    running = on;
    lastT = performance.now();
    if (on) {
      nextMeteor = lastT + 800; // sao băng đầu tiên xuất hiện sớm
      rafId = requestAnimationFrame(loop);
    }
    else cancelAnimationFrame(rafId);
  }

  /* Chỉ chạy hiệu ứng khi phần này đang hiện trên màn hình */
  const seen = new IntersectionObserver(([entry]) => {
    section.classList.toggle("is-in", entry.isIntersecting);
    setRunning(entry.isIntersecting);
  });

  /* ---------- Khởi động ---------- */
  renderSystem();
  renderScenes();
  new ResizeObserver(resizeSky).observe(section);
  seen.observe(section);

  document.addEventListener("langchange", () => {
    renderSystem();
    renderScenes();
  });
})();
