/* =========================================================
   reveal.js — hiệu ứng hiện dần khi lướt tới (mọi mục trên trang chủ)
   Cách dùng trong HTML:
     data-reveal            → cả khối trồi lên + hiện dần
     data-reveal="zoom"     → cả khối phóng nhẹ từ nhỏ + hiện dần
     data-reveal-stagger    → TỪNG phần tử con hiện ra khi chính nó lọt
                              vào màn hình (các thẻ vào cùng lúc thì hiện lần lượt)
   - Thẻ được vẽ lại bằng JS (đổi ngôn ngữ, đổi tab) hiện ngay, không bị ẩn.
   - Lớp an toàn: những gì đang nằm trong màn hình luôn được hiện,
     kể cả khi trình duyệt không báo sự kiện cuộn đúng lúc.
   Kiểu dáng nằm ở components.css.
   ========================================================= */
(function () {
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const blocks = [...document.querySelectorAll("[data-reveal]")];
  const lists = [...document.querySelectorAll("[data-reveal-stagger]")];
  let started = false;

  const show = (el, delay = 0) => {
    if (el.classList.contains("is-revealed")) return;
    el.style.setProperty("--d", `${delay}ms`);
    el.classList.add("is-revealed");
  };

  // Mọi thứ cần theo dõi: khối data-reveal + từng phần tử con của danh sách
  const targets = () => [...blocks, ...lists.flatMap((l) => [...l.children])];

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets().forEach((el) => show(el));
    // Phần tử con vẽ lại sau này cũng hiện ngay
    lists.forEach((l) =>
      new MutationObserver(() =>
        [...l.children].forEach((c) => show(c)),
      ).observe(l, { childList: true }),
    );
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      let i = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // Các thẻ cùng lọt vào màn hình một lúc thì hiện lần lượt cách nhau 80ms
        show(entry.target, Math.min(i++, 6) * 80);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0, rootMargin: "0px 0px -40px 0px" },
  );

  // Lớp an toàn: hiện mọi thứ đang nằm trong màn hình
  function revealInView() {
    const h = window.innerHeight;
    let i = 0;
    targets().forEach((el) => {
      if (el.classList.contains("is-revealed")) return;
      const r = el.getBoundingClientRect();
      if (r.top < h && r.bottom > 0) {
        show(el, Math.min(i++, 6) * 80);
        observer.unobserve(el);
      }
    });
  }

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      revealInView();
    });
  };

  function start() {
    if (started) return;
    started = true;
    targets().forEach((el) => observer.observe(el));
    revealInView();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Danh sách được vẽ lại (đổi ngôn ngữ, đổi tab kỹ năng):
    // thẻ mới hiện ngay nếu danh sách đã từng hiện, còn không thì chờ lướt tới
    lists.forEach((list) => {
      new MutationObserver(() => {
        const wasShown = list.dataset.shown === "1";
        [...list.children].forEach((child, i) => {
          if (wasShown) show(child, Math.min(i, 8) * 50);
          else observer.observe(child);
        });
      }).observe(list, { childList: true });
    });
  }

  // Ghi nhớ danh sách nào đã từng hiện (để thẻ vẽ lại không bị ẩn)
  new MutationObserver((records) => {
    records.forEach((r) => {
      const list = r.target.parentElement;
      if (
        list &&
        list.hasAttribute("data-reveal-stagger") &&
        r.target.classList.contains("is-revealed")
      ) {
        list.dataset.shown = "1";
      }
    });
  }).observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ["class"],
  });

  // Đang có màn chào thì chờ màn chào xong mới bắt đầu
  if (root.classList.contains("has-intro")) {
    document.addEventListener("intro:done", start, { once: true });
    setTimeout(start, 8000); // phòng khi màn chào gặp lỗi
  } else {
    start();
  }
})();
