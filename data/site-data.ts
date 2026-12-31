export type SchoolCategory =
  | "All"
  | "AI School"
  | "Software Dev"
  | "Data & Analytics"
  | "Cybersecurity"
  | "Cloud & DevOps"
  | "Design"
  | "Digital Marketing";

export interface CourseItem {
  id: string;
  school: Exclude<SchoolCategory, "All">;
  title: string;
  badge?: string;
  certPrep?: string;
  description: string;
  duration: string;
  format: string;
  level: "Beginner" | "Intermediate" | "All Levels";
  tuitionNgn: string;
  skills: string[];
  syllabus: string[];
  accent: string;
}

export const SCHOOL_CATEGORIES: SchoolCategory[] = [
  "All",
  "AI School",
  "Software Dev",
  "Data & Analytics",
  "Cybersecurity",
  "Cloud & DevOps",
  "Design",
  "Digital Marketing",
];

export const PARTNERS = [
  "MICROSOFT",
  "NVIDIA",
  "AWS",
  "META",
  "COMPTIA",
  "ADOBE",
  "GOOGLE CLOUD",
  "CISCO",
  "COURSERA",
  "ITHUB",
];

export const IMPACT_STATS = [
  { value: "50,000+", label: "Graduates trained across Africa & Middle East" },
  { value: "85%", label: "Career placement & advancement rate" },
  { value: "35+", label: "Physical Hackerspaces & global hubs" },
  { value: "4.5/5", label: "Average verified learner rating" },
];

