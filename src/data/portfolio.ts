export interface ProjectPlate {
  src: string;
  caption: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  status?: string;
  layoutVariant: 'resumeiq' | 'datalens' | 'compilex' | 'memoir' | 'resumecraft' | 'dotlink';
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  techKeys: string[];
  supportedLanguages?: string[];
  highlights?: string[];
  liveUrl?: string;
  githubUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  plates: ProjectPlate[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  badge: string;
  description: string;
  image: string;
  isPortrait?: boolean;
  pdfUrl?: string;
  verifyUrl?: string;
  details: { label: string; value: string }[];
}

export interface SkillItem {
  name: string;
  iconKey: string;
  context?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export const PROFILE = {
  name: 'Thottadi Jaswanth',
  initials: 'TJ',
  role: 'Software Developer & Problem Solver',
  tagline: 'Learn. Architect. Ship. Iterate.',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  shortLocation: 'Visakhapatnam, India',
  email: 'jaswanththottadi@gmail.com',
  phone: '+91 8498883196',
  phoneHref: 'tel:+918498883196',
  resumeUrl: '/Thottadi_Jaswanth_Resume.pdf',
  portrait: '/images/jaswanth-portrait.webp',
  summary:
    'I build practical full-stack web applications, AI-assisted screening systems, data analytics tools, cross-platform vaults, and browser-based IDEs — with a focus on clear architecture and reliable execution.',
  aboutLead:
    'Good software is usually quiet: well-structured underneath, fast in daily use, and free of unnecessary complexity.',
  aboutBody:
    'After earning a Diploma in Computer Engineering (96%) at Government Polytechnic, Anakapalli, I am currently pursuing a B.Tech at ANITS in Visakhapatnam. My work combines algorithmic fundamentals with end-to-end product development across web, mobile, and desktop platforms.',
  socials: {
    github: 'https://github.com/thottadijaswanth',
    githubHandle: 'thottadijaswanth',
    linkedin: 'https://www.linkedin.com/in/jaswanth-thottadi/',
    linkedinHandle: 'jaswanth-thottadi',
    leetcode: 'https://leetcode.com/u/vdOziJsqrH/',
    leetcodeHandle: 'vdOziJsqrH',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/sleepyshirrr7',
    gfgHandle: 'sleepyshirrr7',
  },
  facts: [
    { value: '450+', label: 'DSA problems solved' },
    { value: '₹1.5L', label: 'Mega Hackathon 2nd prize' },
    { value: '6', label: 'Featured software projects' },
    { value: '14', label: 'Verified certificates & awards' },
  ],
};

export const EXPERIENCE = [
  {
    period: 'May 2026 — Jul 2026',
    role: 'AI & Machine Learning Intern',
    organization: 'IBM Innovation Centre for Education (IBM ICE) & Q2D',
    meta: 'PEARL Program · UG Level 1',
    location: 'Remote',
    summary:
      'Completed the UG Level 1 internship providing practical exposure and hands-on foundations in Artificial Intelligence & Machine Learning. Certificate No. IBMP3602.',
  },
  {
    period: 'Nov 2024 — May 2025',
    role: 'Industrial Trainee',
    organization: 'HMI Engineering Services',
    meta: 'ISO 9001:2015 Certified',
    location: 'Visakhapatnam',
    summary:
      'Completed six-month industrial training on "Secure Deduplication of Encrypted Data in Cloud" and worked on web modules using PHP, MySQL, HTML, CSS, and JavaScript.',
  },
];

export const EDUCATION = [
  {
    period: '2025 — 2028',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    institution: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
    location: 'Visakhapatnam, Andhra Pradesh',
    status: 'In progress',
    note: 'Active participant in hackathons, IIC initiatives, and Analytics Club events.',
  },
  {
    period: '2022 — 2025',
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic, Anakapalli',
    location: 'Anakapalli, Andhra Pradesh',
    status: '96%',
    note: 'First Place in Academics across 1st, 2nd (3rd Semester), and 3rd Year.',
  },
  {
    period: '2021 — 2022',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Sri Haragopal School',
    location: 'Visakhapatnam, Andhra Pradesh',
    status: '96%',
    note: 'Foundational coursework in mathematics and sciences.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      { name: 'Java', iconKey: 'java' },
      { name: 'C++', iconKey: 'cpp' },
      { name: 'C', iconKey: 'c' },
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'SQL', iconKey: 'sql' },
      { name: 'Dart', iconKey: 'dart' },
      { name: 'PHP', iconKey: 'php' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      { name: 'React', iconKey: 'react' },
      { name: 'Next.js', iconKey: 'nextjs' },
      { name: 'HTML5', iconKey: 'html' },
      { name: 'CSS3', iconKey: 'css' },
      { name: 'Flutter', iconKey: 'flutter' },
      { name: 'Vite', iconKey: 'vite' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    items: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'SciPy', iconKey: 'scipy' },
      { name: 'Scikit-learn', iconKey: 'sklearn' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'IndexedDB / Dexie', iconKey: 'sql' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Docker', iconKey: 'docker' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Google Drive API', iconKey: 'gdrive' },
    ],
  },
  {
    id: 'core',
    title: 'Core Computer Science',
    items: [
      { name: 'Data Structures & Algorithms', iconKey: 'dsa' },
      { name: 'Object-Oriented Programming', iconKey: 'oop' },
      { name: 'Database Management Systems', iconKey: 'sql' },
      { name: 'Operating Systems', iconKey: 'os' },
      { name: 'Computer Networks', iconKey: 'networks' },
      { name: 'Machine Learning & NLP', iconKey: 'ml' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resumeiq',
    index: '01',
    name: 'ResumeIQ',
    tagline: 'AI-powered bulk resume screening and candidate matching.',
    category: 'Full-Stack · AI / NLP',
    year: '2026',
    layoutVariant: 'resumeiq',
    summary:
      'Parses, filters, and ranks hundreds of PDF and DOCX resumes against structured job requisitions using deterministic scoring, semantic embeddings, and modular AI reranking.',
    problem:
      'Manually reviewing large pools of PDF and DOCX resumes against detailed hiring criteria is slow, inconsistent, and hard to reproduce across recruiters.',
    solution:
      'Built a unified screening workspace pairing FastAPI + Pydantic V2, PostgreSQL + pgvector, and a Next.js / React frontend with cached candidate profiles and pluggable local (Ollama) or online AI reranking.',
    features: [
      'Structured job requisition builder with required/preferred skills and experience criteria',
      'Batch upload for 1 to 1,000+ PDF/DOCX resumes with content-hash caching',
      'Deterministic scoring combined with semantic vector matching and Top-K AI reranking',
      'Kanban application tracking pipeline from Saved through Offer',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Next.js', 'PostgreSQL + pgvector', 'NLP / ML'],
    techKeys: ['python', 'fastapi', 'react', 'nextjs', 'postgresql', 'ml'],
    liveUrl: 'https://resumeiq-app.onrender.com/',
    plates: [
      { src: '/projects/resumeiq/01-landing.webp', label: 'Overview', caption: 'Landing workspace introducing batch PDF/DOCX screening and deterministic scoring.' },
      { src: '/projects/resumeiq/04-rankings.webp', label: 'Rankings', caption: 'Candidate ranking table with skill matching, filters, and classification badges.' },
      { src: '/projects/resumeiq/06-dashboard.webp', label: 'Dashboard', caption: 'Recruitment dashboard tracking resumes, AI engine mode, and pipeline status.' },
      { src: '/projects/resumeiq/02-create-job.webp', label: 'Requisitions', caption: 'Structured job requisition creation with skill and experience thresholds.' },
      { src: '/projects/resumeiq/03-bulk-upload.webp', label: 'Batch Upload', caption: 'Bulk resume ingestion interface with chunking and cache reuse indicators.' },
      { src: '/projects/resumeiq/05-pipeline.webp', label: 'Pipeline', caption: 'Kanban-style application tracker managing candidate progression.' },
    ],
  },
  {
    id: 'datalens',
    index: '02',
    name: 'DataLens',
    tagline: 'No-code data cleaning, statistical analytics, and ML comparison.',
    category: 'Data Engineering · FastAPI',
    year: '2026',
    layoutVariant: 'datalens',
    summary:
      'Upload CSV or Excel datasets, audit quality scores, perform reversible IQR outlier cleaning, explore statistical visualizations, and compare leakage-safe ML models without writing code.',
    problem:
      'Profiling raw spreadsheets, diagnosing missing values or outliers, building statistical plots, and evaluating baseline ML models usually requires repetitive scripting.',
    solution:
      'Engineered a FastAPI analytics engine integrating Pandas, NumPy, SciPy, Statsmodels, Scikit-learn, and ReportLab with Automatic and Expert modes plus full undo/redo history.',
    features: [
      'Weighted Data Quality Score across completeness, uniqueness, type consistency, and anomalies',
      'IQR outlier detection with preview, apply, reject, and undo/redo history',
      'Pearson correlation heatmaps, scatter plots, histograms, box plots, and category breakdowns',
      'Leakage-safe Scikit-learn modeling with holdout metrics, confusion matrix & feature importance',
    ],
    stack: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'SciPy', 'Scikit-learn', 'ReportLab'],
    techKeys: ['python', 'fastapi', 'pandas', 'numpy', 'scipy', 'sklearn'],
    liveUrl: 'https://datalens-y9zm.onrender.com/',
    plates: [
      { src: '/projects/datalens/02-quality-score.webp', label: 'Quality Audit', caption: 'Transparent 99.5/100 weighted Data Quality Score with before-vs-after comparison.' },
      { src: '/projects/datalens/05-correlation.webp', label: 'Correlation', caption: 'Pairwise Pearson r correlation heatmap and custom chart builder.' },
      { src: '/projects/datalens/09-ml-evaluation.webp', label: 'ML Evaluation', caption: 'Holdout model evaluation comparing Decision Tree, Logistic Regression, Random Forest, and KNN.' },
      { src: '/projects/datalens/07-charts-box-donut.webp', label: 'Distributions', caption: 'Frequency histograms, box-plot summaries, and categorical donut breakdowns.' },
      { src: '/projects/datalens/08-ml-config.webp', label: 'ML Studio', caption: 'Expert cross-validation configuration and leakage-safe pipeline notes.' },
      { src: '/projects/datalens/01-overview.webp', label: 'Overview', caption: 'Analytics platform overview with Auto/Expert mode toggle.' },
      { src: '/projects/datalens/04-outliers.webp', label: 'Outliers', caption: 'IQR statistical outlier diagnostics flagging extreme observations.' },
      { src: '/projects/datalens/03-cleaning-actions.webp', label: 'Cleaning', caption: 'Recommended reversible cleaning actions with impact summaries.' },
      { src: '/projects/datalens/06-charts-scatter.webp', label: 'Scatter & Bar', caption: 'Scatter correlation plots, grouped averages, and histograms.' },
      { src: '/projects/datalens/10-settings.webp', label: 'Settings', caption: 'Theme controls, operating modes, and backend diagnostics.' },
    ],
  },
  {
    id: 'compilex',
    index: '03',
    name: 'CompileX',
    tagline: 'Multi-language browser IDE with interactive terminal and test runner.',
    category: 'Developer Tooling',
    year: '2026',
    layoutVariant: 'compilex',
    summary:
      'Write, execute, and validate C, C++, Java, and Python programs inside isolated browser environments — with multi-file workspaces, ZIP import/export, terminal output, and batch test cases.',
    problem:
      'Switching local toolchains across C, C++, Java, and Python — or verifying multiple stdin/stdout cases quickly — adds friction during coding practice.',
    solution:
      'Built a browser IDE combining React, TypeScript, Vite, Monaco Editor, and IndexedDB/Dexie local persistence with multi-tab editing and side-by-side test-case verification.',
    features: [
      'Monaco Editor workspace supporting C, C++, Java, and Python with configurable settings',
      'Interactive workspace terminal compiling and executing code in the browser',
      'Multi-test-case runner comparing stdin inputs against expected and actual outputs',
      'Multi-project file trees, ZIP archive import/export, and IndexedDB persistence',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Monaco Editor', 'IndexedDB / Dexie'],
    techKeys: ['react', 'typescript', 'vite', 'java', 'cpp', 'python'],
    supportedLanguages: ['C', 'C++', 'Java', 'Python'],
    liveUrl: 'https://compilex.codeeditor.workers.dev/',
    plates: [
      { src: '/projects/compilex/03-terminal.webp', label: 'Terminal', caption: 'Interactive workspace terminal compiling and executing Java in the browser.' },
      { src: '/projects/compilex/02-test-cases.webp', label: 'Test Runner', caption: 'Multi-test-case runner comparing expected vs. actual output panels.' },
      { src: '/projects/compilex/01-editor.webp', label: 'Editor', caption: 'Monaco Editor workspace with project management and ZIP import/export.' },
      { src: '/projects/compilex/04-settings.webp', label: 'Settings', caption: 'Workspace settings for theme, font size, tab spacing, and word wrap.' },
    ],
  },
  {
    id: 'memoir',
    index: '04',
    name: 'Memoir',
    tagline: 'Private cross-platform digital diary and encrypted vault.',
    category: 'Flutter · Android & Windows',
    year: '2026',
    layoutVariant: 'memoir',
    summary:
      'A calm, privacy-first diary for Android and Windows built with Flutter, featuring password protection, Windows Hello biometric unlock, encrypted backups, and Google Drive synchronization.',
    problem:
      'Personal journals require strong local privacy without risking data loss or sacrificing convenient access across desktop and mobile devices.',
    solution:
      'Designed an encrypted cross-platform Flutter vault pairing quiet typography with biometric unlock, calendar/goal tracking, and personal Google Drive sync.',
    features: [
      'Distraction-free journal editor with moods, tags, categories, and serif typography toggle',
      'Password-protected vault with configurable auto-lock and Windows Hello biometric unlock',
      'Automatic synchronization and encrypted backup export/restore via Google Drive API',
      'Calendar view organizing diary entries, occasions, and goal milestones',
    ],
    stack: ['Flutter', 'Dart', 'Google Drive API', 'Android', 'Windows'],
    techKeys: ['flutter', 'dart', 'gdrive', 'github'],
    releaseUrl: 'https://github.com/thottadijaswanth/Memoir/releases/tag/v2.0.0',
    releaseLabel: 'Release v2.0.0',
    githubUrl: 'https://github.com/thottadijaswanth/Memoir',
    plates: [
      { src: '/projects/memoir/01-home.webp', label: 'Home', caption: 'Home view showing recent reflections, upcoming occasions, and active goals.' },
      { src: '/projects/memoir/02-editor.webp', label: 'Editor', caption: 'Daily writing workspace with mood selector, tags, and formatting bar.' },
      { src: '/projects/memoir/03-biometric-unlock.webp', label: 'Biometrics', caption: 'Windows Hello fingerprint unlock securing the encrypted vault.' },
      { src: '/projects/memoir/05-calendar.webp', label: 'Calendar', caption: 'Month and agenda calendar organizing diary entries and milestones.' },
      { src: '/projects/memoir/04-entries.webp', label: 'Archive', caption: 'Searchable chronological archive filtered by category.' },
      { src: '/projects/memoir/06-settings.webp', label: 'Settings', caption: 'Appearance controls, typography sizing, and auto-lock settings.' },
      { src: '/projects/memoir/07-password.webp', label: 'Security', caption: 'Password change flow preserving recovery keys without re-encrypting entries.' },
    ],
  },
  {
    id: 'resumecraft',
    index: '05',
    name: 'ResumeCraft',
    tagline: 'Structured resume builder with live print-ready A4 preview.',
    category: 'Web Application',
    year: '2026',
    layoutVariant: 'resumecraft',
    summary:
      'Pairs guided, reorderable form sections with an instant A4 document preview and one-click PDF export — storing all resume data strictly locally in the browser.',
    problem:
      'Editing resumes manually in word processors routinely breaks spacing, margins, and alignment whenever bullets or sections are reordered.',
    solution:
      'Built a split-pane workspace with real-time A4 preview rendering, toggleable/reorderable sections, sample presets, local persistence, and crisp PDF export.',
    features: [
      'Structured inputs for personal details, education, experience, projects, and certifications',
      'Section reordering and visibility toggles for optional sections',
      'Live A4 print-ready preview with zoom controls and instant PDF download',
      'Privacy-focused local browser persistence with no server upload',
    ],
    stack: ['React', 'Web Application', 'Live A4 Preview', 'PDF Export'],
    techKeys: ['react', 'javascript', 'html', 'css'],
    liveUrl: 'https://resumecraft-s4go.onrender.com/',
    plates: [
      { src: '/projects/resumecraft/01-editor-preview.webp', label: 'Live Preview', caption: 'Split-pane form synchronized with a real-time A4 resume preview.' },
      { src: '/projects/resumecraft/02-sections-export.webp', label: 'Sections & PDF', caption: 'Reorderable section controls with visibility toggles and PDF export.' },
    ],
  },
  {
    id: 'dotlink',
    index: '06',
    name: 'DotLink',
    tagline: 'Offline-first Android puzzle game with procedural level generation.',
    category: 'Mobile Game · Algorithms',
    year: '2026',
    status: 'In Development',
    layoutVariant: 'dotlink',
    summary:
      'An endless Android logic puzzle game driven by Mulberry32 deterministic seeding, canonical layout fingerprinting, and an MRV backtracking solver delivering 10,000+ unique offline levels.',
    problem:
      'Bundling thousands of handcrafted puzzles inflates installs, risks duplicate or unsolvable boards, and breaks offline replayability.',
    solution:
      'Combined deterministic seeding, Backbite Hamiltonian and Multi-Seed Warnsdorff partitioning, 64-bit fingerprinting, and an MRV solver inside a Flutter CustomPainter board.',
    features: [
      'Procedural generation for 10,000+ Classic levels and Endless mode (10,001+)',
      'MRV backtracking solver validating solvability and full grid coverage',
      'Adaptive difficulty curves from Beginner grids up to Endless tiers',
      '100% offline with date-seeded Daily Challenge and 5/5 local hint system',
    ],
    highlights: ['10,000+ Levels', 'Mulberry32 Seeding', 'MRV Solver', '100% Offline'],
    stack: ['Flutter', 'Dart', 'CustomPainter', 'Backtracking', 'Android SDK'],
    techKeys: ['flutter', 'dart', 'dsa', 'github'],
    githubUrl: 'https://github.com/thottadijaswanth/dotlink',
    releaseUrl: 'https://github.com/thottadijaswanth/dotlink/releases/tag/v1.0.0',
    releaseLabel: 'APK v1.0.0',
    plates: [
      { src: '/projects/dotlink/01-home.webp', label: 'Home', caption: 'Home screen with progress, Daily Challenge, Endless, and Time Trial modes.' },
      { src: '/projects/dotlink/02-gameplay.webp', label: 'Gameplay', caption: 'CustomPainter orthogonal path-drawing board with live pair count and coverage.' },
      { src: '/projects/dotlink/03-levels.webp', label: 'Level Packs', caption: 'Progressive level packs scaling from Beginner through 10,000+ procedural tiers.' },
      { src: '/projects/dotlink/04-daily.webp', label: 'Daily Challenge', caption: 'Date-seeded offline Daily Challenge with 7-day streak tracking.' },
    ],
  },
];

export const ACHIEVEMENTS_HIGHLIGHTS = [
  {
    year: 'Oct 2026',
    title: 'Talent AP Mega Hackathon — Second Prize',
    highlight: '₹1,50,000 cash prize',
    description:
      'Secured Second Prize at the Talent AP Mega Hackathon 2026 hosted by ANITS (Autonomous), Visakhapatnam and sponsored by MEIL.',
    certificateId: 'mega-hackathon',
  },
  {
    year: 'Jul–Oct 2026',
    title: 'NPTEL Introduction to IoT — Elite Topper',
    highlight: 'Top 2% · 94%',
    description:
      'Ranked among the top 2% of 82,864 registered candidates in the 12-week IIT Kharagpur course (24.6/25 assignments · 69/75 exam · 4 credits).',
    certificateId: 'nptel-iot',
  },
  {
    year: 'Sep 2026',
    title: 'Smart India Hackathon (INNOVEX-26) — Top Performer',
    highlight: 'Shortlisted',
    description:
      'Shortlisted in ANITS’s college-level internal selection round for Smart India Hackathon 2026 (Team Sanctum · PS SIH26117).',
    certificateId: 'sih-innovex-26',
  },
];

export const COMPETITIVE_PROGRAMMING = [
  {
    platform: 'LeetCode',
    count: 250,
    suffix: '+',
    handle: 'vdOziJsqrH',
    url: 'https://leetcode.com/u/vdOziJsqrH/',
    iconKey: 'leetcode',
    focus: 'Arrays, trees, graphs, dynamic programming, and core algorithmic patterns.',
  },
  {
    platform: 'GeeksforGeeks',
    count: 200,
    suffix: '+',
    handle: 'sleepyshirrr7',
    url: 'https://www.geeksforgeeks.org/profile/sleepyshirrr7',
    iconKey: 'gfg',
    focus: 'Data structures, Java/C++ practice, and analytical problem solving.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'mega-hackathon',
    title: 'Talent AP Mega Hackathon — Second Prize',
    issuer: 'Talent AP · ANITS · MEIL',
    date: 'Oct 2026',
    category: 'Hackathon',
    badge: '2nd Prize · ₹1.5L',
    description: 'Secured Second Prize and a ₹1,50,000 cash prize at the Talent AP Mega Hackathon 2026 hosted at ANITS (Autonomous), Visakhapatnam.',
    image: '/certificates/mega-hackathon.webp',
    details: [
      { label: 'Placement', value: 'Second Prize (₹1,50,000)' },
      { label: 'Dates', value: '30th–31st October 2026' },
      { label: 'Venue', value: 'ANITS (Autonomous), Visakhapatnam' },
      { label: 'Sponsor', value: 'MEIL · Organized by Talent AP' },
    ],
  },
  {
    id: 'nptel-iot',
    title: 'NPTEL — Introduction to Internet of Things',
    issuer: 'IIT Kharagpur · MoE, Govt. of India',
    date: 'Jul–Oct 2026',
    category: 'Certification',
    badge: 'Elite · Top 2%',
    description: 'Completed the 12-week IIT Kharagpur NPTEL course with a consolidated score of 94%, ranking in the Top 2% among 82,864 registered candidates.',
    image: '/certificates/nptel-iot.webp',
    pdfUrl: '/certificates/pdf/nptel-iot.pdf',
    details: [
      { label: 'Score', value: '94% (24.6/25 Assignments · 69/75 Exam)' },
      { label: 'Standing', value: 'Elite & Topper (Top 2% of 82,864)' },
      { label: 'Roll Number', value: 'NPTEL26CS161S486906032' },
      { label: 'Credits', value: '4 Recommended Credits' },
    ],
  },
  {
    id: 'sih-innovex-26',
    title: 'INNOVEX-26 — Smart India Hackathon 2026',
    issuer: 'Institution’s Innovation Council, ANITS',
    date: 'Sep 2026',
    category: 'Hackathon',
    badge: 'Top Performer',
    description: 'Shortlisted in INNOVEX-26, the college-level internal hackathon for Smart India Hackathon 2026.',
    image: '/certificates/sih-innovex-26.webp',
    details: [
      { label: 'Team', value: 'Sanctum (Member)' },
      { label: 'Problem Statement', value: 'SIH26117 · Software' },
      { label: 'Roll No', value: 'A24126510263' },
      { label: 'Date', value: '07 September 2026' },
    ],
  },
  {
    id: 'ibm-ice-internship',
    title: 'AI & Machine Learning Internship',
    issuer: 'IBM ICE & Q2D (PEARL Program)',
    date: 'May–Jul 2026',
    category: 'Internship',
    badge: 'Internship',
    description: 'Completed the UG Level 1 internship in Artificial Intelligence & Machine Learning through the PEARL Program.',
    image: '/certificates/ibm-ice-internship.webp',
    details: [
      { label: 'Program', value: 'PEARL Program · UG Level 1' },
      { label: 'Duration', value: '20 May – 20 July 2026' },
      { label: 'Application No', value: 'IBMP3602' },
      { label: 'Issued On', value: '10 September 2026' },
    ],
  },
  {
    id: 'hmi-industrial-training',
    title: 'Industrial Training — Cloud Deduplication',
    issuer: 'HMI Engineering Services',
    date: 'Nov 2024–May 2025',
    category: 'Training',
    badge: '6 Months',
    description: 'Six-month industrial training on "Secure Deduplication of Encrypted Data in Cloud" at HMI Engineering Services.',
    image: '/certificates/hmi-industrial-training.webp',
    isPortrait: true,
    details: [
      { label: 'Duration', value: '18 Nov 2024 – 17 May 2025' },
      { label: 'Topic', value: 'Secure Deduplication of Encrypted Data in Cloud' },
      { label: 'Location', value: 'Visakhapatnam' },
      { label: 'Regd. No.', value: '22173-CM-041' },
    ],
  },
  {
    id: 'ibm-prompt-engineering',
    title: 'The Art of Prompt Engineering',
    issuer: 'IBM Skills Network · Cognitive Class',
    date: 'Oct 2025',
    category: 'Certification',
    badge: 'Verified',
    description: 'Completed The Art of Prompt Engineering (GPXX0TGVEN), provided by IBM Developer Skills Network.',
    image: '/certificates/ibm-prompt-engineering.webp',
    pdfUrl: '/certificates/pdf/ibm-prompt-engineering.pdf',
    verifyUrl: 'https://courses.cognitiveclass.ai/certificates/3e7f095f4a304d769a5fbdb8e20a0c4c',
    details: [
      { label: 'Course Code', value: 'GPXX0TGVEN' },
      { label: 'Provider', value: 'IBM Developer Skills Network' },
      { label: 'Platform', value: 'cognitiveclass.ai' },
      { label: 'Date', value: 'October 6, 2025' },
    ],
  },
  {
    id: 'deloitte-cyber',
    title: 'Deloitte — Cyber Job Simulation',
    issuer: 'Deloitte (via Forage)',
    date: 'Sep 2025',
    category: 'Certification',
    badge: 'Simulation',
    description: 'Completed practical job simulation tasks in Cyber security issued by Deloitte through Forage.',
    image: '/certificates/deloitte-cyber.webp',
    pdfUrl: '/certificates/pdf/deloitte-cyber.pdf',
    details: [
      { label: 'Domain', value: 'Cyber security' },
      { label: 'Completed', value: 'September 21, 2025' },
      { label: 'Enrolment Code', value: 'LDkR3ueuDC4F6Y4oZ' },
    ],
  },
  {
    id: 'tata-genai-analytics',
    title: 'Tata — GenAI Data Analytics Simulation',
    issuer: 'Tata (via Forage)',
    date: 'Sep 2025',
    category: 'Certification',
    badge: 'Simulation',
    description: 'Completed practical tasks in exploratory data analysis, AI delinquency prediction, and data storytelling.',
    image: '/certificates/tata-genai-analytics.webp',
    pdfUrl: '/certificates/pdf/tata-genai-analytics.pdf',
    details: [
      { label: 'Completed', value: 'September 19, 2025' },
      { label: 'Enrolment Code', value: 'XYMc6kHnbwCwHw2ra' },
      { label: 'Focus', value: 'EDA, Risk Profiling & AI Analytics' },
    ],
  },
  {
    id: 'code-roulette',
    title: 'Code Roulette — Coding Event',
    issuer: 'Analytics Club, ANITS',
    date: 'Mar 2026',
    category: 'Competition',
    badge: 'Participation',
    description: 'Participated in Code Roulette, focused on debugging, coding challenges, and analytical problem-solving.',
    image: '/certificates/code-roulette.webp',
    details: [
      { label: 'Focus', value: 'Debugging, Coding & Problem-Solving' },
      { label: 'Organizer', value: 'Analytics Club, ANITS' },
      { label: 'Date', value: '16 March 2026' },
    ],
  },
  {
    id: 'merit-3rd-year',
    title: 'Academic Merit — First Place (3rd Year)',
    issuer: 'Government Polytechnic, Anakapalli',
    date: 'Aug 2024',
    category: 'Merit',
    badge: 'First Place',
    description: 'First Place in Academics during 3rd Year Diploma in Computer Engineering.',
    image: '/certificates/merit-3rd-year.webp',
    details: [
      { label: 'Standing', value: 'First Place (3rd Year)' },
      { label: 'Occasion', value: '78th Independence Day (15-08-2024)' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'merit-2nd-year-annual',
    title: 'Academic Excellence — First Place (2nd Year)',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '2024',
    category: 'Merit',
    badge: 'First Place',
    description: 'First Place in Academic Excellence during 2nd Year (3rd Semester) at the 16th Annual Day.',
    image: '/certificates/merit-2nd-year-annual.webp',
    details: [
      { label: 'Standing', value: 'First Place (2nd Year, 3rd Semester)' },
      { label: 'Occasion', value: '16th Annual Day Celebrations' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'merit-1st-year-indep',
    title: 'Academic Merit — First Place (1st Year)',
    issuer: 'Government Polytechnic, Anakapalli',
    date: 'Aug 2023',
    category: 'Merit',
    badge: 'First Place',
    description: 'First Place in 1st Year Diploma in Computer Engineering on Independence Day.',
    image: '/certificates/merit-1st-year-indep.webp',
    details: [
      { label: 'Standing', value: 'First Place (1st Year)' },
      { label: 'Occasion', value: 'Independence Day (15-08-2023)' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'cultural-pyramids-2023',
    title: 'Cultural Competition — Republic Day 2023',
    issuer: 'Government Polytechnic, Anakapalli',
    date: 'Jan 2023',
    category: 'Other',
    badge: 'Participation',
    description: 'Participated in the Cultural (Pyramids) Competition during Republic Day 2023.',
    image: '/certificates/cultural-pyramids-2023.webp',
    details: [
      { label: 'Activity', value: 'Cultural (Pyramids) Competition' },
      { label: 'Date', value: '26 January 2023' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'fire-safety-2023',
    title: 'Fire & Safety Training Certificate',
    issuer: 'Kings Institute of Fire & Safety Engineers',
    date: 'Jul 2023',
    category: 'Other',
    badge: 'Training',
    description: 'Completed Fire & Safety training conducted at Government Polytechnic, Anakapalli.',
    image: '/certificates/fire-safety-2023.webp',
    details: [
      { label: 'Conductor', value: 'Kings Institute of Fire & Safety Engineers' },
      { label: 'Venue', value: 'Government Polytechnic, Anakapalli' },
      { label: 'Date', value: '26 July 2023' },
    ],
  },
];
