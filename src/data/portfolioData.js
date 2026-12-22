export const PROFILE = {
  name: "Gagandeep Singh",
  shortName: "Gagandeep",
  positioning: "AI Engineer | Agentic AI | LLM Systems | Production AI Engineering",
  heroHeadlinePrefix: "Engineering Intelligent Systems That Solve ",
  heroHeadlineAccent: "Real-World",
  heroHeadlineSuffix: " Problems.",
  summary:
    "I build AI-powered products and intelligent systems, combining LLMs, agentic workflows, retrieval architectures and full-stack engineering to turn complex problems into production-ready solutions.",
  currentRole: "AI Engineer Intern @ Mirai Alpha (Bengaluru · Hybrid)",
  researchRole: "Ex-IIT Kanpur · IIT Kharagpur · 3 Published Patents",
  degree: "B.Tech IT (2023–2027) · PSIT Kanpur · 8.2/10",
  location: "Kanpur / Bengaluru, India",
  email: "gagandeep455789@gmail.com",
  socials: {
    github: "https://github.com/gagandeepsingh76",
    linkedin: "https://www.linkedin.com/in/gagandeep1278/",
    leetcode: "https://leetcode.com/u/Gagansingh23454321/",
    resume:
      "https://drive.google.com/file/d/1Jwt8XVZU63JQ2ACqkr8Vl3htteAh6oGU/view?usp=sharing",
  },
};

export const MARQUEE_SYSTEMS = [
  "CODESHERPA AI · AUTONOMOUS REPO INTELLIGENCE",
  "SIGNAL SCOUT · MIRAI ALPHA GTM INTELLIGENCE",
  "RAG CHATBOT · LANGCHAIN + FAISS",
  "PSIT VIRTUAL LAB · 1,000+ USERS",
  "DATASAGE AI · DETERMINISTIC ANALYST",
  "BUILDWISE AI · SUPABASE PGVECTOR RAG",
  "3 PUBLISHED INDIAN PATENTS",
  "SPRINGER NATURE LNEE · EACE 2025",
];

