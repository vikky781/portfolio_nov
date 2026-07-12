// ─── Portfolio Data ─────────────────────────────────────────────────────────
// Single source of truth for all content on the portfolio.
// No phone number. Email = gmail only. No "open to work" badge.
// ────────────────────────────────────────────────────────────────────────────

export const personal = {
  name: "Vikhyat Gupta",
  title: "AI Systems Builder",
  tagline: "I build agentic AI systems that ship.",
  subtitle:
    "Second-year CS undergrad at IIIT Sri City with a bias toward action — competitive hackathons, tight sprints, and shipping working systems.",
  email: "vikhyatg7@gmail.com",
  github: "https://github.com/vikky781",
  linkedin: "https://www.linkedin.com/in/vikhyat-gupta-iiits/",
  location: "Sri City, Andhra Pradesh, India",
};

export const about = {
  paragraphs: [
    "I specialize in agentic workflows, RAG pipelines, and full-stack deployment. I thrive in high-constraint environments — competitive hackathons and tight sprints — where shipping beats perfection.",
    "Currently exploring multi-agent orchestration patterns, RAG failure modes, and low-latency LLM serving. Interested in startups and entrepreneurship — building things people actually use.",
  ],
  stats: [
    { value: "6", label: "Projects Shipped" },
    { value: "Top 11%", label: "HackerRank Orchestrate" },
    { value: "4th", label: "Global — Shaastra IIT-M" },
    { value: "19,010", label: "AIR — JEE Main 2025" },
  ],
  interests: [
    "Multi-agent orchestration",
    "RAG failure modes",
    "Low-latency LLM serving",
    "SAR-optical fusion",
    "Astrophotography",
  ],
};

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string[];
  tech: string[];
  github: string;
  date: string;
  context: string;
  architecture?: string;
  codeSnippet?: string;
}

