/* =========================================================
   cv.js — chỉ dùng cho trang CV (cv/index.html)
   Lấy nội dung từ data.js (dùng chung với trang chính) và vẽ
   theo giao diện riêng của trang CV.
   ========================================================= */
(function () {
  const { lang } = SITE;
  const $ = (sel) => document.querySelector(sel);
  const ext = 'target="_blank" rel="noopener"';

  /* ---------- Link CV (TopCV, PDF) ---------- */
  document.querySelectorAll("[data-cv-link]").forEach((a) => {
    a.href = SITE.profile.cvLinks[a.dataset.cvLink];
  });

  /* ---------- Icon mạng xã hội trên đầu CV ---------- */
  $("[data-cv-socials]").innerHTML = SITE.socials
    .map((s) => `<li><a href="${s.url}" ${ext} aria-label="${s.name}" title="${s.name}">${SITE.icon(s.icon)}</a></li>`)
    .join("");

  /* ---------- Phần thay đổi theo ngôn ngữ ---------- */
  function render() {
    // Dự án (bỏ thẻ "đang cập nhật")
    $("[data-cv-projects]").innerHTML = SITE.projects
      .filter((p) => p.url)
      .map(
        (p) => `
        <li><a href="${p.url}" ${ext}>
          <strong>${lang.pick(p.title)}</strong>
          <span>${lang.pick(p.desc)}</span>
          <small>${new URL(p.url).hostname.replace(/^www\./, "")} ${SITE.icon("external")}</small>
        </a></li>`
      )
      .join("");

    // Kỹ năng IT Support & An ninh mạng (từ SITE.itSkills), rồi Front-end / Công cụ
    const chip = (t) => `<li>${t}</li>`;
    const itGroups = SITE.itSkills.map((g) => {
      const names = g.items.flatMap((it) => (it.chips ? it.chips : [it.short || lang.pick(it.name)]));
      return `<div class="skill-group"><h3>${lang.pick(g.title)}</h3><ul class="chips">${names.map(chip).join("")}</ul></div>`;
    });
    const groups = [
      ["frontend", lang.t("skills.tab.frontend")],
      ["tools", lang.t("skills.tab.tools")],
      ["backend", lang.t("skills.tab.backend")],
    ];
    const webGroups = groups.map(([key, label]) => {
      const names = SITE.skills.filter((s) => s.group === key).map((s) => chip(s.name));
      return names.length ? `<div class="skill-group"><h3>${label}</h3><ul class="chips">${names.join("")}</ul></div>` : "";
    });
    $("[data-cv-skills]").innerHTML = [...itGroups, ...webGroups].join("");

    // Liên hệ: các mạng xã hội, ghi rõ tên
    $("[data-cv-contact]").innerHTML = SITE.socials
      .map((s) => `<li><a href="${s.url}" ${ext}>${SITE.icon(s.icon)}<span>${s.name}</span></a></li>`)
      .join("");

    // Cờ trên nút ngôn ngữ = ngôn ngữ sẽ chuyển sang
    $(".topbar__lang img").src = `../assets/img/flags/${lang.get() === "vi" ? "en" : "vn"}.png`;
  }

  /* ---------- Khởi động ---------- */
  SITE.renderIcons();
  lang.apply();
  render();
  $(".topbar__lang").addEventListener("click", () => lang.toggle());
  document.addEventListener("langchange", render);
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
