/* ============================================================
   WARKOP.ARASSY — Interaksi + Animasi + Dua Bahasa
   ============================================================ */

/* ---------- 1. KAMUS BAHASA ---------- */
const translations = {
  id: {
    "meta.title": "Warkop.Arassy — Portofolio Rafa Farassy Syandana Andimi",
    "meta.desc": "Portofolio pribadi Rafa Farassy Syandana Andimi (Arassy), siswa kelas 11 RPL SMKN 6 Jakarta. Fokus di musik, AI engineering, automation, dan mikrokontroler.",

    "aria.langGroup": "Pilih bahasa",
    "aria.menu": "Buka menu",
    "aria.toTop": "Balik ke atas",
    "aria.wa": "Chat lewat WhatsApp",
    "aria.close": "Tutup",
    "aria.animOn": "Nyalain animasi",

    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.skills": "Skill",
    "nav.project": "Karya",
    "nav.contact": "Kontak",

    "welcome.title": "Mampir dulu di Warkop Arassy! ☕",
    "welcome.text": "Duduk santai dulu. Di sini kamu bisa lihat karya musik, project AI & automation, sampai eksperimen mikrokontrolerku.",
    "welcome.cta": "Masuk & Lihat Menu",
    "welcome.note": "Popup ini cuma muncul sekali pas pertama mampir.",
    "loader.text": "Menyiapkan meja...",
    "anim.on": "🎬 Nyalain animasi",

    "hero.eyebrow": "Portofolio Pribadi • 2026",
    "hero.sapa": "Halo! Kenalin, aku...",
    "hero.title": "Rafa Farassy<br /><span>Syandana Andimi</span>",
    "hero.typeLabel": "Fokus di:",
    "hero.type": ["Musik 🎵", "AI & Automation 🤖", "Mikrokontroler 🔌"],
    "hero.badge1": "🎓 SMKN 6 Jakarta",
    "hero.badge2": "🤖 AI & Automation",
    "hero.desc": "Anak RPL yang suka ngulik <strong>musik</strong>, <strong>AI engineering &amp; automation</strong>, dan <strong>mikrokontroler</strong>.",
    "hero.btn1": "Cek Skill",
    "hero.btn2": "Lihat Karya",
    "hero.scroll": "↓ scroll ke bawah buat lanjut",

    "board.title": "MENU HARI INI",
    "board.item1": "AI & Automation",
    "board.item2": "Musik & Orkestrasi",
    "board.item3": "Mikrokontroler",
    "board.item4": "Racikan Arassy",
    "board.foot": '"Dari warkop, untuk dunia." ✌',

    "about.kicker": "Tentang Aku",
    "about.title": "Kenalan Singkat",
    "about.storyTitle": "Cerita Singkat",
    "about.story1": "Aku Arassy, siswa kelas 11 RPL di SMKN 6 Jakarta. Sehari-hari aku lagi fokus ngulik AI engineering, automation, dan sistem mikrokontroler, sambil tetap aktif bikin musik dan aransemen orkestra.",
    "about.story2": "Web ini jadi tempat buat nyimpen karya, eksperimen, sama catatan belajarku. Santai aja, silakan pilih menu dan lihat-lihat isinya.",
    "about.factsTitle": "Biodata",
    "about.f1": "Nama lengkap",
    "about.f2": "Sekolah",
    "about.f3": "Kelas / Jurusan",
    "about.f4": "Domisili",
    "about.f4v": "Jakarta, Indonesia",
    "about.f5": "Fokus",
    "about.f5v": "Musik • AI & Automation • Mikrokontroler",
    "about.f6": "Status",
    "about.status": "Terus belajar & berkarya 🚀",

    "skills.kicker": "Skill",
    "skills.title": "Menu Keahlian",
    "skills.subtitle": "Tiga bidang utama yang lagi terus aku ulik dan kembangin.",
    "skills.music.tag": "Musik",
    "skills.music.title": "Seni & Suara",
    "skills.music.desc": "Main piano, bikin aransemen orkestra, dan main bareng band.",
    "skills.music.m1": "Piano",
    "skills.music.m2": "Orkestrasi",
    "skills.music.m3": "Aransemen Musik",
    "skills.music.m4": "Kolaborasi Band",
    "skills.code.tag": "AI & Code",
    "skills.code.title": "AI & Automation",
    "skills.code.desc": "Bikin sistem cerdas, workflow otomatis, dan aplikasi web.",
    "skills.code.c1": "Python & AI Integration",
    "skills.code.c2": "Workflow Automation",
    "skills.code.c3": "HTML, CSS & JS",
    "skills.code.c4": "Logika & Algoritma",
    "skills.electric.tag": "Mikrokontroler",
    "skills.electric.title": "Arduino & ESP32",
    "skills.electric.desc": "Ngoding mikrokontroler, baca sensor, dan bikin sistem otomasi alat.",
    "skills.electric.e1": "Arduino & ESP32",
    "skills.electric.e2": "Sensor & Aktuator",
    "skills.electric.e3": "Breadboard & Wiring",
    "skills.electric.e4": "Sistem IoT & Otomasi",
    "skills.nextP": "Mau lihat hasilnya?",
    "skills.nextBtn": "Intip Karya",

    "projects.kicker": "Project & Karya",
    "projects.title": "Hasil Karya",
    "projects.subtitle": "Kumpulan karya musik, project AI & automation, serta eksperimen mikrokontroler.",
    "projects.music.tag": "Musik",
    "projects.music.title": "Pojok Musik",
    "projects.music.desc": "Koleksi rekaman scoring film, tema musik, dan aransemen orkestra.",
    "projects.music.link": "Dengerin di SoundCloud",
    "projects.code.tag": "AI & Code",
    "projects.code.title": "AI & Automation",
    "projects.code.desc": "Project asisten AI, integrasi smart home, dan web yang kubangun.",
    "projects.code.c1": "IndriAI",
    "projects.code.c1note": "Asisten AI & kontrol smart home ESP32",
    "projects.code.c2": "Script Automation",
    "projects.code.c2note": "Python • Otomasi tugas harian",
    "projects.code.c3": "Warkop.Arassy",
    "projects.code.c3note": "Web portofolio • HTML, CSS, JS",
    "projects.code.link": "Cek di GitHub",
    "projects.electric.tag": "Mikrokontroler",
    "projects.electric.title": "Project Mikrokontroler",
    "projects.electric.desc": "Sistem IoT, asisten berkendara, dan prototipe berbasis ESP32 & Arduino.",
    "projects.electric.e1": "NavMoto",
    "projects.electric.e1note": "ESP32 • Asisten berkendara pintar",
    "projects.electric.e2": "Smart Home Node (IndriAI)",
    "projects.electric.e2note": "ESP32 • Kontrol perangkat rumah via AI",
    "projects.electric.e3": "Prototipe Sensor & Aktuator",
    "projects.electric.e3note": "Arduino & ESP32 • Eksperimen IoT",
    "projects.electric.link": "Lihat dokumentasi",
    "projects.detailBtn": "Lihat Detail",
    "projects.detail.music.title": "Pojok Musik",
    "projects.detail.music.body": "<p>Semua karya audio dan aransemenku ngumpul di sini dalam tiga kategori. Klik salah satu lagu buat muter langsung:</p><ul><li>Film — 2 track scoring</li><li>Larimasi — 3 track tema &amp; variasi</li><li>Orchestra — 2 aransemen orkestra</li></ul>",
    "projects.detail.code.title": "AI & Automation",
    "projects.detail.code.body": "<p>Fokus utamaku adalah bikin AI yang nggak cuma bisa diajak ngobrol, tapi juga bisa ngendaliin perangkat fisik:</p><ul><li><strong>IndriAI</strong> — Asisten virtual berbasis AI yang terhubung ke mikrokontroler ESP32 buat kontrol perangkat smart home</li><li><strong>Script Automation</strong> — Kumpulan script Python buat otomatisasi tugas harian</li><li><strong>Warkop.Arassy</strong> — Web portofolio pribadi dengan fitur dua bahasa</li></ul>",

    "projects.detail.electric.title": "Project Mikrokontroler",
    "projects.detail.electric.body": "<p>Ngoprek mikrokontroler ESP32 &amp; Arduino buat bikin sistem pintar yang langsung kepakai sehari-hari:</p><ul><li><strong>NavMoto</strong> — Asisten berkendara pintar berbasis ESP32 buat bantu navigasi dan info perjalanan di motor</li><li><strong>Smart Home Node (IndriAI)</strong> — Modul kontrol relay &amp; sensor ESP32 yang terintegrasi langsung sama IndriAI</li><li><strong>Prototipe Sensor &amp; Aktuator</strong> — Berbagai eksperimen otomasi dan pembacaan data sensor</li></ul>","detail.close": "Tutup",
    "music.hint": "🎧 Klik lagunya buat muter di popup",
    "music.nodesc": "Belum ada deskripsi buat lagu ini.",

    "contact.kicker": "Kontak",
    "contact.title": "Yuk Ngobrol!",
    "contact.subtitle": "Mau diskusi soal AI, musik, atau sekadar sapa? Langsung aja hubungi lewat jalur di bawah.",
    "contact.l1": "Email",
    "contact.l2": "Instagram",
    "contact.l3": "GitHub",
    "contact.l4": "SoundCloud",
    "contact.l5": "WhatsApp",
    "contact.l6": "Gmail",
    "contact.v2": "Chat lewat WA",
    "contact.v3": "Buka Gmail",

    "toast.wa": "Lagi buka WhatsApp…",
    "toast.gmail": "Lagi buka Gmail…",
    "toast.email": "Lagi buka aplikasi email…",
    "toast.link": "Lagi buka link…",
    "toast.audio": "File audionya belum ketemu nih",

    "footer.left": "© 2026 Warkop.Arassy — Dibuat dengan 🎵 + 🤖 + 🔌",
    "footer.right": "Rafa Farassy Syandana Andimi • SMKN 6 Jakarta • 11 RPL"
  },

  en: {
    "meta.title": "Warkop.Arassy — Portfolio of Rafa Farassy Syandana Andimi",
    "meta.desc": "Personal portfolio of Rafa Farassy Syandana Andimi (Arassy), Grade 11 RPL student at SMKN 6 Jakarta. Focused on music, AI engineering, automation, and microcontrollers.",

    "aria.langGroup": "Choose language",
    "aria.menu": "Open menu",
    "aria.toTop": "Back to top",
    "aria.wa": "Chat on WhatsApp",
    "aria.close": "Close",
    "aria.animOn": "Enable animations",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.project": "Work",
    "nav.contact": "Contact",

    "welcome.title": "Welcome to Warkop Arassy! ☕",
    "welcome.text": "Make yourself comfortable. Feel free to explore my music, AI & automation projects, and microcontroller experiments.",
    "welcome.cta": "Enter & View Menu",
    "welcome.note": "This popup only appears once on your first visit.",
    "loader.text": "Setting up the table...",
    "anim.on": "🎬 Enable animations",

    "hero.eyebrow": "Personal Portfolio • 2026",
    "hero.sapa": "Hi! I'm...",
    "hero.title": "Rafa Farassy<br /><span>Syandana Andimi</span>",
    "hero.typeLabel": "Focused on:",
    "hero.type": ["Music 🎵", "AI & Automation 🤖", "Microcontrollers 🔌"],
    "hero.badge1": "🎓 SMKN 6 Jakarta",
    "hero.badge2": "🤖 AI & Automation",
    "hero.desc": "An RPL student into <strong>music</strong>, <strong>AI engineering &amp; automation</strong>, and <strong>microcontrollers</strong>.",
    "hero.btn1": "Explore Skills",
    "hero.btn2": "See My Work",
    "hero.scroll": "↓ scroll down to continue",

    "board.title": "TODAY'S MENU",
    "board.item1": "AI & Automation",
    "board.item2": "Music & Orchestration",
    "board.item3": "Microcontrollers",
    "board.item4": "Arassy's Special",
    "board.foot": '"From the warkop, for the world." ✌',

    "about.kicker": "About Me",
    "about.title": "Quick Intro",
    "about.storyTitle": "Short Story",
    "about.story1": "I'm Arassy, a Grade 11 RPL student at SMKN 6 Jakarta. I spend most of my time exploring AI engineering, workflow automation, and microcontroller systems, while actively composing music and orchestral arrangements.",
    "about.story2": "This site is where I keep my works, experiments, and learning logs. Pick a menu item and look around.",
    "about.factsTitle": "Quick Facts",
    "about.f1": "Full name",
    "about.f2": "School",
    "about.f3": "Grade / Major",
    "about.f4": "City",
    "about.f4v": "Jakarta, Indonesia",
    "about.f5": "Focus",
    "about.f5v": "Music • AI & Automation • Microcontrollers",
    "about.f6": "Status",
    "about.status": "Learning & building 🚀",

    "skills.kicker": "Skills",
    "skills.title": "Skill Menu",
    "skills.subtitle": "Three core areas I keep exploring and building on.",
    "skills.music.tag": "Music",
    "skills.music.title": "Art & Sound",
    "skills.music.desc": "Playing piano, creating orchestral arrangements, and jamming with bands.",
    "skills.music.m1": "Piano",
    "skills.music.m2": "Orchestration",
    "skills.music.m3": "Music Arrangement",
    "skills.music.m4": "Band Collaboration",
    "skills.code.tag": "AI & Code",
    "skills.code.title": "AI & Automation",
    "skills.code.desc": "Building smart systems, automated workflows, and web apps.",
    "skills.code.c1": "Python & AI Integration",
    "skills.code.c2": "Workflow Automation",
    "skills.code.c3": "HTML, CSS & JS",
    "skills.code.c4": "Logic & Algorithms",
    "skills.electric.tag": "Microcontrollers",
    "skills.electric.title": "Arduino & ESP32",
    "skills.electric.desc": "Programming microcontrollers, reading sensors, and building hardware automation.",
    "skills.electric.e1": "Arduino & ESP32",
    "skills.electric.e2": "Sensors & Actuators",
    "skills.electric.e3": "Breadboard & Wiring",
    "skills.electric.e4": "IoT & Automation Systems",
    "skills.nextP": "Want to see what I've built?",
    "skills.nextBtn": "See My Work",

    "projects.kicker": "Projects & Work",
    "projects.title": "My Work",
    "projects.subtitle": "A collection of my music compositions, AI & automation projects, and microcontroller builds.",
    "projects.music.tag": "Music",
    "projects.music.title": "Music Corner",
    "projects.music.desc": "Film scoring recordings, theme pieces, and orchestral arrangements.",
    "projects.music.link": "Listen on SoundCloud",
    "projects.code.tag": "AI & Code",
    "projects.code.title": "AI & Automation",
    "projects.code.desc": "AI assistants, smart home integration, and web projects I've built.",
    "projects.code.c1": "IndriAI",
    "projects.code.c1note": "AI assistant & ESP32 smart home control",
    "projects.code.c2": "Automation Scripts",
    "projects.code.c2note": "Python • Daily task automation",
    "projects.code.c3": "Warkop.Arassy",
    "projects.code.c3note": "Portfolio web • HTML, CSS, JS",
    "projects.code.link": "View on GitHub",
    "projects.electric.tag": "Microcontrollers",
    "projects.electric.title": "Microcontroller Projects",
    "projects.electric.desc": "IoT systems, riding assistants, and prototypes built with ESP32 & Arduino.",
    "projects.electric.e1": "NavMoto",
    "projects.electric.e1note": "ESP32 • Smart riding assistant",
    "projects.electric.e2": "Smart Home Node (IndriAI)",
    "projects.electric.e2note": "ESP32 • AI-controlled home devices",
    "projects.electric.e3": "Sensor & Actuator Prototypes",
    "projects.electric.e3note": "Arduino & ESP32 • IoT experiments",
    "projects.electric.link": "View documentation",
    "projects.detailBtn": "View Details",
    "projects.detail.music.title": "Music Corner",
    "projects.detail.music.body": "<p>All my audio tracks and arrangements live here across three collections. Click any track to play:</p><ul><li>Film — 2 scoring tracks</li><li>Larimasi — 3 theme &amp; variation tracks</li><li>Orchestra — 2 orchestral arrangements</li></ul>",
    "projects.detail.code.title": "AI & Automation",
    "projects.detail.code.body": "<p>My main focus is building AI that goes beyond chat and interacts directly with physical hardware:</p><ul><li><strong>IndriAI</strong> — AI virtual assistant connected to ESP32 microcontrollers to control smart home devices</li><li><strong>Automation Scripts</strong> — Python scripts to automate everyday workflows</li><li><strong>Warkop.Arassy</strong> — Personal bilingual portfolio website</li></ul>",
    "projects.detail.electric.title": "Microcontroller Projects",
    "projects.detail.electric.body": "<p>Building practical smart hardware systems powered by ESP32 &amp; Arduino:</p><ul><li><strong>NavMoto</strong> — ESP32-based smart riding assistant providing navigation and ride info on motorcycles</li><li><strong>Smart Home Node (IndriAI)</strong> — ESP32 relay &amp; sensor controller seamlessly integrated with IndriAI</li><li><strong>Sensor &amp; Actuator Prototypes</strong> — Various hardware automation and sensor monitoring builds</li></ul>",
    "detail.close": "Close",
    "music.hint": "🎧 Click a track to play in popup",
    "music.nodesc": "No description added yet.",

    "contact.kicker": "Contact",
    "contact.title": "Let's Talk!",
    "contact.subtitle": "Want to chat about AI, music, or just say hi? Reach out through any channel below.",
    "contact.l1": "Email",
    "contact.l2": "Instagram",
    "contact.l3": "GitHub",
    "contact.l4": "SoundCloud",
    "contact.l5": "WhatsApp",
    "contact.l6": "Gmail",
    "contact.v2": "Chat on WA",
    "contact.v3": "Open Gmail",

    "toast.wa": "Opening WhatsApp…",
    "toast.gmail": "Opening Gmail…",
    "toast.email": "Opening email app…",
    "toast.link": "Opening link…",
    "toast.audio": "Audio file not found",

    "footer.left": "© 2026 Warkop.Arassy — Made with 🎵 + 🤖 + 🔌",
    "footer.right": "Rafa Farassy Syandana Andimi • SMKN 6 Jakarta • Grade 11 RPL"
  }
};

