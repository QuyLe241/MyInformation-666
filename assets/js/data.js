/* =========================================================
   data.js — TOÀN BỘ NỘI DUNG CỦA TRANG NẰM Ở ĐÂY
   Muốn thêm dự án, kỹ năng, mạng xã hội hay sửa câu chữ:
   chỉ cần sửa file này, không cần đụng vào HTML/CSS.
   ========================================================= */
window.SITE = window.SITE || {};

/* ---------- Thông tin cá nhân ---------- */
SITE.profile = {
  name: "Lê Nhất Quý",
  brand: "NQTech",
  // Trang web hệ sinh thái NQTech (nút ở phần đầu trang chủ).
  // Để trống "" thì nút vẫn hiện nhưng chưa bấm được; điền link là xong.
  ecosystemUrl: "https://nqtech.vercel.app/",
  cvLinks: {
    topcv:
      "https://www.topcv.vn/xem-cv/BwJWUAAHVQIHVQUADgZUWAcEU1cFV1MCVwQDAQc017",
    pdf: "https://drive.google.com/file/d/1JgZ2dothEaaynczAbg8gHXd3MaiH0HFe/view",
  },
};

/* ---------- Mạng xã hội ----------
   icon: tên icon trong icons.js
   Thêm TikTok / Instagram: bỏ comment và điền link thật. */
SITE.socials = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/quy-le-2a28a2336/",
  },
  {
    name: "Facebook",
    icon: "facebook",
    url: "https://www.facebook.com/profile.php?id=100087758182600",
  },
  { name: "GitHub", icon: "github", url: "https://github.com/QuyLe241" },
  // { name: "TikTok", icon: "tiktok", url: "https://www.tiktok.com/@..." },
  // { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/..." },
];

/* ---------- Cột "Links" ở cuối trang ----------
   url: ""  → hiện chữ nhưng chưa bấm được. Điền link vào là xong. */
