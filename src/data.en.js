import { DATA } from './data';

/* ============================================================================
   TERJEMAHAN KONTEN (ENGLISH)
   Hanya menimpa field teks; URL, gambar, nama, dan struktur tetap dari DATA.
============================================================================ */

const PROJECTS_EN = [
  {
    desc: 'A digital product traceability system for wood-product MSMEs: records wood origin, suppliers, production stages, and quality, then presents them through a digital passport and QR label.',
    problem:
      'Wood-product MSMEs struggle to prove the origin of raw materials and the production process to buyers. This project provides traceability from raw material to finished product, making products more trustworthy and supporting sustainability.',
    process:
      'Built an Express + PostgreSQL backend and a React (Vite) dashboard. Data covers wood species and origin, suppliers, material lots, drying and processing stages, quality inspection scores, carbon rating, and per-batch hash signatures, with an audit trail for every data change. The REST API provides complete operations for batches and audit logs.',
    role: 'Full-Stack Developer',
    result:
      'A digital passport system with a QR label for each product batch, an operator dashboard, and an audit log recorded in PostgreSQL. Won the Bronze Award (3rd Place) at IPEC’26 International Participation, Kolej Komuniti Temerloh, October 2026.',
  },
  {
    desc: 'RentalKu, a Node.js + React PlayStation rental system for managing units, rental sessions, transactions, reservations, and members in a single application.',
    problem:
      'Manual PlayStation rental management easily causes duration and rate miscalculations and makes it hard to track transactions, reservations, and regular customers. This project makes cashier operations tidier, more accurate, and well documented.',
    process:
      'Built a Node.js + Express + SQLite backend and a React (Vite) + Tailwind frontend running on a single server. Features include unit and rate management, live sessions with snack/drink add-ons, transactions, reservations, members with loyalty points, secure cookie httpOnly login, login attempt limiting, and an activity audit log.',
    role: 'Full-Stack Developer',
    result:
      'A rental management application that runs with a single command (npm start), complete with a dashboard with charts, WhatsApp bot integration, and ready to deploy to a VPS.',
  },
  {
    desc: 'A zero-burning incentive platform for forest and land fire prevention: farmers who manage land without burning upload GPS-tagged photos, which are then verified in layers by the community and officers to earn incentives.',
    problem:
      'Forest and land fires are often triggered by burning to clear farmland. This project gives farmers incentives such as seeds, fertilizer, or farming tools to switch to zero-burning land management, with verifiable evidence.',
    process:
      'Built a monorepo with a Node.js + Express + PostgreSQL backend, a React + Vite + Tailwind web dashboard, and a Flutter mobile app skeleton. Main features: role-based registration and login (farmer, officer, admin), land management, progress photo uploads, community and officer verification, incentive claims, catalog and stock, distribution, and audit logs.',
    role: 'Full-Stack Developer',
    result:
      'The core API backend and web dashboard are connected and running, including user and access-right management, catalog management, and an admin audit log. Next steps: mobile app, automated testing, and production deployment.',
  },
  {
    desc: 'A computer-vision-based meat freshness inspection system (CIELAB + GLCM) with shelf-life estimation, complete with a React dashboard and FastAPI backend.',
    problem:
      'Meat freshness assessment still relies largely on subjective manual observation, making it hard to consistently detect declining quality, water-injected meat, or spoilage. This project helps produce objective and documented assessments.',
    process:
      'Built a computer vision pipeline with marbling-aware ROI segmentation, CIELAB color and GLCM texture feature extraction, and automatic rejection rules for TVB-N estimation, A/B/Reject grading, and shelf life. Structured as a monorepo with a React 19 + Vite + Tailwind frontend, FastAPI + OpenCV + SQLite backend, automated tests (pytest), CI, and Docker/Nginx deployment.',
    role: 'Full-Stack Developer & Computer Vision Engineer',
    result:
      'A complete inspection application with an interactive dashboard, stored audit history, JSON export, and certificate printing. Local in-browser analysis is available as a fallback when the server is offline.',
  },
  {
    desc: 'A machine learning system to automatically detect indications of exam cheating, serving as a proctoring aid to maintain assessment integrity.',
    problem:
      'Manual exam proctoring is labor-intensive and hard to scale to many participants at once. This project helps proctors flag suspicious behavior faster and more consistently.',
    process:
      'Collected and cleaned data, trained and compared several classification models, then evaluated them on a separate test set to avoid bias.',
    role: 'Machine Learning Engineer',
    result:
      'A model capable of distinguishing normal and suspicious behavior, evaluated on data the model had never seen, and ready for further development.',
  },
  {
    desc: 'An end-to-end machine learning web application that classifies news articles as Real or Fake with 97.52% accuracy, complete with Explainable AI and a human feedback loop.',
    problem:
      'Fake news spreads quickly and is hard to verify manually. This project helps with the initial verification process automatically, with results that can be explained and audited.',
    process:
      'Trained the model on 40,449 news articles with a leakage-free pipeline (split first, TF-IDF and SMOTETomek only on training data), compared several models via cross-validation, then built a Flask REST API and web dashboard with 19 automated tests.',
    role: 'Machine Learning Engineer & Full-Stack Developer',
    result:
      '97.52% accuracy and 0.9948 ROC-AUC on 8,091 test articles, with influential token explanations (XAI) for every prediction and ready to deploy via Docker.',
  },
];