export const projects: Project[] = [
  {
    id: "urbansar",
    title: "UrbanSAR",
    subtitle: "Multi-Sensor Building Height Estimation & Disaster Mapping",
    description:
      "Multi-sensor CNN pipeline fusing noisy SAR and optical satellite imagery to produce per-building structural risk scores for disaster triage. Led model architecture design and data preprocessing on SpaceNet-6.",
    metrics: [
      "R² = 0.80 on SpaceNet-6",
      "MAE 4.48m",
      "Live Streamlit demo",
    ],
    tech: ["PyTorch", "CNN", "SAR+Optical", "SpaceNet-6", "Streamlit"],
    github: "https://github.com/vikky781/UrbanSAR",
    date: "Mar 2026",
    context: "Cosmix Abhisarga 2026 — 36-hr sprint",
    architecture:
      "SAR + Optical Fusion → CNN Feature Extraction → Height Regression → Risk Classification → Dashboard",
    codeSnippet: `class DualBranchCNN(nn.Module):
    def forward(self, sar_img: torch.Tensor, opt_img: torch.Tensor) -> torch.Tensor:
        # Extract 512-d features from both modalities
        sar_feats = self.sar_branch(sar_img)
        opt_feats = self.optical_branch(opt_img)

        # Late fusion via concatenation (1024-d)
        fused = torch.cat([sar_feats, opt_feats], dim=1)

        # Regress building height
        return self.regressor(fused)`,
  },
  {
    id: "triage-agent",
    title: "AI Support Triage Agent",
    subtitle: "RAG-Based Customer Support Orchestration",
    description:
      "5-stage inference pipeline: safety screening, domain classification, ChromaDB semantic retrieval, grounded LLM reasoning, and structured output validation with Gemini 2.0 Flash fallback. Processed production-style support tickets across HackerRank, Claude, and Visa domains. Zero hallucinated responses in final evaluation.",
    metrics: [
      "#153 / 1,349 — Top 11%",
      "Zero hallucinations",
      "5-stage pipeline",
    ],
    tech: [
      "RAG",
      "ChromaDB",
      "Groq",
      "MiniLM",
      "Gemini 2.0 Flash",
      "Python",
    ],
    github: "https://github.com/vikky781/ai-support-triage-agent",
    date: "May 2026",
    context: "HackerRank Orchestrate — 24-hr solo challenge",
    architecture:
      "Safety Screen → Domain Router → RAG Retrieval → LLM Reasoning → Output Validation",
    codeSnippet: `    def process_ticket(self, issue: str, subject: str, company: str) -> dict:
        # --- Step 1: Safety pre-screening ---
        risk = assess_ticket_risk(issue, subject, company)
        if risk["is_adversarial"]:
            return {"status": "replied", "request_type": "invalid"}

        # --- Step 2: Domain routing ---
        domain = self._resolve_domain(issue, subject, company)

        # --- Step 3: RAG retrieval ---
        query_text = f"{subject} {issue}".strip()
        retrieved_docs = self.vector_store.query(query_text, domain)

        # --- Step 4: Check for pre-emptive escalation ---
        if risk["must_escalate"]:
            result = self._call_reasoning_llm(..., force_escalate=True)
            result["status"] = "escalated"
            return result

        # --- Step 5: Call reasoning LLM & Validate ---
        result = self._call_reasoning_llm(issue, subject, company, docs)
        return self._validate_output(result, product_area_hint)`,
  },
  {
    id: "sentinel",
    title: "Sentinel",
    subtitle: "Deterministic Python Static Analysis CLI",
    description:
      "Production-grade static analysis tool computing maintainability metrics via deterministic AST parsing, with an optional AI reviewer for narrative feedback. Strict modular separation ensures core analysis remains dependency-free and fallback-safe.",
    metrics: [
      "85% pytest coverage",
      "PEP 561 typed",
      "Apache 2.0 licensed",
    ],
    tech: ["Python", "AST", "pytest", "GitHub Actions", "CI/CD"],
    github: "https://github.com/vikky781/Sentinel",
    date: "Mar 2026",
    context: "1-month focused sprint",
    architecture:
      "CLI → Parser (AST) → Analysis → Scoring → Reporting → AI Reviewer",
  },
  {
    id: "aeroresolve",
    title: "AeroResolve",
    subtitle: "Zero-Touch Agentic Travel Recovery",
    description:
      "Autonomous multi-agent travel disruption management system. Designed a LangGraph state-machine with 4 specialized agents — disruption detection, policy validation, solution ranking, and execution with proactive SMS alerts. Executed a mid-sprint tech pivot (GPT-4o → Groq, Amadeus → AviationStack) without missing deadlines.",
    metrics: [
      "45 min → <90 sec rebooking latency",
      "Top 10 IdeaVerse'26 finals",
      "4-agent LangGraph pipeline",
    ],
    tech: [
      "LangGraph",
      "Groq",
      "FastAPI",
      "React",
      "AviationStack",
      "Twilio",
      "Docker",
    ],
    github: "https://github.com/vikky781/AeroResolve",
    date: "Mar 2026",
    context: "IdeaVerse'26 — 60-hr sprint",
    architecture:
      "Flight Monitor → Assessment Agent → Policy Agent → Solution Agent → Execution Agent",
  },
  {
    id: "cdli-mcp",
    title: "CDLI MCP Server",
    subtitle: "AI-Callable Tools for Cuneiform Data",
    description:
      "Model Context Protocol server exposing CDLI's cuneiform artifact database as structured, AI-callable tools. Built as a proof-of-concept for GSoC 2026 with the Cuneiform Digital Library Initiative.",
    metrics: [
      "3 MCP tools",
      "GSoC 2026 PoC",
      "Rate-limited & retry-safe",
    ],
    tech: ["MCP", "Python", "httpx", "Claude Desktop"],
    github: "https://github.com/vikky781/cdli-mcp-poc",
    date: "Mar 2026",
    context: "GSoC 2026 proposal",
    architecture:
      "MCP Client → Transport (stdio) → Tool Registry → Client Adapter → CDLI REST API",
  },
  {
    id: "local-ai-stack",
    title: "Local AI Engineering Stack",
    subtitle: "Self-Hosted Offline RAG Lab",
    description:
      "Fully offline LLM stack built from scratch — used as a personal sandbox to validate agentic design patterns, streaming responses, and RAG pipelines before deploying in production hackathon builds.",
    metrics: [
      "Fully offline",
      "Tool-calling agents",
      "RAG pipeline",
    ],
    tech: ["Ollama", "Flask", "ChromaDB", "RAG", "Python"],
    github: "#",
    date: "Jan 2026",
    context: "Personal experimental lab",
  },
];

export interface Achievement {
  title: string;
  event: string;
  detail: string;
  date: string;
  highlight?: boolean;
}

