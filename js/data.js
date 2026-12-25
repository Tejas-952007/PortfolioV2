// TEJAS // SYSTEMS LAB — Verified Engineering Data Store
// Source of truth: Tejas Sunil Ingle (NMIET / SPPU AI & Data Science)

export const PERSONAL_INFO = {
  name: "Tejas Sunil Ingle",
  brand: "TEJAS // SYSTEMS LAB",
  role: "AI & Data Science Engineering Student",
  tagline: "Building intelligent systems. Shipping real products.",
  subline: "From mathematical foundations & data pipelines to sovereign agentic systems and production AI.",
  location: "Pune, Maharashtra, India",
  email: "tejasingle137@gmail.com",
  status: "Available for AI/ML Internships & Engineering Roles",
  github: "https://github.com/Tejas-952007",
  linkedin: "https://www.linkedin.com/in/tejas-ingle-39b36738a/",
  leetcode: "https://leetcode.com/u/tej_137_/",
  leetcodeUser: "tej_137_",
  codechef: "https://www.codechef.com/users/elax_sail_29",
  codechefUser: "elax_sail_29",
  instagram: "", // Configurable: intentionally left empty until genuine link is supplied
  resumePdf: "Tejas_Sunil_Ingle_Resume.pdf",
  resumeHtml: "Resume.html",
  photo: "tejas-portrait.jpg",
  photoAlt: "Tejas Sunil Ingle - AI & Data Science Engineer"
};

