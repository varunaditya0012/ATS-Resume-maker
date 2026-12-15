import { ResumeData } from "../types";
import { calculateAtsScore } from "../utils/atsScorer";

const basePersonalInfo = {
  name: "Varun Aditya Rameshchandra",
  location: "Pune, Maharashtra, India – 412105",
  phone: "+91 8999278884",
  email: "aditav0012@gmail.com",
  github: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
  linkedin: "https://linkedin.com/in/varun-aditya",
};

const baseEducation = [
  {
    id: "edu-1",
    degree: "Bachelor of Computer Applications (BCA) — First Division",
    institution: "Deen Dayal Upadhyay Gorakhpur University",
    period: "2023 – 2026",
    grade: "First Division (Result Declared July 2026)",
    relevantCoursework: [
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Operating Systems & Architecture",
      "Computer Networks",
      "Software Engineering & Testing",
      "Object-Oriented Programming (OOP)"
    ]
  }
];

const rawResumes: Omit<ResumeData, "atsEvaluation">[] = [
  // 1. Backend Software Engineer
  {
    id: "backend-engineer",
    slug: "backend-engineer",
    title: "Backend Software Engineer",
    targetRole: "Backend Software Engineer / Node.js Developer",
    specialization: "Backend Engineering",
    industrySector: "Fintech & Payments",
    seniority: "Junior / Associate",
    primaryStack: ["Node.js", "Express.js", "MySQL", "PostgreSQL", "Redis", "RESTful APIs", "Docker"],
    colorTheme: "blue",
    badge: "High Concurrency & Database Indexing",
    summary: "First-Division BCA graduate with strong backend engineering foundation in Node.js, Express, relational databases (MySQL/PostgreSQL), and REST API architecture. Proven experience designing high-throughput data models, indexing queries in MySQL Workbench, and supervising real-world operational workflows. Adept at building fault-tolerant backend services, optimizing transaction latency, and writing maintainable server-side logic.",
    personalInfo: {
      ...basePersonalInfo,
      title: "Backend Software Engineer | Node.js & Distributed Systems"
    },
    skills: {
      languages: ["JavaScript (ES6+)", "TypeScript", "SQL (MySQL/PostgreSQL)", "Java", "Python", "PHP"],
      frameworks: ["Node.js", "Express.js", "FastAPI", "Jest (Backend Testing)"],
      databases: ["MySQL", "PostgreSQL", "Redis (Caching)", "Database Indexing & Normalization"],
      cloudDevops: ["Docker", "Linux (Ubuntu)", "Cloud Infrastructure Basics", "Git", "GitHub Actions"],
      toolsAndMethodologies: ["RESTful API Design", "MySQL Workbench", "Postman", "JWT & OAuth 2.0 Auth", "Microservices Architecture", "Agile/Scrum"]
    },
    experience: [
      {
        id: "exp-1",
        role: "Software Engineering & Backend Projects (Academic / Independent)",
        company: "Independent Software Development",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Architected and deployed modular RESTful API services handling 500+ daily mock transaction requests with sub-120ms response latencies.",
          "Designed normalized relational database schemas across 12+ relational tables in MySQL, implementing indexing and foreign-key constraints to eliminate data redundancy.",
          "Implemented JWT-based authentication with bcrypt password hashing and token refresh mechanisms, safeguarding protected API routes against unauthorized access.",
          "Utilized MySQL Workbench query execution plans to identify bottleneck table scans, reducing complex join execution time by 42%."
        ],
        techStack: ["Node.js", "Express.js", "MySQL", "JWT", "Postman", "Git"]
      },
      {
        id: "exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Supervised end-to-end day-to-day warehouse operations, enforcing rigorous standard operating procedures (SOPs) and data record accuracy.",
          "Maintained transactional logs and operational tracking metrics, identifying throughput bottlenecks to streamline daily shift task turnaround by 22%.",
          "Collaborated with cross-functional personnel to troubleshoot workflow disruptions, translating operational process discipline into software system reliability."
        ],
        techStack: ["Process SOPs", "Workflow Optimization", "Operational Logging", "Data Tracking"]
      },
      {
        id: "exp-3",
        role: "Retail Associate — Customer & Inventory Query Management",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Handled 80+ daily customer queries, resolving prescription verification and inventory availability requests with high accuracy.",
          "Cataloged fast-moving retail inventory records, ensuring zero discrepancy between physical stock counts and point-of-sale transaction ledgers."
        ],
        techStack: ["Inventory Systems", "Customer Query Resolution", "Data Reconciliation"]
      }
    ],
    projects: [
      {
        id: "proj-1",
        title: "Web-Enabled Food Ordering & Transaction Platform (Backend Core)",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Full-lifecycle food ordering platform featuring relational order state management and transactional APIs.",
        bullets: [
          "Engineered 18+ REST endpoints in Express.js handling menu querying, cart checkout, order state lifecycle, and user profile management.",
          "Configured ACID-compliant database transaction locks in MySQL, preventing race conditions during concurrent food inventory order updates.",
          "Packaged application services into Docker containers and deployed to cloud environment with automated restart policies and centralized error logging."
        ],
        techUsed: ["Node.js", "Express.js", "MySQL", "Docker", "REST API", "Git"]
      },
      {
        id: "proj-2",
        title: "Real-Time Transaction Ledger & Settlement API",
        timeframe: "2025",
        description: "High-integrity backend ledger service simulating double-entry bookkeeping and payment status webhooks.",
        bullets: [
          "Built idempotent payment webhook ingestion pipeline capable of safely deduplicating redundant network retries.",
          "Implemented in-memory Redis caching for high-traffic account balance lookups, accelerating query throughput by 65%."
        ],
        techUsed: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Jest"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "cert-1", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "cert-2", name: "Generative AI", issuer: "Coursera", date: "2025" },
      { id: "cert-3", name: "HR Management & Operations", issuer: "Skill Assessment Certified", date: "2025" }
    ],
    coreCompetencies: [
      "RESTful API Engineering",
      "Relational Database Design (3NF)",
      "Query Profiling & Optimization",
      "Authentication & Access Control",
      "Error Handling & Logging",
      "Unit & Integration Testing"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 2. Frontend & Modern Web Engineer
  {
    id: "frontend-engineer",
    slug: "frontend-engineer",
    title: "Frontend Software Engineer",
    targetRole: "Frontend Software Engineer / React Developer",
    specialization: "Frontend & Modern Web",
    industrySector: "SaaS & Enterprise",
    seniority: "Associate",
    primaryStack: ["React 19", "TypeScript", "Next.js", "Tailwind CSS", "Redux Toolkit", "Web Vitals"],
    colorTheme: "emerald",
    badge: "Web Performance & Component Systems",
    summary: "Performance-focused Frontend Engineer with a First-Division BCA degree and deep technical proficiency in React, TypeScript, modern CSS architectures (Tailwind CSS), and responsive UI engineering. Proven success delivering user interfaces with 95+ Google Lighthouse scores, accessible ARIA components, and seamless RESTful state synchronizations. Experienced in translating user feedback and operational workflows into intuitive web interfaces.",
    personalInfo: {
      ...basePersonalInfo,
      title: "Frontend Software Engineer | React, TypeScript & Web Performance"
    },
    skills: {
      languages: ["TypeScript", "JavaScript (ES6+)", "HTML5 (Semantic)", "CSS3 / Modern CSS", "SQL Fundamentals"],
      frameworks: ["React 19", "Next.js", "Tailwind CSS", "Redux Toolkit", "Zustand", "Vite"],
      databases: ["IndexedDB / LocalStorage", "REST API Data Mapping"],
      cloudDevops: ["Vercel", "GitHub Actions CI", "Git", "Webpack/Vite Build Optimization"],
      toolsAndMethodologies: ["Responsive Design", "Web Accessibility (WCAG 2.1)", "Chrome DevTools Profiling", "Figma to Code", "Component Design Systems"]
    },
    experience: [
      {
        id: "fe-exp-1",
        role: "Frontend Development & UI Engineering (Projects & Freelance)",
        company: "Modern Web Engineering",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Developed 15+ reusable, strictly typed React UI components with Tailwind CSS, establishing consistent visual hierarchy and zero layout shifts (CLS < 0.05).",
          "Optimized Core Web Vitals across client-facing applications, achieving 98/100 Google Lighthouse performance rating through code-splitting and asset minification.",
          "Engineered optimistic UI update flows with Redux Toolkit/Zustand, reducing perceived cart checkout and item interaction latency by 80%.",
          "Conducted cross-browser rendering audits (Chrome, Firefox, Safari) and ensured full WCAG AA accessibility compliance."
        ],
        techStack: ["React 19", "TypeScript", "Tailwind CSS", "Vite", "REST APIs", "Git"]
      },
      {
        id: "fe-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Supervised process workflows and digital record-keeping systems, bridging user experience gaps between field staff and digital logging tools.",
          "Gathered frontline user feedback to simplify operational data-entry forms, cutting manual input errors by 34%."
        ],
        techStack: ["User Feedback Analysis", "Form Usability", "Process Documentation"]
      },
      {
        id: "fe-exp-3",
        role: "Retail Associate — Customer Interface & Inquiries",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Interacted with hundreds of diverse retail customers weekly, identifying common points of confusion to refine communication clarity and customer satisfaction."
        ],
        techStack: ["Customer Experience", "Problem De-escalation", "Product Guidance"]
      }
    ],
    projects: [
      {
        id: "fe-proj-1",
        title: "Responsive Food Ordering Web Portal & Merchant Dashboard",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Interactive, mobile-first web application featuring live order status polling, dynamic filtering, and interactive cart drawer.",
        bullets: [
          "Constructed fluid, mobile-responsive layout supporting 320px to 4K resolutions with zero horizontal overflow defects.",
          "Integrated asynchronous REST endpoints with resilient retry interceptors and skeleton loading states, eliminating blank screen flashes.",
          "Implemented client-side search and category filtering with debounced input handlers, processing 200+ menu items in <10ms."
        ],
        techUsed: ["React", "TypeScript", "Tailwind CSS", "Lucide Icons", "REST APIs"]
      },
      {
        id: "fe-proj-2",
        title: "Interactive Analytics & Operations Metric Dashboard",
        timeframe: "2025",
        description: "SaaS dashboard with interactive data visualizations, theme toggling, and tabular sorting.",
        bullets: [
          "Engineered responsive SVG-based data charts visualizing daily transaction volumes and throughput metrics.",
          "Built persistent state management with localStorage synchronization for user display preferences and filter presets."
        ],
        techUsed: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "Zustand"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "fe-cert-1", name: "Website Design & Development with WordPress", issuer: "Coursera", date: "2025" },
      { id: "fe-cert-2", name: "Generative AI for Modern Workflows", issuer: "Coursera", date: "2025" },
      { id: "fe-cert-3", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" }
    ],
    coreCompetencies: [
      "Component-Driven Architecture",
      "State Management (Redux/Zustand)",
      "Core Web Vitals Optimization",
      "Responsive & Mobile-First Layouts",
      "Semantic HTML5 & ARIA Standards",
      "Cross-Browser Compatibility"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 3. Full Stack Software Engineer
  {
    id: "fullstack-engineer",
    slug: "fullstack-engineer",
    title: "Full Stack Software Engineer",
    targetRole: "Full Stack Software Engineer / MERN Stack Developer",
    specialization: "Full Stack Engineering",
    industrySector: "E-Commerce & Digital Products",
    seniority: "Junior / Associate",
    primaryStack: ["React", "Node.js", "Express.js", "MySQL", "TypeScript", "RESTful APIs", "Docker"],
    colorTheme: "indigo",
    badge: "End-to-End System Development",
    summary: "Full Stack Software Engineer with a First-Division BCA degree, combining comprehensive front-to-back development capabilities across React, Node.js, Express, and MySQL with proven real-world operational execution. Adept at transforming product requirements into scalable database schemas, reliable REST APIs, and performant user interfaces. Experienced with containerized deployments and end-to-end SDLC.",
    personalInfo: {
      ...basePersonalInfo,
      title: "Full Stack Software Engineer | React, Node.js, Express & SQL"
    },
    skills: {
      languages: ["JavaScript (ES6+)", "TypeScript", "SQL (MySQL)", "Java", "Python", "PHP", "HTML5/CSS3"],
      frameworks: ["React 19", "Node.js", "Express.js", "Tailwind CSS", "Bootstrap", "Next.js"],
      databases: ["MySQL", "PostgreSQL", "MongoDB", "Database Schema Design (3NF)"],
      cloudDevops: ["Docker", "Linux", "Git / GitHub", "Cloud Run / Vercel", "CI/CD Basics"],
      toolsAndMethodologies: ["REST API Architecture", "Postman", "VS Code", "MySQL Workbench", "Full SDLC", "Agile Development"]
    },
    experience: [
      {
        id: "fs-exp-1",
        role: "Full-Stack Software Development & Testing (Academic / Independent)",
        company: "Web Platforms Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Engineered and deployed complete full-stack web applications connecting React client interfaces with Express backend servers and MySQL relational databases.",
          "Structured relational schemas with normalized tables, establishing indexes and foreign key cascades for multi-entity ordering workflows.",
          "Implemented comprehensive API testing routines in Postman and MySQL Workbench, validating boundary condition responses and eliminating 99% of unhandled exceptions.",
          "Orchestrated Docker container configurations for unified local development and production deployment."
        ],
        techStack: ["React", "Node.js", "Express", "MySQL", "Docker", "Git"]
      },
      {
        id: "fs-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Supervised day-to-day warehouse operations and team task workflows, adhering to strict company standard operating procedures.",
          "Tracked inventory metrics and operational KPIs, maintaining accurate digital logs and minimizing order processing bottlenecks."
        ],
        techStack: ["Process SOPs", "Operational Tracking", "Workflow Optimization"]
      },
      {
        id: "fs-exp-3",
        role: "Retail Associate — Operations & Customer Support",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Managed front-counter point-of-sale transactions and customer problem resolutions, ensuring 100% compliance with retail documentation guidelines."
        ],
        techStack: ["Point of Sale (POS)", "Customer Service", "Discrepancy Resolution"]
      }
    ],
    projects: [
      {
        id: "fs-proj-1",
        title: "Web-Enabled Food Ordering & Order Lifecycle Platform",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Production-ready full stack platform with user authentication, dynamic menu management, cart checkout, and real-time order lifecycle tracking.",
        bullets: [
          "Built full-stack architecture using React frontend, Express/Node.js REST backend, and MySQL database.",
          "Engineered secure customer authentication flow with encrypted password storage, session tokens, and route protection.",
          "Deployed working application live on GitHub repository with comprehensive README documentation and setup scripts."
        ],
        techUsed: ["React", "Node.js", "Express.js", "MySQL", "Docker", "Tailwind CSS", "Git"]
      },
      {
        id: "fs-proj-2",
        title: "Multi-Tenant Inventory & Billing Management System",
        timeframe: "2025",
        description: "Full-stack inventory tracker allowing businesses to log products, track low-stock thresholds, and generate digital invoices.",
        bullets: [
          "Designed relational tables handling product SKUs, supplier records, and line-item invoice calculations with automated tax computation.",
          "Implemented responsive dashboard displaying real-time stock status badges and low-inventory notification triggers."
        ],
        techUsed: ["React", "TypeScript", "Node.js", "MySQL", "Tailwind CSS"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "fs-cert-1", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "fs-cert-2", name: "Generative AI", issuer: "Coursera", date: "2025" },
      { id: "fs-cert-3", name: "Website Design & Development with WordPress", issuer: "Coursera", date: "2025" }
    ],
    coreCompetencies: [
      "End-to-End Web Architecture",
      "Relational Database Modeling (MySQL)",
      "RESTful API Development & Consumption",
      "Authentication & Authorization (JWT)",
      "Docker Containerization",
      "Git Branching & Deployment Workflows"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 4. DevOps & Cloud Platform Engineer
  {
    id: "devops-engineer",
    slug: "devops-engineer",
    title: "DevOps & Cloud Platform Engineer",
    targetRole: "DevOps Engineer / Cloud Infrastructure Associate",
    specialization: "DevOps & Cloud",
    industrySector: "Cloud & Platform Infrastructure",
    seniority: "Associate",
    primaryStack: ["Docker", "Linux (Ubuntu/Debian)", "GitHub Actions CI/CD", "AWS / GCP", "Nginx", "Shell Scripting"],
    colorTheme: "amber",
    badge: "CI/CD Pipelines & Container Orchestration",
    summary: "Cloud and DevOps Engineer certified in Cloud Infrastructure Management with a First-Division BCA degree. Hands-on experience containerizing multi-tier web applications with Docker, authoring automated GitHub Actions CI/CD pipelines, configuring Nginx reverse proxies, and managing Linux server environments. Solid background executing rigorous operational standard operating procedures (SOPs) and maintaining high uptime.",
    personalInfo: {
      ...basePersonalInfo,
      title: "DevOps & Cloud Platform Engineer | Docker, CI/CD, Linux & AWS/GCP"
    },
    skills: {
      languages: ["Bash / Shell Scripting", "Python (Automation)", "YAML / JSON", "SQL", "JavaScript"],
      frameworks: ["Docker", "Docker Compose", "GitHub Actions CI/CD", "Nginx"],
      databases: ["MySQL Backup & Restore", "PostgreSQL Admin", "Redis Basics"],
      cloudDevops: ["AWS (EC2, S3, IAM)", "GCP (Cloud Run, Compute Engine)", "Linux Administration (Ubuntu/Debian)", "SSL/TLS Config"],
      toolsAndMethodologies: ["Git / GitHub", "Process Automation", "System Monitoring & Uptime", "Log Rotation & Syslog", "Infrastructure SOPs", "Networking (TCP/IP, DNS)"]
    },
    experience: [
      {
        id: "do-exp-1",
        role: "Cloud Infrastructure & Containerization Projects",
        company: "Cloud & DevOps Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Containerized multi-service web applications (React + Node.js + MySQL) using multi-stage Dockerfiles, reducing production image sizes by 58%.",
          "Authored automated GitHub Actions CI/CD pipelines executing automated linting, test suites, and Docker image builds upon git push.",
          "Configured Nginx reverse proxy servers with SSL/TLS termination, rate limiting, and gzip compression for secure, low-latency traffic routing.",
          "Wrote automated Bash maintenance scripts for daily MySQL database dumps, log archiving, and disk threshold alerting."
        ],
        techStack: ["Docker", "GitHub Actions", "Nginx", "Linux Bash", "AWS EC2", "Git"]
      },
      {
        id: "do-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Supervised physical infrastructure workflows and inventory tracking following strict standard operating procedures (SOPs).",
          "Maintained operational incident logs and resolved system workflow blockers, achieving 99.4% adherence to scheduled operational SLAs."
        ],
        techStack: ["SOP Adherence", "Incident Management", "Infrastructure Workflow"]
      },
      {
        id: "do-exp-3",
        role: "Retail Associate — System Logging & Customer Support",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Monitored retail transaction terminal operations, resolving data sync delays and ensuring continuous system availability during peak hours."
        ],
        techStack: ["Terminal Operations", "System Availability", "Discrepancy Reporting"]
      }
    ],
    projects: [
      {
        id: "do-proj-1",
        title: "Automated Zero-Downtime CI/CD & Deployment Pipeline",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Continuous integration and deployment workflow packaging full-stack web platforms into lightweight containers.",
        bullets: [
          "Created modular GitHub Actions workflows validating TypeScript compilation and automated test suites before triggering build artifacts.",
          "Orchestrated Docker Compose environment simulating production multi-tier network isolation between database and public web tiers.",
          "Documented complete disaster recovery SOP including automated database snapshot restore scripts."
        ],
        techUsed: ["Docker", "Docker Compose", "GitHub Actions", "Nginx", "Bash", "Linux"]
      },
      {
        id: "do-proj-2",
        title: "Linux Server Health Monitoring & Automated Alert Daemon",
        timeframe: "2025",
        description: "Lightweight background monitoring daemon written in Bash/Python tracking CPU, RAM, disk I/O, and service uptime.",
        bullets: [
          "Engineered daemon checking process heartbeats every 60 seconds and triggering webhook alerts upon service failure.",
          "Implemented automated self-healing restart triggers for unresponsive web service worker processes."
        ],
        techUsed: ["Linux", "Bash", "Python", "Systemd", "Cron", "Webhook APIs"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "do-cert-1", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "do-cert-2", name: "Generative AI", issuer: "Coursera", date: "2025" },
      { id: "do-cert-3", name: "HR Management", issuer: "Skill Assessment Certified", date: "2025" }
    ],
    coreCompetencies: [
      "Containerization (Docker)",
      "CI/CD Pipeline Automation",
      "Linux Server Administration (Ubuntu)",
      "Nginx Web Server & Reverse Proxy",
      "Bash Shell Scripting & Automation",
      "System Monitoring & Incident SOPs"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 5. Data Engineer & ETL Pipeline Developer
  {
    id: "data-engineer",
    slug: "data-engineer",
    title: "Data Engineer & ETL Developer",
    targetRole: "Data Engineer / SQL & ETL Developer",
    specialization: "Data Engineering & Analytics",
    industrySector: "Retail Analytics & Supply Chain",
    seniority: "Junior / Associate",
    primaryStack: ["Python", "SQL (PostgreSQL/MySQL)", "Pandas", "ETL / ELT Pipelines", "Apache Airflow (Basics)", "Data Warehousing"],
    colorTheme: "teal",
    badge: "ETL Pipelines & Database Optimization",
    summary: "Data Engineer with a First-Division BCA qualification and strong expertise in Python, SQL query optimization, ETL pipeline development, and relational data modeling. Experienced in extracting, cleaning, and transforming retail and operations data, resolving MySQL query bottlenecks using execution plan analysis, and building automated data ingestion workflows. Combines real-world operations domain knowledge with strong analytical rigor.",
    personalInfo: {
      ...basePersonalInfo,
      title: "Data Engineer | Python, SQL, ETL Pipelines & Data Warehousing"
    },
    skills: {
      languages: ["Python (Pandas, NumPy)", "SQL (Advanced Queries, CTEs, Window Functions)", "JavaScript", "Bash"],
      frameworks: ["Pandas", "SQLAlchemy", "FastAPI", "Apache Airflow (Basics)"],
      databases: ["MySQL", "PostgreSQL", "Data Warehousing Concepts (Star/Snowflake Schema)", "Redis"],
      cloudDevops: ["Docker", "Linux", "Git", "Cloud Storage (AWS S3/GCP GCS Basics)"],
      toolsAndMethodologies: ["ETL / ELT Pipeline Design", "MySQL Workbench", "Data Cleansing & Validation", "Schema Normalization", "Jupyter Notebooks", "CSV/JSON Ingestion"]
    },
    experience: [
      {
        id: "de-exp-1",
        role: "Data Engineering & Pipeline Projects (Academic / Independent)",
        company: "Data Systems Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Developed automated Python ETL pipelines extracting transactional records from heterogeneous CSV/JSON sources and loading into PostgreSQL/MySQL warehouses.",
          "Optimized relational database queries utilizing clustered and composite indexes, reducing analytical aggregation execution time by 52%.",
          "Implemented data validation and anomaly detection checks using Pandas, identifying and cleansing missing values and format inconsistencies across 50,000+ data rows.",
          "Formulated complex SQL analytical queries leveraging CTEs, window functions (ROW_NUMBER, RANK), and multi-table joins for operational reporting."
        ],
        techStack: ["Python", "SQL", "Pandas", "PostgreSQL", "MySQL", "Docker"]
      },
      {
        id: "de-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Audited operational warehouse datasets and stock movement metrics, reconciling daily inventory flow records with 99.8% precision.",
          "Structured operational data capture spreadsheets and standardized data entry rules to eliminate dirty data at the point of origin."
        ],
        techStack: ["Data Integrity", "Inventory Reconciliations", "Operational Data Quality"]
      },
      {
        id: "de-exp-3",
        role: "Retail Associate — Sales & Stock Data Logging",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Processed point-of-sale inventory transaction data daily, tracking batch numbers, expiry dates, and fast-moving stock velocity."
        ],
        techStack: ["Stock Tracking", "Batch Auditing", "Sales Record Maintenance"]
      }
    ],
    projects: [
      {
        id: "de-proj-1",
        title: "Retail & Supply Chain Automated ETL Data Pipeline",
        timeframe: "2025 – 2026",
        description: "Python-driven data processing pipeline converting raw order and inventory feeds into structured analytical tables.",
        bullets: [
          "Constructed automated pipeline in Python parsing daily ordering feeds, performing deduplication, currency normalization, and schema validation.",
          "Designed Star Schema dimensional model with Fact Orders and Dimension Tables (Customers, Products, Stores, Time).",
          "Automated cron-scheduled daily batch execution with failure notification logging and retry mechanisms."
        ],
        techUsed: ["Python", "Pandas", "SQLAlchemy", "PostgreSQL", "Linux Cron", "Git"]
      },
      {
        id: "de-proj-2",
        title: "Food Ordering Platform Analytical Database & Query Engine",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025",
        description: "Relational database schema and analytical view layer supporting merchant sales reports and peak hour demand metrics.",
        bullets: [
          "Modeled relational database in MySQL Workbench with foreign keys, cascading rules, and optimized index trees.",
          "Created indexed SQL database views calculating average order values, merchant fulfillment velocities, and hourly demand distributions."
        ],
        techUsed: ["MySQL", "MySQL Workbench", "SQL Views & Triggers", "Node.js", "Docker"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "de-cert-1", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "de-cert-2", name: "Generative AI", issuer: "Coursera", date: "2025" },
      { id: "de-cert-3", name: "Website Design & Development with WordPress", issuer: "Coursera", date: "2025" }
    ],
    coreCompetencies: [
      "ETL / ELT Pipeline Architecture",
      "Advanced SQL & Query Optimization",
      "Data Cleansing & Normalization",
      "Dimensional Modeling (Star/Snowflake)",
      "Python Data Processing (Pandas)",
      "Database Indexing & Partitioning"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 6. AI & Generative AI Application Engineer
  {
    id: "ai-engineer",
    slug: "ai-engineer",
    title: "AI & Generative AI Engineer",
    targetRole: "AI Application Developer / Generative AI Engineer",
    specialization: "AI & Generative AI",
    industrySector: "AI & Intelligent Automation",
    seniority: "Associate",
    primaryStack: ["Python", "Gemini API", "LangChain", "RAG Architectures", "FastAPI", "Vector Embeddings", "Prompt Engineering"],
    colorTheme: "purple",
    badge: "LLM Orchestration & RAG Systems",
    summary: "AI Application Developer certified in Generative AI (Coursera) with a First-Division BCA degree and strong engineering foundation in Python, LLM API integration (Gemini), Retrieval-Augmented Generation (RAG), and full-stack web connectivity. Proven ability to build context-aware AI assistants, engineer robust prompt schemas with JSON validation, and deploy secure backend integrations with vector embeddings.",
    personalInfo: {
      ...basePersonalInfo,
      title: "AI Application Engineer | Generative AI, RAG, Python & Gemini API"
    },
    skills: {
      languages: ["Python", "JavaScript (ES6+)", "TypeScript", "SQL", "Bash"],
      frameworks: ["Gemini API (@google/genai)", "LangChain / LlamaIndex", "FastAPI", "React", "Express.js"],
      databases: ["ChromaDB / Vector Stores", "PostgreSQL (pgvector basics)", "MySQL"],
      cloudDevops: ["Docker", "GCP Cloud Run", "Git / GitHub Actions"],
      toolsAndMethodologies: ["RAG (Retrieval-Augmented Generation)", "Prompt Engineering & Few-Shot Tuning", "Structured JSON Schema Output", "Context Caching", "REST API Development"]
    },
    experience: [
      {
        id: "ai-exp-1",
        role: "Generative AI & LLM Application Development",
        company: "Applied AI Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Developed intelligent AI workflow applications utilizing Gemini API with structured JSON response schemas, ensuring zero schema deviation in production outputs.",
          "Implemented Retrieval-Augmented Generation (RAG) pipelines converting domain documentation into vector embeddings for accurate, hallucination-resistant Q&A.",
          "Integrated asynchronous streaming responses (SSE/WebSockets) into client applications, delivering instant token generation with <350ms time-to-first-token.",
          "Designed automated prompt evaluation test suites measuring output relevancy, safety guardrails, and token cost efficiency."
        ],
        techStack: ["Python", "Gemini API", "FastAPI", "ChromaDB", "React", "Docker"]
      },
      {
        id: "ai-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Supervised physical logistics operations and identified manual documentation bottlenecks suitable for AI-driven automation.",
          "Formulated structured SOP guidelines that served as ground-truth knowledge bases for automated AI workflow assistants."
        ],
        techStack: ["SOP Synthesis", "Process Mapping", "Operational Ground Truth"]
      },
      {
        id: "ai-exp-3",
        role: "Retail Associate — Customer Queries & Communication",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Addressed complex customer inquiries regarding medical inventory, refining understanding of intent classification and natural language query resolution."
        ],
        techStack: ["Natural Language Communication", "Query Resolution", "Customer Support"]
      }
    ],
    projects: [
      {
        id: "ai-proj-1",
        title: "Intelligent Document & SOP RAG Assistant",
        timeframe: "2025 – 2026",
        description: "Retrieval-Augmented Generation system allowing enterprise users to query warehouse SOPs and technical manuals in natural language.",
        bullets: [
          "Engineered document chunking and vector embedding pipeline indexing 150+ pages of operational documentation.",
          "Connected FastAPI backend with Gemini API using system instructions to ground answers strictly in retrieved source context with citation links.",
          "Reduced internal operational policy lookup time from 15 minutes to under 3 seconds per query."
        ],
        techUsed: ["Python", "Gemini API", "ChromaDB", "FastAPI", "Docker", "Git"]
      },
      {
        id: "ai-proj-2",
        title: "AI-Powered Smart Food Recommendation & Menu Copilot",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025",
        description: "AI copilot integrated into the web food-ordering platform generating dynamic meal recommendations based on dietary preferences.",
        bullets: [
          "Implemented server-side Gemini function calling to query available menu items and dynamically calculate order totals.",
          "Enforced strict JSON schema output formatting for instant client-side rendering without parsing errors."
        ],
        techUsed: ["Node.js", "Express", "Gemini API", "React", "MySQL"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "ai-cert-1", name: "Generative AI", issuer: "Coursera", date: "2025" },
      { id: "ai-cert-2", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "ai-cert-3", name: "Website Design & Development with WordPress", issuer: "Coursera", date: "2025" }
    ],
    coreCompetencies: [
      "Generative AI SDKs (Gemini API)",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering & Schema Enforcement",
      "Vector Embeddings & Semantic Search",
      "FastAPI & Microservice Integration",
      "AI Safety & Guardrail Implementation"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 7. Site Reliability Engineer & Systems Administrator
  {
    id: "sre-systems-engineer",
    slug: "sre-systems-engineer",
    title: "Site Reliability Engineer (SRE)",
    targetRole: "Site Reliability Engineer / Systems Administrator",
    specialization: "Site Reliability & Systems (SRE)",
    industrySector: "Telecom & Enterprise Infrastructure",
    seniority: "Associate",
    primaryStack: ["Linux (Ubuntu/CentOS)", "Bash Scripting", "TCP/IP & Networking", "Prometheus Basics", "Nginx", "Incident SOPs"],
    colorTheme: "rose",
    badge: "High Availability & Incident Response",
    summary: "Site Reliability Engineer and Systems Administrator with a First-Division BCA degree and Cloud Infrastructure Management certification. Proven track record managing Linux environments, establishing operational standard operating procedures (SOPs), automating routine system maintenance with Bash scripts, and debugging network connectivity (DNS, TCP/IP, SSL). Experienced in uptime monitoring and disciplined incident triage.",
    personalInfo: {
      ...basePersonalInfo,
      title: "Site Reliability Engineer | Linux, System Administration, Bash & Networking"
    },
    skills: {
      languages: ["Bash / Shell Scripting", "Python (Automation)", "SQL", "JavaScript"],
      frameworks: ["Linux (Ubuntu, Debian, RHEL)", "Nginx / Apache", "Systemd Services", "Docker"],
      databases: ["MySQL Administration", "PostgreSQL Admin", "Data Backup & Recovery"],
      cloudDevops: ["Cloud Infrastructure Management", "AWS EC2 Basics", "Git", "SSH Hardening"],
      toolsAndMethodologies: ["System Troubleshooting & Log Parsing", "Computer Networks (TCP/IP, DNS, DHCP, SSL)", "Incident Response & Postmortems", "Uptime SLA Monitoring", "SOP Automation", "MySQL Workbench"]
    },
    experience: [
      {
        id: "sre-exp-1",
        role: "Systems Administration & Infrastructure Projects",
        company: "Systems & Infrastructure Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Administered Linux server environments, configuring user permissions, SSH key authentication, systemd service units, and firewall (UFW) rules.",
          "Diagnosed and resolved networking and application-level bottlenecks across academic web servers using curl, netstat, htop, and journalctl.",
          "Engineered automated backup pipelines dumping MySQL databases and uploading encrypted snapshots with automated retention cleanup.",
          "Authored incident triage runbooks and post-mortem templates, establishing structured step-by-step procedures for rapid outage recovery."
        ],
        techStack: ["Linux", "Bash", "Systemd", "MySQL", "Nginx", "Networking"]
      },
      {
        id: "sre-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Supervised mission-critical operations and logistics tracking, strictly adhering to enterprise SOPs to maintain 99.7% scheduled workflow uptime.",
          "Conducted root-cause analysis on operational delays, implementing corrective actions that reduced repetitive process bottlenecks by 28%."
        ],
        techStack: ["Root Cause Analysis", "SOP Enforcement", "Incident Management"]
      },
      {
        id: "sre-exp-3",
        role: "Retail Associate — Systems & Customer Operations",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Maintained operational reliability of retail billing computers and inventory terminals, resolving local hardware and network connectivity glitches."
        ],
        techStack: ["Hardware Triage", "Terminal Connectivity", "First-Line Support"]
      }
    ],
    projects: [
      {
        id: "sre-proj-1",
        title: "High-Availability Web Server & Failover Proxy Setup",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Production Linux infrastructure hosting full-stack applications with automated health-checks and reverse-proxy routing.",
        bullets: [
          "Configured Nginx load balancing and reverse proxy with upstream health checks and custom 50x error failover pages.",
          "Hardened Linux host with strict iptables/UFW rules, fail2ban brute-force protection, and automated security patch updates.",
          "Achieved 99.9% uptime across continuous 30-day testing period."
        ],
        techUsed: ["Linux", "Nginx", "Bash", "UFW", "Systemd", "Docker"]
      },
      {
        id: "sre-proj-2",
        title: "Automated Linux Server Telemetry & Health Daemon",
        timeframe: "2025",
        description: "Lightweight monitoring tool tracking CPU load, memory utilization, disk volume exhaustion, and service heartbeat.",
        bullets: [
          "Implemented shell script daemon generating hourly health digests and triggering immediate alerts when disk usage exceeds 85%.",
          "Automated process recovery restarts using systemd watchdog timers, eliminating manual intervention during memory spikes."
        ],
        techUsed: ["Bash", "Linux", "Cron", "Systemd", "Git"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "sre-cert-1", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "sre-cert-2", name: "HR Management & Operations", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "sre-cert-3", name: "Generative AI", issuer: "Coursera", date: "2025" }
    ],
    coreCompetencies: [
      "Linux Systems Administration",
      "Network Troubleshooting (TCP/IP, DNS)",
      "Bash Scripting & Automation",
      "Incident Response & Runbooks",
      "Service Availability & SLAs",
      "MySQL Database Administration"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 8. Cybersecurity & Application Security Engineer
  {
    id: "cybersecurity-engineer",
    slug: "cybersecurity-engineer",
    title: "Application Security & Cybersecurity Engineer",
    targetRole: "Application Security Associate / Cyber Security Analyst",
    specialization: "Cybersecurity & AppSec",
    industrySector: "Cybersecurity & Banking Tech",
    seniority: "Associate",
    primaryStack: ["OWASP Top 10", "JWT / OAuth 2.0", "SQL Injection / XSS Mitigation", "Linux Hardening", "Python / Bash", "Network Security"],
    colorTheme: "cyan",
    badge: "OWASP Hardening & Identity Security",
    summary: "Cybersecurity and Application Security Engineer with a First-Division BCA degree and Cloud Infrastructure Management credentials. Thorough understanding of OWASP Top 10 vulnerabilities (SQL Injection, Cross-Site Scripting, Broken Authentication, CSRF), secure API design, cryptographic hashing (bcrypt/Argon2), and Linux security hardening. Experienced in enforcing operational compliance and conducting structured audit trails.",
    personalInfo: {
      ...basePersonalInfo,
      title: "Application Security Engineer | OWASP Top 10, Auth & Linux Hardening"
    },
    skills: {
      languages: ["Python (Security Scripting)", "JavaScript", "SQL", "Bash / Shell", "Java Fundamentals"],
      frameworks: ["Node.js / Express Security Middlewares (Helmet, CORS, Rate-Limit)", "FastAPI", "Linux Security Modules"],
      databases: ["MySQL Security & Permissions", "PostgreSQL Roles", "Database Encryption"],
      cloudDevops: ["Linux Hardening (UFW, Fail2ban, SSH Config)", "Cloud Infrastructure Security", "Docker Security Basics", "Git"],
      toolsAndMethodologies: ["OWASP Top 10 Mitigation", "JWT & Session Management", "Input Sanitization & Parameterized Queries", "Vulnerability Scanning", "Security Auditing & Logging", "Network Protocols (TLS/SSL, HTTPS)"]
    },
    experience: [
      {
        id: "sec-exp-1",
        role: "Application Security & Secure Development Projects",
        company: "Security Engineering Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Secured multi-tier web applications against OWASP Top 10 vulnerabilities, implementing parameterized SQL queries to eliminate SQL injection risks.",
          "Configured defense-in-depth HTTP security headers (Content Security Policy, HSTS, X-Frame-Options) using Express Helmet middleware.",
          "Built secure role-based access control (RBAC) middleware verifying cryptographic JWT signatures and validating user permission scopes on every protected endpoint.",
          "Implemented rate-limiting and brute-force prevention using sliding-window request throttling, blocking automated credential stuffing attacks."
        ],
        techStack: ["Node.js", "Express", "JWT", "Bcrypt", "MySQL", "Linux"]
      },
      {
        id: "sec-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Enforced strict operational compliance and physical access control policies in warehouse operations, ensuring zero unauthorized perimeter breaches.",
          "Maintained immutable shift activity logs for internal compliance and regulatory audits."
        ],
        techStack: ["Access Control Compliance", "Audit Trail Enforcement", "Physical Security SOPs"]
      },
      {
        id: "sec-exp-3",
        role: "Retail Associate — Data Privacy & Compliance",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Handled sensitive patient prescription data following strict healthcare privacy and record-keeping protocols."
        ],
        techStack: ["Data Confidentiality", "Prescription Auditing", "Compliance Adherence"]
      }
    ],
    projects: [
      {
        id: "sec-proj-1",
        title: "Secure RBAC Authentication & Session Management Gateway",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Hardened authentication microservice with password salting, refresh tokens, and rate-limiting.",
        bullets: [
          "Engineered password hashing mechanism utilizing bcrypt with 12 salt rounds, ensuring robust resistance against rainbow table attacks.",
          "Built centralized authorization middleware validating role permissions (Customer, Merchant, Administrator) with granular access logs.",
          "Implemented automated input sanitization layer intercepting and escaping malicious XSS script tags."
        ],
        techUsed: ["Node.js", "Express", "JWT", "Bcrypt", "MySQL", "Docker"]
      },
      {
        id: "sec-proj-2",
        title: "Automated Dependency Vulnerability & Code Scanner",
        timeframe: "2025",
        description: "Python CLI tool auditing npm/pip dependencies against known CVE databases and generating security reports.",
        bullets: [
          "Created automated script parsing project lockfiles and flagging high-severity vulnerabilities before deployment.",
          "Configured GitHub repository secret scanning and branch protection rules preventing accidental credential commits."
        ],
        techUsed: ["Python", "Bash", "Git", "GitHub Security", "JSON Parsing"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "sec-cert-1", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "sec-cert-2", name: "Generative AI", issuer: "Coursera", date: "2025" },
      { id: "sec-cert-3", name: "HR Management", issuer: "Skill Assessment Certified", date: "2025" }
    ],
    coreCompetencies: [
      "OWASP Top 10 Remediation",
      "Authentication & RBAC Architecture",
      "Cryptographic Best Practices (Hashing/Encryption)",
      "Secure API Design & Header Hardening",
      "Linux Security & Firewalling (UFW)",
      "Security Auditing & Log Analysis"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 9. Mobile & Cross-Platform Software Engineer
  {
    id: "mobile-engineer",
    slug: "mobile-engineer",
    title: "Mobile Application Software Engineer",
    targetRole: "Mobile Application Developer / React Native Engineer",
    specialization: "Mobile & Cross-Platform",
    industrySector: "Consumer Tech & On-Demand Delivery",
    seniority: "Associate",
    primaryStack: ["React Native", "TypeScript", "JavaScript (ES6+)", "Redux / Zustand", "SQLite / AsyncStorage", "REST APIs"],
    colorTheme: "sky",
    badge: "Cross-Platform & Offline-First Apps",
    summary: "Mobile Application Developer with a First-Division BCA degree, specializing in building responsive, cross-platform mobile applications using React Native, TypeScript, and modern state architectures. Experienced in building offline-first mobile sync workflows, optimizing smooth 60fps gesture interactions, and integrating secure RESTful backend APIs. Strong foundation in mobile UI ergonomics and operational field workflows.",
    personalInfo: {
      ...basePersonalInfo,
      title: "Mobile Application Engineer | React Native, TypeScript & Cross-Platform Apps"
    },
    skills: {
      languages: ["TypeScript", "JavaScript (ES6+)", "SQL (SQLite)", "Java Fundamentals", "HTML5/CSS3"],
      frameworks: ["React Native", "Expo", "React 19", "Redux Toolkit", "Zustand"],
      databases: ["SQLite (Mobile)", "AsyncStorage", "MySQL Backend", "RESTful Data Caching"],
      cloudDevops: ["Git / GitHub", "Docker Basics", "Mobile App Bundling & Profiling"],
      toolsAndMethodologies: ["Mobile UI/UX Design", "Offline-First Data Sync", "REST API Integration", "Mobile Gesture Handling", "VS Code", "Postman", "Responsive Layouts (Flexbox)"]
    },
    experience: [
      {
        id: "mob-exp-1",
        role: "Mobile Application Development Projects",
        company: "Cross-Platform Mobile Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Developed cross-platform mobile application prototypes in React Native and TypeScript, ensuring consistent 60fps rendering across Android and iOS viewports.",
          "Engineered offline-first local storage architecture using SQLite and AsyncStorage, allowing users to browse cached catalogs without network connectivity.",
          "Integrated RESTful API communication with background synchronization queues that retry failed network payloads upon reconnection.",
          "Implemented fluid touch animations, pull-to-refresh list virtualization, and biometric authentication hooks."
        ],
        techStack: ["React Native", "TypeScript", "Redux Toolkit", "SQLite", "REST APIs", "Git"]
      },
      {
        id: "mob-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Supervised physical logistics and field personnel, identifying operational friction points in mobile inventory scanning workflows.",
          "Tested mobile operational tools in real warehouse environments, recommending UI adjustments that reduced barcode scanning lag by 25%."
        ],
        techStack: ["Mobile Usability", "Workflow Efficiency", "Field Operations"]
      },
      {
        id: "mob-exp-3",
        role: "Retail Associate — Mobile POS Operations",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Operated handheld digital inventory scanners and customer checkout terminals, troubleshooting handheld sync errors promptly."
        ],
        techStack: ["Handheld Terminals", "Mobile Data Entry", "Inventory Sync"]
      }
    ],
    projects: [
      {
        id: "mob-proj-1",
        title: "On-Demand Food & Grocery Mobile Ordering Application",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Cross-platform mobile application companion for the food ordering platform featuring live order tracking, category search, and cart management.",
        bullets: [
          "Constructed responsive Flexbox mobile layouts optimized for one-handed operation and accessibility standards.",
          "Implemented local cart caching with persistent state, preventing loss of customer basket data across app restarts.",
          "Integrated location geocoding and simulated real-time delivery rider progress status polling."
        ],
        techUsed: ["React Native", "TypeScript", "Zustand", "REST APIs", "Flexbox"]
      },
      {
        id: "mob-proj-2",
        title: "Field Operations & Warehouse Inventory Mobile Logger",
        timeframe: "2025",
        description: "Mobile data collection tool enabling warehouse workers to log stock movements offline and bulk-sync to central MySQL backend.",
        bullets: [
          "Built SQLite local database schema storing offline barcode transactions and audit timestamps.",
          "Engineered conflict-resolution logic reconciling concurrent stock count updates during batch synchronization."
        ],
        techUsed: ["React Native", "SQLite", "Node.js Backend", "Express", "TypeScript"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "mob-cert-1", name: "Website Design & Development with WordPress", issuer: "Coursera", date: "2025" },
      { id: "mob-cert-2", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "mob-cert-3", name: "Generative AI", issuer: "Coursera", date: "2025" }
    ],
    coreCompetencies: [
      "Cross-Platform App Development (React Native)",
      "Mobile State Management (Redux/Zustand)",
      "Offline-First Architecture & SQLite",
      "Mobile Performance & 60fps Animations",
      "RESTful API Integration & Retry Queues",
      "Responsive Touch Ergonomics (Flexbox)"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  },

  // 10. QA Automation Engineer & SDET
  {
    id: "qa-sdet-engineer",
    slug: "qa-sdet-engineer",
    title: "QA Automation Engineer & SDET",
    targetRole: "QA Automation Engineer / Software Development Engineer in Test (SDET)",
    specialization: "QA Automation & SDET",
    industrySector: "Healthcare Tech & Quality Assurance",
    seniority: "Junior / Associate",
    primaryStack: ["Playwright", "Jest", "JavaScript / TypeScript", "Postman / Newman", "Selenium", "API Test Automation", "SQL Validation"],
    colorTheme: "green",
    badge: "E2E Test Automation & API Verification",
    summary: "Quality Assurance Automation Engineer and SDET with a First-Division BCA degree and strong testing foundation across Playwright, Jest, Postman API automation, and SQL data validation. Proven ability to architect automated test suites, execute boundary and regression testing, validate complex database states in MySQL Workbench, and integrate automated test suites into CI/CD pipelines.",
    personalInfo: {
      ...basePersonalInfo,
      title: "QA Automation Engineer & SDET | Playwright, Jest, Postman & API Testing"
    },
    skills: {
      languages: ["JavaScript", "TypeScript", "Python", "SQL (Data Validation)", "Java"],
      frameworks: ["Playwright", "Jest", "Selenium WebDriver", "Postman / Newman (API Automation)"],
      databases: ["MySQL (Database Testing & Verification)", "PostgreSQL", "SQL Queries & Test Fixtures"],
      cloudDevops: ["GitHub Actions CI/CD Test Runners", "Docker", "Git", "Linux"],
      toolsAndMethodologies: ["End-to-End (E2E) Testing", "REST API Contract Testing", "Regression & Smoke Test Automation", "Bug Lifecycle & Defect Tracking", "Boundary Value Analysis", "Test Plan & Matrix Authoring"]
    },
    experience: [
      {
        id: "qa-exp-1",
        role: "Software Testing & Quality Automation Projects",
        company: "Quality Engineering Lab",
        location: "Pune, India",
        period: "2024 – 2026",
        bullets: [
          "Architected automated E2E test suites with Playwright and Jest covering 92%+ of critical user interaction paths across ordering platforms.",
          "Authored automated Postman API regression collections running via Newman in CI pipelines, verifying status codes, payload contracts, and response latency SLAs.",
          "Conducted rigorous backend database validation using MySQL Workbench, writing assertion queries verifying transaction integrity after simulated failure states.",
          "Identified, documented, and tracked 40+ software bugs with detailed reproduction steps, network HAR logs, and root cause analysis."
        ],
        techStack: ["Playwright", "Jest", "Postman", "Newman", "MySQL", "Git"]
      },
      {
        id: "qa-exp-2",
        role: "Operations Supervisor (Part-Time)",
        company: "Private Limited Company",
        location: "Pune, India",
        period: "Dec 2024 – Jul 2026",
        isPartTime: true,
        bullets: [
          "Enforced strict quality inspection standard operating procedures across inventory handling, reducing package error defect rate by 31%.",
          "Maintained meticulous defect logs and audit reports, translating operational QA rigor into structured software test plans."
        ],
        techStack: ["Quality Inspection", "Defect Auditing", "Process Compliance"]
      },
      {
        id: "qa-exp-3",
        role: "Retail Associate — Inventory Quality & Accuracy",
        company: "Medical / Pharmacy Enterprise",
        location: "Pune, India",
        period: "2022 – 2023",
        bullets: [
          "Conducted routine quality audits on sensitive inventory batches, checking packaging integrity and batch code accuracy against supplier manifests."
        ],
        techStack: ["Batch Verification", "Accuracy Auditing", "Compliance Verification"]
      }
    ],
    projects: [
      {
        id: "qa-proj-1",
        title: "Automated E2E Test Suite for Web Food Ordering Platform",
        link: "https://github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform",
        timeframe: "2025 – 2026",
        description: "Automated test suite executing cross-browser end-to-end user workflows from authentication to order submission.",
        bullets: [
          "Programmed resilient Playwright test specs using Page Object Model (POM) architecture, minimizing test flakiness to <1%.",
          "Automated concurrent user load simulation, verifying that database transaction locks prevent race conditions during rapid checkouts.",
          "Integrated test reporting dashboard generating screenshots and video traces upon test failure."
        ],
        techUsed: ["Playwright", "TypeScript", "Page Object Model", "GitHub Actions", "Docker"]
      },
      {
        id: "qa-proj-2",
        title: "REST API Contract & Performance Test Automation Framework",
        timeframe: "2025",
        description: "Postman/Newman test suite validating JSON schema contracts, status codes, and latency under stress.",
        bullets: [
          "Developed automated JSON Schema validation assertions for 20+ API endpoints, preventing breaking schema changes.",
          "Generated automated HTML test execution reports attached to CI build artifacts on every commit."
        ],
        techUsed: ["Postman", "Newman", "JavaScript", "JSON Schema", "Git"]
      }
    ],
    education: baseEducation,
    certifications: [
      { id: "qa-cert-1", name: "Cloud Infrastructure Management", issuer: "Skill Assessment Certified", date: "2025" },
      { id: "qa-cert-2", name: "Generative AI", issuer: "Coursera", date: "2025" },
      { id: "qa-cert-3", name: "HR Management", issuer: "Skill Assessment Certified", date: "2025" }
    ],
    coreCompetencies: [
      "End-to-End Test Automation (Playwright)",
      "REST API Automated Testing (Postman/Newman)",
      "Page Object Model (POM) Design",
      "Database State & SQL Assertions",
      "Defect Tracking & Root Cause Analysis",
      "CI/CD Automated Test Execution"
    ],
    languages: ["English (B1)", "Hindi (B1)", "Marathi (B1)"]
  }
];

export const initialResumes: ResumeData[] = rawResumes.map(r => ({
  ...r,
  atsEvaluation: calculateAtsScore(r)
}));
