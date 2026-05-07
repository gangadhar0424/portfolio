export const profile = {
  name: "Gangadhara Reddy Nallakaluva",
  shortName: "Gangadhar Reddy",
  role: "AI / ML Engineer",
  tagline:
    "Building intelligent systems with LLMs, deep learning, and modern web stacks.",
  location: "Hyderabad, India",
  email: "gangadharreddy0424@gmail.com",
  phone: "+91 6303607313",
  linkedin: "https://www.linkedin.com/in/gangadhar-reddy0424",
  github: "https://github.com/gangadhar0424",
  resumeUrl: "/Resume.pdf",
  photoUrl: "/profile.png",
  bio: [
    "I am a final-year B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning at Malla Reddy University, Hyderabad.",
    "My focus is on designing intelligent systems that combine large language models, deep learning, and clean engineering. I have shipped end-to-end products spanning multi-agent AI workflows, retrieval-augmented question answering over documents, computer-vision pipelines, and full-stack web applications.",
    "I am currently an AIML Intern at SRIA Infotech, where I am building a role-based AI learning platform with Streamlit, integrating Claude API and Ollama for document-grounded interactions, summarization, and assessment generation.",
  ],
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export type SkillCategory = {
  name: string;
  items: { name: string; level: number }[];
};

export const skills: SkillCategory[] = [
  {
    name: "AI & Machine Learning",
    items: [
      { name: "Machine Learning", level: 88 },
      { name: "Deep Learning", level: 85 },
      { name: "Natural Language Processing", level: 86 },
      { name: "Large Language Models", level: 90 },
      { name: "Prompt Engineering", level: 92 },
      { name: "Retrieval-Augmented Generation", level: 84 },
    ],
  },
  {
    name: "Languages",
    items: [
      { name: "Python", level: 92 },
      { name: "Java", level: 70 },
      { name: "TypeScript", level: 72 },
      { name: "JavaScript", level: 78 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    name: "Libraries & Frameworks",
    items: [
      { name: "TensorFlow", level: 80 },
      { name: "Scikit-learn", level: 85 },
      { name: "Pandas / NumPy", level: 90 },
      { name: "FastAPI", level: 80 },
      { name: "Streamlit", level: 88 },
      { name: "React / Next.js", level: 70 },
    ],
  },
  {
    name: "Databases & Tools",
    items: [
      { name: "MongoDB", level: 78 },
      { name: "ChromaDB / Vector DBs", level: 82 },
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Excel", level: 80 },
    ],
  },
];

export const orbitSkills = [
  "Python",
  "TensorFlow",
  "PyTorch",
  "LLMs",
  "RAG",
  "NLP",
  "FastAPI",
  "Streamlit",
  "ChromaDB",
  "MongoDB",
  "React",
  "Next.js",
  "Claude",
  "Gemini",
  "Ollama",
  "Groq",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "Prompt Eng.",
];

export type ProjectCategory =
  | "LLM"
  | "Deep Learning"
  | "Full-Stack"
  | "Computer Vision"
  | "RAG"
  | "Frontend"
  | "Multi-Agent"
  | "Prompt Engineering";

export type Project = {
  slug: string;
  title: string;
  short: string;
  description: string;
  highlights: string[];
  stack: string[];
  categories: ProjectCategory[];
  github: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "warehouse-management-system",
    title: "AI-Powered Grain Warehouse Management System",
    short:
      "Multi-agent grain warehouse platform with role-based access, AI advisory, and integrated payments.",
    description:
      "An end-to-end warehouse management system for grain storage operations, built on the MERN stack with real-time updates over Socket.IO and JWT-secured role-based access for owners, managers, and staff. The platform layers a multi-agent AI advisory module on top of routine warehouse workflows — receipts, inventory, and transactions — to surface storage guidance, loan-risk indicators, and locality-specific market price information.",
    highlights: [
      "Designed a multi-agent AI system connected to Google's Gemini API for storage advisory, loan-risk assessment, and market-price intelligence.",
      "Implemented role-based authentication with JWT and bcrypt, alongside receipt generation and operational workflow management.",
      "Integrated Razorpay payment gateway and SMTP email services for digital transactions and automated notifications.",
    ],
    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "React",
      "Socket.IO",
      "Material-UI",
      "JWT",
      "Google Gemini API",
      "Razorpay",
    ],
    categories: ["Multi-Agent", "Full-Stack", "LLM", "Prompt Engineering"],
    github:
      "https://github.com/gangadhar0424/Warehouse-management-system/tree/new-branch",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    slug: "fit-finder-ai",
    title: "Fit Finder AI — Resume Screening & Interview Workflow",
    short:
      "AI-powered platform that screens resumes against job descriptions and auto-generates interviews.",
    description:
      "A recruiter-facing application that automates the early stages of hiring: parsing resumes, comparing them against a job description, and producing a structured fit assessment along with a tailored set of interview questions. The system pairs a TypeScript Next.js front end with a Node/Express API and a Python Flask service that orchestrates LLM calls, persisting analyses to PostgreSQL for downstream review.",
    highlights: [
      "Designed a three-stage AI pipeline — job-description analysis, resume evaluation, and interview-question generation — using the Groq API for low-latency LLM inference.",
      "Built a TypeScript Next.js front end with a hybrid Node/Express + Flask backend to separate web concerns from model orchestration.",
      "Persisted screening results in PostgreSQL to enable reviewable, auditable hiring decisions across sessions.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "Flask",
      "PostgreSQL",
      "Groq API",
      "LLM",
    ],
    categories: ["LLM", "Full-Stack", "Prompt Engineering"],
    github: "https://github.com/gangadhar0424/Fit-Finder-AI",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    slug: "school-llm",
    title: "School LLM — Document-Grounded Learning Platform",
    short:
      "Local LLM platform for PDF question answering, quizzes, summaries, and audio.",
    description:
      "An educational platform that lets students upload course PDFs and interact with them through a fully local language-model stack. The application supports semantic question answering, quiz generation with adjustable difficulty, document summarization, and text-to-speech playback, while administrators can monitor user activity and uploads from a dedicated panel.",
    highlights: [
      "Implemented token-aware PDF chunking and semantic retrieval over a ChromaDB vector index using Sentence-Transformer embeddings.",
      "Routed inference through a local Ollama server (Llama 3.1 8B) so that documents never leave the host machine, addressing data-privacy constraints in education.",
      "Built generation pipelines for quizzes, summaries, and video scripts grounded in the uploaded materials, with pyttsx3 driving on-device text-to-speech.",
    ],
    stack: [
      "FastAPI",
      "MongoDB",
      "Ollama",
      "ChromaDB",
      "Sentence-Transformers",
      "PyMuPDF",
      "Python",
    ],
    categories: ["LLM", "RAG", "Prompt Engineering"],
    github: "https://github.com/gangadhar0424/school-llm",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    slug: "ddr-ai-builder",
    title: "DDR AI Builder — Diagnostic Report Generator",
    short:
      "LLM-driven report builder that fuses inspection and thermal PDFs into client-ready diagnostics.",
    description:
      "An automation tool for building inspection professionals that ingests inspection and thermal-imaging PDFs and produces a unified, client-ready diagnostic report. The system uses LLMs to extract structured observations, embeddings to merge findings across documents, and a templating layer to render branded PDF output, replacing what is otherwise a manual, error-prone document-assembly task.",
    highlights: [
      "Engineered a semantic merge engine using Sentence-Transformers and greedy bipartite matching to correlate observations across reports beyond keyword overlap.",
      "Implemented LLM-powered conflict detection that distinguishes genuine contradictions between reports from complementary information before synthesis.",
      "Designed a multi-signal image-mapping algorithm that ranks extracted images by area similarity, caption similarity, page proximity, and reference matching.",
    ],
    stack: [
      "Streamlit",
      "OpenAI GPT-4o",
      "Anthropic Claude",
      "Google Gemini",
      "Sentence-Transformers",
      "PyMuPDF",
      "WeasyPrint",
      "Pydantic",
    ],
    categories: ["LLM", "RAG", "Prompt Engineering"],
    github: "https://github.com/gangadhar0424/DDR-AI-Builder",
    accent: "from-orange-500 to-rose-500",
  },
  {
    slug: "excel-analytics-platform",
    title: "Excel Analytics Platform",
    short:
      "Full-stack workspace for uploading Excel/CSV data and generating interactive visualizations.",
    description:
      "A full-stack analytics workspace where users can upload Excel and CSV files and explore them through interactive bar, line, pie, and scatter charts. The platform provides JWT-secured authentication, role management, and a file dashboard that lets analysts revisit prior datasets without re-uploading source files.",
    highlights: [
      "Built a React + Vite single-page application with Redux state management and Tailwind CSS for the analytics dashboard.",
      "Implemented an Express + MongoDB backend supporting .xlsx, .xls, and .csv parsing with JWT-based authentication and role assignment.",
      "Designed the platform with a clear extension path toward LLM-driven natural-language querying and automated insight generation.",
    ],
    stack: [
      "React",
      "Vite",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    categories: ["Full-Stack"],
    github: "https://github.com/gangadhar0424/Excel-Analytics-Platform",
    accent: "from-lime-500 to-emerald-500",
  },
  {
    slug: "image-caption-generator",
    title: "Image Caption Generator",
    short:
      "Vision-language model that produces natural-language captions for arbitrary images.",
    description:
      "A vision-language application that generates contextual natural-language descriptions for input images. The project explores both a classical CNN-LSTM encoder-decoder architecture and a transformer-based ViT-GPT2 model, comparing the quality of grounded language produced by each approach on photographic inputs.",
    highlights: [
      "Implemented a CNN-LSTM encoder-decoder pipeline as a baseline for image-to-text generation.",
      "Integrated the ViT-GPT2 transformer model to improve scene understanding and produce more fluent, contextually aligned captions.",
      "Combined deep-learning feature extraction with NLP decoding to deliver an end-to-end captioning experience served from a Python web layer.",
    ],
    stack: ["Python", "ViT-GPT2", "CNN-LSTM", "Hugging Face Transformers", "Flask"],
    categories: ["Computer Vision", "Deep Learning"],
    github: "https://github.com/gangadhar0424/image_caption_generator",
    accent: "from-pink-500 to-rose-500",
  },
  {
    slug: "speech-emotion-detection",
    title: "Speech Emotion Recognition",
    short:
      "LSTM-based recognizer that classifies emotion from raw speech audio.",
    description:
      "A speech-emotion-recognition system that predicts the speaker's affective state — joy, sadness, anger, fear, and related categories — directly from audio. Trained on the RAVDESS dataset, the model relies on hand-crafted spectral features fed into a recurrent network, demonstrating end-to-end audio classification with classical deep-learning techniques.",
    highlights: [
      "Trained an LSTM classifier on the RAVDESS speech-emotion dataset for multi-class affect recognition.",
      "Performed audio-feature extraction and preprocessing to improve the signal-to-noise ratio of the input representation.",
      "Packaged the trained model into a Flask web layer for browser-based inference on user-supplied audio.",
    ],
    stack: ["Python", "TensorFlow", "Keras", "Librosa", "RAVDESS", "Flask"],
    categories: ["Deep Learning"],
    github: "https://github.com/gangadhar0424/Speech-emotion-detection",
    accent: "from-indigo-500 to-purple-500",
  },
  {
    slug: "medi-reminder",
    title: "Medi Reminder",
    short:
      "Flask-based medication reminder application with persistent scheduling.",
    description:
      "A medication-reminder web application that lets users register medications and dosing schedules and surfaces timely reminders so prescribed regimens are followed accurately. The project pairs a lightweight Flask backend with HTML templates and SQLite-backed persistence, prioritizing reliability and a clean, unopinionated UI.",
    highlights: [
      "Designed a Flask backend with SQLite persistence for medication schedules, dosages, and reminder history.",
      "Built server-rendered HTML templates focused on accessibility for users who manage daily medication routines.",
      "Structured the codebase to support future extensions such as push notifications and refill tracking.",
    ],
    stack: ["Python", "Flask", "SQLite", "HTML", "CSS"],
    categories: ["Full-Stack"],
    github: "https://github.com/gangadhar0424/medi-remainder",
    accent: "from-sky-500 to-cyan-500",
  },
  {
    slug: "responsive-personal-blog-website",
    title: "Responsive Personal Blog",
    short:
      "Backend-free personal blog with authentication, authoring, and responsive design.",
    description:
      "A fully client-side blogging platform that supports authoring, editing, and deleting posts after authentication, without requiring a backend server. State is persisted to localStorage and image media is sourced from Unsplash, letting the application run entirely in the browser while still demonstrating user-permission boundaries between authors and readers.",
    highlights: [
      "Implemented a client-side authentication and authorization model where editing rights are scoped to a post's author.",
      "Designed a responsive Bootstrap 5 layout that adapts cleanly across desktop, tablet, and mobile viewports.",
      "Persisted blog state to localStorage and integrated the Unsplash API for high-quality cover imagery.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "localStorage", "Unsplash API"],
    categories: ["Frontend"],
    github: "https://github.com/gangadhar0424/Responsive-Personal-Blog-Website",
    accent: "from-amber-500 to-orange-500",
  },
];

export const experience = [
  {
    role: "AIML Intern",
    company: "SRIA Infotech Pvt. Ltd.",
    period: "Jan 2026 — Present",
    location: "Remote",
    bullets: [
      "Developing a role-based AI learning web application in Streamlit with user-specific feature gating and validated authentication flows.",
      "Integrated the Claude API and a local Ollama server to enable document-grounded interactions and AI-driven responses on user-uploaded materials.",
      "Built an LLM module that ingests PDF documents and supports question answering, summarization, and quiz generation, backed by vector search and prompt engineering.",
    ],
  },
] as const;

export const education = [
  {
    school: "Malla Reddy University",
    degree: "B.Tech in Computer Science (AI & ML)",
    period: "2022 — 2026",
    detail: "CGPA 8.39 / 10",
  },
  {
    school: "Sri Chaitanya Junior College",
    degree: "Board of Intermediate Education (MPC)",
    period: "2020 — 2022",
    detail: "85%",
  },
  {
    school: "Montessori High School",
    degree: "Board of Secondary Education",
    period: "2020",
    detail: "CGPA 9.97 / 10",
  },
] as const;

export const certifications = [
  {
    name: "Fundamentals of Machine Learning",
    issuer: "Microsoft",
  },
  {
    name: "Data Analytics",
    issuer: "Deloitte",
  },
  {
    name: "ChatGPT Prompt Engineering for Developers",
    issuer: "DeepLearning.AI",
  },
  {
    name: "Python for Everybody",
    issuer: "Coursera",
  },
] as const;