export const FEATURED_PROJECTS = [
  {
    id: "codesherpa",
    index: "01",
    domain: "Repository Intelligence & Agentic Workflows",
    title: "Codesherpa AI",
    subtitle: "GitAgent-Powered Autonomous Repository Intelligence Platform",
    problem:
      "Onboarding onto unfamiliar codebases and understanding multi-module architectures requires hours of manual file traversal and tribal knowledge.",
    built:
      "An autonomous repository intelligence platform for architecture analysis, contributor onboarding, and AI-assisted codebase exploration.",
    architectureDiagram:
      "GitHub Repo ─▶ AST / File Graph Parser ─▶ FastAPI Agent Service ─▶ Next.js Explorer UI",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "GitAgent"],
    decisions: [
      "Separated repository ingestion and graph analysis in FastAPI from the Next.js TypeScript client to keep heavy parsing off the UI thread.",
      "Structured analysis outputs into architectural summaries and contributor-focused exploration paths rather than generic single-turn chat.",
    ],
    llmIntegration:
      "GitAgent-driven repository understanding workflows that map codebase structure into guided architectural explanations.",
    backendDb:
      "FastAPI backend orchestrating repository analysis endpoints and structured JSON payloads consumed by Next.js.",
    deployment: "Frontend deployed on Vercel (codesherpaai.vercel.app); source on GitHub.",
    liveUrl: "https://codesherpaai.vercel.app",
    githubUrl: "https://github.com/gagandeepsingh76/Codesherpa-ai",
  },
  {
    id: "rag-chatbot",
    index: "02",
    domain: "Retrieval-Augmented Generation",
    title: "Context-Aware RAG AI Chatbot",
    subtitle: "Grounded Document QA with LangChain & FAISS",
    problem:
      "Standard LLM chat interfaces hallucinate answers when queried against private, domain-specific documents not present in pretraining data.",
    built:
      "A context-aware RAG pipeline in Python using LangChain and FAISS for document ingestion, semantic indexing, and grounded response generation.",
    architectureDiagram:
      "Docs ─▶ Text Chunker ─▶ Embeddings ─▶ FAISS Vector Index ─▶ Top-K Context + Prompt ─▶ Grounded Answer",
    stack: ["Python", "LangChain", "FAISS", "Embeddings", "Prompt Engineering"],
    decisions: [
      "Used recursive text chunking with overlap to preserve semantic boundaries across multi-paragraph technical documents.",
      "Enforced context-only prompting and tracked retrieval limitations such as sensitivity to chunk size and lack of hybrid BM25 lexical fallback for exact-match queries.",
    ],
    llmIntegration:
      "LangChain retrieval chain injecting top-k FAISS vector matches into structured prompts to constrain responses to retrieved context.",
    backendDb:
      "Local FAISS vector store persisting dense document embeddings for low-latency similarity search.",
    deployment: "Python-based modular pipeline documented and showcased on LinkedIn.",
    liveUrl: null,
    githubUrl: "https://www.linkedin.com/in/gagandeep1278/details/projects/",
  },
  {
    id: "signal-scout",
    index: "03",
    domain: "Production GTM & Market Intelligence",
    title: "Signal Scout & AI Intelligence Systems",
    subtitle: "Financial & Demand Signal Discovery at Mirai Alpha",
    problem:
      "Go-To-Market and investment teams need timely, structured signals from fragmented search trends and external market feeds rather than manual research.",
    built:
      "Signal Scout agent workflows and technical architecture for topic discovery, trend detection, demand intelligence, and source reliability evaluation.",
    architectureDiagram:
      "Search & Cloud Signals ─▶ Signal Scout Agent ─▶ Hybrid LLM Pipeline ─▶ PostgreSQL + Redis Cache",
    stack: ["Python", "Agent Workflows", "PostgreSQL", "Redis", "System Design"],
    decisions: [
      "Designed hybrid agent workflows separating raw external API ingestion from LLM synthesis and trend classification.",
      "Evaluated external data providers on API capabilities, licensing, and source reliability before pipeline integration.",
    ],
    llmIntegration:
      "Agentic topic discovery and demand-signal synthesis turning unstructured market indicators into structured intelligence.",
    backendDb:
      "PostgreSQL for structured historical trend storage paired with Redis caching for low-latency context retention.",
    deployment:
      "In active development during AI Engineer Intern tenure at Mirai Alpha; architecture published on GitHub.",
    liveUrl: null,
    githubUrl:
      "https://github.com/gagandeepsingh76/mirai-alpha-technical-architecture",
  },
  {
    id: "psit-virtual-lab",
    index: "04",
    domain: "Full-Stack Product Engineering",
    title: "PSIT Virtual Lab",
    subtitle: "Interactive Cloud-Based Virtual Experiments Platform (1,000+ Users)",
    problem:
      "Engineering students needed accessible, structured access to interactive laboratory experiments and evaluation workflows outside physical lab hours.",
    built:
      "A complete full-stack web platform enabling 1,000+ users to run interactive virtual experiments with backend analytics and assessment workflows.",
    architectureDiagram:
      "React Client ─▶ Node.js / Python APIs ─▶ Experiment & Eval Engine ─▶ MongoDB",
    stack: ["React", "Node.js", "Python", "MongoDB", "JavaScript"],
    decisions: [
      "Built a clean separation between interactive frontend lab modules and backend evaluation/analytics endpoints.",
      "Prioritized responsive, low-friction UX so students could complete experiments reliably across campus and home networks.",
    ],
    llmIntegration: "Full-stack product engineering (non-LLM core simulation & evaluation workflows).",
    backendDb:
      "MongoDB storing user progress, experiment submissions, and evaluation analytics served via Node.js and Python services.",
    deployment: "Live in production on Vercel (psit-virtual-lab.vercel.app).",
    liveUrl: "https://psit-virtual-lab.vercel.app/",
    githubUrl: null,
  },
];

