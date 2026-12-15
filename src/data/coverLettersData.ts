import { CoverLetterTemplate } from "../types";

export const initialCoverLetters: CoverLetterTemplate[] = [
  {
    id: "cl-backend",
    resumeId: "backend-engineer",
    roleTitle: "Backend Software Engineer / Node.js Developer",
    industrySector: "Fintech & Payments",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Engineering Hiring Manager at [Target Company],",
    paragraphs: [
      "I am writing to express my strong interest in the [Backend Software Engineer / Node.js Developer] position at [Target Company]. As a First-Division Bachelor of Computer Applications graduate with hands-on experience engineering scalable RESTful microservices, optimizing complex MySQL database queries, and containerizing full-stack web applications, I am eager to contribute to your core backend engineering team.",
      "In my independent and academic projects, I engineered the backend architecture for a full-lifecycle food ordering and transaction platform (github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform). I designed 18+ modular REST endpoints in Express.js, structured normalized 3NF relational schemas in MySQL, and configured ACID-compliant transaction locks to prevent concurrency race conditions during high-volume checkouts. Furthermore, using MySQL Workbench query execution plans, I identified slow table scans and indexed composite keys to reduce complex join latencies by 42%.",
      "In addition to my technical coding foundation, my experience supervising operations under strict standard operating procedures (SOPs) has ingrained a disciplined approach to system reliability, structured documentation, and rapid incident triage. I thrive in collaborative engineering environments and take pride in writing clean, well-tested, and secure code.",
      "I would welcome the opportunity to discuss how my backend skill set, database optimization background, and proactive work ethic can bring immediate value to [Target Company]'s high-scale backend services."
    ],
    signOff: "Sincerely,\nVarun Aditya Rameshchandra\nBachelor of Computer Applications (First Division, 2026)"
  },
  {
    id: "cl-frontend",
    resumeId: "frontend-engineer",
    roleTitle: "Frontend Software Engineer / React Developer",
    industrySector: "SaaS & Enterprise",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Frontend Engineering Team at [Target Company],",
    paragraphs: [
      "I am excited to submit my application for the [Frontend Software Engineer / React Developer] role at [Target Company]. With a First-Division BCA degree and deep technical focus on React 19, TypeScript, Tailwind CSS, and Web Vitals performance optimization, I am passionate about crafting lightning-fast, pixel-perfect, and accessible digital interfaces.",
      "In my recent web engineering work, I architected a responsive food ordering portal and interactive analytics dashboard. I built 15+ strictly typed, modular React components, engineered optimistic UI updates that reduced perceived user interaction lag by 80%, and achieved a 98/100 Google Lighthouse score through code-splitting and asset compression. My designs adhere strictly to WCAG AA accessibility standards and render seamlessly across all desktop and mobile form factors.",
      "My background handling direct customer feedback in retail and operations has honed my user empathy—allowing me to bridge engineering requirements with genuine human ergonomics. I am excited by [Target Company]'s product vision and look forward to contributing to your frontend component architecture.",
      "Thank you for your time and consideration. I would be thrilled to demonstrate my frontend projects and code samples in an interview."
    ],
    signOff: "Warm regards,\nVarun Aditya Rameshchandra\nFrontend Engineer"
  },
  {
    id: "cl-fullstack",
    resumeId: "fullstack-engineer",
    roleTitle: "Full Stack Software Engineer",
    industrySector: "E-Commerce & Digital Products",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Hiring Team at [Target Company],",
    paragraphs: [
      "I am writing to apply for the [Full Stack Software Engineer] position at [Target Company]. Combining a First-Division BCA qualification with complete end-to-end development experience across React, Node.js, Express, MySQL, and Docker, I excel at turning product ideas into reliable, full-stack software applications.",
      "My flagship project—a live, full-stack food-ordering and order lifecycle platform (github.com/varunaditya0012/Web-Enabled-Food-Ordering-Platform)—demonstrates my end-to-end capabilities. I designed the responsive React frontend, developed the Express REST API layer, designed normalized MySQL database tables, and packaged the entire multi-tier system into Docker containers with automated deployment scripts. I also implemented secure JWT authentication and Postman test collections.",
      "Beyond coding, my supervisory background overseeing warehouse workflows under tight deadlines has strengthened my operational agility, task prioritization, and cross-functional communication. I am ready to hit the ground running and build scalable web features for [Target Company].",
      "I look forward to discussing how my full-stack skills and problem-solving dedication align with your engineering roadmap."
    ],
    signOff: "Sincerely,\nVarun Aditya Rameshchandra"
  },
  {
    id: "cl-devops",
    resumeId: "devops-engineer",
    roleTitle: "DevOps & Cloud Platform Engineer",
    industrySector: "Cloud & Platform Infrastructure",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Infrastructure & DevOps Team at [Target Company],",
    paragraphs: [
      "I am writing to express my enthusiasm for the [DevOps & Cloud Platform Engineer] role at [Target Company]. Holding a First-Division BCA degree and certified in Cloud Infrastructure Management, I specialize in Docker containerization, GitHub Actions CI/CD automation, Linux system administration, and Nginx reverse proxy configuration.",
      "I have architected end-to-end automated deployment pipelines that package multi-service web applications into lightweight Docker images, slashing production container sizes by 58%. I authored GitHub Actions workflows executing automated linting, test suites, and Docker image builds on every git push. Additionally, I built automated Bash maintenance daemons for automated database snapshots and server telemetry alerting.",
      "My experience managing warehouse operations with strict adherence to standard operating procedures translates directly into reliable infrastructure runbook execution, zero-downtime deployments, and rapid incident response.",
      "I am eager to bring my automation mindset and cloud engineering skills to [Target Company]'s platform infrastructure."
    ],
    signOff: "Best regards,\nVarun Aditya Rameshchandra\nDevOps & Cloud Associate"
  },
  {
    id: "cl-data",
    resumeId: "data-engineer",
    roleTitle: "Data Engineer / SQL & ETL Developer",
    industrySector: "Retail Analytics & Supply Chain",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Data Engineering Hiring Team at [Target Company],",
    paragraphs: [
      "I am thrilled to apply for the [Data Engineer / SQL & ETL Developer] position at [Target Company]. With a First-Division BCA degree and strong technical skills in Python, SQL query optimization, ETL pipeline development, and relational data modeling, I am passionate about transforming raw transactional data into high-value analytical assets.",
      "I have built automated Python ETL pipelines extracting transactional feeds, performing deduplication and schema validation with Pandas, and loading normalized datasets into PostgreSQL/MySQL warehouses. Utilizing MySQL Workbench execution plan analysis, I optimized complex queries and composite indexes, cutting aggregation latencies by 52%.",
      "Having audited high-velocity retail and warehouse inventory logs with 99.8% precision in real operations, I have a deep appreciation for data accuracy, schema consistency, and pipeline idempotency.",
      "I would appreciate the chance to discuss how my data pipeline skills and analytical background can benefit [Target Company]'s data infrastructure."
    ],
    signOff: "Sincerely,\nVarun Aditya Rameshchandra\nData Engineer"
  },
  {
    id: "cl-ai",
    resumeId: "ai-engineer",
    roleTitle: "AI Application & Generative AI Engineer",
    industrySector: "AI & Intelligent Automation",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear AI Engineering Team at [Target Company],",
    paragraphs: [
      "I am applying with great enthusiasm for the [AI Application & Generative AI Engineer] role at [Target Company]. Holding a First-Division BCA degree and certified in Generative AI from Coursera, I specialize in building context-aware AI applications using Python, Gemini API, LangChain, Retrieval-Augmented Generation (RAG), and vector embeddings.",
      "I developed an enterprise RAG assistant that indexes domain documentation into vector databases (ChromaDB) and generates grounded, citation-backed answers via Gemini API. By enforcing strict JSON response schemas and system instructions, I achieved deterministic outputs with zero schema deviations. Additionally, I implemented streaming responses that reduced user-perceived latency to sub-350ms.",
      "My combined software engineering foundation and operational process mapping skills enable me to build practical, enterprise-grade AI tools that solve real business bottlenecks.",
      "I welcome the opportunity to discuss how my generative AI expertise and rapid learning agility can accelerate [Target Company]'s AI initiatives."
    ],
    signOff: "Warmly,\nVarun Aditya Rameshchandra\nAI Application Engineer"
  },
  {
    id: "cl-sre",
    resumeId: "sre-systems-engineer",
    roleTitle: "Site Reliability Engineer / Systems Administrator",
    industrySector: "Telecom & Enterprise Infrastructure",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Site Reliability & Systems Team at [Target Company],",
    paragraphs: [
      "I am writing to apply for the [Site Reliability Engineer / Systems Administrator] position at [Target Company]. With a First-Division BCA degree and Cloud Infrastructure Management credentials, I have built practical expertise in Linux server administration, Bash automation, TCP/IP networking, and uptime monitoring.",
      "I have managed Linux server setups, configured systemd service units, tuned Nginx reverse proxies, and authored automated monitoring daemons that alert on resource thresholds and auto-restart failing processes. In my supervisory role, I enforced operational SOPs to maintain 99.7% scheduled workflow adherence and conducted root-cause analyses on operational disruptions.",
      "I bring a disciplined troubleshooting mindset, strong attention to detail, and a commitment to maintaining high service availability.",
      "I look forward to discussing how I can contribute to [Target Company]'s site reliability and system uptime goals."
    ],
    signOff: "Sincerely,\nVarun Aditya Rameshchandra\nSite Reliability Associate"
  },
  {
    id: "cl-security",
    resumeId: "cybersecurity-engineer",
    roleTitle: "Application Security Associate / Cyber Security Analyst",
    industrySector: "Cybersecurity & Banking Tech",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Security Engineering Team at [Target Company],",
    paragraphs: [
      "I am enthusiastic about applying for the [Application Security Associate] position at [Target Company]. As a First-Division BCA graduate certified in Cloud Infrastructure Management, I focus on OWASP Top 10 remediation, secure authentication design (JWT/OAuth), parameterized SQL security, and Linux system hardening.",
      "I have built secure role-based access control (RBAC) gateways featuring bcrypt password hashing with 12 salt rounds, rate-limiting against automated brute-force attempts, and Helmet security headers. In my operational supervisor role, I maintained strict perimeter access compliance and audit records, fostering an innate culture of security and zero-trust verification.",
      "I am dedicated to writing secure code and proactively identifying software vulnerabilities before they reach production.",
      "I would be glad to discuss how my security awareness and technical diligence can protect [Target Company]'s digital assets."
    ],
    signOff: "Best regards,\nVarun Aditya Rameshchandra\nSecurity Engineer"
  },
  {
    id: "cl-mobile",
    resumeId: "mobile-engineer",
    roleTitle: "Mobile Application Developer / React Native Engineer",
    industrySector: "Consumer Tech & On-Demand Delivery",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Mobile Engineering Team at [Target Company],",
    paragraphs: [
      "I am writing to express my interest in the [Mobile Application Developer / React Native Engineer] position at [Target Company]. With a First-Division BCA degree and strong expertise in React Native, TypeScript, and mobile state management (Zustand/Redux), I specialize in building responsive, cross-platform mobile apps.",
      "I developed cross-platform mobile prototypes for on-demand ordering and field inventory logging. My apps incorporate offline-first SQLite synchronization, responsive touch animations, and resilient REST API integration with automatic retry queues upon network restoration.",
      "My hands-on experience with mobile POS hardware and warehouse scanning tools in operations gives me firsthand insight into mobile usability under fast-paced, real-world conditions.",
      "I am eager to contribute to [Target Company]'s mobile product development and deliver delightful user experiences."
    ],
    signOff: "Warm regards,\nVarun Aditya Rameshchandra\nMobile Developer"
  },
  {
    id: "cl-qa",
    resumeId: "qa-sdet-engineer",
    roleTitle: "QA Automation Engineer / SDET",
    industrySector: "Healthcare Tech & Quality Assurance",
    senderName: "Varun Aditya Rameshchandra",
    senderContact: "Pune, Maharashtra, India • +91 8999278884 • aditav0012@gmail.com",
    greeting: "Dear Quality Engineering Team at [Target Company],",
    paragraphs: [
      "I am writing to apply for the [QA Automation Engineer / SDET] position at [Target Company]. As a First-Division BCA graduate with specialized skills in Playwright, Jest, Postman API automation, and SQL test data validation, I am dedicated to delivering bug-free, high-reliability software systems.",
      "I architected automated end-to-end test suites using Playwright with the Page Object Model (POM) pattern, achieving 92%+ coverage of critical user journeys with <1% test flakiness. Additionally, I authored automated Postman/Newman collections integrated into CI pipelines to validate JSON schema contracts, response codes, and latency thresholds on every commit.",
      "In my operational supervisor role, I enforced rigorous quality inspection protocols, cutting inventory defect rates by 31%. This quality-first mindset directly translates into meticulous test cases, thorough edge-case testing, and clear defect documentation.",
      "I look forward to discussing how my test automation framework skills can enhance [Target Company]'s release quality."
    ],
    signOff: "Sincerely,\nVarun Aditya Rameshchandra\nQA Automation Engineer / SDET"
  }
];
