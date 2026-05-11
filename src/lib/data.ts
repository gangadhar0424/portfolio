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
  | "Prompt Engineering"
  | "Automation";

export type Workflow = {
  name: string;
  steps: string[];
};

export type Project = {
  slug: string;
  title: string;
  short: string;
  description: string;
  problem: string;
  approach: string;
  features: string[];
  workflows: Workflow[];
  highlights: string[];
  stack: string[];
  categories: ProjectCategory[];
  github: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "resume-automation-agent",
    title: "AI Resume Automation Agent",
    short:
      "n8n pipeline that scrapes LinkedIn daily, tailors a Gemini-rewritten resume per posting, and emails the PDF.",
    description:
      "An end-to-end n8n automation that runs every morning to scrape relevant LinkedIn job postings, rewrite the user's resume with Google Gemini AI to match each job description, render a polished LaTeX PDF, and email the tailored applications. Supabase tracks processed jobs to prevent duplicate applications, and the whole pipeline runs unattended on a daily cron trigger so the user wakes up to fresh, role-specific resumes.",
    problem:
      "Job seekers spend two to three hours a day manually rewriting their resume for each posting they apply to. Templates help, but each role wants different keywords and emphasis — so the work stays slow, repetitive, and easy to skip when volume is high.",
    approach:
      "Orchestrated the full pipeline in n8n — Apify scrapes LinkedIn for matching listings, Google Docs supplies the base resume, Gemini rewrites it per job description, LaTeX renders the PDF, Supabase deduplicates against prior runs, and Gmail dispatches the result. A cron node runs the graph daily so the user wakes up to fresh, role-specific resumes already in their inbox.",
    features: [
      "Daily cron trigger at 7:00 AM that runs the full pipeline unattended.",
      "Apify-driven LinkedIn job scraper with configurable role, location, and posting-recency filters.",
      "Supabase-backed dedupe table that filters out jobs already processed in prior runs.",
      "Base resume sourced from a user-owned Google Doc, kept as the single source of truth.",
      "Per-job resume rewriting via Google Gemini, tuned to match the JD's keywords and emphasis.",
      "LaTeX-based PDF rendering for a polished, ATS-friendly output.",
      "Generated PDFs auto-uploaded to Google Drive for permanent archival.",
      "Gmail API delivery of each tailored resume to the user's inbox with the job link and a short summary.",
      "Idempotent runs — re-running the same day skips already-processed listings.",
      "JSON-exportable workflow (My_workflow.json) so the pipeline can be imported into any n8n instance.",
    ],
    workflows: [
      {
        name: "Daily run (full cycle)",
        steps: [
          "Cron node fires at 7:00 AM.",
          "Apify scrapes LinkedIn for jobs matching the configured filters (role, location, recency).",
          "Each scraped job is checked against the Supabase dedupe table; already-processed jobs are skipped.",
          "The base resume is pulled from the user's Google Doc.",
          "Gemini rewrites the resume against each new JD, emphasizing matching skills and keywords.",
          "LaTeX renders the tailored resume into a PDF.",
          "PDF is uploaded to Google Drive for archival.",
          "Gmail API emails the tailored PDF with the job link and a short summary.",
          "Job ID is written to Supabase so future runs skip it.",
        ],
      },
      {
        name: "Initial setup",
        steps: [
          "Import My_workflow.json into the user's n8n instance.",
          "Create the dedupe table in Supabase using the schema from the README.",
          "Wire credentials for Apify, Google Cloud (Docs / Drive / Gmail), Gemini, and Supabase.",
          "Edit the Apify search node with role title, location, and posting-recency filters.",
          "Activate the workflow; the cron schedule takes over from there.",
        ],
      },
    ],
    highlights: [
      "Built an end-to-end n8n workflow that scrapes LinkedIn daily, tailors a Gemini-rewritten resume per posting, and emails the result without any manual step.",
      "Implemented Supabase-based deduplication so the pipeline is idempotent across daily runs and never sends duplicate applications.",
      "Integrated five external services (Apify, Google Docs, Gemini, LaTeX renderer, Gmail) into a single orchestrated graph driven by a cron trigger.",
    ],
    stack: [
      "n8n",
      "Google Gemini API",
      "Apify",
      "Supabase",
      "Google Docs API",
      "Google Drive API",
      "Gmail API",
      "LaTeX",
    ],
    categories: ["Automation", "LLM", "Prompt Engineering"],
    github: "https://github.com/gangadhar0424/resume-Automation-",
    accent: "from-yellow-500 to-orange-500",
  },
  {
    slug: "warehouse-management-system",
    title: "AI-Powered Grain Warehouse Management System",
    short:
      "Multi-agent grain warehouse platform with role-based access, AI advisory, and integrated payments.",
    description:
      "An end-to-end warehouse management system for grain storage operations, built on the MERN stack with real-time updates over Socket.IO and JWT-secured role-based access for owners, managers, and staff. The platform layers a multi-agent AI advisory module on top of routine warehouse workflows — receipts, inventory, and transactions — to surface storage guidance, loan-risk indicators, and locality-specific market price information.",
    problem:
      "Small-to-mid grain warehouses run inventory, receipts, and customer storage advice on paper or fragmented spreadsheets, leaving operators to make loan, storage, and pricing decisions without market signals or real-time visibility.",
    approach:
      "Layered a multi-agent advisory module — Gemini-driven storage, loan-risk, and market-price agents — on top of MERN-based CRUD workflows. Socket.IO keeps owners, managers, and staff in sync; JWT scopes their permissions so the AI surface respects role boundaries.",
    features: [
      "Email/password sign-up and login with JWT-issued sessions and bcrypt-hashed credentials.",
      "Role-based access control with three tiers — Owner, Manager, and Staff — each scoped to a different feature set.",
      "Inventory dashboard with full CRUD over grain stock items (variety, quantity, lot, location).",
      "Digital receipt generation for incoming and outgoing stock with auto-numbering and PDF export.",
      "Transaction ledger that records every payment, dispatch, and adjustment against a customer account.",
      "Real-time inventory and transaction updates broadcast over Socket.IO so all logged-in roles see changes instantly.",
      "Storage Advisory agent (Gemini) that recommends optimal storage conditions for a given grain and lot size.",
      "Loan-Risk Assessment agent (Gemini) that scores a customer's storage history and outstanding balance for loan eligibility.",
      "Market-Price Intelligence agent (Gemini) that returns locality-specific price guidance to inform sale and storage decisions.",
      "Razorpay payment gateway integration for digital settlement of dues directly from the platform.",
      "SMTP-driven email notifications for receipt issuance, payment confirmation, and loan-status changes.",
      "Material-UI based responsive UI with separate workspaces per role.",
    ],
    workflows: [
      {
        name: "Stock intake (Staff → Owner)",
        steps: [
          "Staff member logs the arrival of a new grain consignment with weight, variety, and customer reference.",
          "System auto-issues a digital receipt, stores it against the customer ledger, and broadcasts the update over Socket.IO.",
          "Owner and Manager dashboards reflect the new stock instantly without a page refresh.",
          "An automated SMTP email with the receipt PDF is dispatched to the customer.",
        ],
      },
      {
        name: "AI advisory query",
        steps: [
          "An Owner or Manager opens the advisory panel and selects the agent (Storage / Loan-Risk / Market Price).",
          "The system collects context — current inventory, customer history, locality — and crafts a prompt for the Gemini API.",
          "Gemini's structured response is parsed and rendered as recommendations or a risk score.",
          "The query and response are logged for future reference and audit.",
        ],
      },
      {
        name: "Customer settlement & payment",
        steps: [
          "Owner triggers a settlement against an open customer balance.",
          "Razorpay checkout opens with the pre-filled amount and customer details.",
          "On successful payment, the transaction is recorded against the ledger and the receipt is regenerated.",
          "An SMTP confirmation email and a Socket.IO broadcast notify both the customer and any logged-in staff.",
        ],
      },
    ],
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
    problem:
      "Early-stage recruiting consumes hours per role on JD parsing, resume screening, and crafting candidate-specific interview questions — repetitive work that's high-stakes if rushed.",
    approach:
      "Split the system across a Next.js front end, a Node/Express API for web concerns, and a Python Flask service for LLM orchestration via Groq's low-latency inference. PostgreSQL persists each screening so hiring decisions stay auditable across sessions.",
    features: [
      "Recruiter sign-up and login backed by the Node/Express API.",
      "Job-description upload and structured analysis: extracts must-have skills, nice-to-haves, experience level, and seniority signals.",
      "Resume upload (PDF) with automated text extraction and section detection.",
      "Resume vs JD scoring engine that produces a numeric fit score plus a written rationale.",
      "Interview-question generator tuned to each candidate's gaps and strengths against the JD.",
      "PostgreSQL-backed audit trail — every screening, score, and generated question set is persisted with timestamps.",
      "Three-stage AI pipeline (analyze JD → evaluate resume → generate interview) orchestrated from the Python service.",
      "Groq API for low-latency LLM inference, chosen for sub-second turnaround on each pipeline stage.",
      "Hybrid backend split — Node/Express for auth and CRUD, Flask for model orchestration — to keep concerns isolated.",
      "TypeScript Next.js front end with typed API contracts end to end.",
    ],
    workflows: [
      {
        name: "Job description onboarding",
        steps: [
          "Recruiter pastes or uploads a job description into the new-role form.",
          "Next.js front end posts the JD to the Node/Express API, which persists it to PostgreSQL.",
          "The API forwards the JD to the Flask LLM service for analysis via Groq.",
          "Flask returns structured fields — required skills, experience years, role family — which are saved alongside the JD.",
        ],
      },
      {
        name: "Candidate evaluation",
        steps: [
          "Recruiter uploads a candidate resume PDF against an existing JD.",
          "Resume text is extracted and sent to the Flask service together with the structured JD.",
          "The LLM produces a fit score, a strengths-vs-gaps breakdown, and a written rationale.",
          "Result is persisted in PostgreSQL and rendered on the recruiter dashboard.",
        ],
      },
      {
        name: "Interview question generation",
        steps: [
          "Recruiter clicks 'generate interview' on a scored candidate.",
          "Flask service prompts the LLM with the JD, the resume, and the prior gap analysis.",
          "A tailored question set is produced — covering technical depth in matched skills and probing the identified gaps.",
          "Questions are saved against the candidate record and exported as a printable interview brief.",
        ],
      },
    ],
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
    problem:
      "Educational institutions want LLM-driven study tools over their own course materials, but can't send sensitive PDFs to commercial APIs due to data-privacy and licensing constraints.",
    approach:
      "All inference runs through a local Ollama server (Llama 3.1 8B) so documents never leave the host. ChromaDB + Sentence-Transformer embeddings handle retrieval; FastAPI exposes question-answering, quiz, summary, and TTS endpoints, with MongoDB tracking user activity for the admin panel.",
    features: [
      "Student account creation and login with MongoDB-backed user records.",
      "PDF upload with PyMuPDF-based text extraction.",
      "Token-aware chunking that respects sentence boundaries before embedding.",
      "Sentence-Transformer embeddings indexed in a ChromaDB vector store.",
      "Document-grounded question answering — every answer is conditioned on retrieved chunks from the user's own PDFs.",
      "Quiz generation with adjustable difficulty (easy / medium / hard) over selected sections.",
      "Document summarization at chapter and full-document granularity.",
      "Video-script generation that turns a section into narrated lesson content.",
      "On-device text-to-speech via pyttsx3 for accessible playback of any answer or summary.",
      "Fully local inference — Ollama running Llama 3.1 8B keeps every prompt and document on-host.",
      "Admin panel for monitoring uploads, query volume, and per-user activity.",
      "FastAPI-served endpoints for QA, quiz, summary, and TTS so the UI and any future client can share the same backend.",
    ],
    workflows: [
      {
        name: "Document ingestion",
        steps: [
          "Student uploads a course PDF through the FastAPI endpoint.",
          "PyMuPDF extracts text page-by-page; a token-aware chunker splits it on sentence boundaries.",
          "Sentence-Transformer embeddings are computed for each chunk and stored in ChromaDB with metadata (page, document id, user id).",
          "Upload metadata is logged in MongoDB so the admin panel can surface it.",
        ],
      },
      {
        name: "Document-grounded Q&A",
        steps: [
          "Student selects an uploaded document and types a question.",
          "Query is embedded; ChromaDB returns the top-k semantically relevant chunks.",
          "Retrieved chunks plus the question are formatted into a grounded prompt and sent to the local Ollama server.",
          "Llama 3.1 8B generates an answer that cites the retrieved context; pyttsx3 can read the answer aloud on demand.",
        ],
      },
      {
        name: "Quiz generation",
        steps: [
          "Student picks a document and chooses a difficulty level.",
          "System retrieves a representative span of chunks and prompts Llama 3.1 to produce a quiz JSON (questions + answers).",
          "Front end renders the quiz interactively; the student's responses are graded against the model's answer key.",
          "Quiz attempt is logged for the admin panel.",
        ],
      },
      {
        name: "Admin oversight",
        steps: [
          "Admin logs into the dedicated panel.",
          "MongoDB-backed dashboards show per-user upload counts, query volume, and quiz attempts.",
          "Admin can audit specific user activity to spot misuse or content-policy issues.",
        ],
      },
    ],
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
    problem:
      "Building-inspection professionals spend hours manually correlating findings between inspection PDFs and thermal-imaging reports, then assembling them into a single client-ready diagnostic — error-prone and hard to scale.",
    approach:
      "An LLM extracts structured observations from each PDF; a semantic-merge engine (Sentence-Transformers + greedy bipartite matching) correlates findings across reports beyond keyword overlap, with LLM-driven conflict detection separating real contradictions from complementary information before synthesis.",
    features: [
      "Streamlit interface for inspectors to upload paired inspection and thermal-imaging PDFs.",
      "PyMuPDF-based extraction of text blocks and embedded images from each PDF.",
      "Pydantic-validated structured observation schema produced by an LLM from raw report text.",
      "Multi-LLM support — the same observation-extraction prompt can be routed through GPT-4o, Claude, or Gemini.",
      "Semantic-merge engine that uses Sentence-Transformer embeddings and greedy bipartite matching to pair observations across the two reports beyond keyword overlap.",
      "LLM-driven conflict-detection step that distinguishes genuine contradictions from complementary information before merging.",
      "Multi-signal image-mapping algorithm that ranks extracted images by area similarity, caption similarity, page proximity, and reference matching.",
      "WeasyPrint-based templating layer that renders the merged findings into a branded, client-ready PDF.",
      "Per-run audit log capturing which LLM was used, which observations merged, and which conflicts were flagged.",
    ],
    workflows: [
      {
        name: "Report ingestion",
        steps: [
          "Inspector uploads the inspection PDF and the corresponding thermal-imaging PDF in the Streamlit UI.",
          "PyMuPDF extracts text blocks, page numbers, captions, and embedded images from both files.",
          "Each PDF is passed independently to the chosen LLM (GPT-4o / Claude / Gemini) with a structured-output prompt.",
          "The LLM returns a Pydantic-validated list of observations, each tied back to a page and a region.",
        ],
      },
      {
        name: "Semantic merge & conflict detection",
        steps: [
          "Sentence-Transformer embeddings are computed for every observation across both reports.",
          "A greedy bipartite matcher pairs observations whose embeddings exceed a similarity threshold.",
          "An LLM second-pass evaluates each candidate pair and tags it as 'merge', 'conflict', or 'complementary'.",
          "Genuine conflicts are surfaced for inspector review; complementary findings are auto-merged.",
        ],
      },
      {
        name: "Image mapping & report rendering",
        steps: [
          "For each merged observation, the image-mapping algorithm ranks candidate images by area, caption, page proximity, and reference matching.",
          "The top-ranked image is attached to the observation in the output document.",
          "WeasyPrint renders the assembled findings, observations, and images into a branded PDF.",
          "Inspector downloads the final report or sends it directly to the client.",
        ],
      },
    ],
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
    problem:
      "Analysts uploading Excel/CSV files to ad-hoc visualization tools lose context between sessions and can't revisit or share past analyses without re-uploading source data.",
    approach:
      "A React + Vite SPA with Redux state pairs with an Express + MongoDB backend that parses .xlsx/.xls/.csv server-side. JWT scopes access by role; the dashboard persists prior datasets and is structured to extend toward LLM-driven natural-language querying.",
    features: [
      "User registration and login with JWT-issued sessions.",
      "Role assignment (admin / analyst) with role-scoped dashboard views.",
      "File upload supporting .xlsx, .xls, and .csv with server-side parsing.",
      "Persistent file dashboard that lists every dataset the user has uploaded.",
      "Re-open prior datasets without re-uploading source files.",
      "Interactive bar charts with axis selection from any column.",
      "Interactive line charts for time-series and trend data.",
      "Pie charts for distribution analysis on categorical columns.",
      "Scatter plots for correlation analysis across two numeric columns.",
      "Tailwind-styled responsive dashboard layout.",
      "Redux-managed application state for predictable chart and dataset interactions.",
      "Schema designed for easy extension toward LLM-driven natural-language querying.",
    ],
    workflows: [
      {
        name: "Account & file onboarding",
        steps: [
          "User registers with email and password; the Express API issues a JWT.",
          "User uploads an .xlsx, .xls, or .csv file from the dashboard.",
          "Server parses the file, extracts column metadata, and stores both the data and metadata in MongoDB.",
          "The new dataset appears in the user's persistent file dashboard.",
        ],
      },
      {
        name: "Building a visualization",
        steps: [
          "User selects a dataset from the dashboard.",
          "Front end loads column metadata into a chart-builder panel.",
          "User picks a chart type (bar / line / pie / scatter) and assigns columns to axes.",
          "The chart renders in-page and the configuration is saved as part of the dataset's analysis history.",
        ],
      },
      {
        name: "Returning to a prior analysis",
        steps: [
          "User logs back in days or weeks later and opens the dashboard.",
          "All prior datasets and their saved chart configurations are restored from MongoDB.",
          "User can edit the existing chart, add a new one, or compare against a fresh dataset without re-uploading source files.",
        ],
      },
    ],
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
    problem:
      "Comparing classical vs transformer approaches to image captioning side-by-side requires running both architectures on the same inputs to evaluate fluency, scene grounding, and quality trade-offs.",
    approach:
      "Built two captioning pipelines in parallel — a CNN-LSTM encoder-decoder baseline and a ViT-GPT2 transformer — and served them from a single Flask layer so the same image yields directly comparable captions from each model.",
    features: [
      "Web-based image upload through a Flask UI.",
      "CNN-LSTM encoder-decoder pipeline as a classical baseline.",
      "ViT-GPT2 transformer pipeline served from Hugging Face Transformers.",
      "Side-by-side caption display so the same image is described by both models simultaneously.",
      "Image preprocessing (resize, normalize) consistent across both pipelines for a fair comparison.",
      "Trained CNN-LSTM weights bundled and loaded at startup for fast inference.",
      "Pre-trained ViT-GPT2 weights pulled from the Hugging Face Hub.",
      "Lightweight Flask web layer with no extra framework overhead.",
    ],
    workflows: [
      {
        name: "Caption an uploaded image",
        steps: [
          "User opens the Flask UI and uploads an image file.",
          "Image is preprocessed once (resize and normalize) and passed to both pipelines.",
          "CNN encoder extracts visual features which the LSTM decoder turns into a caption token-by-token.",
          "ViT encoder embeds the same image; GPT2 generates a caption autoregressively.",
          "Both captions are returned and rendered side by side for direct comparison.",
        ],
      },
    ],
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
    problem:
      "Speech-emotion classifiers commonly rely on heavy spectrogram CNNs; the open question was whether a lighter recurrent model on hand-crafted features could deliver respectable accuracy on the RAVDESS benchmark.",
    approach:
      "Audio is preprocessed with Librosa to extract spectral features (MFCC, chroma, spectral contrast) which feed an LSTM classifier trained on RAVDESS. Flask wraps the trained model for browser-based inference on user-supplied audio.",
    features: [
      "Browser-based audio upload through a Flask interface.",
      "Server-side audio preprocessing using Librosa (resampling, normalization).",
      "Spectral feature extraction — MFCC, chroma, and spectral contrast — for compact input representation.",
      "Multi-class LSTM classifier covering joy, sadness, anger, fear, and related affective categories.",
      "Trained on the RAVDESS speech-emotion dataset.",
      "Single-page result view showing the predicted emotion and the model's confidence.",
      "Trained Keras/TensorFlow weights bundled for offline inference.",
    ],
    workflows: [
      {
        name: "Predict emotion from a clip",
        steps: [
          "User uploads a short audio clip via the Flask UI.",
          "Librosa loads and preprocesses the audio (consistent sample rate, normalization).",
          "Spectral features (MFCC, chroma, spectral contrast) are extracted into a fixed-shape vector.",
          "The LSTM classifier predicts an emotion class along with a confidence score.",
          "Result is rendered in the browser for the user.",
        ],
      },
    ],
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
    problem:
      "Patients on multi-drug regimens miss doses; existing mobile reminder apps demand permissions and onboarding overhead when many users just need a simple, browser-based schedule they can check from any device.",
    approach:
      "Deliberately kept the stack minimal — Flask + SQLite + server-rendered HTML — to maximize accessibility and avoid client-side complexity. The schema is structured to extend toward push notifications and refill tracking without rewriting existing code.",
    features: [
      "User registration and login with SQLite-backed credentials.",
      "Add a medication with name, dosage, and dosing-schedule pattern (e.g., every N hours, specific times).",
      "Edit an existing medication entry without losing its dosing history.",
      "Delete a medication when the regimen ends.",
      "Daily schedule view that lists every dose due today across all registered medications.",
      "Reminder history log so users can confirm which doses were taken on prior days.",
      "Server-rendered HTML templates designed for accessibility and minimal client-side complexity.",
      "Schema structured to extend toward push notifications and refill tracking without breaking existing endpoints.",
    ],
    workflows: [
      {
        name: "Onboarding a new medication",
        steps: [
          "User logs in and opens the 'add medication' form.",
          "User enters medication name, dosage, and dosing pattern.",
          "Flask validates input and writes the entry to SQLite, generating dose entries based on the schedule.",
          "The new medication appears immediately in the user's daily schedule view.",
        ],
      },
      {
        name: "Daily routine",
        steps: [
          "User visits the dashboard at any point in the day.",
          "Dashboard renders today's outstanding doses across all medications.",
          "User marks a dose as taken; SQLite updates the reminder-history log.",
          "Dashboard refreshes to reflect the remaining schedule for the day.",
        ],
      },
    ],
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
    problem:
      "Demonstrate a full authoring/permissions/responsive-design blogging platform without paying for or maintaining a backend, while still showing real authentication and authorization concepts.",
    approach:
      "Auth and post state live entirely in localStorage; permission boundaries (only the post's author can edit/delete) are enforced client-side. Bootstrap 5 handles responsive layout and Unsplash provides cover imagery, so the app runs end-to-end in the browser.",
    features: [
      "Client-side user registration with credentials stored in localStorage.",
      "Login flow that establishes a session token in localStorage.",
      "Logout that clears the session and returns the user to the public reader view.",
      "Create a new blog post with title, body, and an Unsplash-sourced cover image.",
      "Edit or delete a post — restricted to the original author only.",
      "Public reader view that lists all posts with cover images and excerpts.",
      "Per-post detail view rendering the full body.",
      "Author-only UI affordances (edit / delete buttons) hidden for non-authors.",
      "Bootstrap 5 responsive grid that adapts cleanly across desktop, tablet, and mobile.",
      "Unsplash API integration for high-quality cover imagery without storing image binaries.",
    ],
    workflows: [
      {
        name: "Sign up and write your first post",
        steps: [
          "Visitor registers with a username and password; credentials are stored in localStorage.",
          "User logs in; a session token is written to localStorage.",
          "User opens 'new post', enters a title and body, and picks a cover image from the Unsplash search panel.",
          "Post is saved to localStorage with the author's username; it appears immediately on the public reader view.",
        ],
      },
      {
        name: "Edit your own post",
        steps: [
          "Author logs in and opens one of their posts.",
          "Edit and delete affordances are visible because the active session matches the post's author.",
          "Author updates the body or swaps the cover image; changes are written back to localStorage.",
          "Public reader view reflects the update on the next render without a page reload.",
        ],
      },
    ],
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