/* ---------- 2. SETUP DASAR ---------- */
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let animPref = null;
try {
  animPref = localStorage.getItem("warkop-anim");
} catch (e) {
  animPref = null;
}
const reduceMotion = animPref === "on" ? false : animPref === "off" ? true : reduceMotionQuery.matches;
if (!reduceMotion) document.documentElement.classList.add("force-anim");
const finePointer = window.matchMedia("(pointer: fine)").matches;
let currentLang = "id";

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scrollProgress");
const toTop = document.getElementById("toTop");
const floatWa = document.getElementById("floatWa");
const typeEl = document.getElementById("typeText");
const sections = document.querySelectorAll("section.page");
const navItems = document.querySelectorAll(".nav-link");

/* ---------- 3. EFEK MENGETIK ---------- */
let typePhrases = [];
let typeIndex = 0;
let charIndex = 0;
let deleting = false;
let typeTimer = null;

function tickType() {
  if (!typeEl || typePhrases.length === 0) return;

  const chars = Array.from(typePhrases[typeIndex]);

  if (!deleting) {
    charIndex++;
    typeEl.textContent = chars.slice(0, charIndex).join("");

    if (charIndex >= chars.length) {
      deleting = true;
      typeTimer = setTimeout(tickType, 1600);
      return;
    }
    typeTimer = setTimeout(tickType, 85);
  } else {
    charIndex--;
    typeEl.textContent = chars.slice(0, charIndex).join("");

    if (charIndex <= 0) {
      deleting = false;
      typeIndex = (typeIndex + 1) % typePhrases.length;
      typeTimer = setTimeout(tickType, 350);
      return;
    }
    typeTimer = setTimeout(tickType, 40);
  }
}

