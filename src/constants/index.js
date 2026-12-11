const HBP_IMG = new URL("../assets/HBP.jpg", import.meta.url).href
const DISPATCH_IMG = new URL("../assets/Dispatch.JPG", import.meta.url).href
const FMS_IMG = new URL("../assets/FMS.JPG", import.meta.url).href
const PERSONAL_RADIO_IMG = new URL("../assets/PersonalRadio.png", import.meta.url).href
const RESUME_URL = new URL("../assets/PVShanmukhKrishna-Ai_Engineer-resume.pdf", import.meta.url).href

export const PERSONAL = {
    name: "Shanmukh Pudi",
    title: "AI Engineer | Agentic AI | Software Engineer",
    tagline: "Building agentic systems that act safely on real business data.",
    email: "Shannu.pudi@outlook.com",
    location: "Visakhapatnam, Andhra Pradesh, India",
    github: "https://github.com/ShanmukhPudi",
    linkedin: "https://linkedin.com/in/shanmukh-pudi",
    resume: RESUME_URL,
    available: true,
}

export const TYPED_STRINGS = [
    "AI Engineer",
    "Agentic AI",
    "Forward Deployed Engineer",
    "Software Engineer",
    // "Full-Stack Developer",
    // "Automation Engineer",
    // "Enterprise Systems Builder",
    // "Workflow Architect",
]

export const ABOUT = {
    bio: ["Hello! I'm Shanmukh, an AI Engineer with 4+ years of production experience building the kind of software that people actually rely on - workflow systems, agent platforms and data-driven interfaces that hold real businesses together. Today that means MCP layers, agent gateways, approval gates and audit trails, so AI agents can act on enterprise data without bypassing business rules.",
    "___________________________________________________________________________",
    "I owned 6+ production systems shipped independently as a sole architect and sole maintainer. That means I've designed component libraries, wired up REST APIs, and kept things running in production without a team to lean on.",
    "___________________________________________________________________________",
    "Right now I'm building multi-agent systems and orchestration: a central operations hub that registers, runs and monitors agents, and a RAG assistant that answers from my own notes with citations. If you need agents that are useful and safe in production, we'll get along just fine."],
      
    //   "Hey, I'm Shanmukh — a Software Engineer from Visakhapatnam, India, I started out wrangling Google Sheets and App Scripts, convincing spreadsheets to do things they were never meant to do, and somewhere along the way that turned into building full-on production systems.",
    // "Funny how that happens. I specialize in automation, enterprise workflows, and full-stack web apps — basically, if a process is slow, messy, or held together by copy-paste and prayers, I want to fix it. I genuinely enjoy the unglamorous stuff: the chaotic workflows, 'the we just use a spreadsheet for that' moments, the systems that somehow run a business but terrify everyone who touches them. That's my playground.",
    // "Over the past couple of years I've gone from scripting small fixes to shipping real products that real teams actually use — and honestly, I'm just warming up. I don't chase trends or stuff my stack with buzzwords; I just pick whatever tools get the job done cleanly. The goal is always the same — turn the messy and manual into something smooth and scalable. When the software works so well that nobody notices it, that's the win.",
    
    // "I'm Shanmukh, a Software Engineer based in Visakhapatnam, India. I specialize in building automation systems, enterprise workflows, and full-stack web application that actually solve real problems. Over the past couple of years I've gone from Google sheets and App Scripts to full production-grade systems - and I'm just getting started. I enjoy turning messy, manual processes into clean, scalable products that teams love using.",
    strengths: [
        {
            id: 1,
            icon: "⚡",
            title: "React & Component Architecture",
            description: "Built and maintained reusable, modular UI component libraries across multiple internal tools, reducing duplication, enforcing visual consistency and keeping frontend architecture scalable as product scope grew.",
            
            // "Automation Engineering",
            // description: "Building bots, dispatch systems and workflow tools that cut manual work by up to 70%.",
        },
        {
            id: 2,
            icon: "🧱",
            title: "API Integration & Data Interfaces",
            description: "Proficient in connecting React frontends to REST APIs, real-time data rendering for lead tracking, workflow monitoring and performance dashboards.",
            
            
            // "Full-Stack Development",
            // description: "React on the frontend, Python and JavaScript on the backend, SQL and Firestore for data."
        },
        {
            id: 3,
            icon: "📊",
            title: "Workflow & Dashboard UIs",
            description: "Designed and developed form-heavy, workflow-driven interfaces. Built data-rich dashboards using Looker Studio and custom JS components to surface operational KPIs for decision-makers.",
            
            // "Data & Business Intelligence",
            // description: "ETL pipelines, KPI dashboards and Looker Studio reports that help leadership make better decisions."
        },
        {
            id: 4,
            icon: "💼",
            title: "Ownership & Delivery",
            description: "End-to-end ownership of 6+ production systems, from architecture decisions to bug fixes and feature rollouts... independently. Not a team player by necessity, but by choice: I take full responsibility for what I ship.",
            
            
            // "Systems Architecture",
            // description: "Designing and owning end-to-end internal tools - from concept to deployment to maintenance."
        },
    ],
}

