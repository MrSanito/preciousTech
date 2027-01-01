export type SchoolCategory =
  | "All"
  | "AI & Robotics"
  | "Software Dev"
  | "Data & Analytics"
  | "Cybersecurity"
  | "Cloud, DevOps & IT"
  | "Design & Publishing"
  | "Game, 3D & Animation"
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
  "AI & Robotics",
  "Software Dev",
  "Data & Analytics",
  "Cybersecurity",
  "Cloud, DevOps & IT",
  "Design & Publishing",
  "Game, 3D & Animation",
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
    school: "AI & Robotics",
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
    school: "AI & Robotics",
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
    id: "robotics-studies",
    school: "AI & Robotics",
    title: "Robotics Studies",
    badge: "New",
    certPrep: "Hands-On Lab Certified",
    description:
      "Design, wire, and program smart robotic systems using microcontrollers, sensors, embedded C++/Python, and automation logic.",
    duration: "16 weeks",
    format: "Hackerspace & Labs",
    level: "Beginner",
    tuitionNgn: "₦460,000",
    skills: ["Arduino & Raspberry Pi", "Sensors & Actuators", "Embedded Python/C++", "Circuit Design", "Automation"],
    syllabus: [
      "Electronics, Circuits & Microcontroller Basics",
      "Reading Sensors & Controlling Motors and Actuators",
      "Embedded Programming with Arduino & Python",
      "Autonomous Navigation & IoT Integration",
      "Capstone: Build & Demo a Working Robot Prototype",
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
    id: "website-development",
    school: "Software Dev",
    title: "Website Development",
    certPrep: "Portfolio Certified",
    description:
      "Build fast, responsive business websites, landing pages, and dynamic web apps from scratch with HTML, CSS, JavaScript, and WordPress.",
    duration: "12 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦280,000",
    skills: ["HTML5 & CSS3", "JavaScript", "Responsive Design", "WordPress & CMS", "Web Hosting & SEO"],
    syllabus: [
      "HTML5 Semantics, CSS Layouts & Flexbox/Grid",
      "Responsive Mobile-First Styling & Tailwind CSS",
      "Interactive Websites with Modern JavaScript",
      "CMS Development, Domains, Hosting & On-Page SEO",
      "Capstone: Launch a Live Client Website",
    ],
    accent: "#0a0a0a",
  },
  {
    id: "application-development-mobile-ios",
    school: "Software Dev",
    title: "Application Development (Mobile & iOS)",
    badge: "New",
    certPrep: "Mobile Dev Certified",
    description:
      "Create cross-platform Android and iOS mobile apps with smooth UI, native device features, API integration, and app store deployment.",
    duration: "18 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦480,000",
    skills: ["React Native / Flutter", "Swift & iOS Basics", "REST APIs", "State Management", "App Store Publishing"],
    syllabus: [
      "Mobile UX Principles & Cross-Platform Setup",
      "Building Reusable Android & iOS Interfaces",
      "Navigation, State Management & Local Storage",
      "REST APIs, Push Notifications & Authentication",
      "Testing, Play Store & Apple App Store Deployment",
    ],
    accent: "#0a0a0a",
  },
  {
    id: "software-engineering-adse",
    school: "Software Dev",
    title: "Software Engineering (ADSE)",
    badge: "Flagship",
    certPrep: "ADSE Diploma Track",
    description:
      "Comprehensive diploma track covering software architecture, databases, OOP, full-stack engineering, testing, and enterprise delivery.",
    duration: "36 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦680,000",
    skills: ["Software Architecture", "OOP & Java/C#", "SQL & Databases", "Full-Stack Web", "QA & Agile"],
    syllabus: [
      "Programming Logic, Algorithms & Version Control",
      "Object-Oriented Programming & Relational Databases",
      "Modern Web, API & Enterprise Application Development",
      "Software Testing, Security & Agile Team Workflows",
      "Final Capstone: End-to-End Enterprise Software System",
    ],
    accent: "#0a0a0a",
  },
  {
    id: "python-programming",
    school: "Software Dev",
    title: "Python Programming",
    certPrep: "PCAP Prep",
    description:
      "Learn Python from zero to automation scripts, APIs, databases, and backend foundations used across AI, web, and data roles.",
    duration: "10 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦240,000",
    skills: ["Python 3", "OOP", "Scripting & Automation", "Flask / FastAPI", "File & Data Handling"],
    syllabus: [
      "Python Syntax, Data Types & Control Flow",
      "Functions, Modules, Error Handling & File I/O",
      "Object-Oriented Programming & Problem Solving",
      "Working with APIs, JSON & SQLite/PostgreSQL",
      "Automation Scripts & Mini Web App Capstone",
    ],
    accent: "#0a0a0a",
  },
  {
    id: "blockchain-cryptocurrency",
    school: "Software Dev",
    title: "Blockchain & Cryptocurrency",
    badge: "New",
    certPrep: "Web3 Dev Certified",
    description:
      "Understand distributed ledgers, crypto fundamentals, smart contracts, Solidity, and decentralized app (dApp) development.",
    duration: "14 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦440,000",
    skills: ["Blockchain Fundamentals", "Solidity", "Smart Contracts", "Web3.js / Ethers.js", "Crypto Security"],
    syllabus: [
      "How Blockchains, Wallets & Consensus Mechanisms Work",
      "Cryptocurrency Ecosystems, DeFi & Token Standards",
      "Writing & Testing Smart Contracts with Solidity",
      "Building & Connecting dApp Front-Ends",
      "Smart Contract Auditing & Security Best Practices",
    ],
    accent: "#0a0a0a",
  },
  {
    id: "data-analyst-powerbi",
    school: "Data & Analytics",
    title: "Data Analysis, Analytics & Data Entry",
    certPrep: "Microsoft PL-300 Prep",
    description:
      "Master accurate data entry workflows, spreadsheet operations, SQL querying, and executive Power BI dashboards for business decisions.",
    duration: "12 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦360,000",
    skills: ["Data Entry", "Excel & Google Sheets", "SQL", "Power BI & DAX", "Data Storytelling"],
    syllabus: [
      "Accurate Data Entry, Cleaning & Validation Workflows",
      "Advanced Excel, Pivot Tables & Business Statistics",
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
    id: "data-engineering",
    school: "Data & Analytics",
    title: "Data Engineering",
    badge: "New",
    certPrep: "Cloud Data Prep",
    description:
      "Build reliable ETL pipelines, data warehouses, and scalable analytics infrastructure using SQL, Python, dbt, and cloud platforms.",
    duration: "16 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦500,000",
    skills: ["Python & SQL", "ETL Pipelines", "Apache Airflow", "Data Warehousing", "dbt & Spark"],
    syllabus: [
      "Data Modeling, Warehousing & Lakehouse Concepts",
      "Building Batch & Streaming Ingestion Pipelines",
      "Workflow Orchestration with Airflow & Transformations with dbt",
      "Cloud Storage, BigQuery/Snowflake & Performance Tuning",
      "Capstone: Production-Grade Analytics Data Pipeline",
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
    id: "network-engineering",
    school: "Cybersecurity",
    title: "Network Engineering",
    certPrep: "Cisco CCNA Prep",
    description:
      "Design, configure, and troubleshoot enterprise LAN/WAN networks, routing, switching, firewalls, and wireless infrastructure.",
    duration: "14 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦390,000",
    skills: ["TCP/IP & Subnetting", "Routing & Switching", "Cisco Packet Tracer", "Firewalls & VPNs", "Network Monitoring"],
    syllabus: [
      "OSI Model, IPv4/IPv6 Addressing & Subnetting",
      "VLANs, Switching & Inter-VLAN Routing",
      "OSPF, NAT, DHCP & Wireless Networking",
      "Network Security, ACLs, VPNs & Troubleshooting Labs",
    ],
    accent: "#b91c1c",
  },
  {
    id: "cloud-devops-bootcamp",
    school: "Cloud, DevOps & IT",
    title: "Cloud Computing & DevOps Engineering",
    certPrep: "AWS Cloud Practitioner",
    description:
      "Architect scalable cloud infrastructure and automate deployments with AWS, Docker, Kubernetes, Terraform, and CI/CD pipelines.",
    duration: "16 weeks",
    format: "Online & Hackerspace",
    level: "Intermediate",
    tuitionNgn: "₦490,000",
    skills: ["AWS & Cloud Computing", "Docker", "Kubernetes", "Terraform", "GitHub Actions & CI/CD"],
    syllabus: [
      "Linux Administration & Networking",
      "Cloud Architecture on AWS & Azure",
      "Containerization with Docker & Kubernetes",
      "CI/CD Automation & Infrastructure as Code",
    ],
    accent: "#0f766e",
  },
  {
    id: "network-admin-it-support",
    school: "Cloud, DevOps & IT",
    title: "Network Administration & IT Support",
    certPrep: "CompTIA A+ & Network+ Prep",
    description:
      "Train for helpdesk and sysadmin careers covering hardware/OS troubleshooting, Windows/Linux servers, Active Directory, and user support.",
    duration: "10 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦260,000",
    skills: ["Hardware & OS Support", "Active Directory", "Windows & Linux", "Ticketing Systems", "LAN Troubleshooting"],
    syllabus: [
      "PC Hardware, Operating Systems & Preventive Maintenance",
      "User Accounts, Permissions & Active Directory Administration",
      "Network Setup, Printers, DNS/DHCP & Remote Support",
      "ITIL Ticketing Workflows & Customer Communication",
    ],
    accent: "#0f766e",
  },
  {
    id: "it-project-management",
    school: "Cloud, DevOps & IT",
    title: "IT Project Management",
    certPrep: "CAPM / Scrum Prep",
    description:
      "Lead software and IT delivery teams using Agile, Scrum, Kanban, risk management, budgeting, and tools like Jira and Notion.",
    duration: "10 weeks",
    format: "Online & Hackerspace",
    level: "All Levels",
    tuitionNgn: "₦310,000",
    skills: ["Agile & Scrum", "Jira & Trello", "Stakeholder Mgmt", "Risk & Budgeting", "Sprint Planning"],
    syllabus: [
      "Project Lifecycles, Scope Definition & Documentation",
      "Agile, Scrum Ceremonies & Kanban Boards in Jira",
      "Resource Planning, Risk Mitigation & Vendor Management",
      "Delivery Metrics, Reporting & Executive Presentations",
    ],
    accent: "#0f766e",
  },
  {
    id: "ux-ui-design",
    school: "Design & Publishing",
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
    id: "graphic-design",
    school: "Design & Publishing",
    title: "Graphic Design",
    certPrep: "Adobe Tools Certified",
    description:
      "Create eye-catching brand identities, social media visuals, flyers, and print collateral using Photoshop, Illustrator, and Canva.",
    duration: "10 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦240,000",
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Branding & Logos", "Typography & Color", "Print & Social Design"],
    syllabus: [
      "Design Principles, Color Theory & Typography Mastery",
      "Vector Illustration, Logos & Brand Kits in Illustrator",
      "Photo Manipulation & Marketing Creatives in Photoshop",
      "Print Preparation, Client Briefs & Portfolio Building",
    ],
    accent: "#7c3aed",
  },
  {
    id: "computer-desktop-publishing",
    school: "Design & Publishing",
    title: "Computer Desktop Publishing",
    certPrep: "Office & Print Certified",
    description:
      "Master professional document layout, office productivity, brochures, magazines, and print-ready publishing with Word, CorelDRAW, and InDesign.",
    duration: "8 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦160,000",
    skills: ["CorelDRAW", "Microsoft Office", "Adobe InDesign", "Page Layout", "Print Production"],
    syllabus: [
      "Computer Basics, Typing Accuracy & Microsoft Word/Excel",
      "Document Formatting, Reports & Presentation Design",
      "Flyers, Cards & Print Layouts with CorelDRAW & InDesign",
      "Pre-Press Checks, PDF Exporting & Publishing Projects",
    ],
    accent: "#7c3aed",
  },
  {
    id: "game-development",
    school: "Game, 3D & Animation",
    title: "Game Development",
    badge: "New",
    certPrep: "Unity / Unreal Track",
    description:
      "Design and code interactive 2D and 3D games with physics, level design, gameplay mechanics, C# scripting, and cross-platform builds.",
    duration: "18 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦450,000",
    skills: ["Unity Engine", "C# Scripting", "Level Design", "Game Physics & UI", "2D/3D Prototyping"],
    syllabus: [
      "Game Design Principles & Engine Fundamentals",
      "C# Scripting, Player Controls & Gameplay Loops",
      "Physics, Collisions, Audio & Particle Systems",
      "UI/HUD Design, Optimization & Publishing a Playable Game",
    ],
    accent: "#4f46e5",
  },
  {
    id: "3d-modeling",
    school: "Game, 3D & Animation",
    title: "3D Modeling",
    certPrep: "Blender Portfolio Track",
    description:
      "Craft realistic 3D products, characters, environments, and architectural assets with Blender modeling, texturing, lighting, and rendering.",
    duration: "12 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦320,000",
    skills: ["Blender", "Hard-Surface Modeling", "UV Unwrapping", "PBR Materials", "Lighting & Rendering"],
    syllabus: [
      "Blender Workspace, Navigation & Mesh Fundamentals",
      "Hard-Surface & Environment Modeling Techniques",
      "UV Mapping, Shading & Realistic PBR Textures",
      "Studio Lighting, Camera Framing & Final Renders",
    ],
    accent: "#4f46e5",
  },
  {
    id: "animation",
    school: "Game, 3D & Animation",
    title: "Animation",
    certPrep: "Showreel Certified",
    description:
      "Bring stories and brands to life through 2D motion graphics, 3D character animation, rigging, keyframing, and video compositing.",
    duration: "14 weeks",
    format: "Online & Hackerspace",
    level: "Beginner",
    tuitionNgn: "₦350,000",
    skills: ["2D Motion Graphics", "3D Animation", "After Effects", "Blender Rigging", "Storyboarding"],
    syllabus: [
      "Principles of Animation, Timing & Storyboarding",
      "2D Motion Graphics & Explainer Videos in After Effects",
      "Character Rigging, Walk Cycles & Keyframe Animation",
      "Sound Sync, Compositing & Demo Showreel Capstone",
    ],
    accent: "#4f46e5",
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