export const AI_CAPABILITIES = [
  {
    category: "Agentic AI",
    summary: "Designing stateful, tool-using agents with deterministic verification.",
    skills: [
      { name: "AI Agents", level: "Production" },
      { name: "Multi-Agent Workflows", level: "Project" },
      { name: "Workflow Orchestration", level: "Production" },
      { name: "Tool Calling & Structured Output", level: "Project" },
      { name: "LangGraph", level: "Familiar" },
    ],
  },
  {
    category: "LLM Engineering",
    summary: "Building grounded retrieval pipelines and disciplined prompt architectures.",
    skills: [
      { name: "Retrieval-Augmented Generation (RAG)", level: "Production" },
      { name: "LangChain", level: "Project" },
      { name: "Embeddings & Vector Search (FAISS / pgvector)", level: "Project" },
      { name: "Prompt Engineering", level: "Production" },
      { name: "LLM Integration (OpenAI / Gemini / Claude)", level: "Production" },
      { name: "Context Management", level: "Production" },
    ],
  },
  {
    category: "AI Infrastructure",
    summary: "Backend services, caching, data persistence, and cloud deployment.",
    skills: [
      { name: "FastAPI", level: "Production" },
      { name: "PostgreSQL", level: "Production" },
      { name: "Redis", level: "Production" },
      { name: "API Development & Backend Architecture", level: "Production" },
      { name: "Cloud Deployment (Vercel / Render / OCI)", level: "Production" },
      { name: "Docker", level: "Familiar" },
      { name: "CI/CD", level: "Familiar" },
    ],
  },
  {
    category: "Applied AI",
    summary: "Core ML, deep learning, vision, and research-grade experimentation.",
    skills: [
      { name: "Python", level: "Production" },
      { name: "Machine Learning", level: "Production" },
      { name: "Deep Learning (PyTorch / TensorFlow)", level: "Project" },
      { name: "NLP", level: "Project" },
      { name: "Computer Vision (OpenCV / CNNs / ViTs)", level: "Project" },
      { name: "Generative AI", level: "Production" },
    ],
  },
];

export const ENGINEERING_PHILOSOPHY = [
  {
    title: "System Architecture & Scalability",
    detail:
      "Treat LLMs as one component inside a well-typed backend. Separate ingestion, retrieval, inference, and persistence so each layer scales and fails independently.",
  },
  {
    title: "Reliable Agent Orchestration",
    detail:
      "Prefer bounded, inspectable agent steps—like Plan, Execute, Verify in DataSage AI—over unconstrained loops that silently compound errors.",
  },
  {
    title: "Memory & Context Management",
    detail:
      "Pair relational stores (PostgreSQL) with low-latency caches (Redis) and scoped vector retrieval (pgvector/FAISS) so agents retain relevant state without context bloat.",
  },
  {
    title: "Security & Responsible Data Handling",
    detail:
      "Enforce role-based access control, sandboxed code execution, confirmation-gated actions, and strict jurisdiction/tenant filtering on retrieved documents.",
  },
  {
    title: "Evaluation & Reliability",
    detail:
      "Verify LLM outputs against deterministic computation, schema validation, and explicit source grounding before surfacing claims to end users.",
  },
  {
    title: "Observability & Monitoring",
    detail:
      "Log intermediate reasoning traces, retrieval hits, and execution latencies so failures in multi-step pipelines are debuggable rather than opaque.",
  },
  {
    title: "Inference Efficiency & Cost Optimisation",
    detail:
      "Cache repeated lookups in Redis, chunk documents thoughtfully, and route deterministic tasks to Python or SQL instead of spending LLM tokens.",
  },
];

export const CREDIBILITY_HIGHLIGHTS = [
  { label: "DSA & Problem Solving", value: "650+ Problems · 4★ HackerRank" },
  { label: "Indian Patents", value: "3 Published Applications" },
  { label: "Research Publication", value: "Springer Nature LNEE (EACE '25)" },
  { label: "HackerRank Orchestrate", value: "Rank #198 / 4,094 (Top 5%)" },
];

export const PATENTS = [
  {
    number: "202611121238 A",
    title:
      "Adaptive Hybrid Metaheuristic Optimization Framework for Parameter Selection",
    status: "Published Indian Patent · Issued Nov 27, 2026 (Filed Oct 9, 2026)",
    summary:
      "Co-inventor. Integrates PSO, GWO, WOA, GA, and HHO under an Adaptive Supervisory Controller that dynamically adjusts algorithm selection based on convergence behavior.",
    tags: ["Co-Inventor", "Metaheuristic Optimization", "Supervisory Control"],
    url: "https://drive.google.com/file/d/1RSlEdXS1qHUZMNnWKhP5QssraRD07IAS/view?usp=sharing",
  },
  {
    number: "202611047897 A",
    title:
      "Adaptive DNA Sequence Analysis Using Entropy-Driven Byte Latent Transformer (BLT) and CNN Fusion for Clinical Antibiotic Resistance Prediction",
    status: "Published in Indian Patent Journal · Issued May 22, 2026",
    summary:
      "Combines Byte Latent Transformer (BLT), CNNs, and Shannon entropy-based dynamic genomic patching for interpretable clinical antibiotic resistance prediction.",
    tags: ["Byte Latent Transformer", "CNN Fusion", "Genomics AI"],
    url: "https://drive.google.com/file/d/1DecTXE6ZdkgAFf80ubH9dnJOWbcpIbpI/view?usp=sharing",
  },
  {
    number: "202511114123 A",
    title: "Driver Alert System Integrated into a Steering Wheel",
    status: "Published Indian Patent · Issued Jan 9, 2026",
    summary:
      "Co-inventor. Steering-wheel-integrated real-time safety system monitoring driver hand presence via touch and pressure sensors (TechExpo 2025 Excellent Grade).",
    tags: ["Embedded Sensors", "Real-Time Safety", "Co-Inventor"],
    url: "https://drive.google.com/file/d/1luOdBpsmXj7duqHTvtDQiHiKXjaxGI3j/view?usp=sharing",
  },
];