function startTyping() {
  clearTimeout(typeTimer);
  typeIndex = 0;
  charIndex = 0;
  deleting = false;

  if (reduceMotion || !typeEl) {
    if (typeEl) typeEl.textContent = typePhrases[0] || "";
    return;
  }

  typeEl.textContent = "";
  typeTimer = setTimeout(tickType, 400);
}

/* ---------- 4. GANTI BAHASA ---------- */
function applyLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  const dict = translations[lang];

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const value = dict[el.dataset.i18nHtml];
    if (value !== undefined) el.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = dict[el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute("aria-label", value);
  });

  document.title = dict["meta.title"];
  document.querySelector('meta[name="description"]').setAttribute("content", dict["meta.desc"]);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  typePhrases = dict["hero.type"] || [];
  startTyping();
  applyContactLinks(lang);

  try {
    localStorage.setItem("warkop-lang", lang);
  } catch (e) {
    /* abaikan */
  }
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

/* ---------- 4b. TAUTAN KONTAK VIA JS ---------- */
const myEmail = "arassy.syandanaandimi@gmail.com";
const myWaNumber = "6281908951376";

function buildContactLinks(lang) {
  const waText = lang === "id"
    ? "Halo Arassy! Abis mampir ke web portofolio kamu nih, ngobrol yuk!"
    : "Hi Arassy! I just visited your portfolio site and would love to chat!";
  const gmailSubject = lang === "id"
    ? "Halo Arassy, dari website portofolio"
    : "Hello Arassy, from your portfolio website";
  const gmailBody = lang === "id"
    ? "Halo Arassy,\n\nSaya habis lihat-lihat web portofolio kamu dan mau ngobrol lebih lanjut.\n\nSalam,"
    : "Hi Arassy,\n\nI checked out your portfolio and would love to connect.\n\nRegards,";

  return {
    email: "mailto:" + myEmail,
    wa: "https://wa.me/" + myWaNumber + "?text=" + encodeURIComponent(waText),
    gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(myEmail) +
      "&su=" + encodeURIComponent(gmailSubject) + "&body=" + encodeURIComponent(gmailBody),
    instagram: "https://instagram.com/arassyzencream",
    github: "https://github.com/arassy1201",
    SoundCloud: "https://soundcloud.com/rafa-farassy-syandana-andimi"
  };
}