export const FEATURED_PROJECTS = [
  {
    id: "vaultai",
    repoName: "VaultAI",
    num: "01",
    badge: "Sovereign AI · SIH 2026",
    title: "VaultAI",
    tagline: "Your Data. Your Models. Your Control.",
    category: "Sovereign AI & Enterprise RAG",
    previewType: "image",
    previewImage: "vaultai-preview.jpg",
    overview: "An air-gapped, sovereign agentic AI workbench engineered for enterprises and industrial teams that need document intelligence, code assistance, and governed agent workflows without sending data to external cloud APIs.",
    problem: "Sending sensitive enterprise documents to cloud AI creates privacy, security, and data governance risks.",
    built: "Local document knowledge base, RAG, Document/Coding/Vision agents, Docker code sandbox, RBAC, audit history, GPU telemetry, and Open Knowledge Framework.",
    architectureLayers: [
      { layer: "Frontend", detail: "Next.js + React + TypeScript workbench with RBAC views, audit inspector, and GPU telemetry." },
      { layer: "Backend & Agents", detail: "FastAPI orchestration with LangGraph routing across Document, Coding, and Vision agents." },
      { layer: "Database & Vector Store", detail: "PostgreSQL for RBAC/audit logs + ChromaDB for local document embeddings." },
      { layer: "Local AI & Sandbox", detail: "Ollama + Qwen open-weight inference with Docker-isolated code execution." }
    ],
    keyFeatures: [
      "100% air-gapped local RAG over enterprise PDFs and technical manuals",
      "Multi-agent routing (Document, Coding, Vision) with Docker code sandbox",
      "Role-Based Access Control (RBAC), audit history, and GPU telemetry"
    ],
    challenges: "Balancing quantized open-weight LLM inference latency on local GPUs while enforcing strict tool sandboxing and zero outbound network telemetry.",
    whyItMatters: "Industrial and defense-adjacent teams cannot legally send schematics, SOPs, or source code to third-party LLM APIs. VaultAI proves agentic workflows can run 100% air-gapped on-premise.",
    evaluation: "Smart India Hackathon 2026 Qualifier (Team Fearless, PS: SIH26117). Validated local RAG retrieval fidelity, RBAC access boundaries, and Docker-sandboxed code execution.",
    lessonsLearned: "Strict tool sandboxing and immutable audit logs are just as critical as model quality when deploying AI inside regulated enterprise environments.",
    primaryStack: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL", "Ollama", "Qwen", "ChromaDB", "LangGraph", "Docker"],
    runs: "Local setup documented; working SIH prototype (production-scale deployment requires separate hardening).",
    githubUrl: "https://github.com/Tejas-952007/VaultAI",
    demoUrl: "https://youtu.be/0AbFoRXtInE",
    demoLabel: "YouTube Walkthrough"
  },
  {
    id: "queryguard-ai",
    repoName: "QueryGuard-AI-NIT-RAIPUR-hackthon-repo-",
    num: "02",
    badge: "1st Place — NIT Raipur Codeutsava X.0",
    title: "QueryGuard AI",
    tagline: "Privacy-First PostgreSQL Performance & Index Copilot",
    category: "AI & Database Systems",
    previewType: "image",
    previewImage: "queryguard-preview.jpg",
    extraScreenshot: "queryguard-arch.png",
    overview: "A privacy-first PostgreSQL tuning copilot that analyzes masked workload metadata, models execution plans as graphs, simulates hypothetical indexes with HypoPG, and requires explicit DBA approval before any change.",
    problem: "Diagnosing slow SQL queries and tuning indexes is time-consuming; cloud query analyzers risk leaking sensitive schema and workload metadata.",
    built: "SQL safety validation, EXPLAIN plan visualization, bottleneck detection, GraphSAGE GNN signals, HypoPG hypothetical index simulation, workload telemetry, and DBA approval workflow.",
    architectureLayers: [
      { layer: "Frontend", detail: "React 19 + TypeScript + Vite dashboard for EXPLAIN plan graphs and DBA approval." },
      { layer: "Backend", detail: "FastAPI service handling SQL safety validation, workload telemetry, and simulation APIs." },
      { layer: "Database & Simulation", detail: "PostgreSQL 16 + HypoPG hypothetical index engine without touching production data." },
      { layer: "AI & Graph Flow", detail: "PyTorch GraphSAGE GNN signals + Ollama local reasoning over masked execution DAGs." }
    ],
    keyFeatures: [
      "SQL safety validation and masked EXPLAIN plan graph visualization",
      "HypoPG hypothetical index simulation before production rollout",
      "GraphSAGE GNN bottleneck signals, workload telemetry, and DBA approval workflow"
    ],
    challenges: "Parsing dialect-specific PostgreSQL EXPLAIN trees into clean GraphSAGE DAGs while preventing index sprawl across write-heavy tables.",
    whyItMatters: "A bad index degrades write throughput and wastes storage. QueryGuard simulates index impact with HypoPG and explains the execution plan diff before a DBA approves any DDL.",
    evaluation: "1st Position Winner at Codeutsava X.0 (NIT Raipur). Docker Compose local stack documented with 59 passing backend/simulation tests in the repository.",
    lessonsLearned: "Query optimization is fundamentally a graph problem, and keeping production row data completely masked behind local metadata is non-negotiable for DBAs.",
    primaryStack: ["React 19", "TypeScript", "Vite", "FastAPI", "PostgreSQL 16", "HypoPG", "PyTorch", "Ollama", "Docker Compose"],
    runs: "Docker Compose local setup documented; README records 59 passing tests.",
    githubUrl: "https://github.com/Tejas-952007/QueryGuard-AI-NIT-RAIPUR-hackthon-repo-",
    demoUrl: "",
    demoLabel: ""
  },
  {
    id: "bhasha2code",
    repoName: "Bhasa2Code",
    num: "03",
    badge: "541 Passing Backend Tests",
    title: "Bhasha2Code",
    tagline: "Offline Regional-Language AI Coding IDE",
    category: "Regional AI & Developer Tools",
    previewType: "image",
    previewImage: "bhasha2code-preview.jpg",
    overview: "An offline-capable coding IDE that lets students speak or type in Marathi, Hindi, Hinglish, or English to generate, debug, explain, and test code in an isolated sandbox.",
    problem: "Students learning programming in regional languages struggle with English-centric cloud coding assistants.",
    built: "Marathi, Hindi, Hinglish, and English code generation, debugging, explanation, Developer Mode, Study Mode, syntax validation, and isolated code execution.",
    architectureLayers: [
      { layer: "Frontend", detail: "React 18 + Vite IDE with Developer Mode and Study Mode panes." },
      { layer: "Backend", detail: "FastAPI backend with 541 automated tests and intent classification." },
      { layer: "Database & ML", detail: "SQLite persistence + TF-IDF & Logistic Regression routing." },
      { layer: "AI & Sandbox", detail: "Ollama + Qwen2.5-Coder offline inference with Docker isolated execution." }
    ],
    keyFeatures: [
      "Natural language to code in Marathi, Hindi, Hinglish, and English",
      "Dual Developer Mode & Study Mode with step-by-step explanations",
      "Syntax validation and isolated Docker code execution/testing"
    ],
    challenges: "Mapping mixed-script Hinglish and Marathi technical intent reliably onto clean Python/C++ code generation without cloud dependency.",
    whyItMatters: "Millions of Indian engineering students think in Marathi or Hindi before translating to English. Bhasha2Code removes that language barrier while still enforcing real syntax validation and test execution.",
    evaluation: "Offline local execution documented with 541 passing backend tests (26 Docker-skipped) covering intent routing, code generation, and sandboxed execution.",
    lessonsLearned: "Combining lightweight classical NLP (TF-IDF + Logistic Regression) for intent routing with local Qwen2.5-Coder models gives fast, predictable IDE UX.",
    primaryStack: ["React 18", "Vite", "FastAPI", "Python", "Ollama", "Qwen2.5-Coder", "SQLite", "TF-IDF", "Logistic Regression", "Docker"],
    runs: "Local offline execution documented; README reports 541 passing backend tests (26 Docker-skipped).",
    githubUrl: "https://github.com/Tejas-952007/Bhasa2Code",
    demoUrl: "",
    demoLabel: ""
  },
  {
    id: "steelsight",
    repoName: "SteelSight",
    num: "04",
    badge: "Explainable Industrial Vision",
    title: "SteelSight",
    tagline: "Automated Steel Surface Defect Detection & Official Audit PDF System",
    category: "Computer Vision & Manufacturing AI",
    previewType: "image",
    previewImage: "steelsight-preview.jpg",
    overview: "An explainable computer vision inspection platform for high-volume steel manufacturing lots, combining ResNet18 defect classification, Grad-CAM heatmaps, human sign-off, and official audit PDF certificates.",
    problem: "Manual visual inspection across large steel production lots misses subtle surface defects and lacks verifiable audit trails.",
    built: "High-volume batch/lot inspection, 6-class defect classification, Grad-CAM localization, PatchCore-lite anomaly detection, human-in-the-loop review & sign-off, and official end-to-end audit PDF certificates.",
    architectureLayers: [
      { layer: "Frontend", detail: "React + Vite + Tailwind CSS inspection console with Grad-CAM overlays and sign-off." },
      { layer: "Backend", detail: "FastAPI inference and audit PDF generation pipeline." },
      { layer: "Database", detail: "SQLite inspection history and lot-level review logs." },
      { layer: "AI & Vision", detail: "PyTorch + CUDA ResNet18 classifier, Grad-CAM, and PatchCore-lite anomaly scoring." }
    ],
    keyFeatures: [
      "6-class steel surface defect classification with Grad-CAM thermal localization",
      "PatchCore-lite anomaly detection and human-in-the-loop review routing",
      "Official end-to-end batch audit PDF quality certificates"
    ],
    challenges: "Combining fast GPU batch throughput with explainable Grad-CAM heatmaps and human review sign-off for industrial traceability.",
    whyItMatters: "In steel manufacturing, black-box AI predictions aren't trusted on the factory floor. Grad-CAM visual heatmaps plus human sign-off and audit PDFs create full quality accountability.",
    evaluation: "Local application and CUDA GPU benchmark workflow documented with 9 passing automated tests and sample PDF quality certificates.",
    lessonsLearned: "Pairing PatchCore-lite anomaly detection with supervised 6-class ResNet18 classification catches both known defects and unseen surface anomalies.",
    primaryStack: ["Python", "PyTorch", "CUDA", "ResNet18", "Grad-CAM", "FastAPI", "React", "Vite", "Tailwind CSS", "SQLite"],
    runs: "Local application and GPU benchmark workflow documented; README reports 9 passing tests.",
    githubUrl: "https://github.com/Tejas-952007/SteelSight",
    demoUrl: "",
    demoLabel: ""
  },
  {
    id: "docledger",
    repoName: "DocLedger",
    num: "05",
    badge: "13 Automated Pytest Checks",
    title: "DocLedger",
    tagline: "PDF-to-Form Auto-Fill & Confidence-Scored OCR Ledger",
    category: "Document AI & OCR Pipelines",
    previewType: "image",
    previewImage: "docledger-preview.jpg",
    overview: "An automated document intelligence pipeline that ingests PDFs, scanned forms, DOCX, and images, extracts structured fields via ONNX OCR, and auto-fills forms and database rows with confidence scoring.",
    problem: "Manually reading and typing data from PDFs, admission forms, and resumes into databases is slow and error-prone.",
    built: "Upload PDF/scanned PDF/DOCX/images for instant OCR field extraction, automatic form & database auto-fill without manual typing, confidence scoring, split-screen verification, and audit trail.",
    architectureLayers: [
      { layer: "Frontend", detail: "Next.js 14 + TypeScript split-screen document & auto-filled form verifier." },
      { layer: "Backend", detail: "FastAPI + Python ingestion and batch processing API." },
      { layer: "Database", detail: "SQLite / SQLAlchemy ledger with admin review and audit trail." },
      { layer: "OCR & AI", detail: "RapidOCR + ONNX Runtime + OpenCV + PyMuPDF field extraction." }
    ],
    keyFeatures: [
      "Multi-format ingestion (PDF, scanned PDF, DOCX, Markdown, images)",
      "Confidence-scored automatic field extraction and form auto-fill",
      "Split-screen human verification, batch processing, and audit trail"
    ],
    challenges: "Handling skewed or low-DPI scanned forms with OpenCV preprocessing while preserving accurate field-level confidence scores.",
    whyItMatters: "Manual data entry from admission forms and resumes wastes hours and introduces typos. Confidence-scored extraction lets reviewers verify only low-confidence fields in a split-screen UI.",
    evaluation: "Full Next.js 14 + FastAPI setup documented with 13 automated pytest checks verifying OCR extraction, confidence scoring, and audit trail logging.",
    lessonsLearned: "Running RapidOCR on ONNX Runtime keeps document extraction fast and self-hosted without expensive external OCR APIs.",
    primaryStack: ["Next.js 14", "TypeScript", "FastAPI", "Python", "RapidOCR", "ONNX", "OpenCV", "PyMuPDF", "SQLite/SQLAlchemy"],
    runs: "Local frontend/backend setup documented; README reports 13 automated pytest checks.",
    githubUrl: "https://github.com/Tejas-952007/DocLedger",
    demoUrl: "",
    demoLabel: ""
  },
  {
    id: "vyaparsaathi",
    repoName: "VyaparSaathi",
    num: "06",
    badge: "Voice-First MSME Compliance",
    title: "VyaparSaathi AI",
    tagline: "Voice-First Indian Language License & Eligibility Copilot",
    category: "Civic & GovTech AI",
    previewType: "image",
    previewImage: "vyaparsaathi-preview.jpg",
    overview: "A voice-first compliance assistant helping Indian MSMEs and shopkeepers check FSSAI/Udyam eligibility in regional languages and prepare verified document drafts.",
    problem: "Indian MSMEs and non-literate shopkeepers struggle to understand Udyam/FSSAI license eligibility, documents, and compliance forms.",
    built: "Bhashini Indian-language voice-first Q&A, rule-based FSSAI eligibility check, official evidence verification, document checklist, printable FoSCoS draft, and Food Safety Mitra escalation (no auto-submission).",
    architectureLayers: [
      { layer: "Frontend", detail: "HTML/CSS/JS accessible voice-first interface for mobile and desktop." },
      { layer: "Backend & Rules", detail: "Python deterministic FSSAI rule-based eligibility engine." },
      { layer: "Knowledge Base", detail: "SHA-256 verified official FSSAI PDF knowledge base." },
      { layer: "Voice Integration", detail: "Optional Bhashini regional Indian-language speech pipeline." }
    ],
    keyFeatures: [
      "Guided voice Q&A in Indian languages for shopkeepers",
      "Rule-based FSSAI eligibility navigation and printable FoSCoS draft",
      "Food Safety Mitra escalation with zero unauthorized auto-submission"
    ],
    challenges: "Ensuring strict regulatory accuracy by grounding every eligibility decision in SHA-256 verified official PDFs rather than unverified LLM guesses.",
    whyItMatters: "Small food vendors and shopkeepers often pay middlemen or get rejected due to confusing compliance forms. Voice-first regional guidance makes eligibility transparent and accessible.",
    evaluation: "Local browser application with automated validation scripts verifying rule-based FSSAI eligibility logic and SHA-256 knowledge-base integrity.",
    lessonsLearned: "For government and legal compliance, deterministic rule engines backed by hashed official documents are far safer than free-form generative answers.",
    primaryStack: ["HTML", "CSS3", "JavaScript", "Python", "SHA-256", "FSSAI PDF KB", "Bhashini"],
    runs: "Local browser-based application with automated validation commands (live mic integration remains a limitation).",
    githubUrl: "https://github.com/Tejas-952007/VyaparSaathi",
    demoUrl: "",
    demoLabel: ""
  },
  {
    id: "briefready",
    repoName: "BriefReady",
    num: "07",
    badge: "Client Scope Intelligence",
    title: "BriefReady",
    tagline: "Client Scope Creep, Missing-Details & Agreement PDF Intelligence",
    category: "Full-Stack AI & Product Tools",
    previewType: "image",
    previewImage: "briefready-preview.jpg",
    overview: "A full-stack client brief intelligence platform that turns vague client messages into verified requirements, flags scope creep, generates pricing/clarifying questions, and exports agreement PDFs.",
    problem: "Clients send vague requirement paragraphs with missing budget/scope details or silently expand scope mid-project (e.g. 3 pages turning into 5).",
    built: "Scope-creep & missing-detail detection, prioritized client & pricing questions, evidence-backed brief/agreement PDF/DOCX/Markdown exports, and multi-client Email/WhatsApp workflow tracking.",
    architectureLayers: [
      { layer: "Frontend", detail: "React 19 + TypeScript + Vite + Zustand workspace for managing multiple clients." },
      { layer: "Backend", detail: "Node.js + Express REST API with Zod schema validation." },
      { layer: "Database", detail: "MongoDB + Mongoose storing client briefs, revisions, and deliverables." },
      { layer: "AI Extraction", detail: "Gemini API classifying requirements and flagging missing scope/budget items." }
    ],
    keyFeatures: [
      "Automatic scope-creep and missing-detail detection with prioritized questions",
      "Evidence-backed quote verification and deliverables checklist",
      "One-click PDF, DOCX, and Markdown agreement exports"
    ],
    challenges: "Preventing AI hallucinations in contract briefs by forcing every extracted requirement to link back to verbatim client quotes.",
    whyItMatters: "Scope creep (like a 3-page website quietly becoming 5 pages) kills freelancer margins. Evidence-backed briefs and upfront clarifying questions protect both client and builder.",
    evaluation: "Full-stack React 19 + Express + MongoDB + Gemini API workflow documented with Zod schema validation and PDF/DOCX/Markdown brief export.",
    lessonsLearned: "Strict Zod validation and quote-level citations turn LLM extraction from a toy demo into a reliable contract-drafting tool.",
    primaryStack: ["React 19", "TypeScript", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "Gemini API", "Zustand", "Zod"],
    runs: "Full-stack local setup documented; Gemini API configuration required for AI extraction.",
    githubUrl: "https://github.com/Tejas-952007/BriefReady",
    demoUrl: "https://github.com/Tejas-952007/BriefReady/tree/main/docs/demo",
    demoLabel: "Product Walkthrough"
  },
  {
    id: "kavachpay",
    repoName: "KavachPay",
    num: "08",
    badge: "On-Device UPI Fraud Shield",
    title: "KavachPay",
    tagline: "Real-Time On-Device UPI Fraud Detection & Regional Voice Alerts",
    category: "Mobile Security & Edge ML",
    previewType: "image",
    previewImage: "kavachpay-preview.jpg",
    overview: "An Android pre-transaction security shield that scans UPI QR codes and payment deep-links offline, runs on-device TensorFlow Lite fraud classification, and speaks warnings in regional languages.",
    problem: "Fake UPI QR codes, spoofed payment handles, and fraudulent collect requests expose users to real-time financial fraud.",
    built: "Real-time offline QR scanner, QR tamper detection, UPI deep-link parser, explainable rule engine, on-device TFLite fraud classifier, local anomaly detection, and regional-language voice alerts (Marathi/Hindi).",
    architectureLayers: [
      { layer: "Mobile UI", detail: "Kotlin + Jetpack Compose pre-transaction inspection and alert overlay." },
      { layer: "Camera & Parsing", detail: "CameraX + ML Kit offline QR scanning and UPI deep-link parser." },
      { layer: "Local Storage", detail: "Room Database storing transaction history and local anomaly baselines." },
      { layer: "Edge ML", detail: "On-device TensorFlow Lite fraud classifier + explainable rule engine." }
    ],
    keyFeatures: [
      "Offline QR tamper detection and spoofed UPI handle verification",
      "On-device TFLite fraud classification with zero cloud latency",
      "Instant multilingual voice alerts in Marathi, Hindi, English, and Tamil"
    ],
    challenges: "Running QR parsing, rule checks, and TFLite inference fast enough on-device before a user confirms a UPI payment.",
    whyItMatters: "Digital payment scams target first-time smartphone users. Real-time on-device detection paired with regional Marathi/Hindi voice warnings stops fraud before money leaves the account.",
    evaluation: "Android Kotlin + Jetpack Compose APK build documented with CameraX, ML Kit, TFLite classifier, and demo QR test assets.",
    lessonsLearned: "Pre-transaction security must run offline on-device with zero network delay and speak in the user's native language to be effective.",
    primaryStack: ["Kotlin", "Jetpack Compose", "CameraX", "ML Kit", "TensorFlow Lite", "Room Database"],
    runs: "Android APK build documented; physical-device QA and real-world fraud validation still required.",
    githubUrl: "https://github.com/Tejas-952007/KavachPay",
    demoUrl: "",
    demoLabel: ""
  }
];

