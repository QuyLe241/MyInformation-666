/* =========================================================
   i18n.js — chuyển đổi ngôn ngữ EN / VI
   - Đọc câu chữ từ SITE.i18n (data.js)
   - Gắn chữ vào mọi phần tử có data-i18n="khoá"
   - Nhớ ngôn ngữ đã chọn trong localStorage
   - Phát sự kiện "langchange" để các phần khác vẽ lại
   ========================================================= */
window.SITE = window.SITE || {};

(function () {
  const KEY = "lnq-lang";
  const SUPPORTED = Object.keys(SITE.i18n);

  function readSaved() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function save(lang) {
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {
      /* trình duyệt chặn lưu trữ: bỏ qua */
    }
  }

  function detect() {
    const saved = readSaved();
    if (SUPPORTED.includes(saved)) return saved;
    const browser = (navigator.language || "en").slice(0, 2);
    return SUPPORTED.includes(browser) ? browser : "en";
  }

  let current = detect();

  const lang = {
    get: () => current,

    // Lấy câu theo khoá; nếu thiếu thì lấy bản tiếng Anh
    t(key) {
      const dict = SITE.i18n[current] || {};
      return key in dict ? dict[key] : SITE.i18n.en[key] ?? key;
    },

    // Lấy giá trị song ngữ dạng { en, vi } hoặc chuỗi thường
    pick(value) {
      if (value && typeof value === "object") return value[current] ?? value.en;
      return value;
    },

    apply() {
      document.documentElement.lang = current;
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = lang.t(el.dataset.i18n);
      });
      document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
        el.setAttribute("alt", lang.t(el.dataset.i18nAlt));
      });
      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        el.setAttribute("aria-label", lang.t(el.dataset.i18nAria));
      });
      const titleKey = document.body.dataset.titleKey;
      if (titleKey) document.title = lang.t(titleKey);
    },

    set(next) {
      if (!SUPPORTED.includes(next) || next === current) return;
      current = next;
      save(next);
      lang.apply();
      document.dispatchEvent(new CustomEvent("langchange", { detail: next }));
    },

    toggle() {
      const i = SUPPORTED.indexOf(current);
      lang.set(SUPPORTED[(i + 1) % SUPPORTED.length]);
    },
  };

  SITE.lang = lang;
})();
