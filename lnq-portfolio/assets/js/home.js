/* =========================================================
   home.js — chỉ dùng cho trang chủ (index.html)
   Vẽ: hiệu ứng gõ chữ, chấm sáng, dự án, kỹ năng, slider logo.
   ========================================================= */
(function () {
  const { lang } = SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hiệu ứng gõ chữ ---------- */
  const typer = { timer: null };

  function startTyping() {
    const el = $("[data-typed]");
    if (!el) return;
    clearTimeout(typer.timer);
    const texts = lang.t("hero.typed");

    if (reduceMotion) {
      el.textContent = texts[0];
      return;
    }

    let textIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const text = texts[textIndex];
      charIndex += deleting ? -1 : 1;
      el.textContent = text.slice(0, charIndex);

      let delay = deleting ? 60 : 110;
      if (!deleting && charIndex === text.length) {
        deleting = true;
        delay = 1600; // dừng lại khi gõ xong
      } else if (deleting && charIndex === 0) {
        deleting = false;
        textIndex = (textIndex + 1) % texts.length;
        delay = 400;
      }
      typer.timer = setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------- Chấm sáng bay lên ở phần đầu trang ---------- */
  function renderDots(count = 26) {
    const box = $(".hero__dots");
    if (!box || reduceMotion) return;
    box.innerHTML = Array.from({ length: count }, () => {
      const left = (Math.random() * 100).toFixed(1);
      const size = (4 + Math.random() * 8).toFixed(1);
      const duration = (6 + Math.random() * 8).toFixed(1);
      const delay = (-Math.random() * 14).toFixed(1);
      return `<span style="--x:${left}%;--s:${size}px;--d:${duration}s;--delay:${delay}s"></span>`;
    }).join("");
  }

  /* ---------- Dự án ---------- */
  function renderProjects() {
    const grid = $("[data-projects]");
    if (!grid) return;
    grid.innerHTML = SITE.projects
      .map((p) => {
        const title = lang.pick(p.title);
        const desc = lang.pick(p.desc);
        const inner = `
          <span class="project-card__icon">${SITE.icon(p.icon)}</span>
          <h3 class="project-card__title">${title}</h3>
          <p class="project-card__desc">${desc}</p>
          ${p.url ? `<span class="project-card__link">${lang.t("projects.visit")}</span>` : ""}`;
        return p.url
          ? `<li><a class="project-card" href="${p.url}" target="_blank" rel="noopener">${inner}</a></li>`
          : `<li><div class="project-card is-soon">${inner}</div></li>`;
      })
      .join("");
  }

  /* ---------- Kỹ năng + tab lọc ---------- */
  const skillsState = { filter: "all" };

  function renderSkills() {
    const grid = $("[data-skills]");
    const note = $("[data-skills-note]");
    if (!grid) return;

    const { filter } = skillsState;
    const items = filter === "all" ? SITE.skills : SITE.skills.filter((s) => s.group === filter);

    grid.innerHTML = items
      .map(
        (s) => `
        <li class="skill-card">
          <span class="skill-card__logo${s.bg ? " is-contain" : ""}"${s.bg ? ` style="background:${s.bg}"` : ""}><img src="assets/img/skills/${s.img}" alt="" width="96" height="96"></span>
          <span class="skill-card__name">${s.name}</span>
        </li>`
      )
      .join("");

    // Tab không có kỹ năng nào (ví dụ Back-end) → hiện dòng "Đang học tập"
    note.hidden = items.length > 0;
    grid.hidden = items.length === 0;
  }

  function initSkillTabs() {
    const tabs = document.querySelectorAll("[data-skill-filter]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        skillsState.filter = tab.dataset.skillFilter;
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        renderSkills();
      });
    });
  }

  /* ---------- Kỹ năng IT Support & An ninh mạng ---------- */
  function renderItSkills() {
    const list = $("[data-it-skills]");
    if (!list) return;
    list.innerHTML = SITE.itSkills
      .map((g) => {
        const items = g.items
          .map((it) => {
            if (it.chips) return `<li class="it-card__chips">${it.chips.map((c) => `<span>${c}</span>`).join("")}</li>`;
            const desc = it.desc ? `<span>${lang.pick(it.desc)}</span>` : "";
            return `<li><strong>${lang.pick(it.name)}</strong>${desc}</li>`;
          })
          .join("");
        return `
          <li class="it-card">
            <div class="it-card__head">
              <span class="it-card__icon">${SITE.icon(g.icon)}</span>
              <h4>${lang.pick(g.title)}</h4>
            </div>
            <ul class="it-card__list">${items}</ul>
          </li>`;
      })
      .join("");
  }

  /* ---------- Slider logo chạy vô tận ---------- */
  function renderMarquee() {
    const track = $("[data-marquee]");
    if (!track) return;
    const row = SITE.skills
      .map((s) => `<li><img src="assets/img/skills/${s.img}" alt="${s.name}" height="64"></li>`)
      .join("");
    // Nhân đôi danh sách để vòng lặp liền mạch (CSS dịch -50%)
    track.innerHTML = row + row.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
  }

  /* ---------- Nút "Hệ sinh thái NQTech" ---------- */
  function initEcosystemLink() {
    const btn = $("[data-ecosystem]");
    const url = SITE.profile.ecosystemUrl;
    if (!btn) return;
    if (url) {
      btn.href = url;
      if (/^https?:/.test(url)) {
        btn.target = "_blank";
        btn.rel = "noopener";
      }
    } else {
      btn.setAttribute("aria-disabled", "true"); // chưa có link
    }
  }

  /* ---------- Khởi động ---------- */
  initEcosystemLink();
  renderDots();
  renderMarquee();
  initSkillTabs();

  const renderText = () => {
    startTyping();
    renderProjects();
    renderSkills();
    renderItSkills();
  };
  renderText();
  document.addEventListener("langchange", renderText);
  document.addEventListener("intro:done", startTyping); // gõ lại tên sau màn chào
})();