export const FLAGSHIP_PROJECTS = FEATURED_PROJECTS;

export const OTHER_PROJECTS = [
  {
    id: "sigmafm",
    num: "09",
    title: "SigmaFM",
    category: "AI & Audio Learning",
    problem: "Reading math-heavy PDFs and textbooks and understanding dense equations is difficult.",
    built: "PDF-to-audiobook, LaTeX-to-speech, chapter detection, two-voice AI podcasts, RAG-based paper Q&A, flashcards, study packs, and voice assistant.",
    stack: ["React 19", "TypeScript", "Vite", "FastAPI", "PyMuPDF", "edge-tts", "SQLite", "KaTeX"],
    runs: "Local frontend/backend setup and test instructions documented.",
    githubUrl: "https://github.com/Tejas-952007/SigmaFM",
    liveDemoUrl: ""
  },
  {
    id: "bolopaper",
    num: "10",
    title: "BoloPaper",
    category: "AI & Audio Learning",
    problem: "Students and researchers need an accessible audio-first way to study long academic PDFs.",
    built: "Full-book audiobook generation, mathematical notation speech conversion, synchronized PDF reader, word-level highlighting, chapter playlists, and voice switching.",
    stack: ["React 19", "TypeScript", "Vite", "FastAPI", "Python", "PyMuPDF", "edge-tts", "SQLite", "KaTeX"],
    runs: "Local setup documented with Render backend + Vercel frontend deployment config.",
    githubUrl: "https://github.com/Tejas-952007/BoloPaper",
    liveDemoUrl: ""
  },
  {
    id: "civicresolve-ai",
    num: "11",
    title: "CivicResolve AI",
    category: "Data Science & Machine Learning",
    problem: "FIFO municipal complaint handling causes critical SLA delays and queue starvation.",
    built: "Complaint duration prediction, delay risk classification, K-Means clustering, Q-Learning resource dispatch simulator, batch CSV scoring, and PDF reporting.",
    stack: ["Python", "Flask", "Scikit-Learn", "Random Forest", "K-Means", "Q-Learning", "Plotly", "ReportLab"],
    runs: "80 passing tests documented in README; Render deployment configuration included.",
    githubUrl: "https://github.com/Tejas-952007/CivicResolve-AI",
    liveDemoUrl: "https://github.com/Tejas-952007/CivicResolve-AI/tree/main/report"
  },
  {
    id: "ipl-dashboard",
    num: "12",
    title: "IPL Analytics Dashboard (2008–2026)",
    category: "Data Science & Analytics",
    problem: "Analyzing team, player, and venue statistics across 18+ IPL seasons in one place is fragmented.",
    built: "Multi-season analytics, player leaderboards, venue statistics, phase-wise analysis, historical moments archive, fuzzy player search, and FIFA-style player cards.",
    stack: ["Python", "Streamlit", "Pandas", "NumPy", "Plotly", "Matplotlib", "Seaborn"],
    runs: "Local Streamlit setup documented with curated multi-season dataset.",
    githubUrl: "https://github.com/Tejas-952007/IPL_Dashboard_2008-2026",
    liveDemoUrl: ""
  },
  {
    id: "mindmap",
    num: "13",
    title: "MindMap",
    category: "Data Science & Machine Learning",
    problem: "Early data-driven screening helps identify student academic pressure and behavioral patterns early so colleges can support students and generate structured PDF guidance.",
    built: "Student behavioral archetypes, stress classification, learning-mode prediction, at-risk indicators, and personalized PDF academic guidance reports (non-clinical screening).",
    stack: ["Python", "Streamlit", "XGBoost", "Scikit-Learn", "K-Means", "Logistic Regression", "PCA"],
    runs: "Local Streamlit app documented; uses synthetic/stochastic methodology (not a clinical diagnosis tool).",
    githubUrl: "https://github.com/Tejas-952007/mindmap-new",
    liveDemoUrl: ""
  },
  {
    id: "admission-chatbot",
    num: "14",
    title: "University Admission Chatbot",
    category: "AI & Agents",
    problem: "Students and parents repeatedly contact college offices for admission, fees, scholarship, and placement queries.",
    built: "Admission FAQ chatbot, local knowledge-base retrieval, Hindi query support, and Gemini fallback with context compression.",
    stack: ["Python", "NLP", "RAG", "Google Gemini", "Streamlit", "ScaleDown"],
    runs: "Local-network demo documented with recorded walkthrough.",
    githubUrl: "https://github.com/Tejas-952007/University-Admission-Chatbot",
    liveDemoUrl: ""
  },
  {
    id: "email-spam-classifier",
    num: "15",
    title: "Email/SMS Spam Classifier",
    category: "Data Science & Machine Learning",
    problem: "Filtering unwanted spam messages accurately without flagging legitimate messages.",
    built: "NLTK text preprocessing, TF-IDF vectorization, Multinomial Naive Bayes spam/ham classification, and instant prediction UI.",
    stack: ["Python", "Streamlit", "Scikit-Learn", "TF-IDF", "NLTK", "Pandas", "NumPy"],
    runs: "Live public Streamlit application deployed and working.",
    githubUrl: "https://github.com/Tejas-952007/email-spam-classifier",
    liveDemoUrl: "https://smart-spam-detector.streamlit.app/"
  },
  {
    id: "movie-recommender",
    num: "16",
    title: "Movie Recommender System",
    category: "Data Science & Machine Learning",
    problem: "Discovering movies similar to a user's taste across large catalogs.",
    built: "Content-based recommendation engine, cosine similarity ranking, movie search, genre browsing, and mood-based discovery.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "TF-IDF", "NLTK", "Streamlit"],
    runs: "Local Streamlit Movieflix Ultimate app documented (generates similarity matrix on first run).",
    githubUrl: "https://github.com/Tejas-952007/movie-recommender-system",
    liveDemoUrl: ""
  },
  {
    id: "diabetes-prediction",
    num: "17",
    title: "Diabetes Prediction System",
    category: "Data Science & Machine Learning",
    problem: "Studying supervised ML workflows for diagnostic diabetes risk classification.",
    built: "Data preprocessing, StandardScaler feature normalization, Support Vector Machine (SVM) classification, and evaluation notebook.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Jupyter"],
    runs: "Jupyter Notebook workflow documented; README reports 77.27% test accuracy.",
    githubUrl: "https://github.com/Tejas-952007/diabities_prediction_system_using_machine_learnning",
    liveDemoUrl: ""
  },
  {
    id: "sonar-rock-mine",
    num: "18",
    title: "Sonar Rock vs Mine Prediction",
    category: "Data Science & Machine Learning",
    problem: "Classifying underwater sonar returns as either Rock or Mine.",
    built: "60-feature sonar dataset preprocessing, Logistic Regression training, and binary prediction notebook.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Jupyter"],
    runs: "Jupyter Notebook workflow documented; README reports ~76.2% test accuracy.",
    githubUrl: "https://github.com/Tejas-952007/sonar-vs-rock-prediction-system",
    liveDemoUrl: ""
  },
  {
    id: "agentic-ai-workshop",
    num: "19",
    title: "Agentic AI Workshop",
    category: "AI & Agents",
    problem: "Beginners need structured, hands-on examples to learn LLMs, prompt engineering, and autonomous AI agents.",
    built: "Research paper explainer, LangChain ReAct agent, Tavily web search, prompt engineering exercises, and workshop notebooks.",
    stack: ["Python", "LangChain", "Streamlit", "Hugging Face", "Google Gemini", "Tavily"],
    runs: "Setup documented with live hosted research explainer.",
    githubUrl: "https://github.com/Tejas-952007/AGENTIC_AI_WORKSHOP",
    liveDemoUrl: "https://researchexplainwithai.streamlit.app/"
  },
  {
    id: "engiplanner",
    num: "20",
    title: "EngiPlanner",
    category: "Full-Stack & Web Apps",
    problem: "Students need a focused daily study planner that combines task categorization by subject with alarms and visual progress tracking.",
    built: "Subject-categorized study to-do planner, alarm/reminder system, and visual progress graph tracking built on React + Vite.",
    stack: ["React", "Vite", "JavaScript", "Vercel"],
    runs: "Deployed live on Vercel (React + Vite app).",
    githubUrl: "https://github.com/Tejas-952007/engiplanner",
    liveDemoUrl: "https://engiplanner.vercel.app/"
  }
];