export const PUBLICATIONS = [
  {
    venue: "Springer Nature · Lecture Notes in Electrical Engineering (LNEE)",
    title:
      "Transformer-Enhanced CNN Framework for Automated Skin Cancer Classification",
    date: "Aug 2, 2026 · Proceedings of EACE 2025",
    summary:
      "Cross-architectural benchmark of Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) under unified training and preprocessing regimes for automated skin lesion classification.",
    tags: ["Springer Nature", "Vision Transformers", "CNN", "Medical AI"],
    url: "https://link.springer.com/chapter/10.1007/978-3-032-27343-7_35",
  },
];

export const LINKEDIN_POSTS = [
  {
    date: "Dec 2026",
    title: "TechExpo 2025 Excellent Grade & IIT Kanpur Virtual Labs Felicitation",
    summary:
      "Awarded Excellent Grade at PSIT Kanpur TechExpo for leading 'Smart Life-Saving Steering' and felicitated as team leader for the IIT Kanpur Virtual Labs initiative.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7537972919772233729/",
  },
  {
    date: "Nov 2026",
    title: "Published Indian Patent Application (202611121238 A)",
    summary:
      "Announced co-inventorship on the Adaptive Hybrid Metaheuristic Optimization Framework combining PSO, GWO, WOA, GA, and HHO.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7534697893677547521/",
  },
  {
    date: "Oct 2026",
    title: "HackerRank Orchestrate — Rank #198 / 4,094 Participants",
    summary:
      "Placed in the top 5% in the HackerRank Orchestrate AI agents and autonomous workflows challenge.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7523065670750789632/",
  },
  {
    date: "Oct 2026",
    title: "Joined Mirai Alpha as AI Engineering Intern",
    summary:
      "Started building AI-powered GTM Intelligence, Signal Scout Agents, and demand intelligence systems in Bengaluru.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7516592974441648128/",
  },
];

export const EXPERIENCES = [
  {
    company: "Mirai Alpha",
    role: "AI Engineer Intern",
    duration: "Oct 2026 – Present",
    location: "Bengaluru, Karnataka · Hybrid",
    current: true,
    highlights: [
      "Building an AI-powered Go-To-Market (GTM) Intelligence Platform focused on market research, signal discovery, and demand intelligence.",
      "Designing a Signal Scout Agent to identify emerging market trends, industry developments, and business opportunities.",
      "Exploring Google Search trends, AI-driven demand signals, and cloud demand indicators while evaluating external data providers and APIs.",
      "Architecting hybrid AI agent workflows backed by PostgreSQL and Redis caching strategies for structured storage and context retention.",
    ],
  },
  {
    company: "Indian Institute of Technology, Kharagpur",
    role: "AI/ML Intern",
    duration: "Jun 2026 – Jul 2026",
    location: "Dept. of Industrial Engineering · Remote",
    current: false,
    highlights: [
      "Completed a 5-week AI/ML internship under IIT Kharagpur faculty guidance.",
      "Worked on Python-based data analysis, machine learning model development, and experimental evaluation.",
    ],
  },
  {
    company: "SmartBridge Indonesia",
    role: "Artificial Intelligence Intern (Google for Developers)",
    duration: "Feb 2026 – Apr 2026",
    location: "Remote",
    current: false,
    highlights: [
      "Completed virtual AI internship supported by Google for Developers, focusing on machine learning, data preprocessing, and applied AI models.",
    ],
  },
  {
    company: "Indian Institute of Technology, Kanpur",
    role: "Student Research Associate",
    duration: "Oct 2025 – Mar 2026",
    location: "Kanpur · Hybrid",
    current: false,
    highlights: [
      "Developed ML-integrated simulation pipelines supporting Virtual Reality Lab – Phase III experiments, improving accuracy and reproducibility.",
      "Authored technical documentation and mentored junior researchers across VR and ML workflows.",
    ],
  },
  {
    company: "IEEE PSIT Student Branch",
    role: "Research Associate and Chair",
    duration: "Jul 2025 – Feb 2026",
    location: "PSIT Kanpur · On-site",
    current: false,
    highlights: [
      "Chaired IEEE PSIT Student Branch & IEEE Computer Society PSIT; led AI/ML and cloud project teams and mentored peers in DSA & ML.",
      "Organized technical workshops and research-driven engineering events.",
    ],
  },
  {
    company: "Smart India Hackathon",
    role: "Student Coordinator (Software Edition)",
    duration: "Sep 2025 – Dec 2025",
    location: "SIH 2025 Grand Finale",
    current: false,
    highlights: [
      "Coordinated participants, mentors, and logistics during the SIH 2025 Software Edition Grand Finale.",
    ],
  },
  {
    company: "IBM (PBEL Virtual Internship)",
    role: "Generative AI Intern",
    duration: "May 2025 – Jul 2025",
    location: "Remote",
    current: false,
    highlights: [
      "Completed IBM Developer Skills Network PBEL Virtual Internship in Generative AI with hands-on prompt engineering and evaluation projects.",
    ],
  },
];

