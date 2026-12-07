export const PROFILE = {
  name: "Md. Ashraful Islam",
  email: "engashrafulcse@gmail.com",
  phones: [
    { label: "+880 1701 436545", href: "tel:+8801701436545" },
    { label: "+880 1830 914747", href: "tel:+8801830914747" },
  ],
  github: "https://github.com/mdashraful",
  linkedin: "https://www.linkedin.com/in/md-ashraful-bd/",
  cv: "assets/Md_Ashraful_Islam_CV.pdf?v=2",
  projectsDelivered: "10+",
};

export const NAV = [
  ["profile", "Profile"],
  ["expertise", "Expertise"],
  ["experience", "Experience"],
  ["work", "Work"],
  ["credentials", "Credentials"],
  ["contact", "Contact"],
];

export const MARQUEE = [
  "Laravel", "MySQL", "Business web applications", "Database management",
  "Records & documentation", "User support", "Bug tracking",
  "Deployment support", "Process improvement", "IT training",
];

export const PRINCIPLES = [
  ["Clarity before code", "Requirements, records, and workflows get defined before anything gets built."],
  ["Detail is the job", "Whether it’s a database row or an audit trail, accuracy is the deliverable."],
  ["Support doesn’t stop at launch", "Deployment is the start — users need documentation, follow-up, and fixes."],
];

export const FACTS = [
  ["Current role", "Laravel Developer, Webase Solutions"],
  ["Focus", "Web development, business systems & documentation"],
  ["Languages", "Bangla (native) · English (intermediate)"],
  ["Education", "BSc, Computer Science & Engineering"],
];

export const EXPERTISE = [
  {
    icon: "code",
    title: "Development & Systems",
    text: "Business software and web applications built to fit real operating requirements.",
    tags: ["Laravel", "PHP", "Django", "WordPress", "Next.js", "Database design", "API integration", "Refactoring"],
  },
  {
    icon: "db",
    title: "Data & Documentation",
    text: "Records that are findable, traceable, and reportable — not scattered across inboxes.",
    tags: ["MySQL", "PostgreSQL", "Records tracking", "Reporting", "Structured workflows", "File management"],
  },
  {
    icon: "team",
    title: "Coordination & Delivery",
    text: "Requirements, tracking, and follow-through across teams that ship together.",
    tags: ["Requirement analysis", "Team collaboration", "Bug tracking", "Deployment support", "Process improvement"],
  },
  {
    icon: "support",
    title: "Support & Training",
    text: "Hands-on troubleshooting and training that leaves people more capable than before.",
    tags: ["User support", "System maintenance", "Practical demonstrations", "Digital literacy", "Learner support"],
  },
  {
    icon: "chat",
    wide: true,
    title: "Communication & Office Systems",
    text: "Clear instruction in Bangla and English, comfortable across everyday office and internet systems.",
    tags: ["Clear instruction", "Computer fundamentals", "Internet systems", "Office software", "Basic troubleshooting"],
  },
];

export const EXPERIENCE = [
  {
    date: "Feb 2026 — Present",
    current: true,
    role: "Laravel Developer",
    company: "Webase Solutions",
    bullets: [
      "Develop and maintain business web applications, including training, audit, and election management platforms.",
      "Manage user accounts, access control, and structured records using MySQL databases.",
      "Collaborate with cross-functional teams to analyse requirements and deliver reliable solutions.",
      "Troubleshoot issues, improve application performance, and provide documentation and deployment support.",
    ],
    tags: ["Laravel", "MySQL", "Access control", "Documentation", "Deployment"],
  },
  {
    date: "Apr 2023 — Jan 2026",
    role: "Junior Software Engineer",
    company: "Newgen Technology Limited",
    bullets: [
      "Built and maintained web solutions according to product requirements, delivering clean and reliable work.",
      "Managed database design, third-party API integration, bug tracking, and code refactoring.",
      "Collaborated with the team on bug tracking, issue resolution, and code improvements.",
    ],
    tags: ["Web solutions", "Database design", "API integration", "Refactoring"],
  },
  {
    date: "Sep 2018 — Mar 2019",
    role: "IT Trainer",
    company: "Babylon Resources Limited",
    bullets: [
      "Conducted practical training modules on basic computer skills and graphic design under the SHE Power Project.",
      "Guided trainees to build digital literacy, computer operating confidence, and practical IT competencies.",
    ],
    tags: ["Training delivery", "Computer skills", "Graphic design", "Digital literacy"],
  },
];

