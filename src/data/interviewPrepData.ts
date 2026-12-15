import { InterviewPrepData } from "../types";

export const initialInterviewPrep: Record<string, InterviewPrepData> = {
  "backend-engineer": {
    resumeId: "backend-engineer",
    specialization: "Backend Engineering",
    targetRole: "Backend Software Engineer / Node.js Developer",
    quickReviewCheatSheet: [
      "Event Loop: Call Stack -> Node APIs -> Microtask Queue (process.nextTick, Promises) -> Macrotask Queue (setImmediate, setTimeout).",
      "ACID: Atomicity (all or none), Consistency (valid state), Isolation (transactions don't interfere), Durability (persisted to disk).",
      "Database Indexing: B-Tree vs Hash index. Composite indexes must follow the Leftmost Prefix Rule.",
      "Connection Pooling: Reuses existing database connections instead of incurring the 3-way TCP handshake overhead per query.",
      "Cache-Aside Pattern: Read DB on cache miss, populate cache, invalidate/update cache on DB write.",
      "Idempotency: Making identical HTTP requests (like payments or retries) produce the same side-effect (using unique Idempotency-Keys).",
      "JWT Structure: Header.Payload.Signature. Verify using HMAC SHA256 with secret or RSA public key."
    ],
    architectureDeepDive: {
      topic: "Designing a Concurrency-Safe Food Ordering & Checkout API",
      summary: "How to handle 10,000 concurrent users attempting to order the last 5 inventory items without overselling or database deadlock.",
      steps: [
        "1. API Gateway / Rate Limiter: Throttles spam requests per IP/user using Token Bucket in Redis.",
        "2. Idempotency Key Validation: Check Redis if UUID token already processed within last 5 minutes.",
        "3. Inventory Allocation with Row-Level Lock: Execute 'SELECT quantity FROM menu_items WHERE id = ? FOR UPDATE' inside a MySQL transaction OR atomic decrement: 'UPDATE menu_items SET stock = stock - 1 WHERE id = ? AND stock > 0'.",
        "4. Order State Persistence: Insert Order record with 'PENDING_PAYMENT' status and create time-to-live reservation.",
        "5. Asynchronous Payment Webhook: Ingest payment confirmation, update order status to 'CONFIRMED', publish event to Message Queue for kitchen fulfillment."
      ],
      tradeoffs: [
        "Pessimistic Locking ('FOR UPDATE') guarantees zero overselling but limits throughput if many customers target the exact same item.",
        "Optimistic Locking (using version column) scales higher but causes transaction retries on high contention.",
        "Redis Pre-allocation with background DB sync is fastest but requires compensating transactions on payment failure."
      ]
    },
    technicalQuestions: [
      {
        id: "be-q1",
        question: "Explain the Node.js Event Loop phases and how asynchronous I/O is handled without blocking the main thread.",
        category: "Core Fundamentals",
        difficulty: "Intermediate",
        conciseAnswer: "Node.js runs single-threaded JavaScript execution on the main V8 thread, offloading blocking I/O operations (file system, DNS, crypto) to the multi-threaded libuv worker pool.",
        deepExplanation: "The Event Loop continuously executes through distinct phases: Timers (setTimeout, setInterval), Pending Callbacks (I/O errors), Idle/Prepare, Poll (retrieves new I/O events and executes scripts), Check (setImmediate), and Close callbacks. Crucially, Microtasks (Promise.then and process.nextTick) are drained immediately between every individual callback, giving them priority over Macrotasks.",
        keyKeywords: ["libuv", "Event Loop", "Microtasks Queue", "Non-blocking I/O", "Worker Pool"]
      },
      {
        id: "be-q2",
        question: "What causes a slow SQL query with multiple JOINs, and how do you optimize it in MySQL?",
        category: "System Design",
        difficulty: "Intermediate",
        conciseAnswer: "Slow JOINs usually result from missing indexes on foreign key columns, full table scans (type: ALL in EXPLAIN), or sorting without index support (Using filesort).",
        deepExplanation: "To optimize: 1) Run 'EXPLAIN <query>' in MySQL Workbench to examine the query plan and rows examined. 2) Create composite indexes on columns frequently used in WHERE and JOIN ON conditions adhering to leftmost prefix order. 3) Avoid SELECT * and only retrieve needed columns to enable Covering Indexes. 4) Use pagination via keyset (WHERE id > last_seen_id) instead of large OFFSET.",
        keyKeywords: ["EXPLAIN", "Covering Index", "Composite Index", "Table Scan", "Keyset Pagination"]
      },
      {
        id: "be-q3",
        question: "How do you securely handle user authentication and session revocation using JWTs?",
        category: "Core Fundamentals",
        difficulty: "Intermediate",
        conciseAnswer: "Issue short-lived Access Tokens (15 min) stored in memory or httpOnly SameSite cookies, paired with long-lived Refresh Tokens (7 days) stored in a revoked-token Redis whitelist.",
        deepExplanation: "Access tokens should contain non-sensitive claims (userId, role) signed with RS256 or HS256. Passwords must be hashed using bcrypt (cost factor >= 12) or Argon2. For revocation (e.g. password reset or logout), store the refresh token ID or user token version in Redis with a TTL matching the token expiry.",
        keyKeywords: ["JWT", "httpOnly Cookies", "Bcrypt", "Refresh Token Rotation", "Redis Whitelist"]
      }
    ],
    behavioralQuestions: [
      {
        id: "be-b1",
        question: "Tell me about a time you had to debug a difficult technical issue under time pressure.",
        competency: "Debugging & Problem Solving",
        starStory: {
          situation: "During testing of our food-ordering platform, rapid concurrent checkouts caused inventory counts to occasionally become negative.",
          task: "I needed to identify the concurrency vulnerability and patch it before the scheduled project presentation.",
          action: "I reproduced the issue using Apache Benchmark to send 50 simultaneous requests. Using MySQL Workbench transaction monitors, I discovered the 'read-then-update' pattern was vulnerable to race conditions. I refactored the SQL query to execute atomic updates ('UPDATE items SET stock = stock - 1 WHERE id = ? AND stock > 0') wrapped in an ACID transaction with proper error rollback.",
          result: "Eliminated all race conditions and overselling defects completely across 1,000+ stress test requests while maintaining sub-100ms response times."
        },
        interviewerInsight: "Demonstrates diagnostic methodology, stress-testing rigor, and deep understanding of database concurrency."
      },
      {
        id: "be-b2",
        question: "How did your operations supervisor experience prepare you for engineering teamwork?",
        competency: "Leadership & Process Discipline",
        starStory: {
          situation: "In my warehouse operations supervisory role, shift handovers were chaotic, leading to delayed task completion and inaccurate records.",
          task: "Establish a disciplined, repeatable process to streamline communication and maintain 100% record accuracy.",
          action: "I authored a standardized operating procedure (SOP) checklist and structured digital logging template. I trained team members on concise status updates and conducted daily 5-minute standups.",
          result: "Reduced shift transition delays by 22% and achieved zero audit discrepancies for 18 consecutive months—skills I now apply directly to Agile standups, Git commit hygiene, and clear API documentation."
        },
        interviewerInsight: "Proves that operational background translates directly into reliability, SOP compliance, and clear team communication."
      }
    ],
    interviewerGreenFlags: [
      "Mentions EXPLAIN plans when discussing database queries.",
      "Considers edge cases like network timeouts, idempotency, and race conditions.",
      "Clear distinction between Authentication (who you are) and Authorization (what you can do).",
      "Values automated tests (unit/integration) over manual checking."
    ],
    questionsToAskInterviewer: [
      "What does your current database scaling and caching strategy look like for high-traffic endpoints?",
      "How does the backend team handle schema migrations and zero-downtime database updates in production?",
      "What is the on-call and incident post-mortem culture like within engineering?"
    ]
  },
  "frontend-engineer": {
    resumeId: "frontend-engineer",
    specialization: "Frontend & Modern Web",
    targetRole: "Frontend Software Engineer / React Developer",
    quickReviewCheatSheet: [
      "Virtual DOM & Reconciliation: Fiber tree diffing compares current vs workInProgress tree; keys must be stable and unique.",
      "React 19 Actions & Hooks: useActionState, useOptimistic, useTransition allow smooth non-blocking UI updates.",
      "Core Web Vitals: LCP (Largest Contentful Paint < 2.5s), INP (Interaction to Next Paint < 200ms), CLS (Cumulative Layout Shift < 0.1).",
      "CSS Box Model: Content -> Padding -> Border -> Margin. Box-sizing: border-box includes padding/border in width.",
      "Bundle Optimization: Dynamic import() for code splitting, tree shaking, compressing images with WebP/AVIF, lazy loading below-the-fold components.",
      "State Management Tradeoffs: Local State (useState) vs Global Shared (Zustand/Redux) vs Server Cache (TanStack Query/SWR)."
    ],
    architectureDeepDive: {
      topic: "Building a Virtualized High-Performance E-Commerce Menu Grid",
      summary: "Rendering 5,000+ interactive menu cards with search, dynamic pricing, and cart updates without frame drops.",
      steps: [
        "1. Windowing / Virtualization: Render only visible items in viewport + 3-item overscan buffer using CSS transforms.",
        "2. Debounced Search & Memoization: Debounce text input by 150ms; memoize filtered list with useMemo.",
        "3. Optimistic Cart State: Update local Zustand store and show instant badge animation immediately, syncing to backend in background.",
        "4. Image Optimization: Pre-set aspect ratio container to prevent CLS; load responsive srcset with loading='lazy' and decoding='async'.",
        "5. Accessibility: Keyboard tab navigation and aria-live announcements for cart total changes."
      ],
      tradeoffs: [
        "Virtualization adds DOM calculation overhead for small lists (<50 items) but is mandatory for 500+ items.",
        "Optimistic updates require rollback logic if the backend network request fails.",
        "Client-side search is lightning fast for small catalogs; server-side pagination with query parameters is required for massive datasets."
      ]
    },
    technicalQuestions: [
      {
        id: "fe-q1",
        question: "How does React Fiber differ from the older stack reconciler, and why is it important for web performance?",
        category: "Core Fundamentals",
        difficulty: "Intermediate",
        conciseAnswer: "Fiber enables incremental rendering by splitting the work of updating the component tree into small chunks that can be paused, prioritized, and resumed without locking the main browser thread.",
        deepExplanation: "In the legacy stack reconciler, tree diffing was synchronous and blocking, causing dropped animation frames and sluggish typing. Fiber introduces a singly linked list data structure (return, child, sibling pointers) with priority scheduling, enabling concurrent features like Suspense, useTransition, and non-blocking state updates.",
        keyKeywords: ["Fiber", "Incremental Rendering", "Priority Scheduling", "useTransition", "Main Thread"]
      },
      {
        id: "fe-q2",
        question: "What is Cumulative Layout Shift (CLS), what causes it, and how do you eliminate it?",
        category: "Core Fundamentals",
        difficulty: "Fundamental",
        conciseAnswer: "CLS measures unexpected visual layout shifts during page load. It is caused by unsized images, dynamically injected DOM elements (like ads/banners), or FOIT/FOUT web fonts.",
        deepExplanation: "To eliminate CLS: 1) Always declare explicit width and height attributes or CSS aspect-ratio on all img and video elements. 2) Reserve slot space with CSS min-height for dynamically loaded content. 3) Use font-display: optional or preload critical web fonts to prevent font swap shifts.",
        keyKeywords: ["CLS", "Core Web Vitals", "aspect-ratio", "Skeleton Loaders", "font-display"]
      },
      {
        id: "fe-q3",
        question: "Explain the difference between useEffect, useLayoutEffect, and useMemo, with practical use cases.",
        category: "Framework Deep Dive",
        difficulty: "Intermediate",
        conciseAnswer: "useMemo caches computed values. useEffect runs asynchronously after browser paint (ideal for data fetching). useLayoutEffect runs synchronously before paint (for DOM measurements).",
        deepExplanation: "Use useEffect for API calls, subscriptions, and side effects that don't immediately alter layout. Use useLayoutEffect when you need to measure DOM node dimensions (getBoundingClientRect) or scroll position before the user sees a visual flicker. Use useMemo for expensive algorithmic computations or stabilizing object references passed as dependencies.",
        keyKeywords: ["useEffect", "useLayoutEffect", "useMemo", "Paint Cycle", "DOM Measurement"]
      }
    ],
    behavioralQuestions: [
      {
        id: "fe-b1",
        question: "How do you approach translating a complex user workflow into a clean, intuitive frontend interface?",
        competency: "User Centricity & Frontend Craft",
        starStory: {
          situation: "Our food ordering platform initial prototype had an overly complex 4-step modal checkout that caused high abandonment during user testing.",
          task: "Redesign the checkout experience to make it fast, responsive, and foolproof on mobile devices.",
          action: "I analyzed user interaction bottlenecks, consolidated the flow into a single-view accordion with instant validation, and implemented optimistic button states with skeleton loaders.",
          result: "Reduced checkout completion time from 48 seconds to 16 seconds and received unanimous praise during peer testing for responsiveness."
        },
        interviewerInsight: "Shows empathy for the end user and ability to iterate based on feedback."
      }
    ],
    interviewerGreenFlags: [
      "Discusses performance from the user's perspective (Core Web Vitals, perceptual speed).",
      "Values semantic HTML, keyboard accessibility (a11y), and clean CSS architectures.",
      "Understands why memoization (useMemo/useCallback) has tradeoffs and shouldn't be applied blindly."
    ],
    questionsToAskInterviewer: [
      "What is your team's approach to component design systems and cross-team UI consistency?",
      "How do you monitor frontend errors and real-user Core Web Vitals in production?",
      "What is your testing strategy between unit tests, integration tests, and visual regression?"
    ]
  },
  "fullstack-engineer": {
    resumeId: "fullstack-engineer",
    specialization: "Full Stack Engineering",
    targetRole: "Full Stack Software Engineer / MERN Stack Developer",
    quickReviewCheatSheet: [
      "Full SDLC: Requirement Gathering -> Database 3NF Design -> REST API Contracts -> UI Implementation -> Containerization -> CI/CD.",
      "State Synchronization: Client State (React) vs Server State (MySQL) vs Network State (Pending/Success/Error).",
      "CORS (Cross-Origin Resource Sharing): Browser security feature; backend must set Access-Control-Allow-Origin, Methods, and Headers.",
      "Docker Multi-Stage Build: Build stage with heavy SDKs, production stage with minimal runtime (node:alpine) to keep images small.",
      "Defensive API Design: Validate client payload on the server using Zod or Joi; never trust client-side validation alone.",
      "Database Migrations: Track schema changes in versioned SQL files to ensure reproducible database environments across team."
    ],
    architectureDeepDive: {
      topic: "Full-Stack Food Ordering Platform Architecture",
      summary: "End-to-end flow from React client to Express REST API, MySQL database, and Docker container deployment.",
      steps: [
        "1. Client Layer: React 19 single-page application with responsive Tailwind UI, client routing, and Axios/Fetch API interceptors.",
        "2. Reverse Proxy: Nginx container routing /api to backend Express service and serving static React build files.",
        "3. Application Backend: Express.js server implementing JWT authentication, input validation, and business logic controllers.",
        "4. Database Layer: MySQL 8 relational database with connection pool, foreign keys, and indexed search columns.",
        "5. Deployment & CI: Docker Compose multi-container setup with automated volume persistence and environment variable management."
      ],
      tradeoffs: [
        "Monolithic Full-Stack vs Microservices: A modular monolithic backend is faster to develop, debug, and deploy for small teams.",
        "Relational (MySQL) vs NoSQL (MongoDB): Relational ensures strict consistency for orders, billing, and inventory.",
        "Client-Side Rendering (CSR) vs SSR: CSR is ideal for dashboard apps; SSR (Next.js) is preferred for public SEO pages."
      ]
    },
    technicalQuestions: [
      {
        id: "fs-q1",
        question: "How do you architect an end-to-end authentication flow between a React frontend and Express/MySQL backend?",
        category: "System Design",
        difficulty: "Intermediate",
        conciseAnswer: "User submits credentials -> Express validates against bcrypt hash in MySQL -> issues short-lived JWT in httpOnly cookie -> React sends with credentials -> middleware authenticates.",
        deepExplanation: "1) On POST /api/auth/login, the server fetches the user by email, checks bcrypt.compare(password, hash), and signs a JWT containing { userId, role }. 2) The token is returned in a secure, httpOnly, sameSite='strict' cookie to prevent XSS attacks. 3) The frontend checks user state via GET /api/auth/me on mount. 4) Protected Express routes utilize authMiddleware verifying req.cookies.token before processing.",
        keyKeywords: ["JWT", "httpOnly Cookie", "Bcrypt", "Auth Middleware", "SameSite"]
      },
      {
        id: "fs-q2",
        question: "What are database transactions, and how do you implement them in Node.js with MySQL?",
        category: "Core Fundamentals",
        difficulty: "Intermediate",
        conciseAnswer: "A transaction groups multiple SQL operations into an atomic unit. If any query fails, all changes are rolled back using ROLLBACK; otherwise committed using COMMIT.",
        deepExplanation: "In MySQL with Node.js: 1) const conn = await pool.getConnection(); 2) await conn.beginTransaction(); 3) try { await conn.query('UPDATE stock...'); await conn.query('INSERT INTO orders...'); await conn.commit(); } catch(err) { await conn.rollback(); throw err; } finally { conn.release(); } This guarantees consistent database state.",
        keyKeywords: ["beginTransaction", "COMMIT", "ROLLBACK", "ACID", "Connection Pool"]
      }
    ],
    behavioralQuestions: [
      {
        id: "fs-b1",
        question: "Describe your complete workflow when building a feature from scratch.",
        competency: "Full-Stack Engineering Delivery",
        starStory: {
          situation: "I needed to build an order tracking and live invoice generation feature for our web platform.",
          task: "Deliver a complete solution from database schema to backend API and customer UI.",
          action: "I first mapped out the relational schema in MySQL Workbench with foreign keys for order_items and invoices. Next, I built the Express REST endpoint and validated edge cases in Postman. Finally, I built the React UI with interactive status badges and PDF export, packaged it with Docker, and wrote unit tests.",
          result: "Delivered the complete feature on schedule with zero breaking bugs in production."
        },
        interviewerInsight: "Demonstrates holistic engineering perspective and end-to-end ownership."
      }
    ],
    interviewerGreenFlags: [
      "Thinks through both frontend user experience and backend database integrity.",
      "Emphasizes secure credential handling and environment variable separation.",
      "Comfortable with Git workflows, Docker containerization, and API documentation."
    ],
    questionsToAskInterviewer: [
      "How is responsibilities split between frontend, backend, and infrastructure on your engineering squad?",
      "What is the process for defining and reviewing API contracts before frontend/backend development starts?"
    ]
  },
  "devops-engineer": {
    resumeId: "devops-engineer",
    specialization: "DevOps & Cloud",
    targetRole: "DevOps Engineer / Cloud Infrastructure Associate",
    quickReviewCheatSheet: [
      "Docker Container vs VM: Containers share host OS kernel and isolate user space (cgroups, namespaces); VMs require hypervisor + guest OS.",
      "CI/CD Pipeline Stages: Lint -> Unit Test -> Integration Test -> Build Docker Image -> Scan Vulnerabilities -> Deploy Staging -> Deploy Prod.",
      "Linux Permissions: chmod 755 (rwxr-xr-x), chmod 600 (rw------- for private SSH keys). chown user:group.",
      "Nginx Directives: proxy_pass, proxy_set_header Host $host, ssl_certificate, gzip on, client_max_body_size.",
      "DNS Records: A (maps name to IPv4), CNAME (alias to another domain), TXT (domain verification / SPF), MX (mail servers).",
      "Zero-Downtime Deployments: Blue-Green (switch router to new cluster) vs Rolling Update (replace instances incrementally) vs Canary."
    ],
    architectureDeepDive: {
      topic: "Automated Zero-Downtime CI/CD Deployment with GitHub Actions & Docker",
      summary: "Automating the path from git push to production container deployment on Linux with zero user disruption.",
      steps: [
        "1. Continuous Integration: Developer pushes to 'main' branch; GitHub Actions triggers workflow running linting, type-check, and automated tests.",
        "2. Container Packaging: Workflow builds multi-stage Docker image and tags with git SHA (e.g. app:v1.2.4-a8f3b).",
        "3. Vulnerability Scanning: Trivy/Docker Scout scans image layers for critical CVE vulnerabilities.",
        "4. Deployment to Linux Host: SSH connection executes rolling restart of Docker Compose service using zero-downtime healthcheck.",
        "5. Health Verification: Nginx polls container /api/health endpoint; if healthy, updates upstream routing."
      ],
      tradeoffs: [
        "Docker Compose is simple and lightweight for single/multi-server setups without Kubernetes complexity.",
        "Immutable tags (git SHA) are strictly preferred over 'latest' to allow instant rollbacks.",
        "Health checks prevent broken container builds from receiving live traffic."
      ]
    },
    technicalQuestions: [
      {
        id: "do-q1",
        question: "Explain how multi-stage Docker builds reduce container image size and increase security.",
        category: "Core Fundamentals",
        difficulty: "Fundamental",
        conciseAnswer: "Multi-stage builds allow using heavy build dependencies (compilers, npm build tools) in an initial stage, then copying only the compiled artifacts into a lightweight runtime image (alpine/distroless).",
        deepExplanation: "In Node.js, compiling TypeScript requires node_modules with devDependencies (100MB+). In a multi-stage Dockerfile, Stage 1 (builder) compiles the app. Stage 2 (runner) starts from node:alpine, copies only dist/ and production dependencies. This reduces image size from ~800MB to ~120MB, speeding up network transfers and eliminating attack surfaces (compilers/debuggers).",
        keyKeywords: ["Multi-Stage Build", "Alpine / Distroless", "Attack Surface Reduction", "Image Layer Caching"]
      },
      {
        id: "do-q2",
        question: "How do you diagnose a server running out of memory or disk space using standard Linux CLI utilities?",
        category: "System Design",
        difficulty: "Intermediate",
        conciseAnswer: "Use 'df -h' for disk usage, 'du -sh *' to find large directories, 'free -m' for RAM, 'htop/top' to find memory-hogging processes, and 'journalctl' for OOM-killer logs.",
        deepExplanation: "1) Disk check: df -h identifies full partitions. du -ah /var/log | sort -rh | head -n 10 finds exploding log files. 2) Memory check: free -m shows used/free/available RAM. If available is near zero and swap is full, check dmesg -T | grep -i 'killed process' to verify if the Linux Out-Of-Memory (OOM) killer terminated processes. 3) Configure logrotate to prevent future log saturation.",
        keyKeywords: ["df -h", "free -m", "du", "htop", "OOM-killer", "journalctl", "logrotate"]
      }
    ],
    behavioralQuestions: [
      {
        id: "do-b1",
        question: "Tell me about a time you automated a repetitive manual operational process.",
        competency: "Automation & Infrastructure Reliability",
        starStory: {
          situation: "Our team was manually SSHing into servers to backup MySQL databases and check disk space, leading to missed backups.",
          task: "Automate database snapshots, encryption, upload, and alerting.",
          action: "I wrote a modular Bash script utilizing mysqldump, gzip compression, and openssl encryption. I scheduled it via Linux cron, added log rotation, and integrated a webhook that posts success/failure alerts to our communications channel.",
          result: "Achieved 100% automated backup execution for over 6 months with automated 14-day retention purging."
        },
        interviewerInsight: "Demonstrates proactive engineering mindset to replace manual toil with reliable automation."
      }
    ],
    interviewerGreenFlags: [
      "Refuses to use root user inside Docker containers.",
      "Emphasizes infrastructure as code and automated runbooks.",
      "Understands the difference between container orchestration and simple process supervision."
    ],
    questionsToAskInterviewer: [
      "What is your team's deployment frequency and MTTR (Mean Time to Recovery) for infrastructure incidents?",
      "How do you manage environment secrets and infrastructure provisioning across staging and production?"
    ]
  }
};
