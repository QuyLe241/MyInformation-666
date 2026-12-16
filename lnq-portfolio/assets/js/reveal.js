/* =========================================================
   reveal.js — hiệu ứng hiện dần khi lướt tới (mọi mục trên trang chủ)
   Cách dùng trong HTML:
     data-reveal            → cả khối trồi lên + hiện dần
     data-reveal="zoom"     → cả khối phóng nhẹ từ nhỏ + hiện dần
     data-reveal-stagger    → các phần tử con lần lượt hiện ra
   Mỗi khối chỉ chạy hiệu ứng một lần. Kiểu dáng nằm ở components.css.
   ========================================================= */
(function () {
  const root = document.documentElement;
  const targets = document.querySelectorAll("[data-reveal], [data-reveal-stagger]");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(el) {
    if (el.hasAttribute("data-reveal-stagger")) {
      // Gán thứ tự cho từng phần tử con để CSS trễ lần lượt (tối đa 8 bậc)
      [...el.children].forEach((child, i) => child.style.setProperty("--i", Math.min(i, 8)));
    }
    el.classList.add("is-revealed");
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(show);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  const start = () => targets.forEach((el) => observer.observe(el));

  // Đang có màn chào thì chờ màn chào xong mới bắt đầu (để thấy hiệu ứng phần đầu trang)
  if (root.classList.contains("has-intro")) {
    document.addEventListener("intro:done", start, { once: true });
  } else {
    start();
  }
})();
