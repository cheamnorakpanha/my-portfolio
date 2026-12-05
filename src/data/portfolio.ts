/** Filter categories, in the order the filter tabs appear. Tabs with no project are hidden. */
export const PROJECT_CATEGORIES = [
  "AI Engineering",
  "Data Analytics",
  "Full-Stack",
  "Frontend",
  "Backend",
  "Mobile",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectAward {
  medal: string;
  /** "3rd Place" */
  place: string;
  /** "Advanced Course" */
  course: string;
  /** Full wording for the details view. */
  full: string;
  /** Picks the badge accent colour. */
  tier: "silver" | "bronze";
}

export interface ProjectStackGroup {
  group: string;
  items: string[];
}

/**
 * An image the project may have. The file is looked up at build time in
 * public/projects/<project id>/<file>.(webp|avif|png|jpg|jpeg|svg) and is only shown if it
 * exists (see src/lib/project-media.ts), so listing one here never breaks the page.
 */
export interface ProjectMediaSlot {
  file: string;
  alt: string;
}

export interface ProjectItem {
  /** URL-safe id; also the folder name under public/projects/. */
  id: string;
  title: string;
  subtitle: string;
  /** Short text for the card. */
  description: string;
  /** First entry is the primary category shown on the card. */
  categories: ProjectCategory[];
  projectType: string;
  institution: string;
  generation: string;
  duration: string;
  /** My own role on the team. */
  role: string;
  award: ProjectAward;
  /** The few technologies shown on the card. */
  cardTechnologies: string[];
  overview: string;
  problem: string;
  objectives: string[];
  /** Features of the whole platform, built by the team. */
  features: string[];
  /** What I personally did. */
  contributions: string[];
  /** Stack of the whole project, grouped. */
  stack: ProjectStackGroup[];
  /** First slot is the cover. */
  media: ProjectMediaSlot[];
  /** Only set these to genuine, project-specific URLs. Unset ones are not rendered. */
  demoUrl?: string;
  sourceUrl?: string;
  videoUrl?: string;
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface FeaturedSkill {
  name: string;
  level: number;
  color: string;
  strokeColor: string;
}

export const portfolioData = {
  personal: {
    name: "Cheam Norakpanha",
    heroMarqueeNames: [
      "CHEAM NORAKPANHA",
      "CHEAM NORAKPANHA",
      "CHEAM NORAKPANHA",
      "CHEAM NORAKPANHA",
    ],
    rolePrimary: "DATA ANALYST",
    roleSecondary: "& AI",
    roleHighlight: "ENGINEER",
    fullRole: "Data Analyst & AI Engineer",
    subRole: "BUILT ON A FULL-STACK FOUNDATION",
    statusPill: "AVAILABLE FOR DATA & AI ROLES",
    bio: "Turning raw data into clear insight and local LLMs into working products, from RAG pipelines and dashboards to the full-stack apps that ship them.",
    location: "Phnom Penh, Cambodia",
    email: "cheam.panha168@gmail.com",
    resumeUrl: "/CHEAM%20NORAKPANHA_CV.pdf",
    avatarImage: "/norakpanha_no_bg.png",
    socials: {
      github: "https://github.com/cheamnorakpanha",
      linkedin: "https://www.linkedin.com/in/cheam-norakpanha-80b455379/",
      email: "mailto:cheam.panha168@gmail.com",
    },
  },

  navigation: [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ],

  about: {
    badge: "BACKGROUND & CAPABILITIES",
    heading: "WHO I AM &",
    headingHighlight: "HOW I BUILD",
    description:
      "Bridging data, AI, and clear communication to build analytics and LLM systems that solve real problems.",
    highlights: [
      {
        title: "Dual Degree",
        description: "IT Engineering (RUPP) & Professional Communication (IFL).",
      },
      {
        title: "1,440 Training Hours",
        description: "Full-stack basic course, then an AI engineering and data analytics advanced course.",
      },
      {
        title: "Engineering Values",
        description: "Clean data, reproducible pipelines, and answers people can act on.",
      },
    ],
    terminal: {
      filename: "norakpanha.config.ts",
      philosophy: "Scalable by design, simple in execution",
      openToWork: true,
      coreStack: ["Python", "LangChain", "Pandas", "SQL", "Next.js", "Spring Boot"],
    },
    narrative: [
      "I am an IT Engineering graduate from the Royal University of Phnom Penh (RUPP) paired with a degree in Professional Communication from the Institute of Foreign Languages (IFL).",
      "My work focuses on local LLM deployment, RAG pipelines, and data analytics, backed by a full-stack foundation in Next.js and Spring Boot.",
    ],
  },

  skills: {
    badge: "TECHNICAL EXPERTISE",
    heading: "SKILLS &",
    headingHighlight: "PROFICIENCY",
    description:
      "Quantified proficiency across AI engineering, data analytics, full-stack development, and modern developer toolchains.",
    featured: [
      {
        name: "React / Next.js",
        level: 90,
        color: "text-[#61DAFB]",
        strokeColor: "#61DAFB",
      },
      {
        name: "Spring Boot",
        level: 88,
        color: "text-[#6DB33F]",
        strokeColor: "#6DB33F",
      },
      {
        name: "TypeScript",
        level: 85,
        color: "text-[#3178C6]",
        strokeColor: "#3178C6",
      },
    ] as FeaturedSkill[],
    categories: [
      {
        title: "AI Engineering",
        skills: [
          { name: "Python", level: 80 },
          { name: "Ollama / vLLM", level: 75 },
          { name: "Hugging Face", level: 72 },
          { name: "LangChain", level: 75 },
          { name: "LlamaIndex", level: 70 },
        ],
      },
      {
        title: "Data Analytics",
        skills: [
          { name: "Pandas", level: 78 },
          { name: "Web Scraping", level: 75 },
          { name: "BigQuery", level: 70 },
          { name: "Apache Airflow", level: 68 },
          { name: "Power BI / Excel", level: 75 },
        ],
      },
      {
        title: "Programming",
        skills: [
          { name: "Java", level: 90 },
          { name: "TypeScript", level: 85 },
          { name: "JavaScript", level: 90 },
          { name: "Dart", level: 75 },
          { name: "SQL", level: 80 },
        ],
      },
      {
        title: "Frameworks & Backend",
        skills: [
          { name: "Spring Boot", level: 88 },
          { name: "React", level: 92 },
          { name: "Next.js", level: 85 },
          { name: "Flutter", level: 70 },
          { name: "Node.js", level: 75 },
        ],
      },
      {
        title: "Databases & Cloud",
        skills: [
          { name: "PostgreSQL", level: 80 },
          { name: "MySQL", level: 85 },
          { name: "AWS S3 / EC2", level: 70 },
          { name: "Docker", level: 75 },
          { name: "REST APIs", level: 90 },
        ],
      },
      {
        title: "Soft Skills & Tools",
        skills: [
          { name: "Git & GitHub", level: 90 },
          { name: "Postman", level: 88 },
          { name: "Figma", level: 75 },
          { name: "Problem Solving", level: 92 },
          { name: "Team Collaboration", level: 88 },
        ],
      },
    ] as SkillCategory[],
  },

  projects: [
    {
      id: "hrd-intelligence",
      title: "HRD Intelligence",
      subtitle: "AI-Powered HRD Management Platform",
      description:
        "An on-premise, AI-powered institutional management platform that transforms organizational data into actionable insights, automates administrative workflows, and protects sensitive information through locally hosted Large Language Models.",
      categories: ["AI Engineering", "Data Analytics", "Full-Stack", "Frontend", "Backend"],
      projectType: "Advanced Course Final Project",
      institution: "Korea Software HRD Center (KSHRD)",
      generation: "14th Generation",
      duration: "September 2026 – November 2026",
      role: "Backend Developer & AI Engineer",
      award: {
        medal: "🥉",
        place: "3rd Place",
        course: "Advanced Course",
        full: "3rd Place – Advanced Course Final Project Competition",
        tier: "bronze",
      },
      cardTechnologies: ["Python", "FastAPI", "RAG", "vLLM", "PostgreSQL", "pgvector"],
      overview:
        "HRD Intelligence is an integrated web and mobile platform developed to centralize institutional data and streamline administrative operations at Korea Software HRD Center. It combines local LLM-powered assistance, intelligent information retrieval, student performance analytics, and automated workflows within a unified system designed around data privacy.",
      problem:
        "Korea Software HRD Center needed its institutional data in one place and its administrative operations streamlined, with AI assistance that keeps sensitive information on-premise.",
      objectives: [
        "Centralize institutional data in one integrated web and mobile platform.",
        "Streamline and automate administrative workflows.",
        "Turn organizational data into actionable insights, including student performance analytics.",
        "Protect sensitive information by running Large Language Models locally.",
      ],
      features: [
        "AI Chatbot powered by locally hosted Large Language Models",
        "Retrieval-Augmented Generation (RAG)",
        "Natural language queries and Text-to-SQL",
        "Permission-based vector retrieval and semantic search",
        "Document processing and Optical Character Recognition (OCR)",
        "AI-generated reports and data visualizations",
        "Automated AI Agents for routine reporting and notifications",
        "Student attendance and academic performance monitoring",
        "At-risk student identification",
        "Automated monthly allowance calculations",
        "Extra-class hours and instructor overtime management",
        "Alumni career tracking",
        "Role-Based Access Control (RBAC)",
        "Web, Android, and iOS applications",
      ],
      contributions: [
        "Backend development and AI engineering",
        "AI Chatbot API development and implementation",
        "Vector retrieval and permission-based information retrieval",
        "Technical research and documentation",
      ],
      stack: [
        {
          group: "AI Engineering",
          items: [
            "Python",
            "FastAPI",
            "Large Language Models",
            "Retrieval-Augmented Generation",
            "vLLM",
            "Gemma",
            "BGE-M3",
            "pgvector",
            "PaddleOCR",
            "Surya OCR",
            "pandas",
          ],
        },
        {
          group: "Backend",
          items: ["Java", "Spring Boot", "Spring Cloud", "Spring Security", "REST APIs", "Keycloak"],
        },
        { group: "Database", items: ["PostgreSQL", "pgvector"] },
        { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts"] },
        {
          group: "Mobile",
          items: ["Kotlin", "Jetpack Compose", "Swift", "SwiftUI", "Firebase Cloud Messaging"],
        },
        { group: "Infrastructure", items: ["Docker", "Kubernetes", "K3s", "Jenkins", "Argo CD"] },
      ],
      media: [
        { file: "cover", alt: "HRD Intelligence project cover" },
        { file: "dashboard", alt: "HRD Intelligence dashboard" },
        { file: "ai-chatbot", alt: "HRD Intelligence AI chatbot" },
        { file: "ai-agents", alt: "HRD Intelligence automated AI agents" },
        { file: "mobile", alt: "HRD Intelligence mobile application" },
        { file: "award", alt: "HRD Intelligence team receiving 3rd place" },
      ],
    },
    {
      id: "snappos",
      title: "SnapPOS",
      subtitle: "AI-Powered POS and Inventory Management Platform",
      description:
        "A web-based Point of Sale and inventory management platform that centralizes multi-branch retail operations, supports mobile inventory management, and delivers AI-powered business insights for small and medium-sized enterprises.",
      categories: ["Full-Stack", "Frontend", "Backend"],
      projectType: "Basic Course Final Project",
      institution: "Korea Software HRD Center (KSHRD)",
      generation: "14th Generation",
      duration: "April 2026 – June 2026",
      role: "Frontend Developer",
      award: {
        medal: "🥈",
        place: "2nd Place",
        course: "Basic Course",
        full: "2nd Place – Basic Course Final Project Competition",
        tier: "silver",
      },
      cardTechnologies: ["Next.js", "React", "Tailwind CSS", "Spring Boot", "PostgreSQL", "Spring AI"],
      overview:
        "SnapPOS was developed to address the challenges SMEs face when managing sales, stock levels, and inventory across multiple branches. The platform combines a browser-based POS terminal, mobile inventory management through SnapTrack, AI-powered business insights, and KHQR digital payment integration.",
      problem:
        "Small and medium-sized enterprises face challenges managing sales, stock levels, and inventory across multiple branches.",
      objectives: [
        "Centralize multi-branch retail operations in one web-based platform.",
        "Support inventory management on mobile through SnapTrack.",
        "Deliver AI-powered business insights through natural language inquiries.",
        "Accept KHQR digital payments through Bakong.",
      ],
      features: [
        "Browser-based POS terminal",
        "Hold-and-resume order functionality",
        "Real-time multi-branch inventory management",
        "Stock transfers and supplier delivery management",
        "SnapTrack mobile Progressive Web App (PWA)",
        "Barcode scanning and product lookups",
        "AI-powered business assistant",
        "Natural language business inquiries",
        "KHQR digital payments through Bakong",
        "Branch, staff, supplier, and product management",
        "Sales reporting and activity log tracking",
        "Role-Based Access Control (RBAC)",
      ],
      contributions: [
        "Frontend development of Staff Account Management",
        "Frontend development of Settings",
        "Frontend development of SnapTrack",
        "Frontend development of AI Assistant",
        "User interface design and implementation",
        "Project analysis, scope definition, and risk management",
        "Project planning and Work Breakdown Structure (WBS)",
        "Research paper and technical report preparation",
      ],
      stack: [
        {
          group: "Frontend",
          items: ["Next.js", "React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Progressive Web Apps"],
        },
        {
          group: "Backend",
          items: ["Java", "Spring Boot", "Spring MVC", "MyBatis", "Spring AI", "REST APIs", "WebSocket"],
        },
        { group: "Database", items: ["PostgreSQL"] },
        { group: "Artificial Intelligence", items: ["Groq API", "Spring AI"] },
        {
          group: "Security & Payments",
          items: ["JWT", "Role-Based Access Control", "Bakong API", "KHQR"],
        },
        {
          group: "Development & Design",
          items: ["IntelliJ IDEA", "Visual Studio Code", "Figma", "Draw.io"],
        },
      ],
      media: [
        { file: "cover", alt: "SnapPOS logo" },
        { file: "dashboard", alt: "SnapPOS dashboard" },
        { file: "pos-terminal", alt: "SnapPOS point of sale terminal" },
        { file: "inventory", alt: "SnapPOS inventory management" },
        { file: "snaptrack", alt: "SnapTrack mobile inventory app" },
        { file: "ai-assistant", alt: "SnapPOS AI business assistant" },
        { file: "award", alt: "SnapPOS team receiving 2nd place" },
      ],
    },
  ] as ProjectItem[],

  experience: [
    {
      company: "IT Center, Royal University of Phnom Penh",
      position: "Flutter Developer (Intern)",
      duration: "Jul 2025 – Oct 2025",
      description:
        "Collaborated on designing and developing cross-platform mobile application modules using Flutter. Conducted API integrations, widget optimizations, and interface tweaks matching strict UI/UX mockups, enhancing app responsiveness.",
      tags: ["Flutter", "Dart", "Git", "REST APIs", "Mobile UI Design"],
    },
    {
      company: "Institute of Foreign Languages (IFL)",
      position: "Media & Website Coordinator (Freelance)",
      duration: "Apr 2025 – Jun 2025",
      description:
        "Administered website updates, structured educational and event pages, and organized public media distribution pipelines. Collaborated closely with faculty heads to publish critical schedules under high-traffic events.",
      tags: ["HTML", "CSS", "Web Coordination", "Content Systems", "Figma"],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: "Advanced Course: AI Engineering & Data Analytics",
      institution: "Korea Software HRD Center",
      duration: "Jul 2026 – Dec 2026",
      details:
        "630 hours. Core track in local LLM deployment and optimization with Python, Ollama, vLLM, and Hugging Face, plus RAG pipelines in LangChain and LlamaIndex. Data analytics track covering web scraping (BeautifulSoup, Selenium, Scrapling), Pandas, BigQuery and Apache Airflow ELT pipelines, SQL optimization, and reporting in Excel and Power BI.",
    },
    {
      degree: "Basic Course: Full-Stack Development",
      institution: "Korea Software HRD Center",
      duration: "Feb 2026 – Jul 2026",
      details:
        "810 hours. Java (J2SE, J2EE, Maven, MVC), web development with HTML, CSS, JavaScript, Tailwind CSS, and Next.js, Spring Boot with MyBatis, REST, Spring Security, and JWT, PostgreSQL and data modeling, plus Linux, Docker, GitHub, UI/UX, and AI coding tools.",
    },
    {
      degree: "Bachelor of IT Engineering",
      institution: "Royal University of Phnom Penh (RUPP)",
      duration: "2021 – 2025",
      details:
        "Specialized in Software Engineering, database systems design, enterprise Java development (Spring Boot), web systems, and cloud computing environments.",
    },
    {
      degree: "Bachelor of Professional Communication",
      institution: "Institute of Foreign Languages (IFL)",
      duration: "2021 – 2025",
      details:
        "Focused on professional writing, media coordination, organizational communications, leadership styles, and cross-cultural business interactions.",
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "AWS Certified Developer - Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "Dec 2025",
      url: "https://aws.amazon.com/",
    },
    {
      title: "Spring Certified Professional",
      issuer: "VMware",
      date: "Oct 2025",
      url: "https://spring.io/",
    },
    {
      title: "Advanced Next.js Certification",
      issuer: "Vercel / Next.js",
      date: "Aug 2025",
      url: "https://vercel.com/",
    },
  ] as CertificationItem[],

  contact: {
    badge: "GET IN TOUCH",
    heading: "LET'S BUILD SOMETHING",
    headingHighlight: "EXCEPTIONAL",
    description:
      "Have a dataset to make sense of, an LLM idea to ship, or a role to fill? Send an email or connect directly.",
    email: "cheam.panha168@gmail.com",
    location: "Phnom Penh, Cambodia",
    availability: "Available for Data & AI Roles",
  },
} as const;