export const EDUCATION_DATA = [
  {
    degree: "Bachelor of Engineering (B.E.) — Artificial Intelligence & Data Science",
    institution: "Nutan Maharashtra Institute of Engineering & Technology (NMIET), Pune",
    affiliation: "Savitribai Phule Pune University (SPPU)",
    period: "2024 – 2028 · Currently in T.E. (3rd Year, Sem 6)",
    score: "T.E. · Sem 6 Ongoing",
    semesters: [
      { sem: "Sem 1 (F.E.)", sgpa: "8.68", credits: "22/22", status: "Completed" },
      { sem: "Sem 2 (F.E.)", sgpa: "8.59", credits: "22/22", status: "Completed" },
      { sem: "Sem 3 (S.E.)", sgpa: "7.91", credits: "22/22", status: "Completed" },
      { sem: "Sem 4 (S.E.)", sgpa: "8.14", credits: "22/22", status: "Completed" },
      { sem: "Sem 5 (T.E.)", sgpa: "Awaited", credits: "Completed", status: "Awaited" },
      { sem: "Sem 6 (T.E.)", sgpa: "Ongoing", credits: "Current Sem", status: "Ongoing" }
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Machine Learning",
      "Database Management Systems",
      "Discrete Mathematics",
      "OOP (C++ & Python)",
      "Linear Algebra & Statistics"
    ]
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Science (Computer Science)",
    institution: "P.E.S. Modern Jr. College and High School, Yamunanagar Nigdi, Pune",
    affiliation: "Maharashtra State Board (Pune Divisional Board)",
    period: "Completed Feb 2024",
    score: "71.33% (428 / 600)",
    semesters: [],
    coursework: "Computer Science (C++, Hardware, Logic Circuits), Physics, Chemistry, Mathematics"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "C.E.S. Prerna High School, Pradhikaran Nigdi, Pune",
    affiliation: "Maharashtra State Board (Pune Divisional Board)",
    period: "Completed March 2022",
    score: "80.00% (400 / 500)",
    semesters: [],
    coursework: "Science, Mathematics, Social Sciences, Languages"
  }
];

