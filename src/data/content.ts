export type Lang = 'en' | 'id';

export const profile = {
  name: 'Muhammad Andi Alfiansyah',
  email: 'm.alfiansyah.a26@gmail.com',
  phone: '+62 896 7271 7195',
  whatsapp: 'https://wa.me/6289672717195',
  location: 'Bandung, West Java, Indonesia',
  cv: '/cv/Resume_Muhammad_Andi_Alfiansyah.pdf',
  years: '7+',
};

export const stackPool = {
  languages: [
    'C#', 'ASP.NET MVC', '.NET 10', '.NET 8', '.NET Framework', '.NET Core', 'PHP',
    'JavaScript', 'TypeScript', 'Laravel', 'Laravel Lumen', 'CodeIgniter',
    'NestJS', 'Node.js', 'Vue.js', 'React.js', 'Ruby on Rails', 'REST API',
  ],
  databases: ['SQL Server', 'MySQL', 'PostgreSQL'],
  tools: ['Entity Framework', 'EF Core', 'Git', 'Swagger', 'ClosedXML', 'xUnit', 'Playwright', 'Visual Studio', 'VS Code'],
  practices: ['Agile Collaboration', 'Database Query Optimization', 'Excel Import/Export', 'Unit & E2E Testing', 'FRD & UAT Documentation'],
  domains: [
    'Parts Distribution & Logistics', 'Inventory Management', 'Manufacturing Systems', 'HRIS',
    'Ticketing & Access Control', 'Production Planning',
  ],
};

type Copy = {
  meta: { title: string; description: string };
  nav: { about: string; projects: string; experience: string; skills: string; contact: string; cv: string };
  hero: {
    badge: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaCv: string;
    scroll: string;
  };
  stats: { value: string; label: string }[];
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    roleLabel: string;
    clientLabel: string;
    employerLabel: string;
    periodLabel: string;
    highlightsLabel: string;
    stackLabel: string;
    items: {
      name: string;
      tagline: string;
      client: string;
      employer?: string;
      role: string;
      period: string;
      highlights: string[];
      stack: string[];
      accent: string;
      icon: string;
    }[];
  };
  experience: {
    kicker: string;
    title: string;
    intro: string;
    present: string;
    items: {
      role: string;
      company: string;
      location: string;
      period: string;
      type: string;
      bullets: string[];
      tags: string[];
    }[];
  };
  skills: {
    kicker: string;
    title: string;
    intro: string;
    groups: { label: string; items: string[] }[];
  };
  education: {
    kicker: string;
    title: string;
    items: { degree: string; school: string; period: string; note?: string }[];
  };
  contact: {
    kicker: string;
    title: string;
    text: string;
    emailCta: string;
    callCta: string;
    copied: string;
    locationLabel: string;
    availability: string;
  };
  footer: { built: string; rights: string };
};