function applyContactLinks(lang) {
  const links = buildContactLinks(lang);
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const url = links[el.dataset.contact];
    if (url) el.setAttribute("href", url);
  });
  if (floatWa) floatWa.href = links.wa;
}

/* ---------- 4c. POPUP (MODAL) & TOAST ---------- */
const welcomeModal = document.getElementById("welcomeModal");
const detailModal = document.getElementById("detailModal");
const detailIcon = document.getElementById("detailIcon");
const detailTag = document.getElementById("detailTag");
const detailTitle = document.getElementById("detailTitle");
const detailBody = document.getElementById("detailBody");
const detailActions = document.getElementById("detailActions");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");
const toastIcon = document.getElementById("toastIcon");

let lastFocused = null;

function openModal(overlay) {
  if (!overlay) return;
  lastFocused = document.activeElement;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  const closeBtn = overlay.querySelector(".modal-close");
  if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
}

function closeModal(overlay) {
  if (!overlay) return;
  overlay.querySelectorAll("audio").forEach((audio) => {
    audio.pause();
  });
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal-overlay.open")) {
    document.body.classList.remove("no-scroll");
  }
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.closest(".modal-overlay")));
});

document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal(overlay);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-overlay.open").forEach((overlay) => closeModal(overlay));
  }
});