export const EXPERIENCE_DATA = [
  {
    role: "Customer Success & Sales Associate",
    company: "Surbhi Communication",
    location: "Nigdi, Pune, India",
    period: "May 2024 – September 2024",
    type: "Professional Experience",
    responsibilities: [
      "Managed client onboarding and customer sign-ups, resolving technical queries and establishing retention-focused relationships.",
      "Listened actively to customer operational needs and debugged issues in real-time, improving overall satisfaction ratings.",
      "Tracked and maintained daily sales metrics and transaction logs, reporting data-driven insights to support team growth targets."
    ]
  }
];

export const SKILLS_DATA = {
  "Languages": ["Python", "TypeScript", "JavaScript", "C++", "SQL (PostgreSQL / MySQL)", "Kotlin"],
  "AI, LLMs & Agents": ["PyTorch", "LangChain", "LangGraph", "Ollama", "Gemini API", "Hugging Face", "RAG", "TensorFlow Lite"],
  "Data Science & Vision": ["Scikit-Learn", "Pandas", "NumPy", "Plotly", "Matplotlib", "OpenCV", "MS Excel"],
  "Web & Backend": ["React", "Next.js", "FastAPI", "Flask", "Node.js", "Express", "Streamlit", "Tailwind CSS"],
  "Databases & Vector": ["PostgreSQL", "SQLite", "MongoDB", "MySQL", "ChromaDB"],
  "DevOps & Tooling": ["Docker", "Git & GitHub", "Linux", "Bash", "Vercel", "VS Code"]
};

