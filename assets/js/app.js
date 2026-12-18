/* =========================================================
   app.js — phần dùng chung cho MỌI trang
   (header, menu điện thoại, ngôn ngữ, mạng xã hội, footer,
   nút về đầu trang). Trang nào cũng nạp file này.
   ========================================================= */
(function () {
  const { lang } = SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Menu điện thoại ---------- */
  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $(".site-nav");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open)); // CSS dựa vào đây để đổi ☰ ⇄ ✕
      document.body.classList.toggle("menu-open", open);
    };

    setOpen(false);
    toggle.addEventListener("click", () =>
      setOpen(!nav.classList.contains("is-open")),
    );
    $$("a", nav).forEach((a) =>
      a.addEventListener("click", () => setOpen(false)),
    );
    document.addEventListener(
      "keydown",
      (e) => e.key === "Escape" && setOpen(false),
    );
    matchMedia("(min-width: 821px)").addEventListener(
      "change",
      (e) => e.matches && setOpen(false),
    );
  }

  /* ---------- Header có nền khi lướt xuống + nút về đầu trang ---------- */
  function initScroll() {
    const header = $(".site-header");
    const topBtn = $(".back-to-top");
    const onScroll = () => {
      const y = window.scrollY;
      header && header.classList.toggle("is-scrolled", y > 10);
      topBtn && topBtn.classList.toggle("is-visible", y > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    topBtn &&
      topBtn.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      );
  }

  /* ---------- Nút đổi ngôn ngữ ---------- */
  function initLangSwitch() {
    const btn = $(".lang-switch");
    if (!btn) return;
    const flag = $("img", btn);
    const update = () => {
      // Cờ hiển thị ngôn ngữ SẼ chuyển sang
      flag.src = `assets/img/flags/${lang.get() === "vi" ? "en" : "vn"}.png`;
    };
    btn.addEventListener("click", () => lang.toggle());
    document.addEventListener("langchange", update);
    update();
  }

  /* ---------- Danh sách mạng xã hội ---------- */
  function renderSocials() {
    $$("[data-socials]").forEach((list) => {
      list.innerHTML = SITE.socials
        .map(
          (s) =>
            `<li><a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}">${SITE.icon(s.icon)}</a></li>`,
        )
        .join("");
    });
  }

  /* ---------- Footer: link dự án + năm ---------- */
  function renderFooter() {
    $$("[data-footer-projects]").forEach((list) => {
      list.innerHTML = SITE.projects
        .filter((p) => p.url)
        .map(
          (p) =>
            `<li><a href="${p.url}" target="_blank" rel="noopener">${lang.pick(p.title)}</a></li>`,
        )
        .join("");
    });
    // Link chưa có url → chỉ hiện chữ, điền url trong data.js là thành link
    $$("[data-footer-links]").forEach((list) => {
      list.innerHTML = SITE.footerLinks
        .map((l) => {
          const label = lang.pick(l.label);
          if (!l.url) return `<li><span class="is-empty">${label}</span></li>`;
          const external = /^https?:/.test(l.url)
            ? ' target="_blank" rel="noopener"'
            : "";
          return `<li><a href="${l.url}"${external}>${label}</a></li>`;
        })
        .join("");
    });
    $$("[data-year]").forEach(
      (el) => (el.textContent = new Date().getFullYear()),
    );
  }

  /* ---------- Khởi động ---------- */
  SITE.renderIcons();
  lang.apply();
  initNav();
  initScroll();
  initLangSwitch();
  renderSocials();
  renderFooter();
  document.addEventListener("langchange", renderFooter);
})();
