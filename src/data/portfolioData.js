export const personalInfo = {
  name: "Sathish A.",
  shortName: "Sathish",
  title: "Software Developer | AI & Full-Stack Development",
  positioning: "Software Developer | AI & Full-Stack Development",
  headline: "Building Practical Software Products & AI-Powered Solutions.",
  intro:
    "Hi, I'm Sathish — a software developer passionate about building practical software products, AI-powered applications, and intelligent solutions that solve real-world problems.",
  availability: "Available for Software Roles & Project Collaborations",
  location: "Chennai, Tamil Nadu, India",
  email: "sathisharunachalam1208@gmail.com",
  phone: "9940816288",
  phoneFormatted: "+91 99408 16288",
  whatsappUrl:
    "https://wa.me/919940816288?text=Hi%20Sathish%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  resumePath: "/sathisharunachalam1208@gmail.com_CV.pdf",
  portfolioUrl: "https://knowaboutsathish.vercel.app/",
  github: "https://github.com/Sathish120804",
  githubUsername: "Sathish120804",
  linkedin: "https://www.linkedin.com/in/sathish-a-3204aa27b/",
  twitter: "https://x.com/Sathish06189501",
  buyMeACoffee: "https://buymeacoffee.com/sathisharue",
  agensiStore: "https://www.agensi.io/creators/sathish-a",
  instagram: "https://www.instagram.com/dhoni__sathish___/",
  instagramHandle: "@dhoni__sathish___",
  leetcode: "https://leetcode.com/u/sathisharunachalam1208/"
};

export const aboutContent = {
  heading: "About Me",
  statement:
    "I enjoy turning ideas into practical digital products — from full-stack applications and SaaS platforms to AI-powered tools and intelligent systems.",
  paragraphs: [
    "I'm an Electronics and Communication Engineering graduate (2022–2026) from Government College of Engineering, Srirangam (Anna University) with a strong focus on software development and practical product engineering.",
    "Through hands-on internships and independent builds, I've worked across full-stack web applications, REST APIs, database-driven systems, and mobile interfaces. Alongside web engineering, I actively explore machine learning, Generative AI, RAG pipelines, and AI agent workflows to build tools that solve everyday problems."
  ],
  highlights: [
    "Full-stack web and API development across React.js, ASP.NET Core, Node.js, and SQL/NoSQL databases",
    "Practical experience with Machine Learning, Generative AI, embeddings, and AI agent workflows",
    "Continuous experimentation building independent SaaS products and developer utilities"
  ]
};