export const HACKATHONS_AND_AWARDS = [
  {
    title: "1st Place Winner — Codeutsava X.0",
    organizer: "Turing Club of Programmers, NIT Raipur",
    date: "October 2026",
    status: "Winner",
    badge: "1st Prize Winner",
    summary: "Secured 1st Position for the Shankarpali AI Database Optimization problem statement with QueryGuard AI (privacy-first PostgreSQL tuning, GraphSAGE GNN, and HypoPG simulation)."
  },
  {
    title: "Smart India Hackathon (SIH 2026) — Internal Round",
    organizer: "NMIET, Pune · Team Fearless",
    date: "September 2026",
    status: "Qualifier",
    badge: "SIH 2026",
    summary: "Recognized for qualification and contribution as part of Team Fearless with VaultAI, a sovereign air-gapped enterprise AI workbench."
  },
  {
    title: "Generative AI, Deep Learning & LLMs Virtual Internship",
    organizer: "AICTE & EduSkills (8-Week Intensive)",
    date: "Apr – Jun 2026",
    status: "Grade-O",
    badge: "Grade-O (90–100%)",
    summary: "Completed 8-week intensive virtual internship on transformers, deep learning, and language models with Outstanding Grade-O (90–100%)."
  },
  {
    title: "AI-ML Virtual Internship",
    organizer: "AICTE, EduSkills & Google for Developers (10-Week)",
    date: "Jan – Mar 2026",
    status: "Grade-O",
    badge: "Grade-O (90–100%)",
    summary: "Completed 10-week virtual internship covering supervised/unsupervised ML pipelines and Google Developer ML technologies with Grade-O."
  },
  {
    title: "FOSS Fest National Hackathon",
    organizer: "OpenSource Science B.V.",
    date: "September 2025",
    status: "Completed",
    badge: "National Hackathon",
    summary: "Completed my first national-level open-source hackathon, building collaborative software under strict sprint deadlines."
  },
  {
    title: "MIT ADT AI Grand Challenge & The Final Decrypt",
    organizer: "MIT ADT University & IEEE RAS (NMIET)",
    date: "2026",
    status: "Competitor",
    badge: "AI & Problem Solving",
    summary: "Competed in the national MIT ADT AI Grand Challenge 2026 and IEEE Robotics & Automation Society's The Final Decrypt competition."
  }
];