export const COURSES: CourseItem[] = [
  {
    id: "ai-developer-bootcamp",
    school: "AI School",
    title: "AI Developer Bootcamp",
    badge: "Most Popular",
    certPrep: "NVIDIA Cert Prep",
    description:
      "Build production-ready LLM apps, RAG pipelines, and autonomous AI agents with Python, LangChain, and modern APIs.",
    duration: "16 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦450,000",
    skills: ["Python", "OpenAI / Gemini APIs", "RAG & Vector DBs", "AI Agents", "Prompt Engineering"],
    syllabus: [
      "Foundations of Python & Applied Machine Learning",
      "Large Language Models & Advanced Prompt Design",
      "Building Retrieval-Augmented Generation (RAG) Systems",
      "Autonomous Agents, Tool Calling & Evaluation",
      "Capstone: Deploy a Full-Stack AI Product",
    ],
    accent: "#e50914",
  },
  {
    id: "genai-for-professionals",
    school: "AI School",
    title: "Generative AI for Professionals",
    badge: "New",
    description:
      "Automate workflows, accelerate research, and 10x your team productivity using ChatGPT, Claude, and no-code AI tools.",
    duration: "6 weeks",
    format: "Live Online",
    level: "All Levels",
    tuitionNgn: "₦180,000",
    skills: ["Prompting", "Workflow Automation", "AI Content", "Data Analysis with AI"],
    syllabus: [
      "AI Landscape & High-Impact Use Cases",
      "Structured Prompting Frameworks",
      "Automating Reports, Docs & Customer Ops",
      "Responsible AI & Workplace Deployment",
    ],
    accent: "#e50914",
  },
  {
    id: "software-developer-bootcamp",
    school: "Software Dev",
    title: "AI-Powered Software Developer Bootcamp",
    badge: "Best Seller",
    certPrep: "Full-Stack Certified",
    description:
      "Master JavaScript, TypeScript, React, Next.js, Node.js, and MongoDB while using AI coding copilots like a senior engineer.",
    duration: "24 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦550,000",
    skills: ["HTML/CSS/Tailwind", "TypeScript", "React & Next.js", "Node.js", "PostgreSQL"],
    syllabus: [
      "Web Fundamentals, Git & Responsive UI",
      "Modern JavaScript & TypeScript Deep Dive",
      "Front-End Engineering with React & Next.js",
      "REST APIs, Authentication & Databases",
      "AI-Assisted Engineering & Production Deployment",
    ],
    accent: "#0a0a0a",
  },
  {
    id: "data-analyst-powerbi",
    school: "Data & Analytics",
    title: "Data Analyst Bootcamp (Power BI)",
    certPrep: "Microsoft PL-300 Prep",
    description:
      "Turn raw business data into executive dashboards using SQL, Excel, Python, and Microsoft Power BI.",
    duration: "12 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦360,000",
    skills: ["SQL", "Excel", "Power BI", "DAX", "Data Storytelling"],
    syllabus: [
      "Advanced Excel & Business Statistics",
      "Querying Relational Databases with SQL",
      "Data Modeling & DAX in Power BI",
      "Executive Dashboards & Portfolio Capstone",
    ],
    accent: "#1d4ed8",
  },
  {
    id: "data-science-bootcamp",
    school: "Data & Analytics",
    title: "Data Science & Machine Learning",
    certPrep: "NVIDIA Cert Prep",
    description:
      "Go from Python fundamentals to predictive modeling, NLP, and deploying machine learning models at scale.",
    duration: "20 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦520,000",
    skills: ["Python", "Pandas", "Scikit-Learn", "Deep Learning", "MLOps"],
    syllabus: [
      "Python for Data Wrangling & Visualization",
      "Exploratory Data Analysis & Hypothesis Testing",
      "Supervised & Unsupervised ML Algorithms",
      "Neural Networks & Deployment Pipelines",
    ],
    accent: "#1d4ed8",
  },
  {
    id: "cybersecurity-bootcamp",
    school: "Cybersecurity",
    title: "Cybersecurity Bootcamp",
    badge: "High Demand",
    certPrep: "CompTIA Security+ Prep",
    description:
      "Defend networks, run vulnerability assessments, and prepare for globally recognized security analyst roles.",
    duration: "16 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦480,000",
    skills: ["Network Security", "Linux", "SIEM & SOC", "Ethical Hacking", "Incident Response"],
    syllabus: [
      "Networking, Linux & Security Foundations",
      "Threat Intelligence & Vulnerability Scanning",
      "Web App Security & Penetration Testing Basics",
      "SOC Operations, SIEM & Incident Response",
    ],
    accent: "#b91c1c",
  },
  {
    id: "cloud-devops-bootcamp",
    school: "Cloud & DevOps",
    title: "Cloud & DevOps Bootcamp",
    certPrep: "AWS Cloud Practitioner",
    description:
      "Architect scalable cloud infrastructure with AWS, Docker, Kubernetes, Terraform, and CI/CD pipelines.",
    duration: "16 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦490,000",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    syllabus: [
      "Linux Administration & Networking",
      "Cloud Architecture on AWS & Azure",
      "Containerization with Docker & Kubernetes",
      "CI/CD Automation & Infrastructure as Code",
    ],
    accent: "#0f766e",
  },
  {
    id: "ux-ui-design",
    school: "Design",
    title: "UX & UI Design Bootcamp",
    certPrep: "Portfolio Certified",
    description:
      "Design intuitive web and mobile products with Figma, user research, design systems, and interactive prototyping.",
    duration: "12 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦340,000",
    skills: ["Figma", "UX Research", "Wireframing", "Design Systems", "Prototyping"],
    syllabus: [
      "Design Thinking & User Research Methods",
      "Information Architecture & User Flows",
      "Visual UI, Typography & Scalable Components",
      "Usability Testing & Case Study Portfolio",
    ],
    accent: "#7c3aed",
  },
  {
    id: "digital-marketing-ai",
    school: "Digital Marketing",
    title: "Performance Marketing with AI",
    certPrep: "Meta Cert Prep",
    description:
      "Launch profitable paid ad campaigns, optimize SEO & funnels, and scale brand growth with AI analytics.",
    duration: "10 weeks",
    format: "Online & Hackerspace",
    level: "All Levels",
    tuitionNgn: "₦290,000",
    skills: ["Meta Ads", "Google Ads", "SEO & Content", "GA4 Analytics", "AI Copywriting"],
    syllabus: [
      "Digital Strategy, Funnels & Audience Personas",
      "Paid Social & Search Campaigns (Meta & Google)",
      "SEO, Content Systems & AI Creative Testing",
      "Conversion Tracking, GA4 & Growth Reporting",
    ],
    accent: "#ea580c",
  },
];

