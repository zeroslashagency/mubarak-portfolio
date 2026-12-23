// Single source of truth for everything the site says. Components only render this.

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => (path.startsWith("/") ? `${base}${path}` : path);

export type Project = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  year: string;
  status: string;
  tags: string[];
  stack: string[];
  highlights: string[];
  image: { src: string; width: number; height: number };
  team: number;
  repo?: string;
  featured?: boolean;
};

export type Entry = {
  name: string;
  detail: string;
  place: string;
  period: string;
  href?: string;
};

export const profile = {
  name: "Mubarak A",
  firstName: "Mubarak",
  role: "Software Engineer",
  focus: ["Machine Learning", "Generative AI", "Computer Vision", "NLP"],
  location: "Chennai, India",
  email: "mr1398463@gmail.com",
  photo: "/profile.jpg",
  resume: "/AI_x1.pdf",
  openToWork: true,
  links: [
    { label: "Resume", href: "/AI_x1.pdf" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mubarak-a-xyz/" },
    { label: "GitHub", href: "https://github.com/mubarakx01" },
  ],
};

export const tools = [
  { name: "Python", icon: "/tools/python.svg" },
  { name: "PyTorch", icon: "/tools/pytorch.svg" },
  { name: "TensorFlow", icon: "/tools/tensorflow.svg" },
  { name: "scikit-learn", icon: "/tools/scikitlearn.svg" },
  { name: "Pandas", icon: "/tools/pandas.svg" },
  { name: "FastAPI", icon: "/tools/fastapi.svg" },
  { name: "Flask", icon: "/tools/flask.svg" },
  { name: "Streamlit", icon: "/tools/streamlit.svg" },
  { name: "React", icon: "/tools/react.svg" },
  { name: "Next.js", icon: "/tools/nextdotjs.svg" },
  { name: "Docker", icon: "/tools/docker.svg" },
  { name: "MongoDB", icon: "/tools/mongodb.svg" },
];

export const projects: Project[] = [
  {
    slug: "ai-marketing-intelligence",
    title: "AI Marketing Intelligence",
    summary:
      "A creative research and ad-production workflow built around Meta's Muse Video 2 and Muse Image 2 to plan, generate, and evaluate short-form video campaigns.",
    overview:
      "Built to explore Meta's December 2026 release of Muse Video 2 and Muse Image 2 for performance marketing. The pipeline turns product briefs and reference stills into 30-second video ad concepts with native synchronized audio, tests multiple opening hooks and camera directions through natural-language edits, and feeds engagement signals back into the next creative batch. Designed around Meta Advantage+ Creative workflows so marketers can iterate faster without losing brand consistency.",
    year: "2026",
    status: "R&D showcase",
    tags: ["Generative Video", "Marketing AI"],
    stack: ["Python", "Meta Model API", "Muse Video 2", "Muse Image 2", "FastAPI", "React", "PostgreSQL"],
    highlights: [
      "Evaluated Meta Muse Video 2 for 30-second 720p video ads with native synchronized audio",
      "Built prompt and storyboard templates for rapid hook swaps, pacing edits, and scene extensions",
      "Paired Muse Image 2 reference frames with Advantage+ Creative format variations for feeds and reels",
      "Structured a creative feedback loop linking visual themes and scripts to campaign performance metrics",
      "Researched human motion realism, natural dialogue delivery, and unit economics for API-driven ad testing",
    ],
    image: { src: "/lib/file/ai-marketing-intel.jpg", width: 1200, height: 896 },
    team: 1,
    featured: true,
  },
  {
    slug: "intelligent-lead-operations",
    title: "Intelligent Lead Operations",
    summary:
      "An automated intake, enrichment, qualification, and CRM routing pipeline that turns scattered inquiries into prioritized sales-ready leads.",
    overview:
      "Incoming inquiries arrive across web forms, emails, and messaging channels in inconsistent formats. The system normalizes each record, enriches company context, applies deterministic rules alongside LLM-based intent scoring, and routes qualified leads to the right owner with a concise briefing note. Every step writes to an audit trail so teams can inspect scoring decisions and catch stalled follow-ups early.",
    year: "2026",
    status: "Case study",
    tags: ["AI Agents", "RevOps"],
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Redis", "Next.js", "Docker"],
    highlights: [
      "Multi-channel lead ingestion with deduplication and schema normalization",
      "Hybrid qualification scoring combining explicit business rules and LLM intent analysis",
      "Automated enrichment and concise handoff summaries pushed directly into CRM stages",
      "SLA escalation and retry queues for missed or stalled follow-up tasks",
    ],
    image: { src: "/lib/file/intelligent-lead-ops.jpg", width: 1200, height: 896 },
    team: 1,
    featured: true,
  },
  {
    slug: "document-intelligence-engine",
    title: "Document Intelligence Engine",
    summary:
      "A layout-aware extraction pipeline that converts invoices, purchase orders, and contracts into validated structured JSON with field-level review.",
    overview:
      "Operations teams spend hours re-keying PDFs and scanned forms with inconsistent tables. This engine combines OCR, layout segmentation, and schema-constrained extraction to pull line items, totals, dates, and clauses into typed records. Low-confidence fields are flagged inline beside the source bounding box for fast human sign-off before downstream ERP sync.",
    year: "2026",
    status: "Case study",
    tags: ["Document AI", "OCR"],
    stack: ["Python", "PyTorch", "PaddleOCR", "FastAPI", "Pydantic", "PostgreSQL", "React"],
    highlights: [
      "Layout-aware parsing for multi-page PDFs, tables, and skewed mobile scans",
      "Schema-constrained extraction with arithmetic cross-checks and confidence scoring",
      "Human-in-the-loop review queue linking each extracted field back to its page region",
      "Idempotent export adapters for ERP, accounting, and archival storage pipelines",
    ],
    image: { src: "/lib/file/doc-intel-engine.jpg", width: 1200, height: 896 },
    team: 1,
    featured: true,
  },
  {
    slug: "industrial-operations-intelligence",
    title: "Industrial Operations Intelligence",
    summary:
      "A unified plant analytics layer combining live machine telemetry, downtime classification, and anomaly alerts for floor supervisors.",
    overview:
      "Extending earlier CNC sensor experiments into a plant-wide operations interface. Equipment telemetry streams into time-series storage where anomaly detectors identify drift in vibration, cycle time, and thermal load. Supervisors see line health, root-cause tags, and maintenance recommendations in one calm operational view instead of flipping across isolated machine terminals.",
    year: "2026",
    status: "Case study",
    tags: ["Industrial AI", "Telemetry"],
    stack: ["Python", "PyTorch", "FastAPI", "WebSockets", "TimescaleDB", "Next.js", "Docker"],
    highlights: [
      "Real-time telemetry ingestion across multi-machine production cells",
      "Anomaly detection and drift warnings tuned against historical maintenance logs",
      "Shift-level downtime breakdown separating planned changeovers from unplanned faults",
      "Escalation workflows that attach sensor snapshots directly to maintenance tickets",
    ],
    image: { src: "/lib/file/industrial-ops-intel.jpg", width: 1200, height: 896 },
    team: 1,
    featured: true,
  },
  {
    slug: "mcp-business-operations-agent",
    title: "MCP Business Operations Agent",
    summary:
      "A tool-calling operations assistant built on the Model Context Protocol to query internal systems, draft actions, and enforce approval gates.",
    overview:
      "Instead of wiring fragile one-off prompts to every SaaS tool, this system exposes CRM, ticketing, inventory, and reporting actions as typed MCP servers with scoped permissions. An agent reasons across those tools to answer operational questions or prepare multi-step updates, pausing for explicit human confirmation before mutating external records.",
    year: "2026",
    status: "Architecture study",
    tags: ["MCP", "AI Agents"],
    stack: ["TypeScript", "Python", "MCP SDK", "FastAPI", "PostgreSQL", "Next.js", "Docker"],
    highlights: [
      "Standardized MCP tool servers with strict input schemas and role-based permissions",
      "Read-first planning flow that separates safe lookups from write mutations",
      "Approval gate previewing exact payloads before executing business actions",
      "Full trace logging of tool calls, latency, and outcome status per request",
    ],
    image: { src: "/lib/file/mcp-ops-agent.jpg", width: 1200, height: 896 },
    team: 1,
    featured: true,
  },
  {
    slug: "ai-knowledge-base-research-assistant",
    title: "AI Knowledge Base & Research Assistant",
    summary:
      "A citation-grounded retrieval workspace that indexes internal docs, PDFs, and web research into verifiable answers with direct source links.",
    overview:
      "Teams struggle to trust chat answers when models guess past stale documentation. This assistant runs hybrid dense-and-lexical retrieval with reranking, enforces inline paragraph citations, and clearly abstains when indexed sources lack coverage. Users can organize documents into scoped collections and export structured research briefs.",
    year: "2026",
    status: "Case study",
    tags: ["RAG", "NLP"],
    stack: ["Python", "FastAPI", "pgvector", "Sentence Transformers", "Next.js", "Redis", "Docker"],
    highlights: [
      "Hybrid BM25 and vector retrieval with cross-encoder reranking for high recall",
      "Inline source citations anchored to exact document sections and page numbers",
      "Ingestion pipeline supporting PDFs, Markdown, transcripts, and live web pages",
      "Collection-level access boundaries and explicit abstention when evidence is missing",
    ],
    image: { src: "/lib/file/ai-kb-research.jpg", width: 1200, height: 896 },
    team: 1,
    featured: true,
  },
  {
    slug: "automation-control-plane",
    title: "Automation Control Plane",
    summary:
      "A centralized orchestration layer for scheduling, monitoring, retrying, and auditing automated workflows across business services.",
    overview:
      "As automations grow beyond a handful of scripts, silent failures become expensive. This control plane provides a single dashboard to track run history, inspect failed payloads, apply rate limits and retry policies, and manage human approval checkpoints across webhook and queue-based jobs.",
    year: "2026",
    status: "System design",
    tags: ["Orchestration", "Systems"],
    stack: ["TypeScript", "Python", "FastAPI", "Redis", "PostgreSQL", "Next.js", "Docker"],
    highlights: [
      "Unified run graph tracking dependencies, retries, and dead-letter queues",
      "Configurable rate limits, backoff rules, and idempotency keys per integration",
      "Payload inspection and one-click replay for failed automation steps",
      "Alert routing when failure rates or queue depths cross operational thresholds",
    ],
    image: { src: "/lib/file/automation-control-plane.svg", width: 1200, height: 900 },
    team: 1,
  },
  {
    slug: "agent-reliability-benchmark",
    title: "Agent Reliability Benchmark",
    summary:
      "An evaluation harness that tests AI agents on multi-step tool use, policy compliance, failure recovery, and latency regressions before release.",
    overview:
      "Demo accuracy rarely predicts production reliability. This benchmark suite replays deterministic task scenarios against mocked external APIs, scoring exact tool-call trajectories, schema validity, hallucination rates, and recovery from injected errors so prompt or model upgrades can be compared quantitatively.",
    year: "2026",
    status: "R&D showcase",
    tags: ["Evals", "AI Safety"],
    stack: ["Python", "pytest", "FastAPI", "PostgreSQL", "TypeScript", "Next.js"],
    highlights: [
      "Deterministic sandbox fixtures with injected timeouts, partial failures, and malformed data",
      "Trajectory-level assertions checking tool arguments, ordering, and side effects",
      "Side-by-side comparison matrices tracking pass rate, cost, and p95 latency across runs",
      "Automated CI regression gates flagging drops before new prompts reach users",
    ],
    image: { src: "/lib/file/agent-reliability-benchmark.svg", width: 1200, height: 900 },
    team: 1,
  },
  {
    slug: "attendance-payroll-integration",
    title: "Attendance & Payroll Integration",
    summary:
      "A reconciliation service that syncs biometric shift logs, leave approvals, and overtime rules directly into clean payroll-ready ledgers.",
    overview:
      "Manual spreadsheet reconciliation between attendance clocks and payroll creates recurring month-end errors. This integration ingests raw punch events, resolves missing pairs and cross-midnight shifts, applies overtime and holiday rules, and flags only true exceptions for HR review before exporting locked payroll batches.",
    year: "2025",
    status: "System design",
    tags: ["Integrations", "Automation"],
    stack: ["Python", "FastAPI", "PostgreSQL", "Pandas", "React", "Docker"],
    highlights: [
      "Automated punch-pair reconciliation handling night shifts, breaks, and grace windows",
      "Rule engine calculating overtime, shift allowances, and approved leave deductions",
      "Exception inbox surfacing only unresolved anomalies for quick HR sign-off",
      "Immutable monthly export batches with audit logs for payroll compliance",
    ],
    image: { src: "/lib/file/attendance-payroll.svg", width: 1200, height: 900 },
    team: 1,
  },
  {
    slug: "manufacturing-production-scheduler",
    title: "Manufacturing Production Scheduler",
    summary:
      "A constraint-aware planning board that sequences work orders across machines, shifts, and changeover windows to cut idle time.",
    overview:
      "Shop-floor schedules break down fast when urgent orders or machine maintenance arrive mid-shift. Using constraint optimization, the scheduler allocates jobs across eligible machines while respecting tooling changeovers, material availability, and delivery dates, letting planners drag-adjust blocks and immediately see downstream ripple effects.",
    year: "2025",
    status: "System design",
    tags: ["Optimization", "Manufacturing"],
    stack: ["Python", "OR-Tools", "FastAPI", "PostgreSQL", "React", "Docker"],
    highlights: [
      "Constraint solver balancing due dates, machine eligibility, and setup changeover costs",
      "Interactive lane timeline showing live capacity utilization and bottlenecks",
      "Fast rescheduling when priority orders or unplanned maintenance interrupt a shift",
      "Comparison snapshots measuring tardiness and idle-time trade-offs across plans",
    ],
    image: { src: "/lib/file/manufacturing-scheduler.svg", width: 1200, height: 900 },
    team: 1,
  },
  {
    slug: "ai-gym-workout",
    title: "AI-Powered Gym Workout",
    summary:
      "A fitness app that plans workouts around your goals and corrects your form in real time with pose estimation.",
    overview:
      "The platform builds a workout plan from the user's goals and adapts it as they progress. During a session, the camera feed runs through a pose model that flags bad form on each rep. Wearable data feeds into the same profile, and challenges and leaderboards keep people coming back.",
    year: "2024",
    status: "Personal project",
    tags: ["Computer Vision", "Mobile"],
    stack: ["TensorFlow", "MediaPipe", "React Native", "Node.js", "Python", "Firebase", "AWS"],
    highlights: [
      "Real-time pose estimation for form correction with TensorFlow and MediaPipe",
      "Workout plans that adapt to the user's goals and progress",
      "Wearable device integration for heart rate and activity tracking",
      "An AR virtual trainer that demonstrates each exercise",
      "Social challenges and leaderboards",
    ],
    image: { src: "/lib/file/ai-gym-dashboard.png", width: 3393, height: 2068 },
    team: 1,
  },
  {
    slug: "cnc-machine-health",
    title: "CNC Machine Health Monitoring",
    summary:
      "IoT sensors and a prediction model that warn operators before a CNC machine fails, with a live dashboard and mobile alerts.",
    overview:
      "Sensors on each machine stream vibration, temperature and load readings over WebSockets to a FastAPI service. A model trained on that history scores failure risk, and the dashboard shows machine state live. Critical readings push an alert to the operator's phone so maintenance happens before the breakdown.",
    year: "2024",
    status: "Personal project",
    tags: ["IoT", "Predictive ML"],
    stack: ["PyTorch", "TensorFlow", "FastAPI", "WebSockets", "Next.js", "Docker"],
    highlights: [
      "Live machine health readings streamed from IoT sensors",
      "Predictive maintenance model that scores failure risk",
      "Dashboard for machine performance history and trends",
      "Mobile alerts for critical machine status changes",
    ],
    image: { src: "/lib/file/Machine-data-x3.png", width: 1545, height: 2000 },
    team: 1,
    repo: "https://github.com/mubarakx01",
  },
  {
    slug: "movie-recommendation",
    title: "Movie Recommendation System",
    summary:
      "Type a movie you liked and get similar ones, ranked by cosine similarity over genre, cast, crew and plot keywords.",
    overview:
      "Movie metadata from TMDb is cleaned and merged into one feature vector per title, built from genres, director, cast and plot keywords. Cosine similarity between those vectors ranks the closest titles. A Streamlit front end lets you search a movie and see the recommendations with posters.",
    year: "2023",
    status: "Open source",
    tags: ["Recommender", "Data Science"],
    stack: ["Python", "Pandas", "scikit-learn", "Streamlit", "TMDb API"],
    highlights: [
      "Content-based filtering with cosine similarity",
      "Metadata merged into one feature vector per movie",
      "Interactive Streamlit app for live testing",
      "Posters and details pulled from the TMDb API",
    ],
    image: { src: "/lib/file/MOvie-x1.jpg", width: 1200, height: 567 },
    team: 1,
    repo: "https://github.com/mubarakx01/Movie-Recommendation-System",
  },
  {
    slug: "airbnb-price-prediction",
    title: "Airbnb Price Prediction",
    summary:
      "Predicts the nightly price of Chennai Airbnb listings from listing details, location and description text.",
    overview:
      "The model combines listing attributes and amenities with location features, such as distance to landmarks computed with GeoPy, and text features from the listing description. Gradient boosted models (XGBoost and LightGBM) produce the price estimate, served through a Streamlit app.",
    year: "2023",
    status: "Personal project",
    tags: ["Regression", "NLP"],
    stack: ["Python", "Pandas", "XGBoost", "LightGBM", "GeoPy", "Streamlit"],
    highlights: [
      "Gradient boosted price models with XGBoost and LightGBM",
      "Location features from landmark proximity with GeoPy",
      "Text features and sentiment from listing descriptions",
      "Streamlit interface for instant price estimates",
    ],
    image: { src: "/lib/file/Airbnb.png", width: 3957, height: 1623 },
    team: 1,
  },
  {
    slug: "wikipedia-connection-finder",
    title: "Wikipedia Connection Finder",
    summary: "Finds the shortest chain of links between any two Wikipedia articles.",
    overview:
      "Wikipedia's link structure is treated as a graph, and a shortest path search walks it from one article to another. A Flask app takes the two titles and draws the chain with D3.js, while MongoDB caches visited pages so repeat searches come back fast.",
    year: "2022",
    status: "Personal project",
    tags: ["Graphs", "Web"],
    stack: ["Python", "NetworkX", "Flask", "MongoDB", "D3.js"],
    highlights: [
      "Shortest path search across Wikipedia's link graph",
      "Flask and D3.js interface that draws the path",
      "MongoDB cache for faster repeat lookups",
    ],
    image: { src: "/lib/file/Wikipedia.png", width: 1618, height: 990 },
    team: 1,
    repo: "https://github.com/mubarakx01",
  },
  {
    slug: "nyc-education-analytics",
    title: "NYC Education Analytics",
    summary: "Analysis and dashboards of NYC public school performance, built by a team of four.",
    overview:
      "The team cleaned and joined NYC public school datasets, looked for patterns in performance, and trained models that flag schools likely to need extra support. Findings were shared as Tableau dashboards and presented to education stakeholders.",
    year: "2022",
    status: "Team project",
    tags: ["Analytics", "Visualization"],
    stack: ["Python", "Pandas", "scikit-learn", "Tableau", "R"],
    highlights: [
      "Performance patterns across NYC public schools",
      "Models that flag schools needing more resources",
      "Interactive Tableau dashboards",
      "Findings presented to education stakeholders",
    ],
    image: { src: "/lib/file/NYC.jpeg", width: 339, height: 149 },
    team: 4,
    repo: "https://github.com/mubarakx01",
  },
];

export const featured = projects.filter((p) => p.featured);
export const shipped = projects.filter((p) => !p.featured);
export const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export const experience: Entry[] = [
  {
    name: "Kshitiksha Foundation",
    detail: "Web Designer Intern",
    place: "Remote",
    period: "Apr 2024",
    href: "/web-designer-internship-reference.pdf",
  },
  {
    name: "Shiash Info Solutions",
    detail: "Data Science Intern",
    place: "Chennai",
    period: "Nov 2023",
  },
];

export const education: Entry[] = [
  {
    name: "Anna University College of Engineering",
    detail: "B.E. Electronics and Communication",
    place: "Arani",
    period: "2020 to 2023",
  },
  {
    name: "Dr M G R Polytechnic College",
    detail: "Diploma, Electronics and Communication",
    place: "Arani",
    period: "2017 to 2019",
  },
  {
    name: "St Joseph's Boys' Higher Secondary School",
    detail: "Higher Secondary, Computer Science",
    place: "Chennai",
    period: "2017 to 2019",
  },
];

// The /me film. One chapter per scene; each scene is an animation in components/site/story-art.tsx, lines type in order.
export type Art = "kid" | "code" | "circuit" | "engineering" | "software" | "work" | "weave";
export type Chapter = { label: string; title: string; art: Art; lines: string[] };

export const story: Chapter[] = [
  {
    label: "Chapter 01",
    title: "Chennai, childhood",
    art: "kid",
    lines: ["I grew up in Chennai.", "Always the kid asking how things worked on the inside."],
  },
  {
    label: "Chapter 02",
    title: "The first program",
    art: "code",
    lines: ["At St Joseph's I picked computer science.", "My first lines of C++ showed me I could build something from nothing."],
  },
  {
    label: "Chapter 03",
    title: "Wires and solder",
    art: "circuit",
    lines: ["I wanted to know what runs under the code.", "So I did a diploma in electronics at Dr M G R Polytechnic, Arani."],
  },
  {
    label: "Chapter 04",
    title: "Engineering",
    art: "engineering",
    lines: ["A degree in electronics and communication.", "I wired sensors to code and built an IoT health monitor. The data got interesting."],
  },
  {
    label: "Chapter 05",
    title: "Everything, all at once",
    art: "software",
    lines: ["After college the branches multiplied.", "Python, models, APIs, React, Docker. I kept pulling on every thread."],
  },
  {
    label: "Chapter 06",
    title: "First real work",
    art: "work",
    lines: ["Data science intern at Shiash Info Solutions, Chennai.", "Then web design intern at Kshitiksha Foundation."],
  },
  {
    label: "Chapter 07",
    title: "Holding the threads",
    art: "weave",
    lines: ["Now I build models for vision, recommendations and prediction.", "And I tie them together into apps people can use."],
  },
];

export const certifications = {
  href: "https://www.linkedin.com/in/mubarak-a-xyz/details/certifications/",
  items: [
    { name: "Docker Foundations", issuer: "Docker, Inc" },
    { name: "Generative AI for Sales with Microsoft 365 Copilot", issuer: "Microsoft" },
    { name: "Node", issuer: "HackerRank" },
    { name: "CSS", issuer: "HackerRank" },
    { name: "Adobe Illustrator", issuer: "Adobe" },
    { name: "Negotiation", issuer: "American Negotiation Institute" },
    { name: "Social Media Marketing", issuer: "Hootsuite" },
    { name: "Digital Marketing", issuer: "Content Marketing Institute" },
  ],
};
