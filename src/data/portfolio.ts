export type ProjectStatus =
  | "Deployed"
  | "Completed"
  | "In Development"
  | "Experimental"
  | "Not Deployed";

export type ProjectCategory =
  | "Featured"
  | "AI & Knowledge Engineering"
  | "Developer Tools & Open Source"
  | "Web Applications & Products"
  | "Backend Engineering"
  | "Experimental & In-Progress";

export const portfolio = {
  profile: {
    name: "Mithun Kannan",
    title:
      "Python Backend Developer | Django | DRF | FastAPI | PostgreSQL | AI Engineering | Developer Tools",
    positioning:
      "I build backend systems, REST APIs, AI-powered applications, knowledge management systems, developer productivity tools and practical web products.",
    image: "/images/profile/mithun.webp",
    imageAlt: "Mithun Kannan",
  },
  experience: [
    {
      company: "Isys Technologies",
      project: "SCaft2",
      role: "Software Developer (Contract)",
      period: "Oct 2025 – Dec 2025",
      description: "Django REST API development and modification for SCaft2.",
      responsibilities: [
        "Created and submitted jobs and scripts.",
        "Retrieved job details and debugged existing endpoints.",
        "Tested APIs with Postman.",
        "Tested workflows for SLURM/PBS environments.",
      ],
    },
    {
      company: "Binary Bot",
      role: "Analyst (Python Backend Development)",
      period: "Apr 2023 – Oct 2025",
      description: "Built FastAPI services and REST APIs on PostgreSQL for Claude API integration.",
      responsibilities: [
        "Added Redis caching to reduce repeated API calls and improve response times.",
        "Developed Django backend features and real-time dashboards for AI-integrated workflows.",
        "Designed asynchronous and third-party API integration workflows.",
        "Refined and evaluated AI prompts to improve output quality.",
      ],
    },
    {
      company: "Unique Solutions",
      role: "Software Engineer",
      period: "Apr 2021 – Mar 2023",
      description: "Developed REST APIs with Django, Django REST Framework, and PostgreSQL for a community collaboration platform.",
      responsibilities: [
        "Implemented JWT authentication and role-based access control.",
        "Used Pytest in a test-driven development workflow.",
        "Delivered 10+ features in Agile sprints focused on maintainability and API performance.",
      ],
    },
  ],
  projects: [
    {
      name: "Personal Wiki MCP",
      description:
        "A Python MCP server for searching and retrieving information from a local Obsidian Markdown knowledge base.",
      tech: ["Python", "MCP", "Obsidian", "Markdown"],
      image: "/images/projects/personal-wiki-mcp.webp",
      alt: "Illustration for Personal Wiki MCP",
      status: "Completed",
      github: "https://github.com/Mithun2491/personal-wiki-mcp",
      category: "AI & Knowledge Engineering",
      featured: true,
    },
    {
      name: "AuraReflect",
      description:
        "An AI-powered personal reflection journal with journal entries, AI reflection, entry analysis, Gemini integration, Firebase authentication, and Firestore storage.",
      tech: ["Google Gemini", "Firebase Authentication", "Cloud Firestore", "Express", "Google Cloud Run"],
      image: "/images/projects/aurareflect.webp",
      alt: "Illustration for AuraReflect",
      status: "Deployed",
      github: "https://github.com/Mithun2491/AuraReflect",
      category: "AI & Knowledge Engineering",
      featured: true,
    },
    {
      name: "Knowledge RAG",
      description: "A knowledge retrieval and RAG-based AI engineering project.",
      tech: [],
      image: "/images/projects/knowledge-rag.webp",
      alt: "Illustration for Knowledge RAG",
      status: "Completed",
      github: "https://github.com/Mithun2491/knowledge_rag",
      category: "AI & Knowledge Engineering",
      featured: true,
    },
    {
      name: "YouTube Study Agent",
      description:
        "A YouTube learning assistant using video information and transcript-processing workflows for AI-assisted study.",
      tech: ["Python", "yt-dlp", "OpenRouter"],
      image: "/images/projects/youtube-study-agent.webp",
      alt: "Illustration for YouTube Study Agent",
      status: "Completed",
      github: "https://github.com/Mithun2491/youtube-study-opencode",
      category: "AI & Knowledge Engineering",
      featured: true,
    },
    {
      name: "Karpathy YouTube Recommendation",
      description:
        "An AI-powered YouTube recommendation and discovery experiment inspired by Andrej Karpathy's approach.",
      tech: [],
      image: "/images/projects/karpathy-youtube-recommendation.webp",
      alt: "Illustration for Karpathy YouTube Recommendation",
      status: "Experimental",
      category: "Experimental & In-Progress",
      featured: false,
    },
    {
      name: "Study Buddy — SimplyDoc",
      description:
        "An AI document study assistant that turns PDF pages and textbook chapters into a searchable personal knowledge base with page-level citations.",
      tech: [],
      image: "/images/projects/simplydoc.webp",
      alt: "Illustration for Study Buddy SimplyDoc",
      status: "Deployed",
      live: "https://knowledge-craft-61.lovable.app",
      category: "AI & Knowledge Engineering",
      featured: true,
    },
    {
      name: "Code Completion Plugin",
      description: "[Add one factual sentence describing what this developer productivity plugin does]",
      tech: [],
      image: "/images/projects/code-completion-plugin.webp",
      alt: "Illustration for Code Completion Plugin",
      status: "Completed",
      category: "Developer Tools & Open Source",
      featured: true,
    },
    {
      name: "Inkpad Plugin",
      description: "[Add one factual sentence describing what this plugin does]",
      tech: [],
      image: "/images/projects/inkpad-plugin.webp",
      alt: "Illustration for Inkpad Plugin",
      status: "Completed",
      category: "Developer Tools & Open Source",
      featured: true,
    },
    {
      name: "Copilot Agent Mode — Application Building Skills",
      description:
        "Reusable AI-assisted application-development skills and structured workflows for building software with GitHub Copilot Agent Mode.",
      tech: [],
      image: "/images/projects/copilot-agent-skills.webp",
      alt: "Illustration for Copilot Agent Mode Application Building Skills",
      status: "Completed",
      github: "https://github.com/Mithun2491/skills-build-applications-w-copilot-agent-mode",
      category: "Developer Tools & Open Source",
      featured: false,
    },
    {
      name: "YT Vault",
      description:
        "A personal YouTube video bookmarking and knowledge management app with profiles, bookmarks, metadata, watch status, favorites, notes, and collections.",
      tech: ["React", "Lovable Cloud", "Database Integration"],
      image: "/images/projects/yt-vault.webp",
      alt: "Illustration for YT Vault",
      status: "In Development",
      category: "Web Applications & Products",
      featured: false,
    },
    {
      name: "PrintMyName",
      description:
        "A personalized name-label and sticker ordering app with templates, 40 × 40 mm labels, A4 sheet layouts, and printing workflows.",
      tech: ["React", "Lovable", "Printing Workflows"],
      image: "/images/projects/printmyname.webp",
      alt: "Illustration for PrintMyName",
      status: "Completed",
      category: "Web Applications & Products",
      featured: false,
    },
    {
      name: "VeggieLedger — காய்கறிக் கடை கணக்கு",
      description:
        "A vegetable-shop management and daily-accounting app for small retailers with sales, customers, billing, balances, payments, expenses, and Tamil/English support.",
      tech: [],
      image: "/images/projects/veggieledger.webp",
      alt: "Illustration for VeggieLedger",
      status: "Deployed",
      live: "https://tamil-veggie-ledger.lovable.app",
      category: "Web Applications & Products",
      featured: true,
    },
    {
      name: "Dev Canvas — Mithun's Devlog",
      description:
        "A personal knowledge-sharing and technical-blogging platform with Markdown authoring, autosaving, projects, learning content, and a newsletter interface.",
      tech: ["Markdown"],
      image: "/images/projects/dev-canvas.webp",
      alt: "Illustration for Dev Canvas",
      status: "Deployed",
      live: "https://mithundevlogs.lovable.app",
      category: "Web Applications & Products",
      featured: false,
    },
    {
      name: "Gamokichi",
      description:
        "An AI-assisted interactive companion app with a character stage, expressions, poses, idle animations, dialogue, tasks, hydration features, themes, LocalStorage persistence, and wardrobe presentation.",
      tech: ["LocalStorage"],
      image: "/images/projects/gamokichi.webp",
      alt: "Illustration for Gamokichi",
      status: "In Development",
      category: "Experimental & In-Progress",
      featured: false,
    },
    {
      name: "Unite — Employee Management System",
      description:
        "An employee management and onboarding system with role-based access, employee profiles, document workflows, onboarding, attendance, leave, task management, and dashboards.",
      tech: ["Django", "Django REST Framework", "PostgreSQL"],
      image: "/images/projects/unite-ems.webp",
      alt: "Illustration for Unite Employee Management System",
      status: "Completed",
      category: "Backend Engineering",
      featured: false,
    },
    {
      name: "FastAPI Expense Tracker",
      description:
        "An API-based expense tracker with expense and category management, authentication, asynchronous database workflows, and Redis-based rate limiting.",
      tech: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Redis"],
      image: "/images/projects/fastapi-expense-tracker.webp",
      alt: "Illustration for FastAPI Expense Tracker",
      status: "Completed",
      category: "Backend Engineering",
      featured: false,
    },
  ] as const,
  skills: {
    backend: ["Python", "Django", "Django REST Framework", "FastAPI", "REST APIs"],
    databases: ["PostgreSQL", "SQLite", "Redis", "Firebase", "Firestore"],
    frontend: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
    aiEngineering: ["Gemini", "LLM Integration", "RAG", "MCP", "OpenRouter", "AI Application Development"],
    tools: ["Git", "GitHub", "Postman", "Docker", "Cloud Run", "Vercel", "Lovable"],
  },
  education: [
    {
      institution: "KSR College of Engineering (Anna University)",
      qualification: "M.E. Industrial Safety Engineering",
      period: "2012 – 2014",
    },
    {
      institution: "[Institution not listed in resume]",
      qualification: "B.E. Electronics and Communication Engineering",
      period: "[Dates not listed in resume]",
    },
  ],
  certifications: [
    "AWS Technical Essentials (Completion Certificate) — AWS Training and Certification, Jan 2026",
    "AWS Cloud Practitioner Essentials (Completion Certificate) — AWS Training and Certification, Jan 2026",
  ],
  contact: {
    email: "[Add email from resume or existing portfolio]",
    github: "https://github.com/Mithun2491",
    linkedin: "https://www.linkedin.com/in/mithunfsd",
    x: "https://x.com/mithunjerry24",
    resume: "[Add resume URL or local file]",
  },
} as const;