SITE.footerLinks = [
  { label: { en: "Home", vi: "Trang chủ" }, url: "index.html" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/quy-le-2a28a2336/" },
  {
    label: "Facebook",
    url: "https://www.facebook.com/profile.php?id=100087758182600",
  },
  { label: "Github", url: "https://github.com/QuyLe241" },
  { label: "Instagram", url: "" },
  { label: "Tiktok", url: "" },
  { label: "Blog", url: "" },
  { label: "Youtube", url: "" },
];

/* ---------- Phần "Vũ trụ NQTech" (giữa giới thiệu và dự án) ----------
   Hệ mặt trời đang quay + 3 thẻ ngôi sao bên dưới.
   Nút "Xem ngay" của mỗi ngôi sao mở url (để "" thì nút chưa bấm được).
   color: màu ánh sáng của ngôi sao. Tối đa 3 ngôi sao. */
SITE.cosmos = [
  {
    title: { en: "NQTech ecosystem", vi: "Hệ sinh thái NQTech" },
    desc: {
      en: "Websites for every kind of shop",
      vi: "Website cho mọi mô hình kinh doanh",
    },
    url: SITE.profile.ecosystemUrl, // dùng chung link với nút ở phần đầu trang
    color: "#22c55e",
  },
  {
    title: { en: "12 Zodiac signs", vi: "12 cung hoàng đạo" },
    desc: {
      en: "Explore the zodiac constellations",
      vi: "Khám phá các chòm sao hoàng đạo",
    },
    url: "https://nqtech12cunghoangdao.vercel.app/",
    color: "#a78bfa",
  },
  {
    title: { en: "Mystery star", vi: "Ngôi sao bí ẩn" },
    desc: {
      en: "Everyone becomes a star as an NQTech customer",
      vi: "Ai cũng là một ngôi sao khi là khách hàng của NQTech",
    },
    url: "",
    color: "#fbbf24",
    mystery: true,
  },
];

/* ---------- Dự án ----------
   url: null  → thẻ hiển thị "Đang cập nhật" và không bấm được. */
SITE.projects = [
  {
    title: "Fiverr",
    icon: "briefcase",
    url: "https://lnq-fiverrproject-clone.vercel.app/",
    desc: {
      en: "A freelance job marketplace, built with ReactJS.",
      vi: "Trang web về công việc, viết bằng ReactJS.",
    },
  },
  {
    title: { en: "12 Zodiac signs", vi: "12 cung hoàng đạo" },
    icon: "star",
    url: "https://nqtech12cunghoangdao.vercel.app/",
    desc: {
      en: "Explore the 12 zodiac constellations in 3D.",
      vi: "Khám phá 12 chòm sao hoàng đạo trong không gian 3D.",
    },
  },
  {
    title: { en: "Fashion", vi: "Web thời trang" },
    icon: "shirt",
    url: "https://fashion-mot.vercel.app/",
    desc: { en: "A fashion store website.", vi: "Trang web bán thời trang." },
  },
  {
    title: { en: "Drinks", vi: "Web nước uống" },
    icon: "cup",
    url: "https://drinksweb-zeta.vercel.app/",
    desc: {
      en: "A website for a drinks shop.",
      vi: "Trang web cho quán nước uống.",
    },
  },
  {
    title: "Shoes Shop",
    icon: "bag",
    url: "https://shop-project8386.vercel.app/",
    desc: { en: "An online shoe store.", vi: "Trang web bán giày." },
  },
  {
    title: { en: "Beauty", vi: "Web làm đẹp" },
    icon: "flower",
    url: "https://beauty-mot.vercel.app/",
    desc: { en: "A beauty website.", vi: "Trang web về làm đẹp." },
  },
  {
    title: { en: "New project", vi: "Dự án mới" },
    icon: "code",
    url: null,
    desc: { en: "Coming soon...", vi: "Đang cập nhật..." },
  },
];

/* ---------- Kỹ năng ----------
   group: "frontend" | "tools" | "backend"  (dùng cho các tab lọc)
   img:   tên file trong assets/img/skills/
   bg:    (tuỳ chọn) màu nền cho logo dạng ngang, để logo
          hiện trọn vẹn thay vì bị cắt */
SITE.skills = [
  { name: "HTML", img: "html.png", group: "frontend" },
  { name: "CSS", img: "css.png", group: "frontend" },
  { name: "JavaScript", img: "javascript.png", group: "frontend" },
  {
    name: "TypeScript",
    img: "typescript.png",
    group: "frontend",
    bg: "#037acc",
  },
  { name: "ReactJS", img: "react.png", group: "frontend" },
  {
    name: "Redux Toolkit",
    img: "redux-toolkit.png",
    group: "frontend",
    bg: "#553e83",
  },
  {
    name: "React Router",
    img: "react-router.png",
    group: "frontend",
    bg: "#121212",
  },
  { name: "Bootstrap", img: "bootstrap.png", group: "frontend" },
  { name: "Tailwind CSS", img: "tailwind.png", group: "frontend" },
  { name: "Sass", img: "sass.png", group: "frontend" },
  {
    name: "Ant Design",
    img: "ant-design.png",
    group: "frontend",
    bg: "#000000",
  },
  { name: "Axios", img: "axios.png", group: "tools" },
  { name: "API", img: "api.png", group: "tools", bg: "#022542" },
  { name: "GitHub", img: "github.png", group: "tools" },
  { name: "SQL", img: "sql.svg", group: "backend" },
];

/* ---------- Kỹ năng IT Support & An ninh mạng (lấy từ CV IT Support / Helpdesk) ----------
   Mỗi nhóm: icon (trong icons.js), tiêu đề, danh sách mục.
   Mỗi mục có thể có: name (tên), desc (mô tả { en, vi }), chips (các thẻ ngắn),
   short (tên ngắn dùng làm thẻ ở trang CV, nếu khác name). */
SITE.itSkills = [
  {
    icon: "monitor",
    title: {
      en: "Operating Systems & Virtualization",
      vi: "Hệ điều hành & Ảo hoá",
    },
    items: [
      {
        name: "Windows 10/11",
        desc: {
          en: "Basic system configuration and troubleshooting.",
          vi: "Cấu hình hệ thống cơ bản và xử lý sự cố.",
        },
      },
      {
        name: "Windows Server 2016/2019/2022",
        desc: {
          en: "Familiar with server administration concepts.",
          vi: "Nắm được các khái niệm quản trị máy chủ.",
        },
      },
      {
        name: "VMware",
        desc: {
          en: "Hands-on experience creating and configuring virtual machines for networking labs.",
          vi: "Thực hành tạo và cấu hình máy ảo cho các bài lab mạng.",
        },
      },
      {
        name: "Linux",
        desc: {
          en: "Basic familiarity with Linux environments.",
          vi: "Làm quen cơ bản với môi trường Linux.",
        },
      },
    ],
  },
  {
    icon: "network",
    title: { en: "Networking & Infrastructure", vi: "Mạng & Hạ tầng" },
    items: [
      {
        chips: [
          "TCP/IP",
          "IPv4",
          "Subnetting",
          "DNS",
          "DHCP",
          "NAT",
          "LAN/WAN",
        ],
      },
      {
        name: "Ping · Tracert · Netstat",
        desc: {
          en: "Network troubleshooting with command-line tools.",
          vi: "Xử lý sự cố mạng bằng các công cụ dòng lệnh.",
        },
      },
      {
        name: "VLAN · DMZ",
        desc: {
          en: "Understanding of VLAN, DMZ and network segmentation.",
          vi: "Hiểu về VLAN, DMZ và phân đoạn mạng.",
        },
      },
    ],
  },
  {
    icon: "shield",
    title: { en: "Network Security", vi: "An ninh mạng" },
    items: [
      {
        name: "pfSense",
        desc: {
          en: "Hands-on experience configuring firewall rules, NAT and network interfaces.",
          vi: "Thực hành cấu hình firewall rule, NAT và các interface mạng.",
        },
      },
      {
        name: "OpenVPN",
        desc: {
          en: "Hands-on experience setting up a VPN lab and configuring certificates.",
          vi: "Thực hành dựng lab VPN và cấu hình chứng chỉ.",
        },
      },
      {
        name: "Snort",
        desc: {
          en: "Basic knowledge of IDS/IPS and intrusion detection rules.",
          vi: "Kiến thức cơ bản về IDS/IPS và luật phát hiện xâm nhập.",
        },
      },
      {
        name: "Cloudflare Zero Trust",
        desc: {
          en: "Familiar with Zero Trust, Cloudflare Tunnel and WARP concepts.",
          vi: "Nắm được khái niệm Zero Trust, Cloudflare Tunnel và WARP.",
        },
      },
    ],
  },
  {
    icon: "team",
    title: {
      en: "System & Identity Management",
      vi: "Quản lý hệ thống & Định danh",
    },
    items: [
      {
        name: "Active Directory",
        desc: {
          en: "Familiar with centralized identity and access management concepts.",
          vi: "Nắm được khái niệm quản lý định danh và truy cập tập trung.",
        },
      },
      {
        name: "LDAP & Kerberos",
        desc: {
          en: "Understanding of authentication and directory services.",
          vi: "Hiểu về dịch vụ xác thực và dịch vụ thư mục.",
        },
      },
      {
        name: {
          en: "User Account Management",
          vi: "Quản lý tài khoản người dùng",
        },
        desc: {
          en: "Basic knowledge of user authentication, authorization and access control.",
          vi: "Kiến thức cơ bản về xác thực, phân quyền và kiểm soát truy cập.",
        },
      },
    ],
  },
  {
    icon: "lock",
    title: { en: "Security Fundamentals", vi: "Nền tảng bảo mật" },
    items: [
      { chips: ["Authentication", "Authorization", "MFA", "2FA"] },
      {
        name: "HTTPS · SSL/TLS · RSA",
        desc: {
          en: "Basic understanding of HTTPS, SSL/TLS, RSA, hashing and salt.",
          vi: "Hiểu cơ bản về HTTPS, SSL/TLS, RSA, hashing và salt.",
        },
      },
      {
        name: { en: "Common attacks", vi: "Các kiểu tấn công phổ biến" },
        short: "Malware · Phishing · MITM",
        desc: {
          en: "Basic knowledge of malware, phishing, social engineering and MITM attacks.",
          vi: "Kiến thức cơ bản về malware, phishing, social engineering và tấn công MITM.",
        },
      },
    ],
  },
  {
    icon: "spark",
    title: { en: "Soft Skills", vi: "Kỹ năng mềm" },
    items: [
      { name: { en: "Eagerness to learn", vi: "Ham học hỏi" } },
      { name: { en: "Problem-solving", vi: "Giải quyết vấn đề" } },
      { name: { en: "Responsibility", vi: "Tinh thần trách nhiệm" } },
    ],
  },
];

/* ---------- Câu chữ song ngữ ----------
   Trong HTML: <span data-i18n="nav.home"></span>
   Thêm ngôn ngữ mới: thêm một khối giống "en" / "vi". */
SITE.i18n = {
  en: {
    "meta.title": "Lê Nhất Quý — Web Developer",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.cv": "My CV",
    "nav.menu": "Menu",
    "lang.label": "Tiếng Việt",
    "intro.skip": "Skip",
    "hero.hello": "Hello, I am",
    "hero.typed": ["LE NHAT QUY", "a Web Developer"],
    "hero.role": "Front-end web developer · Ho Chi Minh City, Vietnam",
    "hero.ctaProjects": "See my projects",
    "hero.ecosystem": "Go to NQTech ecosystem",
    "cosmos.title": "NQTech universe",
    "cosmos.lead": "Every star is a website waiting to be explored.",
    "cosmos.view": "View now",
    "about.title": "About me",
    "about.lead":
      "I'm Lê Nhất Quý, founder of NQTech. I studied Information Technology, majoring in Information Security – Cybersecurity, and graduated with a Bachelor's degree from Van Hien University, Ho Chi Minh City.",
    "about.roleLabel": "Role",
    "about.role": "Founder of NQTech",
    "about.degreeLabel": "Degree",
    "about.degree": "Bachelor of Information Technology",
    "about.majorLabel": "Major",
    "about.major": "Information Security – Cybersecurity",
    "about.studyLabel": "Studied in",
    "about.study": "Van Hien University, Ho Chi Minh City",
    "about.hometownLabel": "Hometown",
    "about.hometown": "Tây Ninh",
    "about.city.tag": "Where I studied",
    "about.city.title": "Ho Chi Minh City",
    "about.city.text":
      "A young, vibrant and beautiful city: Ba Son Bridge glowing over the Thu Thiem lawn, with Bitexco and the skyline lighting up every night.",
    "about.city.alt":
      "Illustration of Ho Chi Minh City at night seen from the Thu Thiem lawn, with the glowing Ba Son Bridge, Bitexco Tower and the skyline",
    "about.home.tag": "My hometown",
    "about.home.title": "Tây Ninh",
    "about.home.text":
      "A beautiful land: majestic Bà Đen Mountain, vast rice fields and kites flying in the afternoon breeze.",
    "about.home.alt":
      "Illustration of Tây Ninh with Bà Đen Mountain, rice fields, sugar palms and kites",
    "projects.title": "Projects",
    "projects.lead": "Websites I have built and deployed.",
    "projects.visit": "Visit site",
    "skills.title": "Skills",
    "skills.lead": "Tools and technologies I work with.",
    "skills.tab.all": "All",
    "skills.tab.frontend": "Front-end",
    "skills.tab.tools": "Tools",
    "skills.tab.backend": "Back-end",
    "skills.learning": "Currently learning.",
    "skills.itTitle": "IT Support & Cybersecurity",
    "skills.itLead":
      "Systems, networking and security knowledge from my Information Security – Cybersecurity major.",
    "footer.location": "Ho Chi Minh City, Vietnam",
    "footer.links": "Links",
    "footer.projects": "Projects",
    top: "Back to top",
    "cv.metaTitle": "My CV — Lê Nhất Quý",
    "cv.title": "Hello, HR team.",
    "cv.p1": "I am a final-year IT student from Ho Chi Minh City.",
    "cv.p2":
      "After 6 months of studying and building basic front-end web projects, I am looking for an internship where I can learn and grow.",
    "cv.topcv": "View CV (TopCV)",
    "cv.pdf": "CV as PDF",
    "cv.thanks": "Thank you for your time.",
    "cv.role": "Front-end Web Developer",
    "cv.lang": "VI",
    "cv.sec.letter": "Cover note",
    "cv.sec.projects": "Projects",
    "cv.sec.skills": "Skills",
    "cv.sec.full": "Full CV",
    "cv.sec.contact": "Contact",
    "cv.fullNote": "My detailed CV is on TopCV and as a PDF.",
    "cv.portfolio": "View my portfolio",
  },
  vi: {
    "meta.title": "Lê Nhất Quý — Web Developer",
    "nav.home": "Trang chủ",
    "nav.about": "Về tôi",
    "nav.projects": "Dự án",
    "nav.skills": "Kỹ năng",
    "nav.cv": "CV của tôi",
    "nav.menu": "Menu",
    "lang.label": "English",
    "intro.skip": "Bỏ qua",
    "hero.hello": "Xin chào, tôi là",
    "hero.typed": ["LÊ NHẤT QUÝ", "Web Developer"],
    "hero.role": "Lập trình viên front-end · TP. Hồ Chí Minh, Việt Nam",
    "hero.ctaProjects": "Xem dự án",
    "hero.ecosystem": "Đi đến hệ sinh thái NQTech",
    "cosmos.title": "Vũ trụ NQTech",
    "cosmos.lead": "Mỗi ngôi sao là một trang web đang chờ bạn khám phá.",
    "cosmos.view": "Xem ngay",
    "about.title": "Về tôi",
    "about.lead":
      "Tôi là Lê Nhất Quý, founder của NQTech. Tôi là cử nhân ngành Công nghệ Thông tin, chuyên ngành An toàn thông tin – An ninh mạng, tốt nghiệp cử nhân tại Trường Đại học Văn Hiến, TP. Hồ Chí Minh.",
    "about.roleLabel": "Vai trò",
    "about.role": "Founder của NQTech",
    "about.degreeLabel": "Học vị",
    "about.degree": "Cử nhân Công nghệ Thông tin",
    "about.majorLabel": "Chuyên ngành",
    "about.major": "An toàn thông tin – An ninh mạng",
    "about.studyLabel": "Nơi học tập",
    "about.study": "Trường Đại học Văn Hiến, TP. Hồ Chí Minh",
    "about.hometownLabel": "Quê hương",
    "about.hometown": "Tây Ninh",
    "about.city.tag": "Nơi tôi học tập",
    "about.city.title": "TP. Hồ Chí Minh",
    "about.city.text":
      "Một thành phố trẻ, năng động và rất đẹp: cầu Ba Son rực sáng bên bãi cỏ Thủ Thiêm, Bitexco và những toà nhà lung linh mỗi tối.",
    "about.city.alt":
      "Tranh TP. Hồ Chí Minh về đêm nhìn từ bãi cỏ Thủ Thiêm, với cầu Ba Son rực sáng, tháp Bitexco và các toà cao tầng",
    "about.home.tag": "Quê hương tôi",
    "about.home.title": "Tây Ninh",
    "about.home.text":
      "Một vùng đất rất đẹp: núi Bà Đen sừng sững, những cánh đồng lúa rộng lớn và những cánh diều bay trong gió chiều.",
    "about.home.alt":
      "Tranh Tây Ninh với núi Bà Đen, cánh đồng lúa, cây thốt nốt và những cánh diều",
    "projects.title": "Dự án",
    "projects.lead": "Những trang web tôi đã làm và đưa lên mạng.",
    "projects.visit": "Xem trang",
    "skills.title": "Kỹ năng",
    "skills.lead": "Công nghệ và công cụ tôi sử dụng.",
    "skills.tab.all": "Tất cả",
    "skills.tab.frontend": "Front-end",
    "skills.tab.tools": "Công cụ",
    "skills.tab.backend": "Back-end",
    "skills.learning": "Đang học tập.",
    "skills.itTitle": "IT Support & An ninh mạng",
    "skills.itLead":
      "Kiến thức hệ thống, mạng và bảo mật từ chuyên ngành An toàn thông tin – An ninh mạng.",
    "footer.location": "TP. Hồ Chí Minh, Việt Nam",
    "footer.links": "Liên kết",
    "footer.projects": "Dự án",
    top: "Về đầu trang",
    "cv.metaTitle": "CV — Lê Nhất Quý",
    "cv.title": "Xin chào anh chị HR.",
    "cv.p1": "Em là sinh viên IT năm 4 đến từ thành phố Hồ Chí Minh.",
    "cv.p2":
      "Sau 6 tháng học tập và thực hành làm các dự án front-end web cơ bản, em mong muốn tìm được một nơi thực tập để học hỏi và phát triển bản thân.",
    "cv.topcv": "Xem CV (TopCV)",
    "cv.pdf": "CV bản PDF",
    "cv.thanks": "Em cảm ơn anh chị đã quan tâm.",
    "cv.role": "Lập trình viên Front-end",
    "cv.lang": "EN",
    "cv.sec.letter": "Lời chào",
    "cv.sec.projects": "Dự án",
    "cv.sec.skills": "Kỹ năng",
    "cv.sec.full": "CV đầy đủ",
    "cv.sec.contact": "Liên hệ",
    "cv.fullNote": "CV chi tiết của em có trên TopCV và bản PDF.",
    "cv.portfolio": "Xem portfolio của em",
  },
};
