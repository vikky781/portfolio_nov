export const personal = {
  name: "Vikhyat Gupta",
  tagline: "Building practical software with AI and backend systems.",
  email: "vikhyatg7@gmail.com",
  github: "https://github.com/vikky781",
  linkedin: "https://www.linkedin.com/in/vikhyat-gupta-iiits/",
};

export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`;

export interface Project {
  title: string;
  category: string;
  description: string;
  details: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  year: string;
}

export const projects: Project[] = [
  {
    title: "DueClaim",
    category: "Serverless finance tool",
    description:
      "Helps Indian micro and small enterprises calculate interest on overdue invoices and prepare a documented demand notice.",
    details: [
      "Pure Python Decimal engine; no LLM in the calculation path",
      "Auditable month-by-month interest schedule",
      "AWS Lambda, API Gateway, DynamoDB, Cognito, Textract and S3",
    ],
    stack: ["Python", "AWS", "FastAPI", "React", "SAM"],
    repo: "https://github.com/vikky781/DueClaim",
    demo: "https://main.d3aaarf67tciji.amplifyapp.com",
    year: "2026",
  },
  {
    title: "CodebaseCartographer",
    category: "Developer tooling",
    description:
      "A local MCP server and CLI that maps code structure, dependencies, call paths and Git history before a change is made.",
    details: [
      "Parses Python, JavaScript and TypeScript into a code graph",
      "Seven tools for search, tracing, impact analysis and architecture views",
      "Designed to inspect repositories locally without executing them",
    ],
    stack: ["Python", "MCP", "Tree-sitter", "NetworkX", "Git"],
    repo: "https://github.com/vikky781/codebase-cartographer",
    year: "2026",
  },
  {
    title: "RouteGuard",
    category: "Multimodal message routing",
    description:
      "Routes Slack messages to notify, digest or mute using message history, user context, deterministic safety checks and multimodal analysis.",
    details: [
      "Seven-stage pipeline with retrieval over 400+ historical messages",
      "Safety checks can stop suspicious messages before an LLM call",
      "Processes text, voice notes and images",
    ],
    stack: ["Python", "LLMs", "Whisper", "Vision", "TF-IDF"],
    repo: "https://github.com/vikky781/RouteGuard",
    year: "2026",
  },
  {
    title: "UrbanSAR",
    category: "Satellite imagery · disaster mapping",
    description:
      "Combines SAR and optical imagery to estimate building heights and help prioritize structural risk after disasters.",
    details: [
      "Dual-branch CNN for multi-sensor feature extraction",
      "R² = 0.80 and MAE of 4.48 m on SpaceNet-6, as reported by the project",
      "Built during a 36-hour Cosmix Abhisarga sprint",
    ],
    stack: ["PyTorch", "CNN", "SAR + optical", "SpaceNet-6"],
    repo: "https://github.com/vikky781/UrbanSAR",
    year: "2026",
  },
  {
    title: "AI Support Triage Agent",
    category: "RAG · customer support",
    description:
      "A five-stage support workflow that screens, routes and retrieves context before producing validated responses.",
    details: [
      "Safety screening, domain routing, retrieval and output validation",
      "Ranked #153 of 1,349 teams in HackerRank Orchestrate",
      "The final evaluation reported zero hallucinated responses",
    ],
    stack: ["Python", "RAG", "ChromaDB", "Groq", "Gemini"],
    repo: "https://github.com/vikky781/ai-support-triage-agent",
    year: "2026",
  },
  {
    title: "Sentinel",
    category: "Static analysis · CLI",
    description:
      "A deterministic Python CLI that computes maintainability metrics from syntax trees, with an optional AI reviewer for narrative feedback.",
    details: [
      "Core analysis stays dependency-free",
      "Typed package with pytest and GitHub Actions",
      "85% test coverage as reported by the project",
    ],
    stack: ["Python", "AST", "pytest", "GitHub Actions"],
    repo: "https://github.com/vikky781/Sentinel",
    year: "2026",
  },
  {
    title: "AeroResolve",
    category: "Multi-agent travel recovery",
    description:
      "A LangGraph workflow for detecting flight disruptions, checking policy, ranking options and coordinating recovery.",
    details: [
      "Four focused agents with proactive SMS alerts",
      "Top 10 in the IdeaVerse ’26 online finals",
      "Built in a 60-hour sprint",
    ],
    stack: ["LangGraph", "FastAPI", "React", "Twilio", "Docker"],
    repo: "https://github.com/vikky781/AeroResolve",
    year: "2026",
  },
  {
    title: "Local AI Engineering Stack",
    category: "Personal lab",
    description:
      "An offline environment for trying local models, retrieval and tool-calling patterns before using them in larger builds.",
    details: ["Runs locally with Ollama", "Used to explore RAG and agent patterns"],
    stack: ["Ollama", "Flask", "ChromaDB", "Python"],
    year: "2026",
  },
];

export const openSource = [
  {
    title: "NVIDIA NeMo · NOOA",
    description:
      "Two merged documentation and tooling fixes: removed duplicate test coverage constraints and updated stale package and MCP quickstart references.",
    links: [
      { label: "PR #133", href: "https://github.com/NVIDIA-NeMo/labs-OO-Agents/pull/133" },
      { label: "PR #134", href: "https://github.com/NVIDIA-NeMo/labs-OO-Agents/pull/134" },
    ],
  },
  {
    title: "CDLI Framework",
    description:
      "Fixed Python 3.12+ externally managed environment installation guidance to make contributor setup clearer.",
    links: [
      {
        label: "Merged MR #1179",
        href: "https://gitlab.com/cdli/framework/-/merge_requests/1179",
      },
    ],
  },
];

export const achievements = [
  {
    value: "#153 / 1,349",
    label: "HackerRank Orchestrate",
    detail: "Top 11% of teams · AI Support Triage Agent",
  },
  {
    value: "4th place",
    label: "Shaastra 2026 · IIT Madras",
    detail: "Quantified Dilemma; finalist in six other technical competitions",
  },
  {
    value: "Top 10",
    label: "IdeaVerse ’26 online finals",
    detail: "AeroResolve · multi-agent travel recovery",
  },
  {
    value: "2×",
    label: "Hackathon winner",
    detail: "Winner at two hackathons",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C / C++", "TypeScript", "JavaScript", "Rust"],
  },
  {
    group: "AI systems",
    items: ["MCP", "RAG", "LangGraph", "PyTorch", "ChromaDB", "Ollama", "TF-IDF"],
  },
  {
    group: "Cloud & backend",
    items: ["AWS Lambda", "API Gateway", "DynamoDB", "FastAPI", "Flask", "PostgreSQL"],
  },
  {
    group: "Tools",
    items: ["Tree-sitter", "AST parsing", "Docker", "Git", "GitHub Actions", "pytest"],
  },
];