const CERTIFICATES_EN = [
  {
    title: "Bronze Award (3rd Place), IPEC'26 International Participation",
    issuer: 'Kolej Komuniti Temerloh & Universitas Teknologi Digital Indonesia',
    issuerShort: 'Kolej Komuniti Temerloh & UTDI',
    issuerLabel: 'Organizer',
    issueDate: 'October 12, 2026',
    label: 'Award',
    docType:
      'Special Award Certificate, International Participation (Innovative Product Exhibition and Competition 2026)',
    project:
      'QR TRACE: Digital Passport and Wood Product Traceability Platform for MSMEs',
    venue: 'Kolej Komuniti Temerloh, Malaysia',
    signedBy: 'Mohd Ramadan bin Mohd Khalid, Director of Kolej Komuniti Temerloh',
  },
  {
    title: 'Spec-Driven Development with Kiro',
    issuer: 'Dicoding Indonesia',
    issueDate: 'October 15, 2026',
    validUntil: 'Oct 15, 2029',
    duration: '10 hours',
  },
];

const SKILL_GROUP_TITLES_EN = [
  'Frontend',
  'Backend & API',
  'Database',
  'Software Testing & QA',
  'AI & Machine Learning',
  'Tools & Deployment',
];

const SKILL_CHIPS_EN = [
  null,
  null,
  null,
  ['Software Testing', 'Quality Assurance', 'pytest', 'API Testing'],
  null,
  null,
];

const USED_IN_EN = {
  'Fake News Detector (pengujian otomatis)': 'Fake News Detector (automated testing)',
  'Semua proyek': 'All projects',
};

const EXPERIENCE_EN = [
  {
    when: 'August 2026 – present',
    what: 'Fullstack Developer Intern at KWaS',
    desc: 'Acting as a Fullstack Developer implementing company software, from frontend to backend. Involved in developing a WhatsApp chatbot through to production readiness.',
  },
  {
    when: 'March 2023 – September 2023',
    what: 'Service & Production at Jan_D Print',
    desc: 'Served customers and handled cutting sticker, general sticker, stamp, acrylic, poster, and banner/MMT orders, from order intake to finished products.',
  },
];

const EDUCATION_EN = [
  {
    when: '2024 – present',
    what: 'Bachelor of Informatics',
    desc: 'Universitas Teknologi Digital Indonesia (UTDI). Currently pursuing studies focused on software development.',
  },
  {
    when: '2021 – 2024',
    what: 'SMKN 1 Jatiroto, Software Engineering (RPL)',
    desc: 'Completed vocational secondary education majoring in Software Engineering.',
  },
  {
    when: '2022 – 2023',
    what: 'Crocodic Industry Class, Web Developer',
    desc: 'An industry-class bootcamp run in partnership between the school and Crocodic. Completed the Web Developer class and graduated at the junior bootcamp level.',
  },
];

const TESTIMONIALS_EN = [
  {
    q: 'Talk is cheap. Show me the code.',
    r: 'Creator of Linux',
  },
  {
    q: 'Testing shows the presence, not the absence of bugs.',
    r: 'Computer scientist',
  },
  {
    q: 'Make it work, make it right, make it fast.',
    r: 'Creator of Extreme Programming',
  },
];

const CONTACT_EN = [
  {
    ariaLabel: 'Send email to Ayub',
    title: 'Send email to Ayub',
  },
  {
    ariaLabel: 'Open Ayub’s GitHub',
    title: 'Open Ayub’s GitHub',
  },
  {
    ariaLabel: 'Open Ayub’s LinkedIn',
    title: 'Open Ayub’s LinkedIn',
  },
];

const STAT_LABELS_EN = ['Years of Experience', 'GitHub Projects', 'Certifications & Awards'];

export const DATA_EN = {
  ...DATA,

  sub: 'A software tester focused on clean code, bug-free products, and a seamless user experience.',

  aboutTitle: 'A creative independent Software Developer',
  about:
    'I am a Software Developer focused on building web applications using HTML, CSS, JavaScript, React, Tailwind CSS, Bootstrap, PHP, Laravel, and Python. I have knowledge of REST APIs, MySQL, and PostgreSQL, and I am currently deepening my skills in Software Testing & Quality Assurance. I enjoy learning new technologies, solving technical challenges, and building functional, easy-to-use digital solutions.',

  stats: DATA.stats.map((item, i) => ({
    ...item,
    label: STAT_LABELS_EN[i] || item.label,
  })),

  aboutFacts: {
    'Work approach':
      'Understand the problem first, then design a structured and maintainable solution.',
    'Professional interests':
      'Modern frontend development, interface design, and web performance optimization.',
    Personality:
      'Communicative, eager to learn new things, and enjoys creative collaboration.',
  },

  projects: DATA.projects.map((project, i) => ({
    ...project,
    ...(PROJECTS_EN[i] || {}),
  })),

  certificates: DATA.certificates.map((cert, i) => ({
    ...cert,
    ...(CERTIFICATES_EN[i] || {}),
  })),

  skillsTitle: 'Building and testing reliable software',
  skillsText:
    'Skills I apply directly in real projects, from web interfaces, APIs, and databases to testing and machine learning.',

  skillGroups: DATA.skillGroups.map((group, i) => ({
    ...group,
    title: SKILL_GROUP_TITLES_EN[i] || group.title,
    chips: SKILL_CHIPS_EN[i] || group.chips,
    usedIn: (group.usedIn || []).map((entry) => ({
      ...entry,
      name: USED_IN_EN[entry.name] || entry.name,
    })),
  })),

  methods: ['Responsive design', 'Agile', 'Team collaboration'],

  experience: DATA.experience.map((item, i) => ({
    ...item,
    ...(EXPERIENCE_EN[i] || {}),
  })),

  education: DATA.education.map((item, i) => ({
    ...item,
    ...(EDUCATION_EN[i] || {}),
  })),

  testimonials: DATA.testimonials.map((item, i) => ({
    ...item,
    ...(TESTIMONIALS_EN[i] || {}),
  })),

  contact: DATA.contact.map((item, i) => ({
    ...item,
    ...(CONTACT_EN[i] || {}),
  })),
};