export const HACKERSPACES = [
  {
    city: "Lagos — Yaba",
    address: "230 Herbert Macaulay Way, Alagomeji, Yaba, Lagos",
    hours: "Mon–Sat · 9:00 AM – 6:00 PM",
    tag: "Flagship Hub",
    highlights: ["High-speed fiber & power backup", "Mentors on-site daily", "Demo days & tech meetups"],
  },
  {
    city: "Lagos — Ikeja",
    address: "Obafemi Awolowo Way, Ikeja, Lagos",
    hours: "Mon–Sat · 9:00 AM – 6:00 PM",
    tag: "Mainland Campus",
    highlights: ["Collaborative project labs", "Small cohort workshops", "Easy transit access"],
  },
  {
    city: "Abuja — Wuse 2",
    address: "Aminu Kano Crescent, Wuse 2, Abuja FCT",
    hours: "Mon–Sat · 9:00 AM – 6:00 PM",
    tag: "Capital Hub",
    highlights: ["Executive & beginner tracks", "Dedicated career lounge", "Community hackathons"],
  },
];

export const TESTIMONIALS = [
  {
    name: "Chinedu Okafor",
    before: "Petroleum Engineer",
    after: "Full-Stack Developer",
    company: "Paystack Ecosystem",
    location: "Lagos",
    quote:
      "The Yaba Hackerspace completely changed how I learned to code. Instead of watching endless tutorials alone, I built five real apps with mentors reviewing my pull requests every week.",
    initials: "CO",
  },
  {
    name: "Amina Bello",
    before: "Customer Support Lead",
    after: "Product Designer (UI/UX)",
    company: "Kuda / Fintech",
    location: "Abuja",
    quote:
      "In 12 weeks I went from zero Figma experience to landing my first full-time product design role. The mock interviews and portfolio reviews made all the difference.",
    initials: "AB",
  },
  {
    name: "Tunde Adeyemi",
    before: "Accounting Graduate",
    after: "Data Analyst",
    company: "Andela Partner",
    location: "Lagos",
    quote:
      "I passed my Microsoft Power BI prep and built an executive revenue dashboard during my capstone project. Three weeks after graduation, I received two job offers.",
    initials: "TA",
  },
  {
    name: "Zainab Musa",
    before: "IT Helpdesk",
    after: "SOC Cybersecurity Analyst",
    company: "Remote · UK Team",
    location: "Online Cohort",
    quote:
      "The live online labs were super practical. We simulated real incident responses, mastered SIEM alerts, and prepared thoroughly for CompTIA Security+.",
    initials: "ZM",
  },
];

export const FAQS = [
  {
    q: "Do I need prior coding or tech experience to join?",
    a: "No prior experience is required for beginner-friendly bootcamps like Software Development, UX/UI Design, Data Analytics, Cybersecurity, or Digital Marketing. Each program starts from first principles and builds up through hands-on projects.",
  },
  {
    q: "Can I pay tuition in installments?",
    a: "Yes. We offer flexible installment plans in NGN so you can split your tuition across monthly milestones while you study. Speak with an advisor to pick a plan that fits your budget.",
  },
  {
    q: "What is the difference between Online and Hackerspace learning?",
    a: "Both formats give you the exact same curriculum, live instructor sessions, 1-on-1 mentorship, and certification prep. Hackerspace learners also get in-person access to our Lagos (Yaba, Ikeja) and Abuja (Wuse 2) campuses with fiber internet, power backup, and daily peer collaboration.",
  },
  {
    q: "Will I receive a certificate after graduation?",
    a: "Yes! Upon completing your checkpoints and final capstone project, you earn a verified Precious Tech Academy Certificate of Completion. Many tracks also prepare you for global exams from Microsoft, AWS, NVIDIA, Meta, and CompTIA.",
  },
  {
    q: "How do you help graduates get hired?",
    a: "Every bootcamp includes dedicated career coaching: portfolio & GitHub reviews, ATS-ready CV optimization, LinkedIn positioning, technical mock interviews, and introductions to our hiring partners across Nigeria and remote global teams.",
  },
];