/* Order matters: 1 Audit Pulse (BRAC) · 2 Vote Matrix · 3 VatXpert · 4 OTMS (Govt.) · then the rest. */
export const PROJECTS = [
  {
    id: "audit", visual: "audit", kindShort: "Audit management",
    title: "Audit Pulse", sub: "Audit Management System · BRAC",
    summary: "Project audit management for BRAC — financial, project, and compliance documents with structured workflows and reporting.",
    cardTags: ["Laravel", "MySQL", "Workflow", "Reporting"],
    kind: "Audit management · BRAC",
    detailSub: "Audit Management System",
    overview: "A project audit management system built for BRAC, so teams can track, review, and manage financial, project, and compliance documents in one traceable place.",
    points: [
      "Structured audit workflows take a document from submission through review to closure.",
      "Document tracking with ownership, status, and a clear record of what changed and when.",
      "Reporting that supports transparency, accuracy, and regulatory compliance.",
    ],
    tags: ["Laravel", "MySQL", "Workflow design", "Reporting", "Role-based access"],
    glyph: ['<rect x="26" y="16" width="68" height="88" rx="6"/>', '<path d="M42 16v-6h36v6"/>', '<path d="M40 40h40M40 54h40M40 68h24"/>', '<path d="m62 84 6 6 12-14"/>'],
  },
  {
    id: "vote", visual: "election", kindShort: "Campaign & elections",
    title: "Vote Matrix", sub: "Election Management Platform",
    summary: "Staff management, campaign planning, and voter engagement for parliaments, local governments, and organisations.",
    cardTags: ["Laravel", "MySQL", "Campaign data", "Scale"],
    kind: "Campaign & elections",
    detailSub: "Election Management Platform",
    overview: "A scalable election management platform for national parliaments, local governments, and organisations — staff, campaigns, and voters in one system.",
    points: [
      "Staff management and campaign planning across teams and regions.",
      "Voter engagement tools and data-driven campaign monitoring.",
      "Built to scale across multiple organisations without losing clarity.",
    ],
    tags: ["Laravel", "MySQL", "Campaign data", "Reporting", "Scale"],
    glyph: ['<path d="M24 96h72"/>', '<path d="M34 96V62M52 96V44M70 96V58M88 96V34"/>', '<circle cx="88" cy="24" r="8"/>', '<path d="m84 24 3 3 6-7"/>'],
  },
  {
    id: "vat", visual: "vat", kindShort: "VAT & compliance",
    title: "VatXpert", sub: "Cloud VAT & Mushak Platform",
    summary: "NBR-compliant VAT and Mushak platform — 6.3 invoices, 9.1 returns, VDS tracking, and isolated PostgreSQL per client.",
    cardTags: ["Django", "PostgreSQL", "Multi-tenant", "Tax compliance"],
    kind: "VAT & compliance",
    detailSub: "Cloud VAT & Mushak Management Platform",
    overview: "An NBR-compliant cloud VAT platform for manufacturers, importers, traders, and RMG exporters — built in Django with PostgreSQL.",
    points: [
      "Generates Mushak 6.3 tax invoices and auto-compiles Mushak 9.1 monthly returns.",
      "Tracks VDS, purchase and sales ledgers, and the statutory Mushak forms.",
      "Gives every client workspace its own isolated PostgreSQL database.",
    ],
    tags: ["Django", "PostgreSQL", "Multi-tenant", "Tax compliance", "Reporting"],
    url: "https://vatxpert.io/", domain: "vatxpert.io",
    glyph: ['<rect x="30" y="14" width="52" height="88" rx="4"/>', '<path d="M42 34h28M42 48h28M42 62h16"/>', '<circle cx="78" cy="82" r="14"/>', '<path d="m72 82 4 4 8-9"/>'],
  },
  {
    id: "otms", visual: "training", kindShort: "Training operations",
    title: "OTMS — Her Power Project", sub: "Training Management System · Govt.",
    summary: "Nationwide training management for a government programme — schedules, users, and authentication in one system.",
    cardTags: ["Laravel", "MySQL", "Authentication", "CRUD"],
    kind: "Training operations · Govt.",
    detailSub: "Training Management System",
    overview: "A nationwide training management system for the government's Her Power Project, keeping programmes, schedules, and users organised across locations.",
    points: [
      "Programme and schedule management for training delivered across the country.",
      "User management with authentication and role-aware access to records.",
      "CRUD operations and relational data handling on MySQL, built to stay consistent as data grows.",
    ],
    tags: ["Laravel", "MySQL", "Authentication", "CRUD", "User management"],
    glyph: ['<rect x="20" y="26" width="80" height="70" rx="6"/>', '<path d="M20 44h80M38 18v14M82 18v14"/>', '<circle cx="46" cy="62" r="4"/><circle cx="62" cy="62" r="4"/><circle cx="78" cy="62" r="4"/>', '<circle cx="46" cy="80" r="4"/><circle cx="62" cy="80" r="4"/>'],
  },
  {
    id: "skillshoper", visual: "skill", kindShort: "Training provider",
    title: "Skillshoper", sub: "Training Provider Website",
    summary: "Course management and public course discovery for an IT and cyber-security training institute.",
    cardTags: ["WordPress", "Courses", "Responsive", "SEO"],
    kind: "Training provider website",
    detailSub: "Training Provider Website",
    overview: "A course management website for an IT and cyber-security training institute in Bangladesh, built on WordPress.",
    points: [
      "Providers publish courses and manage training content.",
      "Public course browsing, course details, and inquiry features.",
      "Certificate verification and a responsive, user-friendly interface.",
    ],
    tags: ["WordPress", "Course management", "Responsive UI", "SEO"],
    url: "https://skillshoper.com/", domain: "skillshoper.com",
    glyph: ['<path d="M18 52 60 30l42 22-42 22z"/>', '<path d="M36 62v16c0 6 10 10 24 10s24-4 24-10V62"/>', '<path d="M102 52v26"/>'],
  },
  {
    id: "ayana", visual: "ayana", kindShort: "Design & architecture",
    title: "Ayana Décor & Design", sub: "Architecture & Interior Design Company Website",
    summary: "A WordPress website for a multidisciplinary design firm — architecture, landscape, interiors, and construction, with a filterable project showcase.",
    cardTags: ["WordPress", "Elementor", "Corporate", "Responsive"],
    kind: "Company website · Architecture & design",
    detailSub: "Multidisciplinary Design & Construction Company Website",
    overview: "The company website for Ayana Décor & Design, a Dhaka-based multidisciplinary company working across Architecture, Landscape Architecture, Interior Design, and the Retail and Administrative industries. Built on WordPress with a custom Elementor theme.",
    points: [
      "Dedicated pages for each service — architectural design, interior design, landscape architecture, urban planning, and construction work.",
      "A featured-projects showcase and full project archive, so the studio's portfolio is easy to browse and update.",
      "Clients, sister concerns, and contact sections, with a clear “Start a Project” call to action across the site.",
      "Responsive, image-led layout that stays easy for the team to manage through the WordPress admin.",
    ],
    tags: ["WordPress", "Elementor", "Custom theme", "Corporate site", "Responsive", "Content management"],
    url: "https://ayana.bd/", domain: "ayana.bd",
    glyph: ['<path d="M16 104h88"/>', '<path d="M28 104V54l32-24 32 24v50"/>', '<path d="M48 104V76h24v28"/>', '<path d="M84 42V26h8v22"/>', '<path d="M38 62h12M70 62h12"/>'],
  },
  {
    id: "crm", visual: "crm", kindShort: "CRM",
    title: "Marexis CRM", sub: "Customer Relationship Management",
    summary: "A Laravel CRM that keeps customer information and operational records structured and accessible.",
    cardTags: ["Laravel", "MySQL", "CRM", "Web application"],
    kind: "CRM",
    detailSub: "Customer Relationship Management System",
    overview: "A Laravel-based CRM for a client, bringing customer information and operational records into one structured workspace.",
    points: [
      "Centralised customer and company records.",
      "A structured, easy-to-use interface for day-to-day operations.",
      "Built on Laravel and MySQL for dependable, maintainable delivery.",
    ],
    tags: ["Laravel", "MySQL", "CRM", "Web application"],
    url: "https://crm.marexisitaly.com/", domain: "crm.marexisitaly.com",
    glyph: ['<rect x="20" y="26" width="56" height="68" rx="6"/>', '<circle cx="48" cy="50" r="10"/>', '<path d="M32 82c2-10 8-15 16-15s14 5 16 15"/>', '<path d="M88 44h14M88 58h14M88 72h10"/>'],
  },
  {
    id: "fashion", visual: "fashion", kindShort: "Corporate website",
    title: "Quality Fashion BD", sub: "Garments & Apparel Accessories",
    summary: "A corporate site for a garments and apparel-accessories supplier — product showcase, responsive and easy to update.",
    cardTags: ["WordPress", "Corporate", "Responsive", "CMS"],
    kind: "Corporate website",
    detailSub: "Garments & Apparel Accessories Supplier",
    overview: "A corporate website for a garment and apparel-accessories supplier, built to present products and company information clearly.",
    points: [
      "Product and company presentation for B2B buyers.",
      "Easy content management through WordPress.",
      "Responsive layout across desktop and mobile.",
    ],
    tags: ["WordPress", "Corporate site", "Responsive", "Content management"],
    url: "https://qualityfashion-bd.com/", domain: "qualityfashion-bd.com",
    glyph: ['<path d="M44 22 26 34l10 16 8-5v45h32V45l8 5 10-16-18-12-10 6h-8z"/>', '<path d="M50 22c0 5 4 8 10 8s10-3 10-8"/>'],
  },
  {
    id: "sufif", visual: "sufif", kindShort: "E-commerce",
    title: "Sufif", sub: "E-commerce Platform",
    summary: "A Laravel + Next.js e-commerce build — catalogue, cart and checkout, and order management.",
    cardTags: ["Laravel", "Next.js", "E-commerce", "API"],
    kind: "E-commerce",
    detailSub: "E-commerce Platform",
    overview: "An e-commerce platform pairing a Laravel backend with a Next.js storefront for a fast, maintainable shopping experience.",
    points: [
      "Product catalogue and storefront built in Next.js.",
      "Cart, checkout, and order management on Laravel.",
      "A decoupled setup that keeps the frontend fast and the backend structured.",
    ],
    tags: ["Laravel", "Next.js", "E-commerce", "API", "MySQL"],
    url: "https://sufif.com/", domain: "sufif.com",
    glyph: ['<path d="M28 40h64l-6 58H34z"/>', '<path d="M44 40V32a16 16 0 0 1 32 0v8"/>', '<path d="M46 62h28"/>'],
  },
];

export const EDUCATION = [
  ["BSc in Computer Science & Engineering", "Daffodil International University", "2018", "CGPA 3.13 / 4.00"],
  ["Diploma in Computer Technology", "Rajshahi Polytechnic Institute", "2014", "CGPA 2.69 / 4.00"],
  ["SSC — Science Group", "Shahid Mamun Mahmud Police Lines School & College", "2009", "GPA 4.63 / 5.00"],
];

export const CERTS = [
  ["2023", "Complete Web Development", "Programming Hero"],
  ["2018", "Web Development Certification", "LICT Project of BCC, ICT Division"],
  ["2015", "Practical SEO Training", "BASIS Institute of Technology & Management (BITM)"],
  ["2013", "CompTIA A+ Certification Training", "New Horizons CLC"],
];