// Isi popup detail sesuai kategori project
const detailMap = {
  music: {
    icon: "🎵",
    tag: "projects.music.tag",
    title: "projects.detail.music.title",
    body: "projects.detail.music.body",
    link: "projects.music.link",
    contact: "SoundCloud"
  },
  code: {
    icon: "🤖",
    tag: "projects.code.tag",
    title: "projects.detail.code.title",
    body: "projects.detail.code.body",
    link: "projects.code.link",
    contact: "github"
  },
  electric: {
    icon: "🔌",
    tag: "projects.electric.tag",
    title: "projects.detail.electric.title",
    body: "projects.detail.electric.body",
    link: "projects.electric.link",
    contact: "github"
  }
};

function openDetail(category) {
  const info = detailMap[category];
  if (!info || !detailModal) return;
  const dict = translations[currentLang];

  detailIcon.textContent = info.icon;
  detailTag.textContent = dict[info.tag] || "";
  detailTitle.textContent = dict[info.title] || "";
  detailBody.innerHTML = dict[info.body] || "";

  detailActions.innerHTML = "";
  const link = document.createElement("a");
  link.className = "btn btn-primary";
  link.href = buildContactLinks(currentLang)[info.contact];
  link.target = "_blank";
  link.rel = "noopener";
  link.innerHTML = (dict[info.link] || "") + ' <span aria-hidden="true">→</span>';
  link.addEventListener("click", () => showToast("toast.link", "link"));

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-outline";
  closeBtn.textContent = dict["detail.close"] || "Tutup";
  closeBtn.addEventListener("click", () => closeModal(detailModal));

  detailActions.append(link, closeBtn);
  openModal(detailModal);
}