export const achievements: Achievement[] = [
  {
    title: "4th Place Globally",
    event: "Shaastra 2026, IIT Madras",
    detail:
      "Finalist in 7 distinct technical competitions at India's largest student-run technical festival.",
    date: "Jan 2026",
    highlight: true,
  },
  {
    title: "Top 10 — Online Finals",
    event: "IdeaVerse'26",
    detail:
      "AeroResolve — autonomous travel recovery with multi-agent LangGraph orchestration. 60-hr sprint.",
    date: "Mar 2026",
  },
  {
    title: "R² = 0.80 on SpaceNet-6",
    event: "Cosmix Abhisarga 2026",
    detail:
      "UrbanSAR — multi-sensor CNN for building height estimation. 36-hr AI/ML sprint.",
    date: "Mar 2026",
  },
  {
    title: "#153 / 1,349 — Top 11%",
    event: "HackerRank Orchestrate 2026",
    detail:
      "RAG-based customer support triage agent with zero hallucinated responses. 24-hr solo challenge.",
    date: "May 2026",
  },
  {
    title: "AIR 19,010",
    event: "JEE Main 2025",
    detail: "Among ~1.2 million candidates nationwide.",
    date: "2025",
  },
];

export interface OpenSourceContribution {
  project: string;
  org: string;
  description: string;
  link: string;
  contributions: string[];
}

export const openSource: OpenSourceContribution[] = [
  {
    project: "CDLI Framework",
    org: "Cuneiform Digital Library Initiative",
    description:
      "Resolved Python 3.12+ PEP 668 externally-managed-environment errors in installation docs, streamlining onboarding for new contributors.",
    link: "https://gitlab.com/cdli/framework/-/merge_requests/1179",
    contributions: [
      "Merged MR #1179 — PEP 668 fix",
      "3 additional PRs for docs & setup friction",
      "Maintainer-led code review process",
    ],
  },
  {
    project: "CDLI MCP Server",
    org: "GSoC 2026 PoC",
    description:
      "MCP server exposing cuneiform artifact data as AI-callable tools with production safeguards.",
    link: "https://github.com/vikky781/cdli-mcp-poc",
    contributions: [
      "search_artifacts, get_metadata, export tools",
      "Rate limiting & structured error codes",
      "Batch handling & retry logic",
    ],
  },
];

export interface Experience {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    role: "Domain Lead — Speaker & Program Curator",
    org: "TEDx IIIT Sri City",
    period: "2025 – Present",
    bullets: [
      "Lead speaker outreach, selection, and communications pipeline",
      "Curate talk lineups balancing technical depth with broad campus appeal",
      "Mentor curation team and drive end-to-end execution of speaker deliverables",
    ],
  },
  {
    role: "Operations Associate",
    org: "Entrepreneurship Cell (E-Cell), IIIT Sri City",
    period: "2025 – Present",
    bullets: [
      "Manage logistics and end-to-end execution of entrepreneurship events",
      "Coordinate across student leads and external stakeholders",
    ],
  },
];

export interface TechCategory {
  name: string;
  items: string[];
}

export const techStack: TechCategory[] = [
  {
    name: "AI / ML",
    items: [
      "LangGraph",
      "PyTorch",
      "Groq",
      "Ollama",
      "ChromaDB",
      "RAG",
      "MCP",
      "OpenAI",
      "Anthropic",
      "Gemini",
    ],
  },
  {
    name: "Backend",
    items: ["FastAPI", "Flask", "Python", "PostgreSQL", "SQLite"],
  },
  {
    name: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Streamlit", "Vite"],
  },
  {
    name: "DevOps",
    items: ["Docker", "GitHub Actions", "Git"],
  },
  {
    name: "Languages",
    items: ["Python", "Rust", "C/C++", "JavaScript", "TypeScript", "HTML/CSS", "Assembly"],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Achievements", href: "#achievements" },
  { label: "Logs", href: "#logs" },
  { label: "Open Source", href: "#open-source" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export interface EngineeringLog {
  title: string;
  date: string;
  project: string;
  content: string;
}

export const engineeringLogs: EngineeringLog[] = [
  {
    title: "Scaling Multi-Modal CNNs for 135GB+ Datasets",
    date: "Aug 2024",
    project: "UrbanSAR",
    content:
      "Training UrbanSAR required managing an unexpectedly massive 135GB+ dataset of Sentinel-1/2 imagery. Standard training loops bottlenecked heavily on I/O and memory. To achieve convergence without OOM errors, I implemented a multi-stage training regimen across 50, 100, and 150 epochs, dynamically scaling batch and chip sizes at each stage to balance gradient stability with strict GPU memory constraints.",
  },
  {
    title: "Mitigating Rate Limits in Autonomous LLM Routing",
    date: "May 2024",
    project: "HackerRank Orchestrate",
    content:
      "During the HackerRank Orchestrate challenge, our initial LangGraph routing pipeline relied on the Gemini API. However, concurrent ticket processing quickly triggered severe rate limiting, forcing 4x retry loops and breaking system latency. To resolve this, I migrated the core routing engine to Groq. The switch instantly eliminated the API bottlenecks, providing the high-throughput concurrency required for real-time triage.",
  },
];
