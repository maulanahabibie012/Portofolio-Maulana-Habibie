import type { SiteContent } from "./profile";

export const ID_CONTENT: SiteContent = {
  profile: {
    name: "Maulana Habibie",
    initials: "MH",
    headline: "Quality Assurance & Test Automation Engineer",
    subHeadline: "Otomasi UI · REST API · Microservices · AI QA Tooling",
    location: "Depok / Jabodetabek, Indonesia",
    shortLocation: "Jakarta, Indonesia",
    workModeLabel: "Jakarta, Indonesia (Hybrid / Remote)",
    email: "maulanahabibie012@gmail.com",
    phone: "+62 812-2388-6938",
    whatsappUrl: "https://wa.me/6281223886938",
    linkedin: "https://www.linkedin.com/in/maulabib",
    linkedinLabel: "linkedin.com/in/maulabib",
    github: "https://github.com/maulanahabibie012",
    githubLabel: "github.com/maulanahabibie012",
    portfolioUrl: "https://portofolio-maulana-habibie.vercel.app",
    portfolioLabel: "portofolio-maulana-habibie.vercel.app",
    availability: "Terbuka untuk Peran QA Automation, Senior QA & SDET",
    summary:
      "Profesional Quality Assurance & Test Automation Engineer berpengalaman 5+ tahun di bidang IT dan penjaminan kualitas perangkat lunak pada dua ekosistem telekomunikasi terbesar di Indonesia (XLSMART / XL Axiata dan Telkomsel), EdTech, serta FinTech. Memiliki keahlian kuat dalam otomasi pengujian UI & REST API (Katalon Studio, Groovy, Postman), validasi migrasi sistem berskala enterprise (Amdocs EPC ke Tencent ZSmart CPC), pengujian microservices/event-driven, serta pengembangan tools validasi QA berbasis Python & AI. Memadukan ketajaman teknis QA dengan fondasi analisis data SQL dan UI/UX untuk memastikan rilis produksi yang stabil dan bebas insiden kritikal.",
    aboutParagraphs: [
      "Sebagian besar bug yang mengganggu produksi bukan bersembunyi di tombol UI sederhana—melainkan di kontrak API yang tidak sinkron, event payload yang patah, dan edge case antar sistem terpisah. Selama 5+ tahun terakhir, fokus saya adalah menangkap kegagalan berdampak tinggi tersebut sebelum sempat dirasakan pelanggan.",
      "Saat ini mendukung squad API & Microservices — Enterprise Product Catalog di PT XLSMART Telecom Sejahtera Tbk. (melalui PT IDStar Cipta Teknologi), saya bekerja di persimpangan test automation dan integrasi sistem: memvalidasi migrasi katalog inti, membangun test suite UI berbasis data-driven YAML di Katalon Studio (Groovy), serta membuat tools validasi lokal berbasis Python + LLM agar rilis produksi berjalan bebas insiden.",
      "Sebelumnya, saya berkarier selama 3,5+ tahun di Telkom Sigma berkembang dari Business Analyst menjadi Manual QA hingga QA Automation Engineer di 7+ platform unggulan Telkomsel—didukung pengalaman awal di bidang product design dan usability testing di Kelas Pintar serta Telkom University. Perspektif lintas fungsi ini membantu saya memverifikasi sistem secara menyeluruh: dari arsitektur integrasi, integritas data SQL/API, hingga pengalaman pengguna.",
    ],
    heroMetrics: [
      { value: "5+", label: "Tahun di IT & QA", sub: "XLSMART & Telkomsel" },
      { value: "39", label: "Skenario Otomasi UI", sub: "+5.500 LOC · 44 Steps" },
      { value: "2.8K+", label: "LOC Tool QA Python", sub: "3-Way Diff + Triase AI" },
      { value: "0", label: "Insiden Produksi Lolos", sub: "3 Gelombang Rilis Tuntas" },
    ],
  },
  ui: {
    nav: {
      caseStudies: "Studi Kasus",
      experience: "Pengalaman",
      techStack: "Teknologi",
      credentials: "Sertifikasi",
      contact: "Kontak",
      viewCv: "Lihat CV",
      viewPrintCv: "Lihat CV Siap Cetak",
      switchToLight: "Ubah ke mode terang",
      switchToDark: "Ubah ke mode gelap",
      toggleMenu: "Buka menu navigasi",
      languageLabel: "Ganti bahasa",
    },
    hero: {
      headingBefore: "Membangun",
      headingAccent: "Kepercayaan",
      headingAfter: "di Setiap Rilis Kritis.",
      introIm: "Saya",
      introConnector: "— seorang",
      introWith: "berpengalaman",
      introYears: "5+ tahun",
      introSafeguarding: "menjaga kualitas rilis di dua ekosistem telekomunikasi terbesar Indonesia (",
      introAnd: "&",
      introClosing:
        "). Fokus pada otomasi UI & REST API, validasi migrasi sistem inti, serta pengembangan internal QA tooling berbasis Python + AI.",
      ctaCaseStudies: "Lihat Studi Kasus",
      ctaPrintCv: "CV Siap Cetak",
      ctaContact: "Hubungi Saya",
      gateStatus: "SEMUA GATE HIJAU",
      gateFooterLeft: "QA Enterprise Dual-Telco",
      telemetryRows: [
        { label: "Suite Otomasi UI", value: "39 Skenario YAML · 44 Steps", status: "PASS" },
        { label: "Validator 3 Sistem", value: "Python + Web UI Lokal (~2.8K LOC)", status: "AKTIF" },
        { label: "Audit Core API", value: "45 / 45 Request Terverifikasi", status: "100%" },
        { label: "Production Sanity", value: "3 Gelombang Rilis · 0 Insiden", status: "BERSIH" },
      ],
    },
    projects: {
      eyebrow: "Studi Kasus Rekayasa Unggulan",
      title: "Dibangun untuk Skala Besar, Diaudit Tanpa Celah.",
      subtitle:
        "Bedah arsitektur bebas-NDA atas internal QA tooling berbasis Python, pipeline triase deterministik + LLM, dan framework otomasi UI enterprise di lingkungan produksi.",
      casePrefix: "KASUS",
      challengeLabel: "01 · Tantangan",
      architectureLabel: "02 · Arsitektur",
      executionLabel: "03 · Eksekusi",
      impactLabel: "04 · Dampak Operasional",
      inspectDiagram: "Perbesar Diagram",
      closePreview: "Tutup pratinjau diagram",
      additionalTitle: "Sorotan QA & Rekayasa Lainnya",
      additionalBadge: "Ringkasan Aman NDA",
      viewGithub: "Lihat Profil GitHub",
    },
    experience: {
      eyebrow: "Rekam Jejak Karier",
      title: "Pengalaman Kerja.",
      subtitle:
        "5+ tahun mencakup sistem telekomunikasi enterprise, platform konsumen berskala besar, EdTech, dan portal akademik — 100% sinkron dengan CV & LinkedIn.",
      freelanceTitle: "Pengalaman Freelance & Magang Terpilih",
    },
    skills: {
      eyebrow: "Keahlian Teknis",
      title: "Teknologi & Kapabilitas QA Engineering.",
      subtitle:
        "Framework otomasi inti, bahasa pemrograman, praktik pengujian enterprise, serta tools data/UX yang diterapkan langsung pada rilis produksi.",
    },
    credentials: {
      eyebrow: "Pendidikan & Kredensial Terverifikasi",
      title: "Sertifikasi, Asesmen & Pendidikan.",
      subtitle:
        "Pengembangan kompetensi berkelanjutan di integrasi AI API, otomasi pengujian perangkat lunak, dan asesmen analitik terstandar.",
      educationBadge: "Pendidikan",
      testGorillaBadge: "Terverifikasi TestGorilla",
      testGorillaDate: "Jul 2026",
    },
    about: {
      eyebrow: "Filosofi Quality Engineering",
      title: "Tiga Lensa di Setiap Rilis.",
      pillars: [
        {
          icon: "shield",
          title: "Arsitektur Sistem & Kontrak",
          desc: "Memvalidasi microservices, alur event outbox, business rule engine, dan migrasi lintas sistem sebelum defect sempat menyentuh produksi.",
        },
        {
          icon: "database",
          title: "Integritas Backend & Data",
          desc: "Memadukan verifikasi SQL/PostgreSQL, audit skema REST API, dan validator Python kustom guna mencegah ketidaksesuaian payload yang senyap.",
        },
        {
          icon: "layers",
          title: "Ketajaman Produk & UX",
          desc: "Didukung fondasi analisis PRD dan usability testing—mendeteksi edge case serta celah izin peran (RBAC) sejak awal sprint.",
        },
      ],
    },
    contact: {
      eyebrow: "Kontak & Kolaborasi",
      title: "Mari Diskusikan Quality Engineering.",
      subtitle:
        "Terbuka untuk diskusi posisi QA Automation, Senior QA, SDET, tinjauan arsitektur pengujian, maupun implementasi praktis AI untuk alur kerja QA.",
      emailLabel: "Email",
      copy: "Salin",
      copied: "Tersalin",
      copyAria: "Salin alamat email",
      whatsappLabel: "WhatsApp / Telepon",
      locationLabel: "Lokasi",
      atsCardTitle: "Butuh Salinan CV PDF ATS?",
      atsCardDesc: "Buka halaman CV A4 siap cetak (ID / EN) atau unduh file PDF langsung.",
      composerTitle: "Kirim Email Cepat",
      composerDescBefore: "Otomatis membuka aplikasi email Anda langsung ke",
      composerDescAfter: "— tanpa jeda formulir pihak ketiga.",
      nameLabel: "Nama Anda",
      namePlaceholder: "Rekruter atau Hiring Manager",
      subjectLabel: "Subjek",
      defaultSubject: "Peluang QA Automation / SDET",
      messageLabel: "Pesan",
      messagePlaceholder: "Bagikan detail peran, tech stack tim, atau ide kolaborasi QA...",
      sendButton: "Buka di Aplikasi Email",
      mailtoGreetingWithName: "Halo Maulana, saya",
      mailtoGreetingDefault: "Halo Maulana,",
    },
    footer: {
      copyrightSuffix: "Seluruh studi kasus telah disanitasi sesuai kepatuhan NDA.",
      backToTop: "Kembali ke atas",
    },
    cv: {
      backToPortfolio: "Kembali ke Portofolio",
      downloadPdf: "Unduh PDF (ID)",
      downloadFilename: "CV_Maulana_Habibie_QA_Automation_ID.pdf",
      downloadHref: "/CV_Maulana_Habibie_ID.pdf",
      printPdf: "Cetak / Simpan PDF A4",
      roleTagline: "Quality Assurance & Test Automation Engineer • UI, REST API & Enterprise Microservices",
      sections: {
        summary: "Ringkasan Profesional",
        experience: "Pengalaman Kerja",
        freelance: "Pengalaman Freelance & Magang Terpilih",
        education: "Pendidikan & Sertifikasi",
        skills: "Keahlian Teknis & Bahasa",
      },
      orgLeadershipLabel: "Kepemimpinan Organisasi:",
      orgLeadershipText:
        "UKM Softball Telkom University (2015–2019) — Memimpin operasional lapangan turnamen nasional, kemitraan sponsor/media, dan kesiapan logistik 100% dengan efisiensi biaya sewa venue.",
      verifiedAssessmentsLabel: "Asesmen Terverifikasi (TestGorilla, Jul 2026):",
      skillsBullets: [
        {
          label: "Otomasi & Quality Assurance:",
          value:
            "Katalon Studio (Web UI & API), Groovy, Natural Language Step Engine, YAML Data-Driven Testing, Postman (REST API & JWT Auth), Swagger/OpenAPI, SIT, UAT, Production Sanity & Release Sign-Off, Regression Testing, RBAC & Boundary/Negative Testing, Konsep Characterization Testing.",
        },
        {
          label: "QA Tooling, Pemrograman & Data:",
          value:
            "Python (openpyxl, python-docx, ThreadingHTTPServer, Integrasi REST/LLM API), SQL (PostgreSQL / DBeaver), Groovy, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Power BI, Tableau, Git & GitLab (Branching, MR Code Review, Resolusi Konflik).",
        },
        {
          label: "Sistem Enterprise & Alur Kerja:",
          value:
            "Microservices & Event-Driven QA (n8n, Solace, Drools Rule Engine), Enterprise Product Catalog (Amdocs EPC / Tencent ZSmart CPC), Jira, Zephyr, Multi-Tracker Defect Sync, Agile (Scrum), Waterfall, Figma, Analisis PRD/FSD, Stakeholder Showcase & Mentoring.",
        },
        {
          label: "Bahasa:",
          value:
            "Bahasa Indonesia (Aktif/Penutur Asli), Bahasa Inggris (Pasif & Tertulis — Dokumentasi Teknis, Spesifikasi Pengujian & Komunikasi Tertulis).",
        },
      ],
    },
  },
  caseStudies: [
    {
      id: "python-3-way-validator",
      tag: "Internal QA Tooling · Python · Migrasi QA",
      title: "Validator Python 3-Sistem & Mesin Paket Evidence",
      subtitle:
        "Mengotomatisasi rekonsiliasi payload JSON dan ekspor Excel multi-sheet lintas sistem selama migrasi katalog produk telekomunikasi enterprise.",
      role: "Kreator & QA Integration Engineer",
      diagram: {
        src: "/diagrams/post1-validator-diagram.png",
        alt: "Diagram arsitektur bebas-NDA untuk Validator Python 3-Sistem yang menampilkan Sistem A, Sistem B, dan Sistem C mengalir ke Mesin Rekonsiliasi 3-Arah Python hingga menghasilkan Laporan Pass/Fail, Routing Defect, dan Paket Evidence.",
        caption:
          "Arsitektur rekonsiliasi 3-arah bebas-NDA — tanpa ketergantungan cloud, pencocokan aturan deterministik, dan paket evidence satu klik.",
        width: 1200,
        height: 1500,
      },
      challenge:
        "Selama migrasi katalog inti lintas tiga lapisan sistem enterprise yang terpisah (JSON portal konfigurasi sumber, JSON event outbox middleware, dan ekspor Excel multi-sheet katalog target), memeriksa 40+ atribut produk bersarang secara manual terhadap spesifikasi pemetaan sangat lambat, rawan terlewat, dan kerap memicu perdebatan kepemilikan bug antara tim middleware internal dan vendor eksternal.",
      architecture: [
        "Membangun aplikasi web lokal mandiri (±2.800+ baris kode Python, HTML, dan JavaScript) tanpa ketergantungan cloud eksternal.",
        "Mengimplementasikan normalizer skema untuk mem-parse payload JSON bersarang dan ekspor Excel multi-sheet menjadi matriks perbandingan key-value terpadu.",
        "Mengodekan aturan spesifikasi pemetaan langsung ke mesin diff deterministik yang menghasilkan klasifikasi tegas PASS, MISSING, UNMATCH, dan KNOWN_ISSUE.",
      ],
      execution: [
        "Menambahkan routing kepemilikan defect otomatis guna memisahkan celah transformasi middleware dari kendala ingesti platform target sebelum eskalasi.",
        "Membangun generator Paket Evidence satu klik yang menghasilkan dokumen Word (DOCX), Excel (XLSX), dan log payload mentah siap sinkron ke dua issue tracker.",
        "Menyusun panduan operasional agar rekan QA pada migrasi yang sama dapat menjalankan validasi terstandar secara mandiri.",
      ],
      impact: [
        "Berpindah dari pengecekan silang manual JSON/spreadsheet yang melelahkan menjadi satu eksekusi Python berulang dengan routing kepemilikan defect yang jelas.",
        "Menghilangkan kesalahan salin-tempel pelaporan lintas Jira/Zephyr dan defect tracker vendor eksternal.",
        "Menghadirkan ketertelusuran 100% dan kejelasan PIC pada setiap siklus pengujian migrasi.",
      ],
      stack: [
        "Python",
        "openpyxl",
        "python-docx",
        "ThreadingHTTPServer",
        "Vanilla HTML/JS",
        "REST JSON",
        "Validasi Skema Excel",
      ],
    },
    {
      id: "deterministic-llm-triage",
      tag: "AI × QA Engineering · LLM API · Tanpa Halusinasi",
      title: "Pipeline Triase Defect Kode Deterministik + LLM API",
      subtitle:
        "Menghubungkan gateway LLM enterprise kompatibel OpenAI secara ketat di belakang diff Python deterministik untuk mempercepat laporan root cause tanpa halusinasi.",
      role: "QA Automation & Pembangun Alur Kerja AI",
      diagram: {
        src: "/diagrams/post3-llm-triage-diagram.png",
        alt: "Diagram arsitektur bebas-NDA untuk Pipeline Triase Kode Deterministik + LLM API yang menampilkan Kegagalan Tes melewati Filter Aturan Deterministik (Python), Kategorisasi Root-Cause LLM, hingga Ringkasan QA dan Sign-Off.",
        caption:
          "Aturan Emas: jangan pernah meminta LLM memvalidasi payload mentah secara langsung—hitung fakta pasti dengan Python terlebih dahulu, lalu batasi LLM pada penalaran terstruktur.",
        width: 1200,
        height: 1500,
      },
      challenge:
        "Menempelkan respons API mentah ke LLM lalu memintanya 'cari bug' sering memicu nama field fiktif dan false positive—yang merusak kredibilitas QA di lingkungan rekayasa enterprise. Di sisi lain, menulis analisis root cause mendetail dan ringkasan eskalasi dwibahasa (Inggris untuk vendor eksternal, Bahasa Indonesia untuk developer internal) menyita waktu pelaporan di tengah sprint yang ketat.",
      architecture: [
        "Tahap 1–2 (Nol AI): Filter aturan Python lokal menghitung diff faktual yang presisi, menyaring noise environment/timeout yang sudah dikenal, serta menyamarkan bearer token, kredensial, dan data PII sebelum panggilan model.",
        "Tahap 3 (LLM Terbatas): Hanya mengirim ringkasan diff JSON ringkas untuk kegagalan tak dikenal ke gateway LLM enterprise pada temperatur rendah (0.2) dengan skema output JSON ketat.",
        "Tahap 4 (Human-in-the-Loop): QA engineer memverifikasi setiap temuan terhadap diff deterministik sebelum membuat atau memperbarui tiket.",
      ],
      execution: [
        "Menerapkan pola rekayasa integrasi AI API (prompt grounding, kontrol temperatur, parsing JSON defensif, dan fallback skema).",
        "Menghasilkan draf eskalasi terarah secara otomatis sesuai kepemilikan (tim middleware internal vs. tim rekayasa vendor eksternal).",
        "Menjaga isolasi kredensial `.env` lokal secara ketat—nol API key terekspos di bundle browser maupun repositori.",
      ],
      impact: [
        "Nol laporan bug halusinasi pada eskalasi defect lintas negara bersama vendor maupun developer internal.",
        "Menyaring noise environment/timeout secara deterministik di Python sehingga ringkasan LLM hanya fokus pada kegagalan baru yang nyata.",
        "Membuktikan adopsi AI enterprise yang praktis dan aman-NDA langsung dalam operasional QA harian.",
      ],
      stack: [
        "Python",
        "OpenAI-Compatible LLM API",
        "Structured JSON Output",
        "Redaksi PII",
        "Human-in-the-Loop QA",
        "Triase Defect",
      ],
    },
    {
      id: "enterprise-katalon-ui-automation",
      tag: "Otomasi UI · Katalon Studio · Groovy · GitLab MR",
      title: "Suite Otomasi UI Enterprise & Kurikulum QA 5 Modul",
      subtitle:
        "Memperluas Natural Language Step Engine dengan 39 skenario YAML data-driven, 44 langkah Groovy reusable, dan panduan onboarding magang QA.",
      role: "QA Automation Engineer & Onboarding Buddy",
      challenge:
        "Rilis BAU yang cepat pada portal konfigurasi produk enterprise—mencakup 13 product family telekomunikasi, modal pencarian multi-filter, hapus draf massal, dan menu RBAC multi-peran—menciptakan beban regresi manual yang tinggi. Di saat yang sama, anak magang QA baru kesulitan memahami arsitektur otomasi berlapis.",
      architecture: [
        "Memperluas Natural Language Step Engine di Katalon Studio dengan memisahkan fixture data YAML dari business steps Groovy yang reusable.",
        "Membangun 83 locator Object Repository dinamis berparameter—menghapus XPath absolut yang rapuh pada komponen UI yang sering berubah.",
        "Merefaktor helper spesifik fitur keluar dari utility bersama (`ElementUtils`, `Validate`, `GlossarySteps`) mengikuti tinjauan ketat Merge Request Senior Lead.",
      ],
      execution: [
        "Menghasilkan 39 skenario UI otomatis (+5.500 LOC) meliputi Single Request Multi-Filter (16), Multiple Delete Draft (12), dan Multiple Role RBAC Switching (11).",
        "Menyelesaikan konflik merge YAML secara bersih pada 97 skenario repositori bersama tanpa error parser Groovy maupun static audit.",
        "Menyusun Kurikulum Praktis Katalon UI 5 Modul (otomatisasi generator dokumen Python & Node.js) serta Knowledge Base domain berisi 93 istilah untuk membimbing anak magang QA.",
      ],
      impact: [
        "Mengalihkan pengecekan regresi berulang pada alur filter, bulk action, dan matriks RBAC ke otomasi sehingga fokus beralih ke exploratory testing dan edge case berisiko tinggi.",
        "Lolos tinjauan Merge Request GitLab oleh Senior Lead dengan pemisahan layer yang rapi dan nol regresi branch.",
        "Mempercepat adaptasi anak magang dan rekan QA melalui dokumentasi framework mandiri yang terstruktur.",
      ],
      stack: [
        "Katalon Studio",
        "Groovy",
        "YAML Data-Driven",
        "Dynamic XPath",
        "GitLab MR Reviews",
        "Pengujian RBAC",
        "Mentoring Teknis",
      ],
      ctaResource: {
        label: "Lihat Cheat Sheet Automation 7 Slide (PDF)",
        href: "/assets/qa-automation-cheatsheet.pdf",
      },
    },
  ],
  secondaryFoundations: [
    {
      category: "Kualitas API & Rilis Enterprise",
      title: "Audit Core API Bebas Defect & Multi-Wave Production Sanity",
      summary:
        "Mencapai 100% pass rate pada 13 TC API migrasi milik pribadi (45/45 request, 0 defect lolos), proaktif mengaudit 3 query API lintas tim hingga menemukan bug kontrak/truncation berdampak pada 100+ paket katalog, serta menuntaskan sign-off 3 gelombang rilis Production Sanity berturut-turut dengan 0 insiden produksi lolos.",
      tags: ["REST API", "Postman", "Swagger/OpenAPI", "Production Sanity", "Drools Rules"],
    },
    {
      category: "Portofolio QA Digital Telko",
      title: "Otomasi & Manual QA End-to-End (7+ Produk Unggulan)",
      summary:
        "Selama 3+ tahun di Telkom Sigma, mengeksekusi pengujian UI otomatis & manual, validasi REST API, verifikasi database SQL, UAT, dan regression testing di berbagai produk digital konsumen & enterprise Telkomsel (Dunia Games, Telkomsel Portal, Elisa, MyAds, Fancy, Renata, FMC, Game Max, TSurvey).",
      tags: ["Katalon Studio", "Postman", "SQL", "Jira", "Agile & Waterfall"],
    },
    {
      category: "Proyek Akhir AI Engineering",
      title: "Capstone AI Productivity & AI API Integration (Hacktiv8)",
      summary:
        "Membangun aplikasi AI Chatbot end-to-end dengan menerapkan integrasi LLM API modern, perancangan prompt terstruktur, dan alur kerja developer siap produksi—yang menjadi fondasi pengembangan internal AI QA tooling saya.",
      tags: ["LLM API", "Prompt Engineering", "JavaScript", "Python", "GitHub"],
      href: "https://github.com/maulanahabibie012",
    },
  ],
  skillGroups: [
    {
      title: "Otomasi Pengujian & QA Engineering",
      accent: "cyan",
      description:
        "Kepemilikan kualitas menyeluruh mulai dari arsitektur pengujian dan suite regresi otomatis hingga sign-off Production Sanity tanpa dampak.",
      items: [
        "Katalon Studio (Web UI & API)",
        "Groovy & Natural Language Step Engine",
        "YAML Data-Driven Testing",
        "Postman (REST API & JWT Auth)",
        "Swagger / OpenAPI Contract Testing",
        "System Integration Testing (SIT)",
        "Otomasi UAT & Regression Testing",
        "Production Sanity & Release Sign-Off",
        "Pengujian RBAC & Negative / Boundary",
        "Konsep Characterization Testing",
      ],
    },
    {
      title: "QA Tooling, Pemrograman & Data",
      accent: "emerald",
      description:
        "Membangun utilitas rekayasa ringan, validator data, dan skrip verifikasi SQL untuk menghilangkan hambatan kerja manual berulang.",
      items: [
        "Python (openpyxl, python-docx, HTTP)",
        "Enterprise LLM / OpenAI-Compatible APIs",
        "SQL (PostgreSQL / DBeaver)",
        "Groovy & JavaScript / TypeScript",
        "React, Next.js & Tailwind CSS",
        "Skrip Otomasi Node.js",
        "Git & GitLab (MR Review & Merge)",
        "Power BI, Tableau & Excel",
      ],
    },
    {
      title: "Sistem Enterprise & Ketajaman Produk",
      accent: "violet",
      description:
        "Kefasihan lintas fungsi yang menjembatani backend microservices, business rule engine, manajemen defect, dan kejelasan pengalaman pengguna.",
      items: [
        "QA Microservices & Event-Driven",
        "Validasi Business Rule Engine (Drools)",
        "Migrasi Enterprise Product Catalog",
        "Jira, Zephyr & Multi-Tracker Sync",
        "Delivery Agile (Scrum) & Waterfall",
        "Analisis Gap PRD / FSD",
        "Figma & Usability Testing",
        "IT Core Showcase & Mentoring Magang",
      ],
    },
  ],
  experiences: [
    {
      company: "PT XLSMART Telecom Sejahtera Tbk. (melalui PT IDStar Cipta Teknologi)",
      location: "Jakarta, Indonesia · Hybrid",
      cvLocation: "Jakarta",
      period: "Sep 2026 – Sekarang",
      badge: "Posisi Saat Ini · Kontrak",
      roles: [
        {
          title: "QA Automation & API Test Engineer (APIMicro – Tester, Enterprise Product Catalog)",
          highlights: [
            {
              lead: "Pengujian Migrasi Enterprise & REST API:",
              text: "Mengeksekusi pengujian integrasi end-to-end dan validasi REST API pada migrasi katalog produk inti Amdocs EPC ke Tencent ZSmart CPC lintas COMPASS, n8n/Solace event outbox, dan CPC Portal; mencapai 100% pass rate pada 13 TC API yang dimiliki (45/45 request, 0 defect API lolos) serta proaktif mengaudit 3 API lintas tim hingga mengungkap defect kontrak/data kritikal yang berdampak pada 100+ paket telekomunikasi.",
            },
            {
              lead: "Pengembangan Internal QA Tooling (Python & AI):",
              text: "Merancang dan membangun aplikasi web lokal 3-Way Data Reconciliation & Evidence Generator (±2.800+ baris kode Python, HTML/JS, dan enterprise LLM API) untuk mengotomatisasi validasi payload JSON/Excel lintas 3 sistem, triase PIC root cause (internal vs. vendor), serta pembuatan paket evidence DOCX/XLSX siap audit.",
            },
            {
              lead: "Otomasi Pengujian UI Enterprise (Katalon Studio / Groovy):",
              text: "Mengembangkan 39 skenario otomasi UI berbasis data-driven YAML, 44 reusable Groovy steps, dan 83 elemen Object Repository dinamis (+5.500 LOC) pada framework Natural Language Step Engine untuk fitur Single Request Multi-Filter, Multiple Delete Draft, dan Multiple Role RBAC; lolos code review Merge Request GitLab oleh Senior Lead tanpa konflik merge.",
            },
            {
              lead: "Siklus Penuh SIT, Rule Engine & Production Sanity:",
              text: "Menyelesaikan 11 inisiatif BAU/enhancement (10 rilis Production Sanity ACK, 1 SIT ACK tuntas) mencakup ±180 TC SIT dan ±80 TC Sanity Production lintas 13 product family—menguji Drools risk-check engine, atomic rollback upload batch 84 kolom, workflow scheduler, otorisasi RBAC/JWT API, serta DB-driven Maintenance Mode dengan 0 insiden produksi lolos.",
            },
            {
              lead: "Technical Showcase, Knowledge Base & Mentoring:",
              text: "Memimpin sesi live technical showcase SIT kepada Tim IT Core dan Product Owner, menyusun 5 modul kurikulum pembelajaran Katalon UI serta Knowledge Base EPC (93 istilah & arsitektur sistem), dan berperan sebagai Onboarding Buddy bagi anak magang QA serta rekan tim.",
            },
          ],
        },
      ],
    },
    {
      company: "PT. Sigma Cipta Caraka (Telkom Sigma)",
      location: "Jakarta, Indonesia · Hybrid / Remote",
      cvLocation: "Jakarta, Indonesia",
      period: "Mar 2023 – Sep 2026",
      badge: "3 thn 7 bln",
      roles: [
        {
          title: "ITQA Automation Engineer",
          period: "Nov 2025 – Sep 2026",
          highlights: [
            {
              lead: "Otomasi Pengujian UI & API:",
              text: "Membangun dan mengeksekusi test suite otomatis serta manual menggunakan Katalon Studio dan Postman untuk memastikan kepatuhan perangkat lunak dan meminimalkan defect pasca-rilis.",
            },
            {
              lead: "Otomasi UAT & Regression Testing:",
              text: "Mengotomatisasi UAT dan Regression Testing pada setiap pembaruan sistem guna menjaga stabilitas produksi dan mempercepat rilis di 7+ produk unggulan Telkomsel (Dunia Games, Telkomsel Portal, Elisa, MyAds, Fancy, Renata, dan FMC).",
            },
            {
              lead: "Koordinasi QA Agile:",
              text: "Mengelola eksekusi pengujian, triase defect, dan pelacakan resolusi bug melalui Jira pada siklus Agile (Scrum) dan Waterfall di setiap sprint.",
            },
          ],
        },
        {
          title: "ITQA Manual",
          period: "Sep 2023 – Nov 2025",
          highlights: [
            {
              lead: "Validasi Fungsional End-to-End, API & SQL:",
              text: "Menjalankan pengujian fungsional UI, pengujian API manual menggunakan Postman, serta verifikasi basis data backend melalui query SQL guna menjamin akurasi integrasi data.",
            },
            {
              lead: "Penjaminan Kualitas Rilis:",
              text: "Melaksanakan UAT dan regression testing pada setiap rilis fitur baru produk Telkomsel (Dunia Games, Game Max, Elisa, dan TSurvey) bersama developer dan PM via Jira untuk mencegah kendala deployment.",
            },
          ],
        },
        {
          title: "Business Analyst",
          period: "Mar 2023 – Sep 2023",
          highlights: [
            {
              lead: "Analisis & Validasi Data SQL:",
              text: "Mengekstrak, membersihkan, dan memvalidasi 10.000+ baris data mentah dengan SQL serta membangun dashboard interaktif Power BI, Tableau, dan Excel untuk produk Orbit di dua proyek guna meningkatkan akurasi peramalan dan distribusi.",
            },
          ],
        },
      ],
    },
    {
      company: "Kelas Pintar",
      location: "Jakarta, Indonesia",
      cvLocation: "Jakarta, Indonesia",
      period: "Mar 2022 – Feb 2023",
      badge: "Penuh Waktu · 1 thn",
      roles: [
        {
          title: "Product Designer (UI/UX) & Usability Testing",
          highlights: [
            {
              lead: "Validasi PRD & Usability Testing:",
              text: "Melaksanakan riset UX berbasis data dan usability testing pada 8 proyek LMS serta dashboard Internal Business Support (TANYA, SOAL, PTN), menyempurnakan dokumen PRD dan alur pengguna guna menekan drop-off dan defect sejak tahap desain.",
            },
          ],
        },
      ],
    },
    {
      company: "Telkom University",
      location: "Bandung, Indonesia",
      cvLocation: "Bandung, Indonesia",
      period: "Feb 2021 – Mar 2022",
      badge: "Penuh Waktu · 1 thn 2 bln",
      roles: [
        {
          title: "IT Quality Assurance & UI Designer",
          highlights: [
            {
              lead: "QA End-to-End & Verifikasi Basis Data:",
              text: "Melaksanakan pengujian fungsional UI manual, validasi API dengan Postman, dan verifikasi basis data PostgreSQL di DBeaver beriringan dengan perancangan antarmuka Figma pada portal layanan dokumen mahasiswa TOSS.",
            },
          ],
        },
      ],
    },
  ],
  freelanceAndInternships: [
    {
      role: "Freelance UI/UX & Usability Testing",
      orgs: "PT Sagara Asia Teknologi (Jul–Agu 2025) & Finplan.id (Feb 2023–Jan 2024)",
      summary:
        "Merancang antarmuka web/mobile responsif dan melaksanakan usability testing iteratif untuk proyek Indonesian Brain serta Finplan.id guna memetakan edge case dan menurunkan tingkat error pengguna.",
    },
    {
      role: "Pengalaman Magang Product Design & Pemrograman",
      orgs: "Mamikos (Product Designer Intern, Jan–Mar 2022) & Diskominfo Kota Cirebon (Junior Programmer Intern, Mei–Agu 2018)",
      summary:
        "Menjalankan usability testing untuk menyederhanakan alur tugas pengguna di Mamikos; membangun aplikasi web konsultasi publik lengkap dengan dokumentasi teknis di Diskominfo.",
    },
  ],
  education: {
    school: "Telkom University",
    location: "Bandung, Indonesia",
    period: "Agustus 2015 – Agustus 2020",
    degree: "S-1 Sistem Informasi",
    gpa: "IPK: 3.09 / 4.00 (Akreditasi A)",
    details:
      "Peminatan Enterprise Data Management. Skripsi: Sistem Prediksi IPK Mahasiswa Menggunakan Algoritma Decision Tree. Aktif di UKM Softball Telkom University (2015–2019) memimpin operasional lapangan turnamen nasional, kemitraan sponsor/media, dan kesiapan logistik 100%.",
  },
  certifications: [
    {
      title: "AI Productivity & AI API Integration for Developers",
      issuer: "Hacktiv8 Indonesia",
      date: "Agustus 2026",
      highlight: true,
      details:
        "Sertifikasi developer untuk integrasi AI/LLM API, structured output, dan alur kerja rekayasa berbasis AI (Proyek Akhir: AI Chatbot).",
    },
    {
      title: "Software Quality Assurance Automation Engineer",
      issuer: "After Office Bootcamp",
      date: "Agu – Nov 2025",
      highlight: true,
      details:
        "Otomasi Pengujian Web, Mobile & API (Katalon Studio), Eksekusi & Pelaporan Pengujian, SQL Query, dan Git.",
    },
    {
      title: "Bootcamp Front-End Developer & UI/UX Designer",
      issuer: "Dibimbing Bootcamp",
      date: "2021 – 2025",
      highlight: false,
      details:
        "Front-End Developer (Nov 2024–Mei 2025: HTML, CSS, JavaScript, React, Tailwind CSS, GitHub) & UI/UX Designer (Des 2021–Jun 2022: Design Thinking, UX Research, Design Systems & Prototyping).",
    },
    {
      title: "Google Data Analytics & Microsoft Technology Associate (MTA)",
      issuer: "Coursera / Google & Certiport",
      date: "2026 & 2018",
      highlight: false,
      details:
        "Data-Driven Decisions, Prepare Data for Exploration, Foundations of Data (Google/Coursera, 2026), dan Microsoft Technology Associate / MTA (Certiport, Des 2018).",
    },
  ],
  testGorillaScores: [
    { name: "Working With Data", percentile: 99, percentileLabel: "Persentil ke-99", issuer: "TestGorilla", date: "Jul 2026" },
    { name: "Problem Solving", percentile: 91, percentileLabel: "Persentil ke-91", issuer: "TestGorilla", date: "Jul 2026" },
    { name: "Critical Thinking", percentile: 89, percentileLabel: "Persentil ke-89", issuer: "TestGorilla", date: "Jul 2026" },
    { name: "QA / Test Engineer", percentile: 79, percentileLabel: "Persentil ke-79", issuer: "TestGorilla", date: "Jul 2026" },
  ],
};