document.querySelectorAll("[data-detail]").forEach((btn) => {
  btn.addEventListener("click", () => openDetail(btn.dataset.detail));
});

// Toast kecil muncul dari bawah
let toastTimer = null;

function showToast(key, type) {
  if (!toast) return;
  const dict = translations[currentLang];
  toastText.textContent = dict[key] || "";
  toastIcon.textContent = type === "wa" ? "💬" : type === "gmail" ? "📨" : type === "email" ? "✉️" : "🔗";
  toast.className = "toast show" + (type ? " toast--" + type : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll("[data-contact]").forEach((el) => {
  el.addEventListener("click", () => {
    const type = el.dataset.contact;
    const key = type === "wa" ? "toast.wa"
      : type === "gmail" ? "toast.gmail"
        : type === "email" ? "toast.email"
          : "toast.link";
    showToast(key, type);
  });
});

/* ---------- 5. MENU HP ---------- */
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- 6. SCROLL: progress, navbar, nav aktif, parallax ---------- */
const decors = document.querySelectorAll(".hero-decor");
let ticking = false;

function onScrollFrame() {
  const y = window.scrollY;

  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

  navbar.classList.toggle("scrolled", y > 20);

  toTop.classList.toggle("show", y > 500);
  floatWa.classList.toggle("show", y > 500);

  let current = "";
  sections.forEach((section) => {
    if (y >= section.offsetTop - 120) current = section.getAttribute("id");
  });
  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === "#" + current);
  });

  if (!reduceMotion && y < window.innerHeight * 1.3) {
    decors.forEach((el, i) => {
      const speed = i % 2 === 0 ? 0.12 : -0.08;
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
  }

  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(onScrollFrame);
    ticking = true;
  }
}, { passive: true });

window.addEventListener("resize", onScrollFrame);

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

