# MyInformation-666 — Portfolio Lê Nhất Quý

Trang giới thiệu bản thân, viết bằng **HTML, CSS, JavaScript thuần**: không Bootstrap, không Font Awesome, không cần cài đặt hay build.

## Chạy thử

- Cách nhanh nhất: mở `index.html` bằng trình duyệt.
- Hoặc chạy server tĩnh trong thư mục dự án: `npx serve .` hoặc `python -m http.server`.
- Deploy: kéo cả thư mục lên Vercel, Netlify hoặc GitHub Pages, không cần cấu hình gì thêm.

## Cấu trúc

```
├── index.html            Trang chủ (hero, dự án, kỹ năng)
├── cv/                   Trang CV — giao diện RIÊNG (nền sáng, kiểu hồ sơ)
│   ├── index.html
│   ├── cv.css              Chỉ dùng cho trang CV
│   └── cv.js               Vẽ dự án, kỹ năng, liên hệ từ data.js
└── assets/
    ├── css/
    │   ├── base.css        Biến màu, reset, chữ, tiện ích
    │   ├── layout.css      Header, menu điện thoại, hero, section, footer
    │   ├── components.css  Nút, thẻ dự án, tab, thẻ kỹ năng, slider, ...
    │   ├── cosmos.css      Phần "Vũ trụ NQTech": hệ mặt trời + 3 thẻ ngôi sao
    │   ├── about.css       Phần "Về tôi": thông tin + 2 tranh TP.HCM, Tây Ninh
    │   └── intro.css       Màn chào khi vào trang chủ
    ├── js/
    │   ├── icons.js        Bộ icon SVG (thay cho Font Awesome)
    │   ├── data.js         ★ TOÀN BỘ NỘI DUNG: dự án, kỹ năng, mạng xã hội, câu chữ EN/VI
    │   ├── i18n.js         Chuyển đổi ngôn ngữ EN / VI
    │   ├── app.js          Khung trang chủ: menu, ngôn ngữ, footer, nút về đầu trang
    │   ├── home.js         Riêng trang chủ: gõ chữ, chấm sáng, dự án, kỹ năng, slider
    │   ├── cosmos.js       Vũ trụ NQTech: hệ mặt trời, thẻ ngôi sao, nền sao, sao băng
    │   ├── reveal.js       Hiệu ứng hiện dần khi lướt tới (data-reveal trong HTML)
    │   └── intro.js        Màn chào: nền sao bay, HELLO → WELCOME TO NQTECH
    └── img/
        ├── about/          Tranh SVG: ho-chi-minh.svg, tay-ninh.svg
        ├── skills/         Logo kỹ năng
        ├── flags/          Cờ đổi ngôn ngữ
        └── favicon.png
```

Trang CV chỉ dùng chung `data.js`, `icons.js`, `i18n.js` (nội dung và ngôn ngữ) với trang chính; giao diện của nó nằm hết trong `cv/`.

Thứ tự nạp file cần giữ đúng:
CSS `base → layout → components`, JS `icons → data → i18n → app → home → cosmos → reveal → intro`.

## Sửa nội dung thường gặp

Hầu hết thay đổi chỉ cần sửa **`assets/js/data.js`**.

| Muốn làm | Sửa ở đâu |
| --- | --- |
| Thêm dự án | Thêm một mục vào `SITE.projects`. Dùng `url: null` nếu dự án chưa xong. |
| Thêm kỹ năng (có logo) | Bỏ logo vào `assets/img/skills/`, rồi thêm một mục vào `SITE.skills`. |
| Thêm kỹ năng IT / An ninh mạng | Sửa `SITE.itSkills` (nhóm, tên, mô tả, thẻ chip). Hiện ở trang chủ và trang CV. |
| Thêm TikTok / Instagram | Bỏ comment dòng tương ứng trong `SITE.socials` và điền link thật. |
| Sửa câu chữ EN / VI (kể cả phần "Về tôi") | Sửa khối `SITE.i18n.en` hoặc `SITE.i18n.vi` (các khoá `about.*`). |
| Đổi link CV | Sửa `SITE.profile.cvLinks`. |
| Gắn link hệ sinh thái NQTech | Điền `SITE.profile.ecosystemUrl` (dùng cho cả nút đầu trang và ngôi sao). |
| Gắn link / đổi tên 3 ngôi sao | Sửa `SITE.cosmos` (url, tên, mô tả, màu). |
| Thêm/bớt hành tinh, đổi tốc độ quay, số sao băng | Sửa `ORBITS` / `METEORS` đầu file `assets/js/cosmos.js`. |
| Cho một khối mới hiện dần khi lướt tới | Thêm `data-reveal` (cả khối) hoặc `data-reveal-stagger` (từng phần tử con) vào thẻ HTML. |
| Đổi màu cả trang | Sửa các biến trong `:root` ở `assets/css/base.css`. |
| Chỉnh thời gian / số sao màn chào | Sửa `CONFIG` đầu file `assets/js/intro.js`. |

Ví dụ thêm một dự án:

```js
{
  title: "Tên dự án",
  icon: "code",                       // briefcase | bag | spark | team | code
  url: "https://ten-du-an.vercel.app/",
  desc: { en: "Short description.", vi: "Mô tả ngắn." },
},
```

## Ghi chú

- Giao diện viết theo kiểu mobile-first: CSS viết cho điện thoại trước, máy tính chỉ bổ sung trong `@media (min-width: 821px)`.
- Màn chào chạy mỗi lần mở hoặc tải lại trang chủ, trừ khi vừa quay lại từ trang CV. Người xem có thể bấm "Bỏ qua" hoặc phím Esc.
- Ngôn ngữ người xem đã chọn được lưu trong `localStorage`. Lần đầu vào trang, ngôn ngữ được chọn theo trình duyệt.
- Hiệu ứng chuyển động tự tắt nếu người xem bật chế độ giảm chuyển động trong hệ điều hành.
- Icon thương hiệu (GitHub, LinkedIn, Facebook, TikTok) lấy từ Font Awesome Free (giấy phép CC BY 4.0).
