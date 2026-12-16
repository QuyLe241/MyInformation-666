/* =========================================================
   intro.js — màn chào khi vào trang chủ
   1. Nền vũ trụ: sao bay về phía người xem (canvas)
   2. "HELLO" 2 giây → "WELCOME TO NQTECH" 3 giây
   3. Mờ dần, vào giao diện chính
   Chạy mỗi lần mở trang (trừ khi vừa quay lại từ trang CV),
   có nút "Bỏ qua" và phím Esc.
   Muốn chỉnh thời gian: sửa CONFIG bên dưới.
   ========================================================= */
(function () {
  const CONFIG = {
    helloMs: 2000,
    welcomeMs: 3000,
    fadeMs: 800, // khớp với transition trong intro.css
    starCount: 420,
    starSpeed: 0.0045,
  };

  const root = document.documentElement;
  const intro = document.querySelector(".intro");
  if (!intro || !root.classList.contains("has-intro")) {
    intro && intro.remove();
    return;
  }

  const canvas = intro.querySelector(".intro__stars");
  const hello = intro.querySelector(".intro__hello");
  const welcome = intro.querySelector(".intro__welcome");
  const skipBtn = intro.querySelector(".intro__skip");
  const timers = [];
  let rafId = 0;
  let finished = false;

  /* ---------- Nền sao ---------- */
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let stars = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Mỗi ngôi sao có toạ độ x, y (-1..1) và độ sâu z (0..1)
  const newStar = (z = Math.random()) => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    z,
    hue: Math.random() < 0.15 ? 175 : Math.random() < 0.3 ? 215 : 0,
  });

  function draw() {
    // Vệt mờ nhẹ tạo đuôi sao
    ctx.fillStyle = "rgba(0, 0, 16, 0.35)";
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.max(w, h) * 0.6;

    for (const s of stars) {
      const pz = s.z;
      s.z -= CONFIG.starSpeed;
      if (s.z <= 0.02) Object.assign(s, newStar(1));

      const x = cx + (s.x / s.z) * scale;
      const y = cy + (s.y / s.z) * scale;
      const px = cx + (s.x / pz) * scale;
      const py = cy + (s.y / pz) * scale;
      if (x < -50 || x > w + 50 || y < -50 || y > h + 50) {
        Object.assign(s, newStar(1));
        continue;
      }

      const near = 1 - s.z; // càng gần càng sáng, càng to
      ctx.strokeStyle = s.hue
        ? `hsla(${s.hue}, 100%, 75%, ${0.3 + near * 0.7})`
        : `rgba(255, 255, 255, ${0.25 + near * 0.75})`;
      ctx.lineWidth = 0.4 + near * 2.2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    rafId = requestAnimationFrame(draw);
  }

  /* ---------- Chữ ---------- */
  function play(el, ms) {
    el.style.setProperty("--dur", `${ms}ms`);
    el.classList.add("is-playing");
  }

  /* ---------- Kết thúc ---------- */
  function finish() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    intro.classList.add("is-leaving");
    root.classList.remove("has-intro"); // mở khoá cuộn
    setTimeout(() => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      intro.remove();
    }, CONFIG.fadeMs);
    document.dispatchEvent(new CustomEvent("intro:done"));
  }

  /* ---------- Bắt đầu ---------- */
  resize();
  stars = Array.from({ length: CONFIG.starCount }, () => newStar());
  window.addEventListener("resize", resize);
  draw();

  play(hello, CONFIG.helloMs);
  timers.push(setTimeout(() => play(welcome, CONFIG.welcomeMs), CONFIG.helloMs));
  timers.push(setTimeout(finish, CONFIG.helloMs + CONFIG.welcomeMs));

  skipBtn.addEventListener("click", finish);
  document.addEventListener("keydown", (e) => e.key === "Escape" && finish());
})();