/* ---------- 7. REVEAL + ANIMASI BAR SKILL ---------- */
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-card, .skill-card, .contact-item, .skills-next, .project-card"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

document.querySelectorAll(".about-card").forEach((el, i) => {
  el.classList.add(i % 2 === 0 ? "reveal-left" : "reveal-right");
});
document.querySelectorAll(".project-card").forEach((el, i) => {
  el.classList.add(i % 2 === 0 ? "reveal-left" : "reveal-right");
});
document.querySelectorAll(".contact-item").forEach((el) => {
  el.classList.add("reveal-zoom");
});

document.querySelectorAll(".about-grid, .skills-grid, .projects-grid, .contact-card").forEach((group) => {
  Array.from(group.children).forEach((child, i) => {
    child.style.transitionDelay = i * 90 + "ms";
  });
});

function animateBars(card) {
  card.querySelectorAll(".level").forEach((bar, i) => {
    setTimeout(() => bar.classList.add("animated"), 180 + i * 90);
  });
}

if (reduceMotion) {
  revealTargets.forEach((el) => el.classList.add("visible"));
  document.querySelectorAll(".level").forEach((bar) => bar.classList.add("animated"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        if (entry.target.classList.contains("skill-card")) animateBars(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

/* ---------- 8. EFEK TILT 3D PADA KARTU SKILL ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".skill-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg");
      card.style.setProperty("--ry", (x * 8).toFixed(2) + "deg");
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
}

/* ---------- 8b. DAFTAR LAGU & POPUP PEMUTAR ---------- */
const musicTracks = [
  { collection: "Film", file: "assets/audio/Film/CHINESEE - MIX FINAL.flac", title: "Between the Lines - Main Theme", desc: "" },
  { collection: "Film", file: "assets/audio/Film/OFELL BARU.flac", title: "Saturation - Main Theme", desc: "" },
  { collection: "Larimasi", file: "assets/audio/Larimasi/adegan3.2.flac", title: "Blue Village - third section", desc: "" },
  { collection: "Larimasi", file: "assets/audio/Larimasi/adegan4.1.flac", title: "Blue Village - fourth section", desc: "" },
  { collection: "Larimasi", file: "assets/audio/Larimasi/synth1.1.flac", title: "Synth - first variation", desc: "" },
  { collection: "Orchestra", file: "assets/audio/Orchestra/kampang.flac", title: "Kampuang nan Jauh di Mato (Orchestra ver.)", desc: "" },
  { collection: "Orchestra", file: "assets/audio/Orchestra/TarotMP3.mp3", title: "Tarot (Orchestra ver.)", desc: "" }
];

const songGroupsEl = document.getElementById("songGroups");
const musicModal = document.getElementById("musicModal");
const musicModalTitle = document.getElementById("musicModalTitle");
const musicModalDesc = document.getElementById("musicModalDesc");
const musicModalCollection = document.getElementById("musicModalCollection");
const musicPlayer = document.getElementById("musicPlayer");

function songTitleFromFile(path) {
  const name = path.split("/").pop() || path;
  return name.replace(/\.(flac|mp3|wav|ogg|m4a)$/i, "");
}

function renderSongs() {
  if (!songGroupsEl) return;
  songGroupsEl.innerHTML = "";

  const groups = {};
  musicTracks.forEach((track) => {
    if (!groups[track.collection]) groups[track.collection] = [];
    groups[track.collection].push(track);
  });

  Object.keys(groups).forEach((collection) => {
    const group = document.createElement("div");
    group.className = "song-group";

    const heading = document.createElement("h4");
    heading.textContent = collection;
    group.appendChild(heading);

    const list = document.createElement("ul");
    groups[collection].forEach((track) => {
      const format = (track.file.split(".").pop() || "").toUpperCase();
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "song-item";

      const play = document.createElement("span");
      play.className = "song-play";
      play.setAttribute("aria-hidden", "true");
      play.textContent = "▶";

      const meta = document.createElement("span");
      meta.className = "song-meta";
      const strong = document.createElement("strong");
      strong.textContent = track.title || songTitleFromFile(track.file);
      const small = document.createElement("small");
      small.textContent = collection + " • " + format;
      meta.append(strong, small);

      btn.append(play, meta);
      btn.addEventListener("click", () => openMusic(track));
      li.appendChild(btn);
      list.appendChild(li);
    });

    group.appendChild(list);
    songGroupsEl.appendChild(group);
  });
}

function openMusic(track) {
  if (!musicModal || !musicPlayer) return;
  const dict = translations[currentLang];

  musicModalCollection.textContent = track.collection;
  musicModalTitle.textContent = track.title || songTitleFromFile(track.file);
  musicModalDesc.textContent = track.desc || dict["music.nodesc"];

  musicPlayer.pause();
  musicPlayer.src = track.file;
  musicPlayer.load();

  openModal(musicModal);
}

if (musicPlayer) {
  musicPlayer.addEventListener("error", () => showToast("toast.audio", "audio"));
}

renderSongs();

/* ---------- 9. INISIALISASI ---------- */
let savedLang = "id";
try {
  savedLang = localStorage.getItem("warkop-lang") || "id";
} catch (e) {
  savedLang = "id";
}
applyLanguage(translations[savedLang] ? savedLang : "id");
onScrollFrame();

// Popup selamat datang: hanya muncul sekali per pengunjung
let welcomed = false;
try {
  welcomed = localStorage.getItem("warkop-welcomed") === "1";
} catch (e) {
  welcomed = false;
}
if (!welcomed) {
  setTimeout(() => openModal(welcomeModal), 2000);
  try {
    localStorage.setItem("warkop-welcomed", "1");
  } catch (e) {
    /* abaikan */
  }
}

/* ---------- 10. ANIMASI EKSTRA ---------- */
const preloader = document.getElementById("preloader");

function finishLoading() {
  if (preloader) preloader.classList.add("done");
  document.body.classList.add("loaded");
  setTimeout(() => {
    if (preloader) preloader.style.display = "none";
  }, 800);
}

setTimeout(finishLoading, reduceMotion ? 250 : 1500);

const animToggle = document.getElementById("animToggle");
if (animToggle) {
  if (reduceMotion) animToggle.hidden = false;
  animToggle.addEventListener("click", () => {
    try {
      localStorage.setItem("warkop-anim", "on");
    } catch (e) {
      /* abaikan */
    }
    location.reload();
  });
}

// Partikel ikon terbang di hero
const particleHost = document.getElementById("heroParticles");
if (particleHost && !reduceMotion) {
  const chars = ["🎵", "🤖", "⚙️", "🔌", "•", "•"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.textContent = chars[i % chars.length];
    p.style.left = Math.random() * 100 + "%";
    p.style.fontSize = 10 + Math.random() * 20 + "px";
    p.style.animationDuration = 9 + Math.random() * 13 + "s";
    p.style.animationDelay = -Math.random() * 22 + "s";
    p.style.setProperty("--drift", Math.random() * 90 - 45 + "px");
    particleHost.appendChild(p);
  }
}

const marqueeTrack = document.getElementById("marqueeTrack");
if (marqueeTrack) marqueeTrack.innerHTML += marqueeTrack.innerHTML;

document.querySelectorAll(".btn, .detail-btn, .lang-btn, .to-top, .float-wa, .nav-link").forEach((el) => {
  el.addEventListener("click", (e) => {
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.5;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = e.clientX - rect.left - size / 2 + "px";
    ripple.style.top = e.clientY - rect.top - size / 2 + "px";
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

const confettiCanvas = document.getElementById("confettiCanvas");
let confettiCtx = null;
let confettiPieces = [];
let confettiRaf = null;

if (confettiCanvas) {
  confettiCtx = confettiCanvas.getContext("2d");
  const sizeCanvas = () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  };
  sizeCanvas();
  window.addEventListener("resize", sizeCanvas);
}

function burstConfetti(x, y, count) {
  if (!confettiCtx || reduceMotion) return;
  const colors = ["#128c4a", "#e2231a", "#ffffff", "#f5c542", "#4ecb7b"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 9;
    confettiPieces.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 5 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      life: 1
    });
  }
  if (!confettiRaf) confettiRaf = requestAnimationFrame(drawConfetti);
}

function drawConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach((p) => {
    p.vy += 0.22;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= 0.008;

    confettiCtx.save();
    confettiCtx.globalAlpha = Math.max(p.life, 0);
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    confettiCtx.restore();
  });

  confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 40);

  if (confettiPieces.length) {
    confettiRaf = requestAnimationFrame(drawConfetti);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiRaf = null;
  }
}

const welcomeCta = welcomeModal ? welcomeModal.querySelector(".welcome-cta") : null;
if (welcomeCta) {
  welcomeCta.addEventListener("click", () => {
    burstConfetti(window.innerWidth / 2, window.innerHeight * 0.62, 90);
  });
}

let lastBrandBurst = 0;
const brandEl = document.querySelector(".brand");
if (brandEl) {
  brandEl.addEventListener("click", () => {
    const now = Date.now();
    if (now - lastBrandBurst < 2000) return;
    lastBrandBurst = now;
    const rect = brandEl.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height, 40);
  });
}