// Projects in exact requested order (01 through 08)
export const portfolioProjects = [
  {
    id: "meenakshi-traders",
    number: "01",
    title: "Meenakshi Traders",
    category: "Business Website",
    status: "Live",
    isLive: true,
    featured: true,
    image: "/images/meenakshi-traders-preview.jpg",
    liveUrl: "https://meenakshi-traders.vercel.app/",
    repoUrl: "https://github.com/Sathish120804/meenakshi-traders",
    description:
      "A responsive business website developed for Meenakshi Traders to establish an online presence, showcase business offerings, and make it easier for customers to discover and contact the business.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    highlights: [
      "Responsive frontend development",
      "Business-oriented UI/UX",
      "Product and service presentation",
      "Contact and customer communication experience",
      "SEO-friendly website structure",
      "Deployment using Vercel"
    ]
  },
  {
    id: "product-we-use-daily",
    number: "02",
    title: "Product We Use Daily",
    category: "Web Product",
    status: "Live Product",
    isLive: true,
    featured: true,
    image: "/images/product-we-use-daily-preview.jpg",
    visualType: "product-daily",
    liveUrl: "https://product-we-use-daily.vercel.app/",
    repoUrl: "https://github.com/Sathish120804/Product-we-use-daily/",
    description:
      "A practical web product focused on helping users complete everyday digital tasks through simple, accessible browser-based tools.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Browser Processing", "Vercel"],
    highlights: [
      "React-based application",
      "User-friendly tool interface",
      "Browser-side processing where applicable",
      "Responsive design across devices",
      "Product-focused development built to expand with new utilities",
      "Deployment using Vercel"
    ]
  },
  {
    id: "ai-ticket-triage",
    number: "03",
    title: "AI Agents Ticket Support Triage",
    category: "AI Agents · Agensi AI",
    status: "Live on Agensi · 22 Models",
    isLive: true,
    featured: false,
    image: "/images/ai-ticket-triage-preview.jpg",
    visualType: "ticket-triage",
    agensiUrl: "https://www.agensi.io/creators/sathish-a",
    supportedModelsCount: 22,
    liveUrl: "https://www.agensi.io/creators/sathish-a",
    repoUrl: "https://github.com/Sathish120804/openenv-support-ticket-env",
    description:
      "An AI-powered support ticket triage agent published on Agensi AI (deployable across 22 models including Claude, GPT, Gemini & Llama) and built with OpenEnv and FastAPI for intelligent ticket classification and escalation.",
    technologies: ["Python", "OpenEnv", "FastAPI", "Docker", "AI Agents"],
    highlights: [
      "AI-powered ticket analysis and simulation",
      "Support request classification across difficulty levels",
      "Priority and escalation evaluation",
      "Stateful ticket environment with reward scoring",
      "Workflow automation concepts",
      "Containerized FastAPI + OpenEnv integration"
    ]
  },
  {
    id: "manage-your-gym",
    number: "04",
    title: "Manage Your Gym CRM SaaS",
    category: "SaaS · In Development",
    status: "In Development",
    isLive: false,
    featured: false,
    image: "/images/manage-your-gym-preview.jpg",
    visualType: "gym-crm",
    liveUrl: null,
    repoUrl: "https://github.com/Sathish120804/manage-your-gym",
    description:
      "A multi-tenant Gym Management CRM SaaS platform designed to help gym owners manage members, memberships, attendance, payments, staff, expenses, and business operations from a centralized dashboard.",
    technologies: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    highlights: [
      "Multi-tenant application architecture",
      "Member & membership subscription management",
      "Attendance tracking & QR check-in workflows",
      "Payment, revenue, and expense tracking",
      "Staff management & role-based access control",
      "Backend API and MongoDB integration"
    ]
  },
  {
    id: "vakilflow-ai",
    number: "05",
    title: "VakilFlow AI",
    category: "Legal Tech SaaS · Under Development",
    status: "Under Development",
    isLive: false,
    featured: false,
    image: "/images/vakilflow-ai-preview.jpg",
    visualType: "vakilflow",
    liveUrl: null,
    repoUrl: "https://github.com/Sathish120804/VAKILFLOW-AI",
    description:
      "An AI-powered Legal Practice Management SaaS platform currently under development for practising advocates in India, bringing case management, client records, hearing schedules, and AI drafting assistance into one workspace.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Multi-Tenant SaaS", "AI Workflows"],
    highlights: [
      "Multi-tenant SaaS workspace architecture",
      "Case and client management structure",
      "Court hearing schedule organization",
      "Legal document management direction",
      "AI-assisted case intelligence & drafting concepts"
    ]
  },
  {
    id: "healthcare-ml",
    number: "06",
    title: "Novel ML-Based Healthcare System for Quadriplegia Patients",
    category: "Academic Engineering · ML & IoT",
    status: "Academic Project",
    isLive: false,
    featured: false,
    image: "/images/quadriplegia-healthcare-preview.jpg",
    visualType: "healthcare-workflow",
    workflowSteps: [
      "ESP32 + MPU6050 Motion",
      "ESP-NOW & Telemetry",
      "ML Classifier (LDA / DT / RF)",
      "Flask API + Flutter App"
    ],
    liveUrl: null,
    repoUrl: "https://github.com/Sathish120804/healthcaresystem-for-quadriplegia-patients",
    description:
      "A machine-learning-based assistive healthcare solution designed to help quadriplegia patients communicate essential needs through head-movement recognition and an intelligent assistive interface.",
    technologies: ["ESP32", "MPU6050", "Python", "Flask", "Scikit-Learn", "Flutter", "ESP-NOW"],
    highlights: [
      "ESP32 microcontroller & MPU6050 motion sensor",
      "Head-movement data acquisition",
      "Linear Discriminant Analysis (LDA), Decision Tree & Random Forest models",
      "ESP-NOW wireless communication",
      "Flutter mobile application interface",
      "Python & Flask backend integration"
    ]
  },
  {
    id: "newzapp",
    number: "07",
    title: "NewzApp Flutter Mobile Application",
    category: "Mobile Application",
    status: "Completed",
    isLive: false,
    featured: false,
    image: "/images/newzapp-flutter-preview.jpg",
    visualType: "newzapp",
    liveUrl: null,
    repoUrl: "https://github.com/Sathish120804",
    description:
      "A mobile news application built to deliver real-time news content through a clean, mobile-friendly interface with REST API integration and local persistence.",
    technologies: ["Flutter", "Dart", "REST APIs", "State Management", "Local Persistence"],
    highlights: [
      "Mobile application UI implementation",
      "REST API integration for real-time news retrieval",
      "Local data persistence for offline access",
      "State management for smooth navigation"
    ]
  },
  {
    id: "digsafe-mining",
    number: "08",
    title: "Illegal Mining Detection Dashboard and Telegram Bot",
    category: "ML & Surveillance · Naan Mudhalvan",
    status: "Prototype",
    isLive: false,
    featured: false,
    image: "/images/illegal-mining-dashboard-preview.jpg",
    visualType: "digsafe-workflow",
    workflowSteps: [
      "GPS Data & Folium Map",
      "Isolation Forest Anomaly Detection",
      "Streamlit Monitoring Dashboard",
      "Telegram Bot Automated Alerts"
    ],
    liveUrl: null,
    repoUrl: "https://github.com/Sathish120804/Dig_safe_tracker_dashboard_niral_thiruvizha3.0",
    description:
      "A data-driven illegal mining monitoring dashboard designed to identify suspicious activity using machine learning and provide automated Telegram notifications.",
    technologies: ["Python", "Streamlit", "Scikit-Learn", "Isolation Forest", "Folium", "Telegram Bot API"],
    highlights: [
      "Python & Streamlit interactive dashboard",
      "GPS-based data analysis and Folium mapping",
      "Isolation Forest anomaly detection",
      "Suspicious activity identification",
      "Telegram Bot API integration via requests",
      "Automated alert notifications"
    ]
  }
];

