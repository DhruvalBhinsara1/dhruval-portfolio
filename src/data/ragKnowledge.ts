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
    title: "SARIV — Independent Projects",
    tags: ["sariv", "civicos", "rivacut", "freeflow", "citeslip", "vuelta", "projects"],
    summary: "Independent product engineering projects by Dhruval, including CiteSlip, Rivacut (macOS), Vuelta, and CivicOS (municipal AI platform).",
    content: `SARIV is Dhruval's independent product studio in Surat, shipping tools like CiteSlip (local-first RAG & voice assistant), Rivacut (native macOS screen recorder & smart editor), Vuelta (RBI failed-payment calculator with MCP), and CivicOS (municipal AI platform).`,
    links: [
      { label: "View Projects", url: "#projects", external: false },
      { label: "GitHub", url: "https://github.com/DhruvalBhinsara1", external: true }
    ]
  },
  {
    id: "civicos-architecture",
    category: "civicos",
    title: "CivicOS — Municipal AI Operations Platform",
    tags: ["civicos", "architecture", "fastapi", "nextjs", "postgis", "gemini", "aadhaar", "expo"],
    summary: "CivicOS is an urban governance operations system built with FastAPI, Next.js 15, PostGIS, Gemini 2.5, Redis, and React Native Expo.",
    content: `**CivicOS** is a municipal operations platform built with FastAPI, Next.js 15, PostGIS, and Gemini 2.5.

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

  {
    id: "freeflow-overview",
    category: "sariv",
    title: "Rivacut — Native macOS Screen Recorder & Smart Editor",
    tags: ["rivacut", "freeflow", "macos", "screen", "recording", "demo", "video", "app", "zoom", "mcp"],
    summary: "Rivacut (formerly FreeFlow) is a native macOS screen recorder and smart editor that cuts pauses, tracks typing, writes on-device Hindi/English subtitles, and exposes 66 MCP tools.",
    content: `### Rivacut
- **Type**: Native macOS Application
- **Purpose**: Records your Mac screen and outputs an already-edited product demo.
- **Key Features**:
  - **Smart Auto-Edit**: Trims idle pauses, zooms into clicks, and follows your typing caret in-frame.
  - **On-Device & Private**: Speech subtitles (including mixed Hindi/English) are transcribed locally on the Mac.
  - **AI / MCP Ready**: Exposes 66 tools so AI assistants can edit, zoom, and verify frames live.
  - **Three Exports**: Wide, square, and tall formats in one go.`,
    links: [
      { label: "See Rivacut", url: "https://sariv-web.vercel.app/products/rivacut", external: true },
      { label: "View Projects", url: "#projects", external: false }
    ]
  },

  // ── BIO & BACKGROUND ──
  {
    id: "bio-overview",
    category: "bio",
    title: "Dhruval Bhinsara — Profile & Background",
    tags: ["dhruval", "bio", "about", "location", "surat", "gujarat", "developer", "engineer"],
    summary: "Dhruval Bhinsara is an ML and iOS developer based in Surat, Gujarat, studying B.Tech CSE at Parul University (2024–2028).",
    content: `Dhruval Bhinsara is an **ML, AI, and iOS Developer** based in **Surat, Gujarat, India**.

He is currently pursuing a **B.Tech in Computer Science and Engineering** at **Parul University** (2024–2028, CGPA 7.52).

Dhruval's engineering journey started with data analytics — using SQL, Python, Excel, Power BI, and Tableau to find patterns in data. That evolved into training deep learning models (PyTorch, TensorFlow), shipping RAG pipelines (ShivAIverse), and engineering native iOS apps with SwiftUI (Core Defenses).`,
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
- **Model Architecture**: PyTorch feedforward neural network (26 -> 56 -> 26 -> 1, ReLU, MSE loss, Adam optimizer).
- **Results**: Reduced test Mean Squared Error (MSE) to 110.41 compared to 131.42 for a Scikit-learn Linear Regression baseline (~16% error reduction).
- **GitHub**: https://github.com/DhruvalBhinsara1/Predicting-Electric-Vehicle-Charging-Loads`,
    links: [
      { label: "View EV Prediction Repo", url: "https://github.com/DhruvalBhinsara1/Predicting-Electric-Vehicle-Charging-Loads", external: true }
    ]
  },
  {
    id: "ml-hotel-cancellations",
    category: "ml_projects",
    title: "Predicting Hotel Booking Cancellations (PyTorch)",
    tags: ["pytorch", "classification", "scikit-learn", "pandas", "feature engineering", "hotel", "ml"],
    summary: "PyTorch binary classifier trained on 40,060 resort-hotel bookings (65 engineered features) achieving 83.9% test accuracy.",
    content: `### Predicting Hotel Booking Cancellations
- **Dataset**: 40,060 real resort-hotel bookings (31 raw columns -> 65 engineered numeric features, 80/20 split).
- **Leakage Prevention**: Dropped target-leaking \`reservation_status\` column for honest evaluation.
- **Model & Results**: PyTorch binary classifier (65 -> 36 -> 18 -> 1, ReLU/Sigmoid) achieving **83.9% test accuracy** (vs. 72.2% majority baseline), **72% precision**, and **68% recall**.
- **GitHub**: https://github.com/DhruvalBhinsara1/predicting-hotel-booking-cancellations`,
    links: [
      { label: "View Hotel Cancellations Repo", url: "https://github.com/DhruvalBhinsara1/predicting-hotel-booking-cancellations", external: true }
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
    id: "mobile-core-defenses",
    category: "experience",
    title: "Contract Software Engineer / iOS Developer — Core Defenses",
    tags: ["ios", "swift", "swiftui", "xcode", "core defenses", "freelance", "contract"],
    summary: "Contract Software Engineer / iOS Developer at Core Defenses (May 2026–Present), building SwiftUI iOS features and the company's production website.",
    content: `### Core Defenses (USA · Remote)
- **Role**: Contract Software Engineer / iOS Developer (Part-Time)
- **Period**: May 2026 – Present
- **Responsibilities**:
  - Delivering SwiftUI features for an NDA-covered production iOS application through remote Git workflows.
  - Designed, developed, and deployed the company's production website with direct stakeholder collaboration.`,
    links: [
      { label: "Experience Section", url: "#experience", external: false }
    ]
  },
  {
    id: "exp-shivaiverse",
    category: "experience",
    title: "AI/ML Engineer Intern — ShivAIverse",
    tags: ["shivaiverse", "ai", "ml", "rag", "openai", "pinecone", "langchain", "internship"],
    summary: "AI/ML Engineer Intern at ShivAIverse (Jul 2026–Sep 2026) in Surat, building production AI features and RAG pipelines for SnapStranger.",
    content: `### ShivAIverse (Surat, Gujarat · Hybrid)
- **Role**: AI/ML Engineer Intern
- **Period**: Jul 2026 – Sep 2026
- **Responsibilities**:
  - Built and debugged production AI features for SnapStranger, including prompt workflows and OpenAI API integrations.
  - Developed embedding-based retrieval (RAG) pipelines using OpenAI Embeddings, Pinecone vector search, and LangChain.`,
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
    id: "ai-inbox-assistant",
    category: "ml_projects",
    title: "AI Client Inbox Assistant — n8n Agent Workflow",
    tags: ["n8n", "automation", "workflow", "agent", "agents", "chatbot", "inbox", "openrouter", "tool calling", "prompt injection"],
    summary: "An n8n workflow that sorts client email with an LLM, drafts replies for a person to approve, and answers questions about the inbox in chat.",
    content: `### AI Client Inbox Assistant
- **Problem**: A small business inbox mixes urgent client problems with messages that can wait.
- **Features**: Labels each message by category and priority, logs a one-sentence summary to Google Sheets, and drafts replies to work messages.
- **Chatbot**: A tool-calling agent that reads the log, searches the web, and saves drafts on request.
- **Safety**: It can only create drafts, never send. Testing covered prompt injection and an invented recipient address, which was fixed.
- **Stack**: n8n, OpenRouter, Gmail API, Google Sheets.
- **GitHub**: https://github.com/DhruvalBhinsara1/ai-client-inbox-assistant`,
    links: [
      { label: "View Inbox Assistant Repo", url: "https://github.com/DhruvalBhinsara1/ai-client-inbox-assistant", external: true }
    ]
  },
  {
    id: "web-citeslip",
    category: "ml_projects",
    title: "CiteSlip — Private Document & Voice RAG Assistant",
    tags: ["citeslip", "rag", "pdf", "citations", "voice", "indexeddb", "bm25", "cloudflare", "groq", "fastapi", "chromadb", "livekit"],
    summary: "A document and voice assistant that answers from PDFs, slides, Word docs, Pages, and notes with page citations. In cloud mode, files stay in your browser's IndexedDB.",
    content: `### CiteSlip
- **Problem**: Finding answers across long PDFs, slide decks, and notes is slow, and answers without page citations are hard to verify.
- **Features**: Multi-format upload (PDF, PPTX with speaker notes, DOCX, Apple Pages, ODF, Markdown, CSV, HTML, code), inline preview jumping straight to the cited page or slide, command palette (⌘K), workspace settings, MCP JSON config manager, and a 6-step interactive tour.
- **Privacy & Security**: Cloud mode parses and stores files in the visitor's own browser IndexedDB (zero server file storage) with BM25 retrieval and a stateless Cloudflare Worker. Hardened against prompt injection, verbatim context dumping, and accidental secret leaks.
- **Stack**: React 19, Vite, Tailwind CSS, pdf.js, JSZip, Cloudflare Workers, Groq; plus local mode with Python 3.11, FastAPI, ChromaDB, MiniLM embeddings, LiveKit, and Piper TTS.
- **Live**: https://citeslip.ai-mcp-server.workers.dev/
- **GitHub**: https://github.com/DhruvalBhinsara1/citeslip`,
    links: [
      { label: "Open CiteSlip", url: "https://citeslip.ai-mcp-server.workers.dev/", external: true },
      { label: "View CiteSlip Repo", url: "https://github.com/DhruvalBhinsara1/citeslip", external: true }
    ]
  },
  {
    id: "web-vuelta",
    category: "mobile_projects",
    title: "Vuelta — Failed Payment Refund Helper",
    tags: ["vuelta", "upi", "failed payment", "refund", "rbi", "bank", "mcp", "chatgpt", "cloudflare", "durable objects", "websockets"],
    summary: "A free web app and MCP server that works out what a bank owes in India when a payment fails, and helps get it back.",
    content: `### Vuelta
- **Problem**: When a payment fails but the money is debited, RBI rules give the bank a deadline, then ₹100 for every late day.
- **Features**: Amount owed and days late, letter to the bank, 30-day and 90-day RBI deadlines, complaint for the RBI Ombudsman.
- **AI control**: Tell ChatGPT, Claude or another MCP app what happened and the open website updates live.
- **Stack**: JavaScript, Cloudflare Workers, Durable Objects (SQLite), WebSockets, Model Context Protocol.
- **Live**: https://vuelta.ai-mcp-server.workers.dev/
- **GitHub**: https://github.com/DhruvalBhinsara1/vuelta`,
    links: [
      { label: "Open Vuelta", url: "https://vuelta.ai-mcp-server.workers.dev/", external: true },
      { label: "View Vuelta Repo", url: "https://github.com/DhruvalBhinsara1/vuelta", external: true }
    ]
  },
  {
    id: "web-nexabrew",
    category: "mobile_projects",
    title: "NexaBrew — Real-Time Cafe POS",
    tags: ["nexabrew", "react", "typescript", "full stack", "pos"],
    summary: "Real-time cafe POS with live order management, kitchen display, and reporting.",
    content: `### NexaBrew
- **Domain**: Real-Time Point of Sale System
- **Features**: Live order terminal for counter and kitchen, real-time sync between stations, management reporting, responsive UI.
- **Stack**: React, TypeScript, Tailwind CSS, REST APIs.
- **Live**: https://nexabrew.vercel.app
- **GitHub**: https://github.com/DhruvalBhinsara1/NexaBrew`,
    links: [
      { label: "View NexaBrew Repo", url: "https://github.com/DhruvalBhinsara1/NexaBrew", external: true }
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
    summary: "B.Tech in CSE at Parul University (2024–2028, CGPA 7.52) with professional certifications in PyTorch, LLMs, OpenAI API, IBM Data Science, and Oracle Java.",
    content: `### Education
- **Parul University** (Vadodara, Gujarat)
  - Degree: B.Tech in Computer Science and Engineering (2024 – 2028)
  - Current CGPA: 7.52
  - Key Coursework: Probability, Statistics & Numerical Methods, Python Programming, Operating Systems, Computer Networks, Data Structures & Algorithms.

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
    tags: ["contact", "email", "github", "linkedin", "hire", "collaborate"],
    summary: "Reach out for internships, engineering roles, or collaboration.",
    content: `### How to Reach Dhruval

- **Email**: dhruvalbhinsara460@gmail.com
- **GitHub Profile**: https://github.com/DhruvalBhinsara1
- **LinkedIn Profile**: https://www.linkedin.com/in/dhruvalbhinsara
- **Location**: Surat, Gujarat, India (Open to Remote & Relocation)
- **Availability**: Open to Data Science, ML, and Software Engineering internships and projects.`,
    links: [
      { label: "Contact Form", url: "#contact", external: false },
      { label: "Email Dhruval", url: "mailto:dhruvalbhinsara460@gmail.com", external: true },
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
- **Formula 1**: Watches every race weekend. Into the strategy and engineering side of it.
- **Indie Rock & Music**: Curates eclectic playlists (e.g. *Indie Mix* and *Male Baddie* on Apple Music), exploring post-punk, dream pop, and classic indie sounds.
- **Filmmaking & Visual Storytelling**: Exploring cinematography, framing, color grading, and narrative structure.
- **Reading**: Science fiction, technical architecture papers, systems philosophy, and founder biographies.`,
    links: [
      { label: "Apple Music Playlists", url: "#playlists", external: false }
    ]
  }
];