export const PROJECTS = [
  {
    title: "DataSage AI",
    category: "ai-agents",
    description:
      "Agentic Data Research Analyst for CSV & Excel — Plan, Execute, Verify, and Explain with deterministic computation and evidence-grounded insights.",
    techStack: ["Python", "Agentic AI", "Deterministic Eval", "Vercel"],
    liveUrl: "https://data-sage-ai-rho.vercel.app",
    githubUrl: "https://github.com/gagandeepsingh76/DataSage-AI",
  },
  {
    title: "BuildWise AI",
    category: "ai-agents",
    description:
      "Jurisdiction-aware construction and building code advisor using RAG, FastAPI, Next.js, and Supabase pgvector.",
    techStack: ["Python", "FastAPI", "RAG", "Next.js", "Supabase"],
    liveUrl: "https://buildwise-ai-two.vercel.app",
    githubUrl: "https://github.com/gagandeepsingh76/buildwise-ai",
  },
  {
    title: "Canonical Clinical Intelligence",
    category: "ai-agents",
    description:
      "AI-powered clinical intelligence platform for processing fragmented healthcare records into structured, normalized, and queryable clinical data.",
    techStack: ["Python", "Clinical NLP", "Data Normalization"],
    liveUrl: "https://canonical-clinical-intelligence.vercel.app",
    githubUrl:
      "https://github.com/gagandeepsingh76/canonical-clinical-intelligence",
  },
  {
    title: "AI Code Grading Portal",
    category: "ai-agents",
    description:
      "Code grading and doubt resolution portal with secure sandbox execution, deterministic grading, Gemini AI feedback, and teacher approval workflow.",
    techStack: ["TypeScript", "Gemini AI", "Sandbox Execution", "Next.js"],
    liveUrl: "https://ai-code-grading-portal.vercel.app",
    githubUrl: "https://github.com/gagandeepsingh76/ai-code-grading-portal",
  },
  {
    title: "Adaptive Learning AI",
    category: "ai-agents",
    description:
      "AI-powered adaptive learning platform with personalized roadmap generation, RAG-based chat, and progress tracking using FastAPI, Next.js, Gemini, and ChromaDB.",
    techStack: ["FastAPI", "Next.js", "ChromaDB", "Gemini"],
    liveUrl: "https://adaptive-learning-ai-psi.vercel.app",
    githubUrl: "https://github.com/gagandeepsingh76/Adaptive-Learning-AI",
  },
  {
    title: "ParcelPilot AI Support Agent",
    category: "ai-agents",
    description:
      "Customer support and operations agent with document retrieval, structured data tools, RBAC, proactive issue detection, and confirmation-based actions.",
    techStack: ["Python", "RAG", "Tool Use", "RBAC"],
    liveUrl: "https://parcelpilot-frontend.vercel.app",
    githubUrl:
      "https://github.com/gagandeepsingh76/parcelpilot-ai-support-agent",
  },
  {
    title: "Artist Intelligence Recommendation System",
    category: "ai-agents",
    description:
      "Analyzes artist portfolios, extracts hirer requirements, and generates evidence-backed, explainable Top-2 recommendations with dynamic re-ranking.",
    techStack: ["Python", "Explainable AI", "Re-ranking"],
    liveUrl: "https://artist-intelligence-recommendation.vercel.app",
    githubUrl:
      "https://github.com/gagandeepsingh76/artist-intelligence-recommendation-system",
  },
  {
    title: "TrackFlow AI Analytics Platform",
    category: "fullstack",
    description:
      "Full-stack user analytics platform featuring event tracking, session analytics, user journeys, heatmaps, and MongoDB-backed event storage.",
    techStack: ["TypeScript", "MongoDB", "Real-Time Analytics"],
    liveUrl: "https://causalfunnel-user-analytics-web.vercel.app",
    githubUrl:
      "https://github.com/gagandeepsingh76/TrackFlow-AI-Real-Time-User-Analytics-Platform",
  },
  {
    title: "ALT Legal Aid Platform",
    category: "fullstack",
    description:
      "Bilingual AI-powered legal aid and case management platform with case intelligence, hearing management, Hindi support, and adaptive accessibility themes.",
    techStack: ["TypeScript", "Bilingual AI", "Case Workflows"],
    liveUrl: "https://alt-legal-aid-platform.vercel.app",
    githubUrl: "https://github.com/gagandeepsingh76/ALT-Legal-Aid-Platform",
  },
  {
    title: "Hybrid ASCII Deepfake Detection",
    category: "ml-vision",
    description:
      "Dual-stream ML architecture combining CNNs (EfficientNet) and LSTMs with real-time video preprocessing and ASCII representation for deepfake detection.",
    techStack: ["PyTorch", "OpenCV", "EfficientNet", "LSTM"],
    liveUrl: "https://ascii-deepfake-detection.netlify.app/",
    githubUrl: "https://github.com/gagandeepsingh76/DEEPFAKE-DETECTOR",
  },
  {
    title: "Glance Fashion Retrieval",
    category: "ml-vision",
    description:
      "Multimodal fashion image retrieval using OpenCLIP, BLIP, and FAISS for natural-language visual search.",
    techStack: ["OpenCLIP", "BLIP", "FAISS", "Multimodal"],
    githubUrl: "https://github.com/gagandeepsingh76/Glance_Fashion_Retrieval",
  },
  {
    title: "Diabetic Retinopathy Quantum Learning",
    category: "ml-vision",
    description:
      "Quantifies diabetic retinopathy severity from retinal medical imagery using hybrid quantum-classical machine learning.",
    techStack: ["Quantum ML", "Python", "Medical Imaging"],
    githubUrl:
      "https://github.com/gagandeepsingh76/Diabetic-Eye-Retinopathy-Quantum-Learning",
  },
  {
    title: "Virtual Smart Classroom (IIT Kanpur)",
    category: "ml-vision",
    description:
      "VR-based teaching modules with real-time collaboration and immersive simulations developed as part of an IIT Kanpur research initiative.",
    techStack: ["Unity", "Blender", "C#", "VR Simulation"],
    githubUrl:
      "https://github.com/gagandeepsingh76/Virtual-Reality-Labs-IIT-Kanpur.git",
  },
  {
    title: "Lung & Colon Cancer Classification",
    category: "ml-vision",
    description:
      "Deep learning classification of lung and colon histopathology images with interactive Streamlit deployment.",
    techStack: ["Deep Learning", "Histopathology", "Streamlit"],
    githubUrl:
      "https://github.com/gagandeepsingh76/lung-colon-cancer-classification",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Amazon ML Summer School 2025",
    issuer: "Amazon",
    date: "Sep 2025",
    credentialId: null,
    driveLink:
      "https://drive.google.com/file/d/1cw5lyXGJhpI4H-sC-8rnj9La-gy7B5bi/view?usp=sharing",
    skills: ["Supervised & Unsupervised ML", "LLMs", "Causal Inference", "RL"],
  },
  {
    title: "Machine Learning I",
    issuer: "Columbia University",
    date: "Sep 2025",
    credentialId: "161631607",
    driveLink:
      "https://drive.google.com/file/d/1j3yt0DSLtzlgdAPnsqpxMNICBDvFSdxV/view?usp=sharing",
    skills: ["Machine Learning", "CNNs", "Deep Learning"],
  },
  {
    title: "OCI 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    date: "Aug 2025 · Exp Sep 2027",
    credentialId: "102459165OCI25GAIOCP",
    driveLink:
      "https://drive.google.com/file/d/1VMt1EesxCq1hOuxmo9R63VbEd-SJmH-B/view?usp=sharing",
    skills: ["Generative AI", "OCI", "LLM Deployment"],
  },
  {
    title: "OCI 2025 Certified Data Science Professional",
    issuer: "Oracle",
    date: "Sep 2025 · Exp Sep 2027",
    credentialId: "102472419OCI25DTYFG",
    driveLink:
      "https://drive.google.com/file/d/1h1CC-22wsyAY5nGfuXQSB_-eySFDOkMf/view?usp=sharing",
    skills: ["Data Science", "OCI", "MLOps"],
  },
  {
    title: "OCI 2025 Certified DevOps Professional",
    issuer: "Oracle",
    date: "Sep 2025 · Exp Sep 2027",
    credentialId: "102472419OCI25DOTREG",
    driveLink:
      "https://drive.google.com/file/d/1Z6ds_c1bEGJSysFBViuz8VPAjm6wgu22/view?usp=sharing",
    skills: ["DevOps", "CI/CD", "Cloud Infrastructure"],
  },
  {
    title: "Quantum Computing Intensive",
    issuer: "C-DAC & IIT Roorkee (MeitY)",
    date: "May 2025",
    credentialId: "CDACH/QML/2522",
    driveLink:
      "https://drive.google.com/file/d/1GHR1TDjnmpHaeYn0pzpAi12JkD6RqNMP/view?usp=sharing",
    skills: ["Quantum Computing", "Quantum Algorithms"],
  },
  {
    title: "Data Science with Python",
    issuer: "Wipro",
    date: "Aug 2026",
    credentialId: "TNext-SE-2026-DS_261910123",
    driveLink: "https://www.linkedin.com/in/gagandeep1278/details/certifications/",
    skills: ["Data Science", "Python"],
  },
  {
    title: "Outstanding Performance – AI Interview",
    issuer: "micro1",
    date: "Jul 2026",
    credentialId: null,
    driveLink: "https://www.linkedin.com/in/gagandeep1278/details/certifications/",
    skills: ["AI Engineering", "Technical Evaluation"],
  },
  {
    title: "PBEL Virtual Internship in Generative AI",
    issuer: "IBM",
    date: "Jul 2025",
    credentialId: "87f6a9a29ac445f48027ed3bf0cb3f96",
    driveLink:
      "https://drive.google.com/file/d/1gkwwF4dyYnYQhbDl9wJOgtjBgq1ygrbw/view?usp=sharing",
    skills: ["Generative AI", "Prompt Engineering"],
  },
  {
    title: "Generative AI Governance: Responsible AI CoE",
    issuer: "Udemy",
    date: "Oct 2025",
    credentialId: "UC-9204072f-1c15-4c3e-a7c4-6c8aef730b5a",
    driveLink: "https://ude.my/UC-9204072f-1c15-4c3e-a7c4-6c8aef730b5a",
    skills: ["AI Governance", "Risk Management"],
  },
  {
    title: "Master Data Analysis with Python",
    issuer: "Udemy",
    date: "Dec 2025",
    credentialId: "UC-6c54e188-ae46-4608-beb1-f2692cf411ce",
    driveLink:
      "https://www.udemy.com/certificate/UC-6c54e188-ae46-4608-beb1-f2692cf411ce",
    skills: ["Data Analysis", "Python", "Pandas"],
  },
  {
    title: "AI Literacy",
    issuer: "IBM",
    date: "Nov 2025",
    credentialId: null,
    driveLink: "https://www.credly.com/go/9mUI7wWs",
    skills: ["AI Concepts", "Responsible AI"],
  },
];

export const EDUCATION = [
  {
    institution: "PSIT Kanpur (Pranveer Singh Institute of Technology)",
    degree: "B.Tech, Information Technology · Grade 8.2 / 10",
    duration: "Oct 2023 – Jun 2027 · IEEE PSIT Chair",
  },
  {
    institution: "Kendriya Vidyalaya Sangathan",
    degree: "Intermediate, Science",
    duration: "Jul 2010 – Mar 2022",
  },
];