export const TECH_STACK = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", level: "Proficient" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", level: "Proficient" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", level: "Comfortable" },
      { name: "Framer Motion", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg", level: "Learning" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", level: "Learning" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", level: "Comfortable" },
      { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", level: "Comfortable" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", level: "Comfortable" },
      { name: "Firestore", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", level: "Comfortable" },
    ],
  },
  {
    category: "Tools & Cloud",
    skills: [
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", level: "Comfortable" },
      { name: "Google Apps Script", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg", level: "Proficient" },
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", level: "Comfortable" },
      { name: "Looker Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg", level: "Comfortable" },
      { name: "Power Apps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg", level: "Learning" },
      { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg", level: "Learning" },
    ],
  },
  {
    category: "Testing",
    skills: [
      { name: "UAT", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg", level: "Comfortable" },
      { name: "Regression Testing", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg", level: "Comfortable" },
      { name: "Unit Testing", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg", level: "Comfortable" },
    ],
  },
]

// size drives the ember layout: "featured" (full row), "wide" (7/12), "narrow" (5/12), "half" (6/12), "compact" (3/12)
export const PROJECTS = [
  {
    id: 5,
    title: "Central AI Operations Hub",
    description: "A local-first control plane that registers, launches and monitors coding and business agents over the Agent Client Protocol: agent registry, run history, approval gates and persistent audit logs, with a RAG knowledge layer and a dashboard for projects, tasks and goals.",
    tags: ["Python", "FastAPI", "ACP", "MCP", "SQLite", "React"],
    github: null,
    demo: null,
    status: "In-development",
    featured: true,
    size: "featured",
    image: null,
  },
  {
    id: 4,
    title: "Personal Radio",
    description: "A self-hosted music player backed by a private Cloudflare R2 bucket and an authenticated Cloudflare Worker API, wrapped in an installable vinyl-deck PWA with an aurora/particle background, offline caching, and iOS lock-screen media controls.",
    tags: ["Cloudflare Workers", "Cloudflare R2", "JavaScript", "PWA", "Node.js"],
    github: "https://github.com/ShanmukhPudi/ItsOnAgain",
    demo: null,
    status: "live",
    featured: false,
    size: "wide",
    image: PERSONAL_RADIO_IMG,
  },
  {
    id: 6,
    title: "AI Fashion Try-On",
    description: "A virtual try-on and styling assistant: see a garment on your own photo, then get outfit suggestions that match what you already own.",
    tags: ["Python", "MediaPipe", "React", "GenAI"],
    github: null,
    demo: null,
    status: "In-development",
    featured: false,
    size: "narrow",
    image: null,
  },
  {
    id: 3,
    title: "Flow Management System",
    description: "A production-grade FMS to orchestrate and streamline sales, purchase processes and inventory tracking across teams in real time.",
    tags: ["React", "Python", "Firestore", "REST API"],
    github: null,
    demo: null,
    status: "In-development",
    featured: false,
    size: "half",
    image: FMS_IMG,
  },
  {
    id: 1,
    title: "Hotel Booking App",
    description: "Full-stack booking platform with auth, listings, a room booking flow and an admin panel.",
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    github: "https://github.com/ShanmukhPudi/glowing-adventure",
    demo: "https://shanmukhpudi.github.io/glowing-adventure/",
    status: "live",
    featured: false,
    size: "compact",
    image: HBP_IMG,
  },
  {
    id: 2,
    title: "Dispatch Management System",
    description: "Dispatch and WhatsApp automation that removed manual messaging from field operations.",
    tags: ["React", "Node.js", "PostgreSQL", "WhatsApp API"],
    github: null,
    demo: null,
    status: "In-development",
    featured: false,
    size: "compact",
    image: DISPATCH_IMG,
  },
]

export const EXPERIENCE = [
  {
    id: 1,
    role: "AI Engineer",
    company: "PrasadityaIdea",
    location: "Hyderabad, India",
    duration: "Aug 2026 - Present",
    current: true,
    summary: "Built a central AI hub with HITL approvals and real-time logs, MCP layers over enterprise apps, and an agent gateway exposing 8 tools behind per-tenant switches, scoped permissions and audit logging. Model routing keeps confidential data on local open-source LLMs.",
  },
  {
    id: 2,
    role: "Software Engineer",
    company: "MMV Private Limited",
    location: "Visakhapatnam, India",
    duration: "Oct 2023 - Apr 2026",
    current: false,
    summary: "Automated payroll, inventory and reporting workflows (39 hours of manual work saved per month), built ETL pipelines and OCR processing for 2,500 documents a month, and owned internal tools end to end.",
  },
  {
    id: 3,
    role: "Research Analyst",
    company: "Mind Brink",
    location: "Vijayawada, India",
    duration: "July 2022 - Feb 2023",
    current: false,
    summary: "Conducted data research and analysis, managed a team of 10, and delivered actionable insights to senior management.",
  },
]

export const EDUCATION = "Computer Science Engineering Graduate - JNTU, 2022."

export const ACHIEVEMENTS =[
  { value: "70%", label: "Manual effort reduced" },
  { value: "140%", label: "Communication efficiency boost" },
  { value: "4+", label: "Years of production experience" },
  {value: "10+", label: "Systems built and deployed" },
]

export const CATEGORY_COLORS = {
  "Languages": {
    border: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.4)",
    text: "#3b82f6",
  },
  "Frameworks & Libraries": {
    border: "#00ff9f",
    glow: "rgba(0, 255, 159, 0.4)",
    text: "#00ff9f",
  },
  "Databases": {
    border: "#00cfff",
    glow: "rgba(0, 207, 255, 0.4)",
    text: "#00cfff",
  },
  "Tools & Cloud": {
    border: "#a855f7",
    glow: "rgba(168, 85, 247, 0.4)",
    text: "#a855f7",
  },
  "Testing": {
    border: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.4)",
    text: "#f59e0b",
  },
}