export const skillsCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "Code2",
    skills: ["C#", "JavaScript", "Python"]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "Layout",
    skills: ["HTML5", "CSS3", "Bootstrap", "React.js", "Redux", "Context API", "Tailwind CSS"]
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "Server",
    skills: ["ASP.NET Core", "Entity Framework Core (EF Core)", "LINQ", "REST APIs"]
  },
  {
    id: "database",
    title: "Database",
    icon: "Database",
    skills: ["SQL Server", "MongoDB"]
  },
  {
    id: "practices",
    title: "Development Practices",
    icon: "Layers",
    skills: ["OOP", "Dependency Injection", "Repository Pattern", "SDLC"]
  },
  {
    id: "prompt-eng",
    title: "Prompt Engineering",
    icon: "Terminal",
    skills: ["Zero-shot Prompting", "Few-shot Prompting", "Chain-of-Thought Prompting"]
  },
  {
    id: "genai",
    title: "Generative AI & LLM",
    icon: "Sparkles",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "Text Embeddings",
      "Vector Databases",
      "Semantic Search",
      "Tool Calling",
      "Function Calling",
      "LLM API Integration"
    ]
  },
  {
    id: "tools",
    title: "Models & Tools",
    icon: "Wrench",
    skills: ["Hugging Face", "OpenAI API", "Gemini API", "Ollama", "Git", "GitHub", "Postman", "VS Code"]
  }
];

export const experienceData = [
  {
    id: "vish-gyana",
    role: "Flutter Application Development Intern",
    company: "Vish Gyana Technology Solutions",
    location: "Chennai",
    period: "Jul 2025 – Aug 2025",
    type: "Internship",
    responsibilities: [
      "Integrated REST APIs for real-time data communication and handled backend data exchange within application workflows, following SDLC practices across development, testing, and deployment.",
      "Debugged and resolved application issues to improve stability and reliability, collaborating with the team to deliver quality software on schedule."
    ],
    skills: ["Flutter", "REST APIs", "Backend Data Exchange", "Debugging", "SDLC"]
  },
  {
    id: "codsoft",
    role: "Mobile App Development Intern",
    company: "CodSoft",
    location: "Remote",
    period: "Aug 2024 – Sep 2024",
    type: "Remote Internship",
    responsibilities: [
      "Built application prototypes applying state management concepts and performed debugging and troubleshooting to strengthen software development and analytical problem-solving skills."
    ],
    skills: ["Flutter", "Dart", "State Management", "Prototyping", "Troubleshooting"]
  }
];

export const educationTimeline = [
  {
    id: "be-ece",
    period: "2022 – 2026",
    degree: "B.E. — Electronics and Communication Engineering",
    institution: "Government College of Engineering, Srirangam",
    university: "Anna University",
    score: "79.5%",
    highlights: [
      "Best Outgoing Student — 2022–2026 Batch, Government College of Engineering, Srirangam",
      "Built an ML-Based Healthcare Assistance System for Quadriplegia Patients integrating ESP32, MPU6050, Python/Flask, and Flutter"
    ]
  }
];

export const certificationsList = [
  {
    title: "Generative AI Fundamentals",
    issuer: "Databricks Academy"
  },
  {
    title: "Entrepreneurship Essentials",
    issuer: "NPTEL"
  },
  {
    title: "Network Essentials",
    issuer: "Cisco"
  }
];

export const resumeSummary =
  "Early-career Software Developer with hands-on experience in application development, API integration, and troubleshooting through academic projects and internship experience. Knowledgeable in software development and Generative AI, with strong problem-solving skills and the ability to develop efficient, reliable, and maintainable solutions.";