export const copy: Record<Lang, Copy> = {
  en: {
    meta: {
      title: 'Muhammad Andi Alfiansyah — Tech Lead & Full-Stack Developer',
      description:
        'Tech Lead and Full-Stack Developer in Bandung with 7+ years of experience building enterprise web applications: ticketing, access control, inventory adjustment, and production planning systems.',
    },
    nav: { about: 'About', projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact', cv: 'Download CV' },
    hero: {
      badge: 'Open to new opportunities',
      role: 'Tech Lead | Full-Stack Developer',
      tagline:
        'I build enterprise web applications that hold up over time — clean back-end logic, well-structured databases, and interfaces that make complex business processes feel simple.',
      ctaProjects: 'View projects',
      ctaCv: 'Download CV',
      scroll: 'Scroll to explore',
    },
    stats: [
      { value: '7+', label: 'Years of experience' },
      { value: '6', label: 'Companies' },
      { value: '2', label: 'Enterprise portals' },
      { value: '3', label: 'Database engines' },
    ],
    about: {
      kicker: 'About me',
      title: 'Enterprise software, built to be maintained',
      paragraphs: [
        "I'm a full-stack developer based in Bandung, Indonesia, with 7+ years of experience building and maintaining enterprise web applications. My work sits mostly on the back end — C#, ASP.NET MVC, .NET 8, Laravel, and Node.js — with enough front-end experience in React.js and Vue.js to ship complete features.",
        'Today I work on internal portals for manufacturing and parts distribution clients: the ticketing and role-based access modules of the K-Pintar parts portal and the new Inventory Adjustment module for PT Komatsu Marketing Support Indonesia, and the production planning module of IPPS for PT Komatsu Undercarriage Indonesia.',
        'I enjoy turning messy business processes into software that people actually use — clean database structures, predictable APIs, and screens that make the next person\'s job easier.',
      ],
      facts: [
        { label: 'Based in', value: 'Bandung, Indonesia' },
        { label: 'Experience', value: '7+ years' },
        { label: 'Focus', value: 'Enterprise web applications' },
        { label: 'Currently', value: 'Tech Lead at PT Pilar Timur Teknologi' },
      ],
    },
    projects: {
      kicker: 'Selected work',
      title: 'Projects I have shipped',
      intro: 'A closer look at the five enterprise systems I have built — described at module level.',
      roleLabel: 'Role',
      clientLabel: 'Client',
      employerLabel: 'Employer',
      periodLabel: 'Period',
      highlightsLabel: 'What I built',
      stackLabel: 'Stack',
      items: [
        {
          name: 'K-Pintar',
          tagline: 'KMSI Parts Portal',
          client: 'PT Komatsu Marketing Support Indonesia',
          role: 'Full-Stack Developer',
          period: '2026 — Present',
          icon: 'KP',
          accent: 'from-sky-400 to-blue-600',
          highlights: [
            'Ticketing module: ticket creation, assignment, and forwarding, plus problem category and problem type master data.',
            'KMSI/KUI ticket grouping for Superadmin, including access guards, email notifications, and document handling.',
            'Module and role-based access control: menus, sub-menus, roles, and per-user access.',
            'Ticket flow across HO KMSI, HO KUI, and subsidiaries: forwarding, site feedback, and email routing by problem type, plus a mobile layout for the ticket list.',
            'Back-end features and database changes with ASP.NET MVC, Entity Framework, and SQL Server, including migrations and data fixes.',
          ],
          stack: ['ASP.NET MVC', 'C#', 'Entity Framework', 'SQL Server', 'JavaScript', 'jQuery'],
        },
        {
          name: 'IPPS',
          tagline: 'Production Planning System (KUI)',
          client: 'PT Komatsu Undercarriage Indonesia',
          role: 'Full-Stack Developer',
          period: '2026 — Present',
          icon: 'IP',
          accent: 'from-cyan-300 to-teal-500',
          highlights: [
            'Production planning module end to end: .NET 8 REST APIs with EF Core and SQL Server, plus the front-end screens that consume them.',
            'Planning revisions: shift capacity, holiday-aware planning cells, shared machine load axis, and actual machine names.',
            'In-house work center and read-only production summary per customer and per part.',
            'Planning engine rules: partial scheduling when purchased material runs short, locked cells that stay locked when moved, and overtime added by planners after the plan.',
            'Aftermarket OS/PO value calculation, user sync with activity logging, and fixes from the FRD test report, verified with a Playwright end-to-end suite on its own test database.',
            'FRD kept in line with the code, plus UAT test cases for the planning flow.',
          ],
          stack: ['.NET 8', 'EF Core', 'SQL Server', 'React', 'TypeScript', 'Tailwind CSS', 'Playwright', 'ClosedXML'],
        },
        {
          name: 'Inventory Adjustment',
          tagline: 'Stock Adjustment & Approval Module (KMSI)',
          client: 'PT Komatsu Marketing Support Indonesia',
          role: 'Full-Stack Developer',
          period: 'Nov 2026 — Present',
          icon: 'IA',
          accent: 'from-emerald-300 to-green-600',
          highlights: [
            'Built from the FRD up: a standalone .NET 10 microservice with EF Core and SQL Server, plus the module screens inside the K-Pintar portal.',
            'Normal, Reman, and Claim requests, entered by hand or uploaded from Excel, with per-file and per-row validation and a downloadable error list.',
            'Two-layer approval (Related Manager, then Inventory Manager) with bulk approve, required rejection reasons, cancel by requester, and per-item final status: Done, Partially Done, or Not Processed.',
            'Atomic monthly reference numbers, server-side data access for six roles, and Excel/PDF audit reports with a verification code, generated once at final status; bulk ZIP download of up to 100 requests.',
            'Dashboard with charts and logs, approval setting and PIC assignment masters, covered by xUnit unit tests and Playwright end-to-end tests of the full request cycle.',
          ],
          stack: ['.NET 10', 'EF Core', 'SQL Server', 'ASP.NET MVC', 'jQuery', 'Select2', 'JWT', 'xUnit', 'Playwright'],
        },
        {
          name: 'Defect Quick Feedback',
          tagline: 'Defect Reporting & Follow-Up System',
          client: 'PT Toyota Motor Manufacturing Indonesia',
          employer: 'PT Arkamaya',
          role: 'Back-End Developer',
          period: 'Dec 2024 — Feb 2025',
          icon: 'DF',
          accent: 'from-amber-300 to-orange-500',
          highlights: [
            'Back-end for the defect information and follow-up flow: defect reporting, countermeasure tracking, and dashboard data endpoints.',
            'REST APIs for master defect category, master timing, and system configuration, plus vehicle inspection data.',
            'Layered .NET 8 API (Core, Infrastructure, Service, UI) with EF Core, SQL Server, Hangfire background jobs, and JWT authentication.',
            'Unit, controller, service, and integration tests with xUnit and Moq.',
          ],
          stack: ['.NET 8', 'EF Core', 'SQL Server', 'Hangfire', 'JWT', 'xUnit'],
        },
        {
          name: 'E-NVCS',
          tagline: 'Vehicle Inspection & Check Sheet System',
          client: 'PT Toyota Motor Manufacturing Indonesia',
          employer: 'PT Arkamaya',
          role: 'Back-End Developer',
          period: 'Mar — Apr 2025 (2 months)',
          icon: 'NV',
          accent: 'from-violet-400 to-indigo-600',
          highlights: [
            'Back-end for vehicle inspection: inspection jobs, inspectors, and the defect and specification master data behind them.',
            'REST APIs for inspection job, inspector, POS, system, and user management, plus file upload and authentication.',
            '.NET 8 API with EF Core, SQL Server, and Hangfire background jobs.',
          ],
          stack: ['.NET 8', 'EF Core', 'SQL Server', 'Hangfire', 'JWT'],
        },
      ],
    },
    experience: {
      kicker: 'Career',
      title: 'Where I have worked',
      intro: 'Seven years across product studios, software houses, and enterprise consulting teams.',
      present: 'Present',
      items: [
        {
          role: 'Tech Lead | Full-Stack Developer',
          company: 'PT Pilar Timur Teknologi (Digital Oasis)',
          location: 'Bandung',
          period: 'Aug 2026 — Present',
          type: 'Contract',
          bullets: [
            'Develop ticketing and role-based access control modules for the K-Pintar parts portal (PT Komatsu Marketing Support Indonesia).',
            'Build the Inventory Adjustment module for K-Pintar: a .NET 10 microservice with two-layer approval, Excel upload, and audit reports.',
            'Build production planning APIs and screens for IPPS (PT Komatsu Undercarriage Indonesia) using .NET 8, EF Core, and React.',
          ],
          tags: ['ASP.NET MVC', '.NET 10', '.NET 8', 'SQL Server'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'BARA Enterprise (PT BARA Prima Multi Teknovasi)',
          location: 'Cimahi',
          period: 'Jan 2026 — Present',
          type: 'Part-time',
          bullets: [
            'Back-end and front-end development with Laravel Lumen and React.js.',
            'RESTful APIs and maintenance of existing applications.',
          ],
          tags: ['Laravel Lumen', 'React.js'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'PT Arkamaya',
          location: 'Bandung',
          period: 'Sep 2022 — Dec 2025',
          type: 'Full-time',
          bullets: [
            'Built Manufacturing and HRIS applications for enterprise clients including PT Toyota Motor Manufacturing Indonesia and Dinas Lingkungan Hidup dan Kebersihan Kota.',
            'Optimized MySQL, PostgreSQL, and SQL Server queries to improve system performance and reduce query load.',
            'Worked with Project Managers, QA Engineers, and System Analysts to deliver features on schedule, and supported on-site deployment and troubleshooting.',
          ],
          tags: ['Manufacturing', 'HRIS', 'SQL Server'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'BARA Enterprise (PT BARA Prima Multi Teknovasi)',
          location: 'Cimahi',
          period: 'Apr 2022 — Sep 2022',
          type: 'Full-time',
          bullets: [
            'Designed back-end services and database structures with Laravel Lumen for internal business applications.',
            'Built RESTful APIs and translated business requirements into technical solutions with the team.',
          ],
          tags: ['Laravel Lumen', 'REST API'],
        },
        {
          role: 'Back-End Developer',
          company: 'PT Amal Solution Indonesia',
          location: 'Bandung',
          period: 'Dec 2018 — Jan 2020',
          type: 'Full-time',
          bullets: [
            'Managed server-side logic, database operations, and API development for client projects.',
            'Worked with PT Telekomunikasi Indonesia (Telkom) on back-end development and system integration.',
          ],
          tags: ['Back-end', 'API', 'Telkom'],
        },
        {
          role: 'Full-Stack Developer',
          company: '41studio',
          location: 'Cimahi',
          period: 'Aug 2018 — Dec 2018',
          type: 'Part-time',
          bullets: [
            'Built an e-commerce platform with Ruby on Rails and jQuery.',
            'Integrated Midtrans payment gateway and provided RESTful APIs for the front end.',
          ],
          tags: ['Ruby on Rails', 'Midtrans'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'Museum Geologi',
          location: 'Bandung',
          period: 'Jul 2017 — Aug 2018',
          type: 'Part-time',
          bullets: [
            'Maintained and enhanced an existing website, including a blog/news module for content admins.',
          ],
          tags: ['PHP', 'Website'],
        },
      ],
    },
    skills: {
      kicker: 'Toolbox',
      title: 'What I work with',
      intro: 'The stack I use day to day, and the domains I know best.',
      groups: [
        { label: 'Languages & Frameworks', items: stackPool.languages },
        { label: 'Databases', items: stackPool.databases },
        { label: 'Tools', items: stackPool.tools },
        { label: 'Practices', items: stackPool.practices },
        { label: 'Domains', items: stackPool.domains },
      ],
    },
    education: {
      kicker: 'Education',
      title: 'Learning never really stops',
      items: [
        {
          degree: "Bachelor's Degree, Information Technology",
          school: 'Universitas Terbuka',
          period: 'Oct 2025 — Present',
          note: 'In progress',
        },
        {
          degree: 'Computer Software Engineering',
          school: 'Vocational High School Negeri 2 Cimahi',
          period: 'Jul 2014 — Jul 2017',
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: "Let's build something together",
      text: 'I am open to full-time roles, contract work, and interesting enterprise projects. The fastest way to reach me is email or WhatsApp.',
      emailCta: 'Send an email',
      callCta: 'WhatsApp',
      copied: 'Email copied',
      locationLabel: 'Based in',
      availability: 'Usually replies within a day',
    },
    footer: {
      built: 'Built with Astro and Tailwind CSS.',
      rights: 'All rights reserved.',
    },
  },

  id: {
    meta: {
      title: 'Muhammad Andi Alfiansyah — Tech Lead & Full-Stack Developer',
      description:
        'Tech Lead dan Full-Stack Developer di Bandung dengan pengalaman 7+ tahun membangun aplikasi web enterprise: ticketing, access control, inventory adjustment, dan production planning.',
    },
    nav: { about: 'Tentang', projects: 'Projek', experience: 'Pengalaman', skills: 'Skill', contact: 'Kontak', cv: 'Unduh CV' },
    hero: {
      badge: 'Terbuka untuk peluang baru',
      role: 'Tech Lead | Full-Stack Developer',
      tagline:
        'Saya membangun aplikasi web enterprise yang tahan lama — logika back-end yang rapi, struktur database yang sehat, dan antarmuka yang membuat proses bisnis rumit jadi terasa sederhana.',
      ctaProjects: 'Lihat projek',
      ctaCv: 'Unduh CV',
      scroll: 'Gulir ke bawah',
    },
    stats: [
      { value: '7+', label: 'Tahun pengalaman' },
      { value: '6', label: 'Perusahaan' },
      { value: '2', label: 'Portal enterprise' },
      { value: '3', label: 'Database' },
    ],
    about: {
      kicker: 'Tentang saya',
      title: 'Enterprise software, built to be maintained',
      paragraphs: [
        'Saya full-stack developer yang berbasis di Bandung dengan pengalaman 7+ tahun membangun dan merawat aplikasi web enterprise. Pekerjaan saya sebagian besar di sisi back end — C#, ASP.NET MVC, .NET 8, Laravel, dan Node.js — dengan pengalaman front end di React.js dan Vue.js yang cukup untuk mengirim fitur secara utuh.',
        'Saat ini saya mengerjakan portal internal untuk klien manufaktur dan distribusi part: modul ticketing dan role-based access di portal K-Pintar serta modul baru Inventory Adjustment untuk PT Komatsu Marketing Support Indonesia, dan modul production planning di IPPS untuk PT Komatsu Undercarriage Indonesia.',
        'Saya suka mengubah proses bisnis yang berantakan menjadi software yang benar-benar dipakai — struktur database yang rapi, API yang mudah diprediksi, dan tampilan yang memudahkan pekerjaan orang berikutnya.',
      ],
      facts: [
        { label: 'Domisili', value: 'Bandung, Indonesia' },
        { label: 'Pengalaman', value: '7+ tahun' },
        { label: 'Fokus', value: 'Aplikasi web enterprise' },
        { label: 'Sekarang', value: 'Tech Lead di PT Pilar Timur Teknologi' },
      ],
    },
    projects: {
      kicker: 'Projek pilihan',
      title: 'Yang pernah saya bangun',
      intro: 'Lima sistem enterprise yang pernah saya bangun, dijelaskan pada level modul.',
      roleLabel: 'Peran',
      clientLabel: 'Klien',
      employerLabel: 'Perusahaan',
      periodLabel: 'Periode',
      highlightsLabel: 'Yang saya kerjakan',
      stackLabel: 'Teknologi',
      items: [
        {
          name: 'K-Pintar',
          tagline: 'KMSI Parts Portal',
          client: 'PT Komatsu Marketing Support Indonesia',
          role: 'Full-Stack Developer',
          period: '2026 — Sekarang',
          icon: 'KP',
          accent: 'from-sky-400 to-blue-600',
          highlights: [
            'Modul ticketing: pembuatan, assignment, dan forward tiket, plus master problem category dan problem type.',
            'Grouping tiket KMSI/KUI untuk Superadmin, termasuk access guard, notifikasi email, dan pengelolaan dokumen.',
            'Module dan role-based access control: menu, sub-menu, role, dan akses per user.',
            'Alur tiket antara HO KMSI, HO KUI, dan subsidiary: forward, feedback ke site, dan routing email sesuai problem type, plus tampilan mobile untuk daftar tiket.',
            'Fitur back end dan perubahan database dengan ASP.NET MVC, Entity Framework, dan SQL Server, termasuk migration dan data fix.',
          ],
          stack: ['ASP.NET MVC', 'C#', 'Entity Framework', 'SQL Server', 'JavaScript', 'jQuery'],
        },
        {
          name: 'IPPS',
          tagline: 'Production Planning System (KUI)',
          client: 'PT Komatsu Undercarriage Indonesia',
          role: 'Full-Stack Developer',
          period: '2026 — Sekarang',
          icon: 'IP',
          accent: 'from-cyan-300 to-teal-500',
          highlights: [
            'Modul production planning end to end: REST API .NET 8 dengan EF Core dan SQL Server, plus tampilan front end yang memakainya.',
            'Revisi planning: shift capacity, cell planning yang sadar hari libur, shared machine load axis, dan nama mesin aktual.',
            'In-house work center dan summary produksi read-only per customer dan per part.',
            'Aturan engine planning: penjadwalan sebagian saat material beli kurang, sel terkunci yang tetap terkunci saat dipindah, dan overtime yang ditambahkan planner setelah plan jadi.',
            'Perhitungan nilai OS/PO Aftermarket, sync user dengan log activity, dan perbaikan dari FRD test report, diverifikasi dengan suite end-to-end Playwright di database uji tersendiri.',
            'FRD diselaraskan dengan kode, plus test case UAT untuk alur planning.',
          ],
          stack: ['.NET 8', 'EF Core', 'SQL Server', 'React', 'TypeScript', 'Tailwind CSS', 'Playwright', 'ClosedXML'],
        },
        {
          name: 'Inventory Adjustment',
          tagline: 'Modul Penyesuaian Stok & Approval (KMSI)',
          client: 'PT Komatsu Marketing Support Indonesia',
          role: 'Full-Stack Developer',
          period: 'Nov 2026 — Sekarang',
          icon: 'IA',
          accent: 'from-emerald-300 to-green-600',
          highlights: [
            'Dibangun dari FRD: microservice .NET 10 tersendiri dengan EF Core dan SQL Server, plus tampilan modul di dalam portal K-Pintar.',
            'Request tipe Normal, Reman, dan Claim, diisi manual atau upload Excel, dengan validasi per file dan per baris serta unduhan daftar error.',
            'Approval dua layer (Related Manager lalu Inventory Manager) dengan bulk approve, alasan penolakan wajib, cancel oleh requester, dan status akhir per item: Done, Partially Done, atau Not Processed.',
            'Nomor referensi bulanan yang atomik, pembatasan data di server untuk enam role, dan laporan audit Excel/PDF berkode verifikasi yang dibuat sekali saat status akhir; unduhan ZIP massal hingga 100 request.',
            'Dashboard dengan grafik dan log, master approval setting dan assign PIC, diuji dengan unit test xUnit dan test end-to-end Playwright untuk siklus request penuh.',
          ],
          stack: ['.NET 10', 'EF Core', 'SQL Server', 'ASP.NET MVC', 'jQuery', 'Select2', 'JWT', 'xUnit', 'Playwright'],
        },
        {
          name: 'Defect Quick Feedback',
          tagline: 'Sistem Pelaporan & Tindak Lanjut Defect',
          client: 'PT Toyota Motor Manufacturing Indonesia',
          employer: 'PT Arkamaya',
          role: 'Back-End Developer',
          period: 'Des 2024 — Feb 2025',
          icon: 'DF',
          accent: 'from-amber-300 to-orange-500',
          highlights: [
            'Back end untuk alur defect information dan follow up: pelaporan defect, tracking countermeasure, dan endpoint data dashboard.',
            'REST API untuk master defect category, master timing, dan system configuration, plus data vehicle inspection.',
            'API .NET 8 berlapis (Core, Infrastructure, Service, UI) dengan EF Core, SQL Server, background job Hangfire, dan autentikasi JWT.',
            'Unit, controller, service, dan integration test dengan xUnit dan Moq.',
          ],
          stack: ['.NET 8', 'EF Core', 'SQL Server', 'Hangfire', 'JWT', 'xUnit'],
        },
        {
          name: 'E-NVCS',
          tagline: 'Sistem Inspeksi Kendaraan & Check Sheet',
          client: 'PT Toyota Motor Manufacturing Indonesia',
          employer: 'PT Arkamaya',
          role: 'Back-End Developer',
          period: 'Mar — Apr 2025 (2 bulan)',
          icon: 'NV',
          accent: 'from-violet-400 to-indigo-600',
          highlights: [
            'Back end untuk vehicle inspection: inspection job, inspector, serta master defect dan specification yang menopangnya.',
            'REST API untuk inspection job, inspector, POS, system, dan user management, plus upload file dan autentikasi.',
            'API .NET 8 dengan EF Core, SQL Server, dan background job Hangfire.',
          ],
          stack: ['.NET 8', 'EF Core', 'SQL Server', 'Hangfire', 'JWT'],
        },
      ],
    },
    experience: {
      kicker: 'Karier',
      title: 'Tempat saya bekerja',
      intro: 'Tujuh tahun di product studio, software house, dan tim konsultasi enterprise.',
      present: 'Sekarang',
      items: [
        {
          role: 'Tech Lead | Full-Stack Developer',
          company: 'PT Pilar Timur Teknologi (Digital Oasis)',
          location: 'Bandung',
          period: 'Agu 2026 — Sekarang',
          type: 'Kontrak',
          bullets: [
            'Mengembangkan modul ticketing dan role-based access control untuk portal K-Pintar (PT Komatsu Marketing Support Indonesia).',
            'Membangun modul Inventory Adjustment untuk K-Pintar: microservice .NET 10 dengan approval dua layer, upload Excel, dan laporan audit.',
            'Membangun API dan tampilan production planning untuk IPPS (PT Komatsu Undercarriage Indonesia) dengan .NET 8, EF Core, dan React.',
          ],
          tags: ['ASP.NET MVC', '.NET 10', '.NET 8', 'SQL Server'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'BARA Enterprise (PT BARA Prima Multi Teknovasi)',
          location: 'Cimahi',
          period: 'Jan 2026 — Sekarang',
          type: 'Part-time',
          bullets: [
            'Pengembangan back end dan front end dengan Laravel Lumen dan React.js.',
            'RESTful API dan perawatan aplikasi yang sudah berjalan.',
          ],
          tags: ['Laravel Lumen', 'React.js'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'PT Arkamaya',
          location: 'Bandung',
          period: 'Sep 2022 — Des 2025',
          type: 'Full-time',
          bullets: [
            'Membangun aplikasi Manufacturing dan HRIS untuk klien enterprise termasuk PT Toyota Motor Manufacturing Indonesia dan Dinas Lingkungan Hidup dan Kebersihan Kota.',
            'Optimasi query MySQL, PostgreSQL, dan SQL Server untuk meningkatkan performa dan mengurangi beban query.',
            'Bekerja dengan Project Manager, QA, dan System Analyst agar fitur rilis tepat waktu, serta mendukung deployment dan troubleshooting di lokasi klien.',
          ],
          tags: ['Manufacturing', 'HRIS', 'SQL Server'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'BARA Enterprise (PT BARA Prima Multi Teknovasi)',
          location: 'Cimahi',
          period: 'Apr 2022 — Sep 2022',
          type: 'Full-time',
          bullets: [
            'Merancang service back end dan struktur database dengan Laravel Lumen untuk aplikasi bisnis internal.',
            'Membangun RESTful API dan menerjemahkan kebutuhan bisnis menjadi solusi teknis bersama tim.',
          ],
          tags: ['Laravel Lumen', 'REST API'],
        },
        {
          role: 'Back-End Developer',
          company: 'PT Amal Solution Indonesia',
          location: 'Bandung',
          period: 'Des 2018 — Jan 2020',
          type: 'Full-time',
          bullets: [
            'Menangani logika server, operasi database, dan pengembangan API untuk projek klien.',
            'Berkolaborasi dengan PT Telekomunikasi Indonesia (Telkom) pada pengembangan back end dan integrasi sistem.',
          ],
          tags: ['Back-end', 'API', 'Telkom'],
        },
        {
          role: 'Full-Stack Developer',
          company: '41studio',
          location: 'Cimahi',
          period: 'Agu 2018 — Des 2018',
          type: 'Part-time',
          bullets: [
            'Membangun platform e-commerce dengan Ruby on Rails dan jQuery.',
            'Integrasi payment gateway Midtrans dan penyediaan RESTful API untuk front end.',
          ],
          tags: ['Ruby on Rails', 'Midtrans'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'Museum Geologi',
          location: 'Bandung',
          period: 'Jul 2017 — Agu 2018',
          type: 'Part-time',
          bullets: [
            'Merawat dan mengembangkan website yang sudah ada, termasuk modul blog/berita untuk admin konten.',
          ],
          tags: ['PHP', 'Website'],
        },
      ],
    },
    skills: {
      kicker: 'Keahlian',
      title: 'Technical Skills',
      intro: 'Stack yang saya gunakan setiap hari dan domain yang paling saya kuasai.',
      groups: [
        { label: 'Bahasa & Framework', items: stackPool.languages },
        { label: 'Database', items: stackPool.databases },
        { label: 'Tools', items: stackPool.tools },
        { label: 'Praktik', items: stackPool.practices },
        { label: 'Domain', items: stackPool.domains },
      ],
    },
    education: {
      kicker: 'Pendidikan',
      title: 'Pendidikan',
      items: [
        {
          degree: 'S1 Teknologi Informasi',
          school: 'Universitas Terbuka',
          period: 'Okt 2025 — Sekarang',
          note: 'Sedang berjalan',
        },
        {
          degree: 'Teknik Komputer dan Jaringan',
          school: 'SMK Negeri 2 Cimahi',
          period: 'Jul 2014 — Jul 2017',
        },
      ],
    },
    contact: {
      kicker: 'Kontak',
      title: 'Mari bangun sesuatu bersama',
      text: 'Saya terbuka untuk posisi full-time, kontrak, dan projek enterprise yang menarik. Jalur tercepat adalah email atau WhatsApp.',
      emailCta: 'Kirim email',
      callCta: 'WhatsApp',
      copied: 'Email tersalin',
      locationLabel: 'Domisili',
      availability: 'Biasanya dibalas dalam sehari',
    },
    footer: {
      built: 'Dibuat dengan Astro dan Tailwind CSS.',
      rights: 'Seluruh hak cipta.',
    },
  },
};