export const CERTIFICATES_DATA = [
  {
    id: "cert-nit-winner",
    title: "1st Position Winner — Codeutsava X.0",
    issuer: "Turing Club of Programmers, NIT Raipur",
    issuerKey: "trophy",
    date: "Oct 2026",
    category: "Hackathons & Awards",
    image: "hack.png",
    verified: true,
    skillsUsed: ["PostgreSQL", "Python", "FastAPI"],
    description: "Awarded first position for QueryGuard AI at Codeutsava X.0, National Institute of Technology Raipur."
  },
  {
    id: "cert-genai-internship",
    title: "Generative AI, Deep Learning & Language Models Virtual Internship",
    issuer: "EduSkills / AICTE",
    issuerKey: "award",
    date: "Apr–Jun 2026",
    category: "Internships & Training",
    image: "cert1.png",
    verified: true,
    skillsUsed: ["Python", "LangChain", "Hugging Face"],
    description: "Comprehensive hands-on training on transformer architectures, LLM fine-tuning, and generative model deployment."
  },
  {
    id: "cert-aiml-internship",
    title: "AI-ML Virtual Internship",
    issuer: "EduSkills / AICTE / Google for Developers",
    issuerKey: "google",
    date: "Jan–Mar 2026",
    category: "Internships & Training",
    image: "Screenshot from 2026-01-30 03-09-52.png",
    verified: true,
    skillsUsed: ["Python", "Scikit-Learn", "Google Cloud"],
    description: "Virtual internship focusing on supervised & unsupervised ML pipelines and Google Developer ML technologies."
  },
  {
    id: "cert-ibm-rag-langchain",
    title: "Lab: Retrieval Augmented Generation with LangChain",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    date: "Aug 28, 2025",
    category: "Cloud & GenAI",
    image: "skillbud.png",
    verified: true,
    skillsUsed: ["LangChain", "RAG", "Python"],
    description: "Hands-on IBM SkillsBuild lab implementing Retrieval Augmented Generation pipelines with LangChain and vector retrieval."
  },
  {
    id: "cert-ibm-rag",
    title: "Introduction to Retrieval Augmented Generation (RAG)",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    date: "Aug 28, 2025",
    category: "Cloud & GenAI",
    image: "Digital Sticker_ Introduction to Retrieval-Augmented Generation (1).png",
    verified: true,
    skillsUsed: ["RAG", "LangChain", "Python"],
    description: "Architectural foundations of vector embeddings, chunking strategies, and grounding LLM generation with external corpora."
  },
  {
    id: "cert-ibm-ethical-ai",
    title: "Ethical Considerations for Generative AI",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    date: "Aug 28, 2025",
    category: "Cloud & GenAI",
    image: "Digital sticker_Ethical Considerations for Generative AI.png",
    verified: true,
    skillsUsed: ["Local LLMs", "Gemini"],
    description: "Analysis of hallucination risks, data provenance, alignment techniques, and responsible AI system deployment."
  },
  {
    id: "cert-ibm-data-fundamentals",
    title: "Data Fundamentals",
    issuer: "IBM SkillsBuild",
    issuerKey: "ibm",
    date: "2025",
    category: "ML & Data Science",
    image: "data.png",
    verified: true,
    skillsUsed: ["Python", "Pandas", "SQL (PostgreSQL / MySQL)"],
    description: "Core data literacy, statistical reasoning, data cleaning workflows, and analytics fundamentals from IBM SkillsBuild."
  },
  {
    id: "cert-lt-ml",
    title: "Real-World Machine Learning",
    issuer: "L&T EduTech",
    issuerKey: "award",
    date: "2025",
    category: "ML & Data Science",
    image: "ml.png",
    verified: true,
    skillsUsed: ["Python", "Scikit-Learn", "NumPy"],
    description: "Applied machine learning workflows covering regression, classification, cross-validation, and production metrics."
  },
  {
    id: "cert-lt-data-analysis",
    title: "Learning Data Analysis Through Projects: A Python Tutorial",
    issuer: "L&T EduTech",
    issuerKey: "award",
    date: "2025",
    category: "ML & Data Science",
    image: "Learning Data Analysis Through Projects_ A Python Tutorial(1).png",
    verified: true,
    skillsUsed: ["Python", "Pandas", "Matplotlib"],
    description: "Hands-on data cleaning, exploratory data analysis (EDA), and data storytelling using Python pandas and matplotlib."
  },
  {
    id: "cert-lt-python",
    title: "Getting Started with Python",
    issuer: "L&T EduTech",
    issuerKey: "award",
    date: "2025",
    category: "ML & Data Science",
    image: "Getting Started with Python(1).png",
    verified: true,
    skillsUsed: ["Python", "Jupyter"],
    description: "Core Python programming principles, algorithmic logic, and object-oriented paradigms."
  },
  {
    id: "cert-simplilearn-python",
    title: "Python for Beginners",
    issuer: "Simplilearn SkillUP",
    issuerKey: "award",
    date: "Jan 26, 2026",
    category: "ML & Data Science",
    image: "python.png",
    verified: true,
    skillsUsed: ["Python"],
    description: "Verified Python programming certification covering data structures, functions, and scripting fundamentals (Cert: 9763334)."
  },
  {
    id: "cert-lt-intro-ai",
    title: "Introduction to Artificial Intelligence",
    issuer: "L&T EduTech",
    issuerKey: "award",
    date: "2025",
    category: "ML & Data Science",
    image: "Introduction to AI(1).png",
    verified: true,
    skillsUsed: ["Python", "Scikit-Learn"],
    description: "Foundational AI paradigms, search algorithms, heuristic optimization, and knowledge representation."
  },
  {
    id: "cert-simplilearn-excel",
    title: "Introduction to MS Excel",
    issuer: "Simplilearn SkillUP / Microsoft",
    issuerKey: "excel",
    date: "Jan 25, 2026",
    category: "ML & Data Science",
    image: "ms-excel.png",
    verified: true,
    skillsUsed: ["MS Excel"],
    description: "Spreadsheet analytics, formulas, conditional logic, and business reporting fundamentals (Cert: 9761242)."
  },
  {
    id: "cert-excel",
    title: "Advanced Excel Techniques & Business Analytics",
    issuer: "L&T EduTech / Simplilearn",
    issuerKey: "excel",
    date: "Jan 2026",
    category: "ML & Data Science",
    image: "Advanced Excel Techniques(1).png",
    verified: true,
    skillsUsed: ["MS Excel", "Pandas"],
    description: "Statistical modeling, pivot analysis, lookup formulas, and tabular forecasting."
  },
  {
    id: "cert-fdp-ai",
    title: "6-Day Online FDP on AI's Impact on Transforming Fields",
    issuer: "Dhaanish Ahmed College of Engineering",
    issuerKey: "shield",
    date: "Jul 21–26, 2025",
    category: "Workshops & FDPs",
    image: "FDP cert-402(1).jpg",
    verified: true,
    skillsUsed: ["Gemini", "Python"],
    description: "Faculty Development Program detailing transformative applications of AI in enterprise engineering and education."
  },
  {
    id: "cert-matpo",
    title: "MAITRI / MaTPO Aptitude Idol 2025",
    issuer: "Maha Association of TPOs",
    issuerKey: "trophy",
    date: "Oct 8, 2025",
    category: "Hackathons & Awards",
    image: "matpo.png",
    verified: true,
    skillsUsed: ["C++", "Python"],
    description: "Statewide aptitude and algorithmic problem-solving competition recognition."
  },
  {
    id: "cert-avishkar",
    title: "Avishkar Research Poster Presentation",
    issuer: "SAAD, NMIET Pune",
    issuerKey: "award",
    date: "Sep 18, 2025",
    category: "Hackathons & Awards",
    image: "poster.png",
    verified: true,
    skillsUsed: ["Python", "Scikit-Learn"],
    description: "Institutional research showcase and poster presentation in artificial intelligence and automation."
  }
];

