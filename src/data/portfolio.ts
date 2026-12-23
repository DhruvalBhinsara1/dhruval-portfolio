export type SectionId =
  | "home"
  | "about"
  | "sariv"
  | "playlists"
  | "experience"
  | "projects"
  | "skills"
  | "resume"
  | "contact";

export interface GuidePrompt {
  label: string;
  query: string;
  intent: "sariv" | "civicos" | "ml" | "mobile" | "featured" | "skills" | "hobbies" | "resume";
}

export interface GuideAction {
  label: string;
  kind: "section" | "external";
  target: SectionId | string;
}

export interface PortfolioProject {
  title: string;
  category: string;
  description: string;
  tags: string[];
  url: string;
  priority: "featured" | "foundation";
  domain: "ml" | "mobile" | "analytics" | "learning";
}

export interface SkillGroup {
  title: string;
  icon: "analytics" | "ml" | "mobile" | "backend" | "tools";
  summary: string;
  skills: string[];
  domain: "analytics" | "ml" | "mobile" | "backend" | "tools";
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  employment: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  location: string;
  period: string;
  detail: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface GuideResponse {
  title: string;
  body: string;
  actions: GuideAction[];
  detailItems?: string[];
  matchedProjects?: PortfolioProject[];
  matchedSkills?: SkillGroup[];
}

export const guidePrompts: GuidePrompt[] = [
  { label: "ML & PyTorch", query: "Show Dhruval's PyTorch and machine learning projects", intent: "ml" },
  { label: "Experience", query: "Tell me about ShivAIverse and Core Defenses", intent: "featured" },
  { label: "CivicOS", query: "Tell me about CivicOS architecture", intent: "civicos" },
  { label: "iOS & Mobile", query: "iOS and mobile apps", intent: "mobile" },
  { label: "Skills & Stack", query: "skills", intent: "skills" },
  { label: "Open Resume", query: "Open resume", intent: "resume" },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "FileKahan",
    category: "Student tool · Live",
    description:
      "Shows where a stuck National Scholarship Portal application is: who has the file, how many days are left and what letter to send. It also explains officer remarks with AI, checks documents in the browser, and runs as an MCP server.",
    tags: ["Cloudflare Workers", "MCP", "Workers AI", "JavaScript"],
    url: "https://filekahan.ai-mcp-server.workers.dev/",
    priority: "featured",
    domain: "ml",
  },
  {
    title: "CivicOS",
    category: "Civic tech",
    description:
      "An AI platform for routing civic complaints, built for municipal operations. A resident reports a problem with a photo, Gemini classifies it and routes it to the right department, PostGIS finds the ward, and a hashed Aadhaar check blocks duplicate accounts without storing the number.",
    tags: ["FastAPI", "Next.js 15", "PostGIS", "Gemini 2.5", "React Native", "DPDP 2023"],
    url: "https://github.com/DhruvalBhinsara1/CivicOS",
    priority: "featured",
    domain: "ml",
  },
  {
    title: "Predicting Hotel Booking Cancellations",
    category: "Deep learning",
    description:
      "A PyTorch classifier for resort-hotel cancellations, trained on 40,060 bookings with 65 engineered features and leakage-free evaluation. Test accuracy is 83.9% against a 72.2% baseline (72% precision, 68% recall).",
    tags: ["PyTorch", "Scikit-learn", "Pandas", "Feature Engineering"],
    url: "https://github.com/DhruvalBhinsara1/predicting-hotel-booking-cancellations",
    priority: "featured",
    domain: "ml",
  },
  {
    title: "Predicting EV Charging Loads",
    category: "Deep learning",
    description:
      "A PyTorch regression network that predicts home EV charging load (kWh) from 6,833 Norwegian sessions plus traffic data. Test MSE is 110.41 against 131.42 for linear regression, about 16% lower.",
    tags: ["PyTorch", "Neural Networks", "Pandas", "Scikit-learn"],
    url: "https://github.com/DhruvalBhinsara1/Predicting-Electric-Vehicle-Charging-Loads",
    priority: "featured",
    domain: "ml",
  },
  {
    title: "FasalVaidya",
    category: "AI product",
    description:
      "Crop health diagnosis on a phone. MobileNetV2 on TensorFlow Lite with a Flask backend, covering 9 crops and 43 deficiency classes. Accuracy is 72.5% overall and 89.7% top-3, with inference under 500 ms.",
    tags: ["TensorFlow Lite", "React Native", "Flask", "MobileNetV2"],
    url: "https://github.com/DhruvalBhinsara1/FasalVaidya",
    priority: "featured",
    domain: "ml",
  },
  {
    title: "NexaBrew",
    category: "Full-stack · Hackathon",
    description:
      "A cafe point-of-sale built at a hackathon: live orders, a kitchen display and sales reporting.",
    tags: ["React", "TypeScript", "Full Stack", "REST APIs"],
    url: "https://github.com/DhruvalBhinsara1/NexaBrew",
    priority: "featured",
    domain: "mobile",
  },
  {
    title: "Traveloop",
    category: "Mobile app",
    description:
      "A trip planner for groups: multi-city itineraries, shared plans and split costs. A React Native app on an Express and Postgres backend.",
    tags: ["React Native", "TypeScript", "Express", "Postgres"],
    url: "https://github.com/DhruvalBhinsara1/traveloop",
    priority: "featured",
    domain: "mobile",
  },
  {
    title: "Machine Learning Journey",
    category: "Learning system",
    description:
      "My ML study notes, written as code: preprocessing, regression, classification, clustering, PCA and pipelines.",
    tags: ["Python", "Scikit-learn", "Jupyter", "ML"],
    url: "https://github.com/DhruvalBhinsara1/machine-learning-journey",
    priority: "foundation",
    domain: "learning",
  },
  {
    title: "E-commerce Funnel Analysis",
    category: "Analytics case study",
    description:
      "40.7M+ views, 926K+ carts and 742K+ purchases analyzed with SQL Server and Python. 2.3% of views became carts and 80.2% of carts became purchases.",
    tags: ["Python", "SQL", "Pandas", "Seaborn"],
    url: "https://github.com/DhruvalBhinsara1/E-commerce-Funnel-Analysis",
    priority: "foundation",
    domain: "analytics",
  },
  {
    title: "Influencer & Platform Data Analysis",
    category: "Analytics case study",
    description:
      "Exploratory analysis of influencer marketing data: engagement rates, revenue patterns, outliers and budget takeaways.",
    tags: ["Python", "Pandas", "Seaborn", "EDA"],
    url: "https://github.com/DhruvalBhinsara1/Influencer-and-Platform-Data-Analysis",
    priority: "foundation",
    domain: "analytics",
  },
  {
    title: "Power BI Dashboards",
    category: "Dashboard work",
    description:
      "Business dashboards with data modeling and DAX measures.",
    tags: ["Power BI", "DAX", "Reporting"],
    url: "https://github.com/DhruvalBhinsara1/PortfolioProjects/tree/main/Power%20BI%20Project",
    priority: "foundation",
    domain: "analytics",
  },
  {
    title: "SQL Data Analysis",
    category: "Data querying",
    description:
      "Joins, CTEs, window functions and reporting queries.",
    tags: ["SQL", "CTEs", "Window Functions"],
    url: "https://github.com/DhruvalBhinsara1/PortfolioProjects/tree/main/SQL%20Projects",
    priority: "foundation",
    domain: "analytics",
  },
  {
    title: "Python Automation",
    category: "Python practice",
    description:
      "Scripts for data cleaning, web scraping and repetitive data tasks.",
    tags: ["Python", "Automation", "Scraping"],
    url: "https://github.com/DhruvalBhinsara1/PortfolioProjects/tree/main/Python%20Project",
    priority: "foundation",
    domain: "analytics",
  },
  {
    title: "Excel Analytics",
    category: "Spreadsheet analysis",
    description:
      "Pivot tables, lookup formulas and business reporting.",
    tags: ["Excel", "Pivot Tables", "Reporting"],
    url: "https://github.com/DhruvalBhinsara1/PortfolioProjects/tree/main/EXCEL%20Project",
    priority: "foundation",
    domain: "analytics",
  },
  {
    title: "Tableau Visualizations",
    category: "Dashboard work",
    description:
      "Dashboards for exploring data with charts.",
    tags: ["Tableau", "Dashboards", "Visualization"],
    url: "https://github.com/DhruvalBhinsara1/PortfolioProjects/tree/main/Tableau%20Project",
    priority: "foundation",
    domain: "analytics",
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    role: "AI/ML Engineer Intern",
    company: "ShivAIverse",
    location: "Surat, Gujarat",
    employment: "Internship · Hybrid",
    period: "Jul 2026 – Sep 2026",
    points: [
      "Built and debugged production AI features for SnapStranger: prompt workflows and OpenAI API integrations.",
      "Built retrieval (RAG) pipelines with OpenAI Embeddings, Pinecone and LangChain.",
    ],
  },
  {
    role: "Contract Software Engineer / iOS Developer",
    company: "Core Defenses",
    location: "USA · Remote",
    employment: "Contract · Part-Time",
    period: "May 2026 – Present",
    points: [
      "Building iOS features in SwiftUI for a production app under NDA.",
      "Designed, built and deployed the company's production website, working directly with stakeholders.",
    ],
  },
  {
    role: "Product Engineer",
    company: "SARIV (Independent Projects)",
    location: "India · Remote",
    employment: "Independent",
    period: "2025 – Present",
    points: [
      "Built FreeFlow (a native macOS screen recorder), CivicOS (an AI and PostGIS platform for municipal complaints) and NexaBrew.",
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    school: "Parul University",
    degree: "B.Tech in Computer Science and Engineering",
    location: "Vadodara, Gujarat",
    period: "2024 – 2028",
    detail:
      "CGPA 7.52. Coursework: Probability, Statistics & Numerical Methods, Python Programming, Operating Systems, Computer Networks, Data Structures & Algorithms.",
  },
];

export const certifications: Certification[] = [
  { title: "Intro to PyTorch and Neural Networks", issuer: "Codecademy", date: "Jun 2026" },
  { title: "Intro to OpenAI API", issuer: "Codecademy", date: "Jun 2026" },
  { title: "Intro to Large Language Models (LLMs)", issuer: "Codecademy", date: "Jun 2026" },
  { title: "Python for Data Science", issuer: "IBM", date: "Dec 2025" },
  { title: "Statistics 101", issuer: "IBM", date: "Mar 2026" },
  { title: "Java Foundations Certified Junior Associate", issuer: "Oracle", date: "Dec 2025" },
  { title: "JavaScript Fundamentals", issuer: "Certification", date: "Apr 2025" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "ML & AI Systems",
    icon: "ml",
    summary: "PyTorch models, Gemini/OpenAI APIs, and the RAG system powering this site.",
    skills: ["PyTorch", "Scikit-learn", "Neural Networks", "Google Gemini API", "LLMs", "RAG Systems", "Feature Engineering", "OpenAI API"],
    domain: "ml",
  },
  {
    title: "Mobile & iOS Engineering",
    icon: "mobile",
    summary: "Native iOS with SwiftUI, cross-platform with React Native and Expo.",
    skills: ["Swift", "SwiftUI", "Xcode", "Combine", "React Native", "Expo SDK", "iOS Architecture"],
    domain: "mobile",
  },
  {
    title: "Backend, Cloud & Spatial GIS",
    icon: "backend",
    summary: "FastAPI backends, Postgres/PostGIS databases, and the APIs that connect everything.",
    skills: ["FastAPI", "Python", "PostgreSQL", "PostGIS / GeoAlchemy", "Next.js 15", "Express", "Supabase", "Redis", "Docker"],
    domain: "backend",
  },
  {
    title: "Analytics & Data Modeling",
    icon: "analytics",
    summary: "SQL, Python, dashboards — finding patterns in data and reporting on them.",
    skills: ["SQL", "Pandas", "NumPy", "Power BI (DAX)", "Tableau", "Excel", "Data Analysis", "EDA"],
    domain: "analytics",
  },
  {
    title: "Languages & Developer Tooling",
    icon: "tools",
    summary: "The languages and tools I use daily.",
    skills: ["Python", "Swift", "TypeScript", "JavaScript", "Java", "Git", "GitHub", "Jupyter", "VS Code"],
    domain: "tools",
  },
];

export const portfolioHobbies = ["Reading", "Filmmaking", "Formula 1", "Indie rock"];

export interface MusicPlaylist {
  /** Display name shown above the embed. */
  title: string;
  /** Public Apple Music playlist link (music.apple.com/...). */
  appleMusicUrl: string;
}

export const musicPlaylists: MusicPlaylist[] = [
  {
    title: "Indie Mix",
    appleMusicUrl: "https://music.apple.com/in/playlist/indie-mix/pl.u-AkAm8EeCx8l6ddd",
  },
  {
    title: "Male Baddie",
    appleMusicUrl: "https://music.apple.com/in/playlist/male-baddie/pl.u-ZmblVL1IVrpA666",
  },
];
