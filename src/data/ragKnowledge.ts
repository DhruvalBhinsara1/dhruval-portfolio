export interface KnowledgeChunk {
  id: string;
  category: "bio" | "sariv" | "civicos" | "ml_projects" | "mobile_projects" | "analytics" | "experience" | "skills" | "education" | "contact" | "hobbies";
  title: string;
  tags: string[];
  summary: string;
  content: string;
  links?: { label: string; url: string; external?: boolean }[];
}

export const ragKnowledgeBase: KnowledgeChunk[] = [
  // ── SARIV & CIVICOS CORE DOSSIER ──
  {
    id: "sariv-overview",
    category: "sariv",
    title: "SARIV — Enterprise Platform & Autonomous Urban AI",
    tags: ["sariv", "company", "vision", "civicos", "urban ai", "govtech", "platform", "founder"],
    summary: "SARIV is Dhruval Bhinsara's flagship enterprise technology venture, dedicated to building autonomous municipal operating systems, intelligent urban infrastructure, and high-impact AI agent platforms.",
    content: `SARIV is the technology venture and innovation lab founded by Dhruval Bhinsara. 

### Mission & Vision
SARIV focuses on transforming traditional municipal and governmental operations into intelligent, autonomous, and transparent digital infrastructure. SARIV designs systems where modern AI agents, spatial GIS computation, and cryptography converge to solve large-scale real-world public governance challenges.

### Flagship Platforms
1. **CivicOS**: The next-generation Municipal Operating System that powers city governments to receive, verify, route, and resolve citizen issues with sub-second GIS precision and multimodal AI triage.
2. **Autonomous Urban Agent Networks**: Multi-agent orchestration systems for cross-departmental coordination, automated SLA escalation, and predictive infrastructure maintenance.
3. **Privacy-Preserving Resident Tech**: Zero-knowledge resident verification frameworks compliant with India's DPDP Act 2023 and the Aadhaar Act 2016.

### Contact & Official Channels
- **Official Enterprise Email**: officialsariv@gmail.com
- **Core Technology Lead**: Dhruval Bhinsara
- **GitHub**: https://github.com/DhruvalBhinsara1
- **Focus Areas**: GovTech, Autonomous AI Agents, PostGIS Spatial Computing, Real-Time Mobile Systems.`,
    links: [
      { label: "SARIV Section", url: "#sariv", external: false },
      { label: "CivicOS Repository", url: "https://github.com/DhruvalBhinsara1/CivicOS", external: true },
      { label: "Email SARIV", url: "mailto:officialsariv@gmail.com", external: true }
    ]
  },
  {
    id: "civicos-architecture",
    category: "civicos",
    title: "CivicOS by SARIV — Municipal AI Operating System",
    tags: ["civicos", "sariv", "architecture", "fastapi", "nextjs", "postgis", "gemini", "aadhaar", "expo"],
    summary: "CivicOS is a comprehensive urban governance operating system built with FastAPI, Next.js 15, PostGIS, Gemini 2.5, Redis, and React Native Expo.",
    content: `**CivicOS** is the flagship municipal operations platform developed under SARIV.

### Core Architectural Capabilities
1. **Multimodal AI Triage Engine**:
   - Powered by Google Gemini 2.5 Flash with structured Pydantic schemas.
   - Automatically detects issue category (Potholes, Sanitation, Streetlight Outages, Water Leakage, Encroachments), urgency severity (LOW, MEDIUM, HIGH, CRITICAL), and synthetic/fake image fraud detection with perceptual hashing (pHash).
   - Generates bilingual Gujarati/Hindi/English administrative titles and operational summaries in under 800ms.

2. **Spatial GIS & Cross-Boundary Routing**:
   - Built on PostgreSQL with PostGIS and GeoAlchemy2.
   - Computes spatial relationships (ST_Contains, ST_Distance, ST_Intersects) to instantly map reports to ward boundaries, road segments, and operational department owners (VMC/SMC municipal corporations).
   - Handles multi-department collaborations and jurisdictional boundary conflicts.

3. **UIDAI & DPDP Act 2023 Aadhaar Verification**:
   - Zero-Knowledge resident trust verification using Verhoeff D5 mathematical dihedral checksums and salted HMAC-SHA256 identity hashing.
   - Never stores plaintext Aadhaar numbers; awards elevated trust weight to verified resident reports to prevent spam.

4. **Closed-Loop Citizen Verification & SLA Escalation**:
   - Automatic 3-tier SLA escalation (Ward Junior Engineer -> Zonal Executive Engineer -> Municipal Commissioner).
   - Citizen resolution confirmation with CSAT ratings and photo evidence before ticket closure.

5. **Technology Stack**:
   - **Backend**: Python 3.13, FastAPI, SQLAlchemy 2.0 (AsyncIO), asyncpg, Redis token-bucket rate limiting.
   - **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Leaflet/MapLibre GIS, Framer Motion.
   - **Mobile**: React Native, Expo SDK, Offline-First SQLite queue, Background sync.`,
    links: [
      { label: "CivicOS Project", url: "#projects", external: false },
      { label: "GitHub Codebase", url: "https://github.com/DhruvalBhinsara1/CivicOS", external: true }
    ]
  },

  // ── BIO & BACKGROUND ──
  {
    id: "bio-overview",
    category: "bio",
    title: "Dhruval Bhinsara — Profile & Background",
    tags: ["dhruval", "bio", "about", "location", "surat", "gujarat", "developer", "engineer"],
    summary: "Dhruval Bhinsara is an iOS, ML & AI Developer and Founder of SARIV, based in Surat, Gujarat, India, pursuing a B.Tech in CSE at Parul University.",
    content: `Dhruval Bhinsara is an **iOS, Machine Learning, and AI Developer** based in **Surat, Gujarat, India**.

He is currently pursuing a **B.Tech in Computer Science and Engineering** at **Parul University** (2024–2028, CGPA 7.82).

Dhruval's engineering journey started with data analytics — using SQL, Python, Excel, Power BI, and Tableau to extract patterns from complex datasets. That deep analytical intuition evolved into training deep learning neural networks (PyTorch), building AI products (FasalVaidya, CivicOS), and engineering native iOS applications with SwiftUI (Covert Defenses).

As the founder and chief architect of **SARIV**, Dhruval is pioneering autonomous urban systems, agentic workflows, and privacy-preserving public infrastructure.`,
    links: [
      { label: "About Section", url: "#about", external: false },
      { label: "Resume Section", url: "#resume", external: false }
    ]
  },

  // ── ML & DEEP LEARNING WORK ──
  {
    id: "ml-ev-charging",
    category: "ml_projects",
    title: "Predicting EV Charging Loads with PyTorch",
    tags: ["pytorch", "deep learning", "neural network", "ev", "charging", "pandas", "scikit-learn", "norway"],
    summary: "Deep learning regression model built with PyTorch trained on 6,833 Norwegian EV charging sessions, engineering 26 features to cut test error by 5.5%.",
    content: `### Predicting EV Charging Loads (PyTorch Deep Learning)
- **Domain**: Deep Learning & Time-Series Regression
- **Dataset**: 6,833 real-world charging sessions from Norway merged with hourly traffic flow datasets.
- **Feature Engineering**: Engineered 26 temporal, spatial, and electrical features (peak hour flags, rolling load averages, temperature approximations, session duration profiles).
- **Model Architecture**: PyTorch feedforward neural network with Dropout, Batch Normalization, and AdamW optimization.
- **Results**: Achieved a 5.5% reduction in test Mean Squared Error (MSE) compared to strong Linear Regression and Random Forest baselines.
- **GitHub**: https://github.com/DhruvalBhinsara1/ev-charging-load-prediction`,
    links: [
      { label: "View EV Prediction Repo", url: "https://github.com/DhruvalBhinsara1/ev-charging-load-prediction", external: true }
    ]
  },
  {
    id: "ml-fasalvaidya",
    category: "ml_projects",
    title: "FasalVaidya — AI Crop Health & Disease Diagnostics",
    tags: ["fasalvaidya", "ai", "crop", "agriculture", "react native", "flask", "computer vision", "npk"],
    summary: "AI-powered agricultural diagnosis product detecting NPK nutrient deficiencies across 9 crops and 43 disease classes using leaf images.",
    content: `### FasalVaidya (AI Agricultural Diagnostic Tool)
- **Domain**: AI Computer Vision in Agriculture
- **Problem**: Farmers face severe crop yield loss due to delayed diagnosis of Nitrogen (N), Phosphorus (P), and Potassium (K) deficiencies and leaf diseases.
- **Solution**: Mobile scanner where farmers snap a leaf photo to receive instant diagnostic results, confidence scores, and specific organic/chemical treatment advice in regional languages.
- **Scope**: 9 major crop types, 43 deficiency/pathogen classes.
- **Stack**: React Native (Expo), Python Flask inference server, OpenCV image processing, CNN transfer learning.
- **GitHub**: https://github.com/DhruvalBhinsara1/FasalVaidya`,
    links: [
      { label: "View FasalVaidya Repo", url: "https://github.com/DhruvalBhinsara1/FasalVaidya", external: true }
    ]
  },
  {
    id: "ml-journey",
    category: "ml_projects",
    title: "Machine Learning Journey — Study Repository",
    tags: ["machine learning", "scikit-learn", "jupyter", "algorithms", "classification", "clustering"],
    summary: "Comprehensive open-source machine learning repository covering data preprocessing, regression, classification, clustering, PCA, and model evaluation.",
    content: `### Machine Learning Journey
- A structured repository covering fundamental through advanced ML algorithms:
  - Supervised Learning: Linear/Logistic Regression, Decision Trees, Random Forests, Gradient Boosting (XGBoost, LightGBM), SVMs.
  - Unsupervised Learning: K-Means, DBSCAN, Principal Component Analysis (PCA), Hierarchical Clustering.
  - Model Evaluation & Tuning: K-Fold Cross Validation, GridSearch, ROC-AUC curves, Confusion Matrices, Precision-Recall trade-offs.
  - Pipeline Design: ColumnTransformers, custom Imputers, Scikit-learn Pipelines, and Joblib model serialization.
- **GitHub**: https://github.com/DhruvalBhinsara1/machine-learning-journey`,
    links: [
      { label: "View ML Journey Repo", url: "https://github.com/DhruvalBhinsara1/machine-learning-journey", external: true }
    ]
  },

  // ── MOBILE & FULL-STACK PROJECTS ──
  {
    id: "mobile-covert",
    category: "experience",
    title: "Freelance iOS Developer — Covert Defenses",
    tags: ["ios", "swift", "swiftui", "xcode", "covert defenses", "freelance", "contract"],
    summary: "Freelance iOS Developer at Covert Defenses (May 2026–Present), building secure iOS features using SwiftUI, Combine, and Xcode under NDA.",
    content: `### Covert Defenses (USA · Remote)
- **Role**: Freelance iOS Developer (Contract · Part-Time)
- **Period**: May 2026 – Present
- **Responsibilities**:
  - Developing and optimizing native iOS application modules using **SwiftUI**, **Swift**, and **Xcode**.
  - Implementing reactive state management, custom view modifiers, and responsive animations.
  - Building secure client-side data persistence and adhering to enterprise NDA security standards.
  - Maintaining collaborative Git workflows, code reviews, and test builds on TestFlight.`,
    links: [
      { label: "Experience Section", url: "#experience", external: false }
    ]
  },
  {
    id: "mobile-traveloop",
    category: "mobile_projects",
    title: "Traveloop — Collaborative Travel & Itinerary Platform",
    tags: ["traveloop", "react native", "typescript", "express", "postgres", "mobile app"],
    summary: "Mobile-first travel management platform with multi-city trip planning, collaborative group budgeting, interactive itineraries, and PostgreSQL storage.",
    content: `### Traveloop
- **Domain**: Mobile Full-Stack Application
- **Features**:
  - Multi-city itinerary creation with day-by-day activity timelines.
  - Group expense splitting and collaborative budget tracking with currency conversions.
  - Public trip sharing links and friend group discovery.
- **Stack**: React Native (TypeScript), Express.js REST API, PostgreSQL database, JWT authentication.
- **GitHub**: https://github.com/DhruvalBhinsara1/traveloop`,
    links: [
      { label: "View Traveloop Repo", url: "https://github.com/DhruvalBhinsara1/traveloop", external: true }
    ]
  },
  {
    id: "web-nexabrew",
    category: "mobile_projects",
    title: "NexaBrew — Hackathon Full-Stack Web Platform",
    tags: ["nexabrew", "react", "typescript", "hackathon", "full stack", "tailwind"],
    summary: "Full-stack web application designed, built, and shipped during a fast-paced hackathon using React, TypeScript, and modern API integrations.",
    content: `### NexaBrew
- **Domain**: Hackathon Full-Stack Web Application
- **Features**: Rapid interactive catalog browsing, real-time cart state management, third-party API orchestration, responsive mobile-first UI with smooth micro-animations.
- **Stack**: React, TypeScript, Tailwind CSS, REST APIs.
- **GitHub**: https://github.com/DhruvalBhinsara1/nexabrew`,
    links: [
      { label: "View NexaBrew Repo", url: "https://github.com/DhruvalBhinsara1/nexabrew", external: true }
    ]
  },

  // ── DATA ANALYTICS FOUNDATION ──
  {
    id: "analytics-foundation",
    category: "analytics",
    title: "Data Analytics & Business Intelligence Portfolio",
    tags: ["sql", "python", "power bi", "tableau", "excel", "pandas", "dax", "funnel analysis"],
    summary: "Strong foundational analytics portfolio including E-commerce Funnel Analysis, Influencer Marketing EDA, Power BI DAX models, and Tableau dashboards.",
    content: `### Foundational Analytics & BI Projects
1. **E-commerce Funnel Analysis**:
   - Comprehensive customer journey exploration using SQL & Python.
   - Identified cart abandonment drop-offs, product category affinities, and conversion rate optimizations.
   - GitHub: https://github.com/DhruvalBhinsara1/E-commerce-Funnel-Analysis

2. **Influencer & Platform Marketing EDA**:
   - Statistical analysis of campaign engagement, influencer ROI, audience demographics, and outlier revenue trends using Pandas and Seaborn.
   - GitHub: https://github.com/DhruvalBhinsara1/Influencer-and-Platform-Data-Analysis

3. **Power BI & Tableau Dashboards**:
   - Advanced star-schema data modeling, custom DAX metrics (YoY growth, moving averages), interactive drill-throughs, and visual KPI storytelling.

4. **SQL Data Querying**:
   - Advanced analytical queries utilizing CTEs, Window Functions (ROW_NUMBER, DENSE_RANK, LEAD/LAG), recursive joins, and query plan optimization.`,
    links: [
      { label: "Projects Section", url: "#projects", external: false },
      { label: "Analytics Repo", url: "https://github.com/DhruvalBhinsara1/PortfolioProjects", external: true }
    ]
  },

  // ── SKILLS & TOOLS ──
  {
    id: "skills-stack",
    category: "skills",
    title: "Technical Skills & Technology Stack",
    tags: ["skills", "tech stack", "languages", "frameworks", "tools", "python", "swift", "react", "pytorch"],
    summary: "Comprehensive technology stack covering ML/AI, Mobile/iOS, Backend/Cloud, Data Analytics, and Development Tooling.",
    content: `### Comprehensive Technology Stack

- **Machine Learning & AI**: PyTorch, Scikit-learn, Neural Networks, Large Language Models (LLMs), OpenAI API, Google Gemini API, RAG Architecture, Feature Engineering, OpenCV, Pandas, NumPy.
- **Mobile & iOS**: Swift, SwiftUI, Xcode, Combine, React Native, Expo SDK, Native iOS APIs, TestFlight.
- **Backend & Cloud**: Python (FastAPI, Flask), Node.js (Express), PostgreSQL, PostGIS (GeoAlchemy2), Supabase, Redis, RESTful API Design, Docker, Linux.
- **Frontend & Web**: React 19, Next.js 15, TypeScript, JavaScript (ES6+), Tailwind CSS, Framer Motion, Three.js / React Three Fiber, HTML5/CSS3.
- **Data & BI**: SQL (PostgreSQL, MySQL), Power BI (DAX), Tableau, Excel (Advanced Modeling, Pivot Tables), Exploratory Data Analysis (EDA).
- **Tools & Workflow**: Git, GitHub, VS Code, Jupyter Notebooks, Postman, Vercel, Node/npm.`,
    links: [
      { label: "Skills Section", url: "#skills", external: false }
    ]
  },

  // ── EDUCATION & CERTIFICATIONS ──
  {
    id: "education-certifications",
    category: "education",
    title: "Education & Professional Certifications",
    tags: ["education", "parul university", "degree", "btech", "certifications", "ibm", "oracle", "codecademy"],
    summary: "B.Tech in CSE at Parul University (2024–2028, CGPA 7.82) with professional certifications in PyTorch, LLMs, OpenAI API, IBM Data Science, and Oracle Java.",
    content: `### Education
- **Parul University** (Vadodara, Gujarat)
  - Degree: B.Tech in Computer Science and Engineering (2024 – 2028)
  - Current CGPA: 7.82
  - Key Coursework: Data Structures & Algorithms, DBMS, OOP, Machine Learning Fundamentals, Computer Networks, Operating Systems.

### Professional Certifications
- **Intro to PyTorch and Neural Networks** — Codecademy (Jun 2026)
- **Intro to OpenAI API** — Codecademy (Jun 2026)
- **Intro to Large Language Models (LLMs)** — Codecademy (Jun 2026)
- **Python for Data Science** — IBM (Dec 2025)
- **Statistics 101** — IBM (Mar 2026)
- **Java Foundations Certified Junior Associate** — Oracle (Dec 2025)
- **JavaScript Fundamentals** — Professional Certification (Apr 2025)`,
    links: [
      { label: "Resume Section", url: "#resume", external: false }
    ]
  },

  // ── CONTACT & CONNECT ──
  {
    id: "contact-details",
    category: "contact",
    title: "Contact Information & Inquiries",
    tags: ["contact", "email", "github", "linkedin", "hire", "collaborate", "sariv email"],
    summary: "Get in touch with Dhruval for mobile/ML development, enterprise inquiries, SARIV collaboration, or technical consultation.",
    content: `### How to Reach Dhruval & SARIV

- **Personal / Developer Email**: dhruvalbhinsara460@gmail.com
- **SARIV Enterprise Inquiries**: officialsariv@gmail.com
- **GitHub Profile**: https://github.com/DhruvalBhinsara1
- **LinkedIn Profile**: https://www.linkedin.com/in/dhruvalbhinsara
- **Location**: Surat, Gujarat, India (Open to Remote Worldwide)
- **Availability**: Open for high-impact AI/ML engineering, iOS development roles, SARIV enterprise collaborations, and innovative open-source projects.`,
    links: [
      { label: "Contact Form", url: "#contact", external: false },
      { label: "Email Dhruval", url: "mailto:dhruvalbhinsara460@gmail.com", external: true },
      { label: "Email SARIV", url: "mailto:officialsariv@gmail.com", external: true },
      { label: "GitHub", url: "https://github.com/DhruvalBhinsara1", external: true },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dhruvalbhinsara", external: true }
    ]
  },

  // ── HOBBIES & PASSIONS ──
  {
    id: "hobbies-passions",
    category: "hobbies",
    title: "Interests & Passions Outside of Code",
    tags: ["hobbies", "interests", "formula 1", "music", "indie rock", "filmmaking", "reading"],
    summary: "When away from the keyboard, Dhruval is an avid Formula 1 fan, indie rock music enthusiast, filmmaker, and curious reader.",
    content: `### Outside the Code Editor
- **Formula 1**: Passionate motorsport enthusiast, following telemetry, race strategy, aerodynamic engineering, and Grand Prix weekends.
- **Indie Rock & Music**: Curates eclectic playlists (e.g. *Indie Mix* and *Male Baddie* on Apple Music), exploring post-punk, dream pop, and classic indie sounds.
- **Filmmaking & Visual Storytelling**: Exploring cinematography, framing, color grading, and narrative structure.
- **Reading**: Science fiction, technical architecture papers, systems philosophy, and founder biographies.`,
    links: [
      { label: "Apple Music Playlists", url: "#playlists", external: false }
    ]
  }
];