export const BUILD_LOG = [
  {
    date: "Current Focus",
    title: "AI Food Spoilage Detection using Multimodal Sensors (Conceptual Framework)",
    tag: "Active Research",
    summary: "Designed a conceptual framework for AI Food Spoilage Detection using multimodal sensor fusion (gas, temperature/humidity, and visual streams) and actively prototyping alongside production AI side projects.",
    link: ""
  },
  {
    date: "October 2026",
    title: "1st Place Winner — Codeutsava X.0 at NIT Raipur",
    tag: "National Victory",
    summary: "Secured 1st Position for the Shankarpali AI Database Optimization problem statement with QueryGuard AI, evaluated by the Turing Club of Programmers at NIT Raipur.",
    link: ""
  },
  {
    date: "September 2026",
    title: "Smart India Hackathon (SIH 2026) Qualifier — Team Fearless",
    tag: "SIH 2026",
    summary: "Qualified in the NMIET Internal Round as part of Team Fearless with VaultAI, an air-gapped sovereign AI workbench for confidential enterprise operations.",
    link: ""
  },
  {
    date: "Aug 2025 – Oct 2026",
    title: "Certifications, Grade-O Internships & Technical Communities",
    tag: "Skill Sprint",
    summary: "Completed AICTE & EduSkills Grade-O (90–100%) AI-ML and GenAI Virtual Internships, IBM SkillsBuild (RAG & Ethical AI), Infosys Springboard (Python & Data Science), L&T EduTech (8-course ML Pathway, 32 hrs), Simplilearn (ML, Python, Excel, OpenClaw), IEEE Prompt Engineering Workshop, and S4DS Student Membership.",
    link: ""
  },
  {
    date: "September 2025",
    title: "Avishkar Research Poster Presentation",
    tag: "Research",
    summary: "Presented a technical research poster on practical AI and data-driven intelligence at SAAD, NMIET Pune.",
    link: ""
  },
  {
    date: "September 2025",
    title: "First Hackathon — FOSS Fest National Hackathon",
    tag: "First Hackathon",
    summary: "Completed my first national-level open-source hackathon organized by OpenSource Science B.V., kicking off my competitive building journey.",
    link: ""
  },
  {
    date: "2022 – 2024",
    title: "State-Level Karate Bronze Medal, SSC (80%) & HSC (71.33%)",
    tag: "Foundation",
    summary: "Earned a State-Level Karate Bronze Medal (Green Belt), competed in 12th ZP Basketball, and completed SSC (2022) and HSC Computer Science (2024) before starting B.E. AI & Data Science.",
    link: ""
  }
];

// Constellation graph nodes and links connecting Projects to Core Technologies
export const CONSTELLATION_GRAPH = {
  nodes: [
    // Project Nodes
    { id: "p-queryguard", name: "QueryGuard AI", type: "project", flagship: true, color: "#38bdf8", radius: 18, category: "AI & DB" },
    { id: "p-vaultai", name: "VaultAI", type: "project", flagship: true, color: "#a855f7", radius: 18, category: "Agentic AI" },
    { id: "p-civicresolve", name: "CivicResolve AI", type: "project", flagship: true, color: "#22d3ee", radius: 18, category: "Data Science" },
    { id: "p-farmer", name: "Crop Advisor", type: "project", flagship: false, color: "#10b981", radius: 14, category: "ML" },
    { id: "p-taskagent", name: "TaskAgent", type: "project", flagship: false, color: "#f59e0b", radius: 13, category: "Voice UI" },
    { id: "p-engiplanner", name: "EngiPlanner", type: "project", flagship: false, color: "#ec4899", radius: 13, category: "Web App" },
    { id: "p-agentic", name: "ReAct Agent", type: "project", flagship: false, color: "#818cf8", radius: 13, category: "Agentic AI" },
    { id: "p-multillm", name: "Multi-LLM Suite", type: "project", flagship: false, color: "#6366f1", radius: 12, category: "LLMs" },

    // Tech Skill Nodes
    { id: "t-postgres", name: "PostgreSQL", type: "tech", color: "#60a5fa", radius: 11 },
    { id: "t-python", name: "Python", type: "tech", color: "#fde047", radius: 13 },
    { id: "t-langchain", name: "LangChain & RAG", type: "tech", color: "#c084fc", radius: 12 },
    { id: "t-scikit", name: "Scikit-Learn", type: "tech", color: "#fb923c", radius: 11 },
    { id: "t-local-llm", name: "Local LLMs", type: "tech", color: "#e879f9", radius: 11 },
    { id: "t-rl", name: "Q-Learning (RL)", type: "tech", color: "#34d399", radius: 11 },
    { id: "t-graph", name: "Graph Analysis", type: "tech", color: "#38bdf8", radius: 10 },
    { id: "t-react", name: "React & JS", type: "tech", color: "#38bdf8", radius: 11 },
    { id: "t-fastapi", name: "FastAPI / Flask", type: "tech", color: "#4ade80", radius: 10 }
  ],
  links: [
    { source: "p-queryguard", target: "t-postgres" },
    { source: "p-queryguard", target: "t-python" },
    { source: "p-queryguard", target: "t-graph" },
    { source: "p-queryguard", target: "t-fastapi" },

    { source: "p-vaultai", target: "t-local-llm" },
    { source: "p-vaultai", target: "t-langchain" },
    { source: "p-vaultai", target: "t-fastapi" },
    { source: "p-vaultai", target: "t-python" },

    { source: "p-civicresolve", target: "t-python" },
    { source: "p-civicresolve", target: "t-scikit" },
    { source: "p-civicresolve", target: "t-rl" },
    { source: "p-civicresolve", target: "t-fastapi" },

    { source: "p-farmer", target: "t-python" },
    { source: "p-farmer", target: "t-scikit" },

    { source: "p-agentic", target: "t-langchain" },
    { source: "p-agentic", target: "t-python" },

    { source: "p-multillm", target: "t-langchain" },
    { source: "p-multillm", target: "t-python" },

    { source: "p-engiplanner", target: "t-react" },
    { source: "p-taskagent", target: "t-react" },

    // Cross-tech bridges
    { source: "t-python", target: "t-scikit" },
    { source: "t-python", target: "t-langchain" },
    { source: "t-postgres", target: "t-python" }
  ]
};
