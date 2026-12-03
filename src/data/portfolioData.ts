import portraitSuit from "../assets/dopics.jpg";
import portraitFullSuit from "../assets/dsuit.jpg";
import portraitDatame from "../assets/datame.jpg";
import portraitIgboSeated from "../assets/sitigbo.jpg";
import portraitIgboStanding from "../assets/In Igbo Attire .jpg";
import portraitCasual from "../assets/Playful David .jpg";

import type {
  CertificationItem,
  CompactProject,
  DiscrepancyItem,
  EducationItem,
  ExperienceItem,
  ProjectCaseStudy,
  RecommendedProject,
  SkillGroup,
  TestimonialItem,
} from "../types/portfolio";

export const ASSETS = {
  portraitSuit,
  portraitFullSuit,
  portraitDatame,
  portraitIgboSeated,
  portraitIgboStanding,
  portraitCasual,
};

export const PROFILE = {
  fullName: "Okereke David Chidozie",
  shortName: "Okereke David",
  tagline: "Building meaningful digital experiences at the intersection of software, products, and intelligence.",
  subheadline:
    "Computer Science graduate (4.32/5.00), M.Tech IT researcher, Frontend & 3MTT Software Development Instructor, Founder of Datamesolution Technologies, and emerging AI Engineer.",
  location: "Ado-Ekiti, Ekiti State, Nigeria",
  availability: "Open to Frontend / Software Engineering Internships & AI Engineering Collaborations",
  email: "docziet@gmail.com",
  phone: "+234 906 618 9493",
  secondaryPhone: "+234 813 181 6086",
  links: {
    linkedin: "https://www.linkedin.com/in/davidokereke/",
    github: "https://github.com/Docziet",
    datamesolution: "https://datamesolution.com/",
    facebook: "https://www.facebook.com/D.okedav/",
    legacyPortfolio: "https://docziet.github.io/Personalsite",
  },
  careerTracks: [
    {
      label: "Immediate Focus",
      title: "Frontend & Product Engineering",
      description:
        "Translating user-centered UI/UX designs into accessible, responsive web interfaces using HTML5, CSS3, JavaScript, React, and Tailwind CSS, backed by real product ownership.",
    },
    {
      label: "Long-Term Direction",
      title: "AI Engineering & Intelligent Systems",
      description:
        "Building grounded AI applications with Python, open-model & Gemini LLM APIs, and multi-agent architectures—exemplified by Jambyte, SkillPath AI, and M.Tech precision agriculture research.",
    },
  ],
  faithQuotes: {
    work: {
      text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men.",
      reference: "Colossians 3:23 (KJV)",
    },
    teaching: {
      text: "...the same commit thou to faithful men, who shall be able to teach others also.",
      reference: "2 Timothy 2:2 (KJV)",
    },
    leadership: {
      text: "...whosoever will be great among you, shall be your minister.",
      reference: "Mark 10:43 (KJV)",
    },
  },
  verifiedMetrics: [
    {
      value: "15,000+",
      label: "Platform Users Served",
      context: "Datamesolution Technologies (2021–Present)",
    },
    {
      value: "700+",
      label: "Learners Trained",
      context: "Digital skills & UI/UX at Brainbench (2024–2025)",
    },
    {
      value: "100+",
      label: "Developers Mentored",
      context: "Frontend & 3MTT fellows at Kinplus (2026–Present)",
    },
    {
      value: "4.32 / 5.00",
      label: "B.Tech CGPA (2:1)",
      context: "FUTA Computer Science · 4× Dean's List",
    },
  ],
};

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: "jambyte",
    title: "Jambyte",
    subtitle: "Structured UTME Exam Preparation & Grounded AI Tutoring Platform",
    category: "AI & EdTech",
    status: "In Development",
    year: "2025 – Present",
    role: "Product Architect, UI/UX Designer & Full-Stack Developer",
    summary:
      "An EdTech preparation platform helping Nigerian UTME candidates master Mathematics, Physics, Chemistry, and English through authored syllabus lessons, daily CBT simulations, weak-topic analytics, and a grounded AI tutor.",
    mockupType: "jambyte",
    isConceptualMockup: true,
    technologies: [
      "React & TypeScript",
      "Tailwind CSS",
      "Gemini API",
      "Groq / OpenRouter Exploration",
      "CBT Timer & Scoring Engine",
      "Persistent Progress Storage",
    ],
    links: [],
    overview:
      "Jambyte is designed to bridge the gap between passive past-question PDFs and overly expensive private tutoring for JAMB UTME students. Rather than generating entire study curricula unpredictably on the fly, Jambyte pairs structured, syllabus-authored lessons with an AI tutor that clarifies concepts, explains missed questions, and adapts study recommendations to a student's actual test history.",
    problemStatement:
      "Millions of Nigerian secondary school graduates prepare for JAMB UTME using static past-question booklets or generic AI chatbots that hallucinate syllabus scope, lack Nigerian exam formatting, and fail to track topic-level weaknesses over time.",
    targetUsers:
      "JAMB UTME candidates preparing across STEM and core subjects (Mathematics, Physics, Chemistry, English), plus independent learners seeking disciplined daily practice.",
    motivation:
      "Drawing from my experience training 700+ students in digital literacy and working directly with Computer-Based Testing (CBT) infrastructure at Brainbench, I saw firsthand how exam anxiety and unstructured study routines limit bright students.",
    designApproach:
      "I designed Jambyte around three high-frequency student rituals: a calm 15-minute daily CBT drill, a syllabus-aligned study reader with an embedded scientific calculator, and a post-test diagnostic screen that highlights weak sub-topics before inviting the AI tutor to explain mistakes.",
    keyFeatures: {
      implemented: [
        "Structured syllabus navigation across Mathematics, Physics, Chemistry, and English",
        "Interactive CBT exam runner with subject tabs, countdown timer, and persistent test score tracking",
        "In-app scientific calculator and post-submission answer review workflow",
      ],
      developing: [
        "AI-powered contextual tutoring exploring Gemini, Groq, and OpenRouter fallback routing",
        "Automated weak-topic identification and personalized study plan sequencing",
        "AI-generated performance insight summaries from multi-session score trends",
      ],
      planned: [
        "Full historical past-question bank indexed by examination year and syllabus topic",
        "Offline-tolerant PWA study mode for low-connectivity environments",
      ],
    },
    challenges: [
      "Preventing LLM hallucination on strict JAMB syllabus definitions and mathematical derivations.",
      "Balancing free/accessible LLM API rate limits (Gemini, Groq, OpenRouter) while keeping response latency acceptable for students.",
      "Designing a distraction-free CBT interface that mirrors real exam conditions on both mobile phones and desktops.",
    ],
    tradeoffs: [
      "Chose authored/pre-generated syllabus lessons paired with an on-demand AI tutor instead of 100% live AI-generated lessons—trading infinite variety for curriculum accuracy, deterministic structure, and drastically lower API token cost.",
    ],
    lessonsLearned: [
      "In EdTech, reliability and syllabus alignment matter far more than flashy AI generation.",
      "Provider abstraction across Gemini, Groq, and OpenRouter protects student workflows from single-API quota bottlenecks.",
    ],
    futureImprovements: [
      "Complete backend database persistence for cross-device study streaks and teacher cohort dashboards.",
      "Publish a full interactive demo link and open technical architecture post-mortem.",
    ],
  },
  {
    id: "datamesolution",
    title: "Datamesolution Technologies",
    subtitle: "Multi-Service Digital Transactions, Utility Payments & Reseller Platform",
    category: "FinTech & Commerce",
    status: "Live Product",
    year: "2021 – Present",
    role: "Founder, CEO & Digital Product Lead",
    summary:
      "A live Nigerian digital subscription and utility payments platform delivering mobile data, airtime, cable TV, electricity billing, bulk SMS, exam checkers, and reseller tools across web, mobile, and admin systems.",
    mockupType: "datamesolution",
    isConceptualMockup: true,
    technologies: [
      "Web Platform",
      "Mobile Applications",
      "Virtual Account & Wallet Ledger",
      "Telecom & Utility APIs",
      "Payment Gateway Integration",
      "Reseller Referral Engine",
    ],
    links: [{ label: "Visit Live Platform", url: "https://datamesolution.com/" }],
    overview:
      "Founded in 2021 while studying Computer Science at FUTA, Datamesolution Technologies grew from solving campus data affordability into a full-service digital commerce platform serving over 15,000 users (per verified CV records) across Nigeria.",
    problemStatement:
      "Students, everyday consumers, and small telecom resellers needed a reliable, transparent, and cost-effective single interface for recurring digital utilities—without hidden bank charges or fragmented vendor apps.",
    targetUsers:
      "Nigerian university students, everyday mobile subscribers, and micro-entrepreneurs operating local airtime/data reseller storefronts.",
    motivation:
      "I wanted to build a sustainable technology business that solved an immediate daily pain point while teaching me end-to-end product management, customer support operations, and financial reconciliation.",
    designApproach:
      "Focused on transaction speed and trust: clear wallet balance visibility, instant virtual account funding, transparent receipt logs, and low-friction 3-step purchase flows that work reliably even on 3G mobile networks.",
    keyFeatures: {
      implemented: [
        "Mobile data bundles across major Nigerian telecom networks and instant airtime top-up",
        "Cable TV subscriptions, electricity meter payments, bulk SMS, and exam result pin checkers",
        "Recharge card printing, airtime-to-cash conversion, virtual account funding, and wallet history",
        "Reseller tiering, referral tracking, and administrative reconciliation dashboard",
      ],
      developing: [
        "Enhanced customer self-service diagnostics and automated webhook failure recovery",
      ],
      planned: [
        "Deeper merchant analytics and automated recurring bill scheduling",
      ],
    },
    challenges: [
      "Handling upstream telecom provider downtime and partial-fulfillment edge cases without losing customer trust.",
      "Maintaining accurate ledger reconciliation between payment gateways, virtual accounts, and user wallets during peak traffic.",
      "Coordinating external developers and technical vendors while owning business strategy and customer support.",
    ],
    tradeoffs: [
      "Prioritized transaction reliability, automated wallet refund safeguards, and clear status messaging over complex visual animations in the core checkout flow.",
    ],
    lessonsLearned: [
      "Real-world software lives or dies by operational edge cases—idempotency, clear error states, and responsive support.",
      "Understanding both business unit economics and UX friction makes me a significantly stronger product-minded engineer.",
    ],
    futureImprovements: [
      "Integrate intelligent transaction anomaly detection and automated WhatsApp support triage.",
    ],
  },
  {
    id: "datamesolution-finance",
    title: "Datamesolution Finance",
    subtitle: "Personal & Small Business Financial Ledger with AI Coaching",
    category: "FinTech & Commerce",
    status: "In Development",
    year: "2025 – Present",
    role: "Product Strategist, Designer & Developer",
    summary:
      "A financial management application under development to help Nigerian individuals and small businesses track cash flow, borrowed funds, credit, reminders, and receive AI-guided financial insights.",
    mockupType: "finance",
    isConceptualMockup: true,
    technologies: [
      "Google AI Studio / Gemini",
      "PostgreSQL",
      "Paystack Exploration",
      "WhatsApp Workflow",
      "React / TypeScript",
    ],
    links: [],
    overview:
      "Born directly from observing small vendors and Datamesolution resellers mix personal and business cash in a single bank account, Datamesolution Finance models real informal-sector financial habits—including loans, credit owed by customers, and repayment reminders.",
    problemStatement:
      "Most Western personal finance apps ignore critical realities for Nigerian micro-businesses: informal credit ('buy now, pay later'), borrowed capital tracking, and WhatsApp-first customer communication.",
    targetUsers:
      "Small retail shop owners, solo freelancers, student entrepreneurs, and digital service resellers.",
    motivation:
      "Having managed daily retail inventory at Davimart Provisions and transaction ledgers at Datamesolution, I saw how easily profitable small businesses fail due to untracked credit and mixed cash flow.",
    designApproach:
      "Designed a unified financial command center separating liquid cash, receivables (money owed to you), and payables (borrowed money), backed by conversational entry and an AI financial coach that translates raw entries into plain-English weekly advice.",
    keyFeatures: {
      implemented: [
        "Core product architecture, data schema design, and interactive dashboard UI prototypes",
        "Income, expense, loan, and customer credit categorization models",
      ],
      developing: [
        "PostgreSQL ledger persistence and Paystack payment-link verification workflows",
        "Gemini-powered AI financial coach for cash-flow pattern commentary and savings nudges",
      ],
      planned: [
        "Automated WhatsApp payment reminders and conversational expense logging",
        "Exportable monthly profit-and-loss summaries for micro-credit applications",
      ],
    },
    challenges: [
      "Designing rapid 5-second transaction entry so busy shopkeepers actually log daily sales.",
      "Ensuring AI financial coaching remains strictly grounded in computed ledger totals rather than guessing numbers.",
    ],
    tradeoffs: [
      "Separated deterministic arithmetic calculations (SQL/TypeScript) from LLM narrative generation so numbers are 100% auditable.",
    ],
    lessonsLearned: [
      "Financial UX succeeds when it mirrors the mental model of a physical ledger notebook while adding automated reminders.",
    ],
    futureImprovements: [
      "Pilot testing with 20 local Ado-Ekiti merchants to refine credit reminder tone and WhatsApp workflow.",
    ],
  },
  {
    id: "skillpath-ai",
    title: "SkillPath AI",
    subtitle: "Personalized AI Learning & Skill Mastery Platform for Web Beginners",
    category: "AI & EdTech",
    status: "In Development",
    year: "2026 – Present",
    role: "Creator, System Architect & Instructor",
    summary:
      "An adaptive learning platform starting with beginner web development—combining structured milestone roadmaps, FastAPI orchestration, PostgreSQL persistence, and open-model LLM APIs.",
    mockupType: "skillpath",
    isConceptualMockup: true,
    technologies: [
      "Next.js",
      "FastAPI (Python)",
      "PostgreSQL (Neon)",
      "Groq LLM API",
      "Gemini Fallback",
    ],
    links: [],
    overview:
      "SkillPath AI directly translates my classroom experience teaching HTML, CSS, JavaScript, and React to 100+ learners at Kinplus Technologies into a structured self-paced mastery system.",
    problemStatement:
      "Beginner developers drown in disconnected tutorials ('tutorial hell') without knowing which skill gap is blocking their next project or receiving immediate diagnostic feedback on small code exercises.",
    targetUsers:
      "Aspiring frontend and web development learners, bootcamp cohorts, and self-taught beginners in Nigeria and beyond.",
    motivation:
      "Teaching 3MTT fellows and interns showed me the exact recurring mental bottlenecks beginners hit with CSS layout, DOM state, and asynchronous JavaScript.",
    designApproach:
      "Built around progressive skill trees rather than endless video playlists: short conceptual checkpoints, practical mini-builds, and structured AI rubric feedback.",
    keyFeatures: {
      implemented: [
        "Curriculum taxonomy for beginner HTML, CSS, JavaScript, and responsive layout milestones",
        "Full-stack system architecture blueprint (Next.js + FastAPI + Neon PostgreSQL)",
      ],
      developing: [
        "FastAPI service orchestrating Groq open-model inference with Gemini API fallback",
        "Learner mastery state tracking and adaptive next-lesson recommendation",
      ],
      planned: [
        "Interactive browser code sandbox with automated test feedback",
        "Instructor cohort analytics dashboard for bootcamp facilitators",
      ],
    },
    challenges: [
      "Keeping LLM feedback pedagogical (guiding the learner with hints) instead of simply handing out copy-paste solutions.",
    ],
    tradeoffs: [
      "Selected FastAPI + Python for the backend to deepen Python engineering rigor and simplify future AI agent/evaluation pipelines.",
    ],
    lessonsLearned: [
      "Pedagogical prompt constraints require just as much engineering discipline as database schemas.",
    ],
    futureImprovements: [
      "Release open beta for beginner web cohorts at Kinplus Technologies.",
    ],
  },
  {
    id: "action-ai",
    title: "ActionAI",
    subtitle: "Conversation-to-Action Productivity Concept (Talent Nation Challenge)",
    category: "Productivity & AI",
    status: "Concept & Prototype",
    year: "2026",
    role: "Product Strategist & AI Workflow Designer",
    summary:
      "An AI productivity concept explored during the Talent Nation AI Rebuild Challenge that transforms unstructured team chats and meeting threads into structured tasks, deadlines, commitments, and follow-ups.",
    mockupType: "actionai",
    isConceptualMockup: true,
    technologies: [
      "Structured LLM Extraction",
      "Prompt Engineering",
      "JSON Schema Workflows",
      "UI/UX Prototyping",
    ],
    links: [],
    overview:
      "ActionAI addresses 'chat amnesia'—where critical project decisions, owner commitments, and unanswered questions get buried inside fast-moving WhatsApp, Slack, or Discord threads.",
    problemStatement:
      "Small teams coordinate work in chat, yet chat tools are terrible task managers; valuable commitments and open questions silently disappear within hours.",
    targetUsers:
      "Startup teams, student project groups, and product coordinators managing asynchronous chat threads.",
    motivation:
      "Explored as part of the Talent Nation AI Rebuild Challenge to practice structured information extraction and user-centered AI interaction design.",
    designApproach:
      "Instead of producing another generic wall-of-text summary, ActionAI parses conversations into five distinct, scannable buckets: Assigned Tasks, Explicit Deadlines, Commitments, Follow-ups, and Unanswered Questions.",
    keyFeatures: {
      implemented: [
        "Challenge concept architecture, extraction schema design, and interactive UI workflow mockup",
      ],
      developing: [
        "Prompt evaluation tests on multi-speaker Nigerian team chat transcripts",
      ],
      planned: [
        "One-click export to task boards or calendar reminders",
      ],
    },
    challenges: [
      "Distinguishing casual suggestions from real commitments in informal conversational language.",
    ],
    tradeoffs: [
      "Explicitly surfaced 'Unanswered Questions' as a first-class output card rather than hiding ambiguity.",
    ],
    lessonsLearned: [
      "Users trust AI productivity tools more when outputs are structured, concise, and visibly trace back to who promised what.",
    ],
    futureImprovements: [
      "Build a live paste-and-extract web demo powered by structured JSON output schemas.",
    ],
  },
  {
    id: "bizmio",
    title: "BizMIO",
    subtitle: "Small Business Operations & Daily Workflow Management Concept",
    category: "Productivity & AI",
    status: "Concept & Prototype",
    year: "2025",
    role: "Product Designer & Strategist",
    summary:
      "A product design and strategy case study focused on helping local small businesses organize inventory, daily operations, staff handoffs, and customer records in one calm workspace.",
    mockupType: "bizmio",
    isConceptualMockup: true,
    technologies: [
      "Figma",
      "User Research",
      "Wireframing & Prototyping",
      "Design Systems",
      "Product Strategy",
    ],
    links: [],
    overview:
      "BizMIO explores how complex ERP software can be distilled into an approachable daily operations workspace for small retail and service businesses.",
    problemStatement:
      "Existing enterprise ERP tools are too expensive, desktop-heavy, and jargon-filled for local retail and service operators, forcing them back to fragmented paper notebooks.",
    targetUsers:
      "Retail store managers, service operators, and growing small businesses transitioning from paper records.",
    motivation:
      "Inspired by my years managing store operations and inventory at Davimart Provisions alongside product design training at Axia Africa.",
    designApproach:
      "Applied human-centered design thinking: simplified terminology, high-contrast mobile-ready layouts, and low-click daily closing checklists.",
    keyFeatures: {
      implemented: [
        "User journey mapping, low-fidelity wireframes, and high-fidelity Figma UI system",
      ],
      developing: [
        "Interactive frontend component prototypes",
      ],
      planned: [
        "Unification of core operational insights with Datamesolution Finance ledger concepts",
      ],
    },
    challenges: [
      "Designing multi-role operational visibility without overwhelming a first-time non-technical business owner.",
    ],
    tradeoffs: [
      "Excluded complex double-entry accounting jargon in favor of intuitive 'Stock In / Sales Out / Cash Balance' workflows.",
    ],
    lessonsLearned: [
      "Domain empathy from actually running a physical store creates design clarity no abstract assumption can match.",
    ],
    futureImprovements: [
      "Translate core Figma flows into a responsive React + TypeScript frontend prototype.",
    ],
  },
];

export const COMPACT_PROJECTS: CompactProject[] = [
  {
    id: "mtech-thesis",
    title: "Agentic AI Framework for Precision Crop Management",
    category: "M.Tech Thesis Research · FUTA",
    status: "Academic Research",
    description:
      "Working title: 'Agentic AI framework for precision crop management and resource optimization in Southwestern Nigeria.' Designing a multi-agent system integrating public soil/weather data and FAO-56 evapotranspiration methods.",
    stackNote: "Python · Multi-Agent Systems · FAO-56 Agronomic Modeling · Public Soil & Weather Data",
  },
  {
    id: "ajo-thrift",
    title: "Ajo & Association Thrift App",
    category: "Community FinTech · AI Integration",
    status: "In Development",
    description:
      "Digital product in development to modernize traditional Ajo rotating savings groups and association contributions with transparent member tracking and AI-assisted insights.",
    stackNote: "Product Architecture & AI Workflow Exploration",
  },
  {
    id: "ai-vendor-assistant",
    title: "AI Assistant for Vendors",
    category: "SMB Commerce · Conversational AI",
    status: "In Development",
    description:
      "An intelligent chat assistant designed to help busy online and WhatsApp vendors draft accurate product replies, handle routine inquiries, and respond to customers faster.",
    stackNote: "LLM Response Workflows · Vendor Catalog Grounding",
  },
  {
    id: "self-healing",
    title: "Self-Healing",
    category: "AI / Systems Exploration",
    status: "In Development",
    description:
      "Early-stage software exploration currently in development; technical scope and architecture summary pending final documentation.",
    stackNote: "In Progress · Scope Documentation Pending",
  },
  {
    id: "davimart",
    title: "Davimart Provisions",
    category: "Retail Operations & Community Access · Ekiti State",
    status: "Live Product",
    description:
      "Established and operated a community retail venture supplying everyday provisions at accessible prices in Ekiti State, building foundational expertise in inventory, pricing, and customer trust.",
    stackNote: "Retail Operations · Inventory · Customer Experience",
    url: "https://g.co/kgs/bE9Bzdv",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kinplus",
    organization: "Kinplus Technologies",
    role: "Frontend Development Instructor | 3MTT Software Dev. Instructor (NJFP)",
    period: "April 2026 – Present",
    location: "Ado-Ekiti, Nigeria · On-Site",
    track: "Teaching & Mentorship",
    summary:
      "Teaching, mentoring, and reviewing practical software development projects for aspiring developers, interns, and 3MTT fellows.",
    highlights: [
      "Trained 100+ aspiring developers, interns, and 3MTT fellows in HTML5, CSS3, JavaScript, responsive web design, and frontend workflows.",
      "Promoted user-centered UI/UX design thinking through hands-on coding sessions, live code reviews, and project guidance.",
      "Facilitated collaborative engineering habits and technical problem-solving across cohort teams.",
    ],
  },
  {
    id: "datamesolution-exp",
    organization: "Datamesolution Technologies",
    role: "Founder, CEO & Digital Product Lead",
    period: "August 2021 – Present",
    location: "Nigeria · Remote / Founder-Led",
    track: "Professional",
    summary:
      "Leading business strategy, digital product design, and platform operations for a Nigerian digital subscription and utility services platform.",
    highlights: [
      "Built and scaled a multi-service digital platform serving 15,000+ users across mobile data, airtime, cable TV, electricity, bulk SMS, and exam result services.",
      "Owned product UX decisions, feature roadmaps, virtual account wallet flows, and reseller/referral program improvements.",
      "Coordinated external developers and API service providers while translating operational bottlenecks into clean product requirements.",
    ],
  },
  {
    id: "brainbench",
    organization: "Brainbench Technology / Brainbench Academy",
    role: "Digital Literacy Instructor | CBT Technician | Project Support (NYSC)",
    period: "Aug 2024 – Dec 2025",
    location: "Ado-Ekiti, Nigeria · On-Site",
    track: "Teaching & Mentorship",
    summary:
      "Combined large-scale digital skills training, UI/UX workshops, and computer-based testing (CBT) systems engineering during NYSC service.",
    highlights: [
      "Delivered practical training in digital literacy, web basics, and UI/UX design to over 700 participants under a World Bank-supported initiative.",
      "Configured, secured, and troubleshot hardware, local networks, and CBT software systems for seamless examination operations.",
      "Supported curriculum structuring, learning content coordination, and participant engagement improvements.",
    ],
  },
  {
    id: "talent-nation",
    organization: "Talent Nation / Learn2Earn",
    role: "AI Engineering Fellow",
    period: "2026 (Cohort Dates Pending Confirmation)",
    location: "Remote",
    track: "Professional",
    summary:
      "Advancing applied AI engineering capabilities through hands-on product sprints, structured LLM workflows, and challenge builds.",
    highlights: [
      "Explored and prototyped ActionAI during the Talent Nation AI Rebuild Challenge—converting raw conversations into structured tasks and deadlines.",
      "Practicing end-to-end AI application design, prompt engineering, and API integration.",
    ],
  },
  {
    id: "rightmind",
    organization: "RightMInd Africa",
    role: "Lead Graphics Designer (Volunteer)",
    period: "June 2025 – Dec 2025",
    location: "Remote · Volunteer",
    track: "Leadership & Volunteering",
    summary:
      "Led visual rebranding and design communications for youth seminars and community impact programs.",
    highlights: [
      "Directed brand visual refresh including logo direction, typography hierarchy, and reusable design templates.",
      "Designed seminar and outreach visuals contributing to 200% growth in community engagement and awareness (per CV records).",
    ],
  },
  {
    id: "christ-school",
    organization: "Christ School, Ado-Ekiti",
    role: "ICT Instructor (Volunteer)",
    period: "Oct 2024 – Dec 2024",
    location: "Ado-Ekiti, Nigeria · Volunteer",
    track: "Teaching & Mentorship",
    summary:
      "Taught secondary students foundational ICT and digital literacy through practical, project-based classroom exercises.",
    highlights: [
      "Introduced students to digital productivity tools, safe computing, and structured problem-solving.",
    ],
  },
  {
    id: "toltem",
    organization: "TOLTEM LIMITED",
    role: "Software Development Intern (Industrial Training)",
    period: "Sept 2022 – Feb 2023",
    location: "Ado-Ekiti / Akure · Hybrid",
    track: "Professional",
    summary:
      "Undergraduate SIWES industrial training focused on foundational web engineering and digital marketing execution.",
    highlights: [
      "Built foundational skills in website development with HTML, CSS, and JavaScript.",
      "Gained hands-on experience supporting digital marketing campaigns and web asset updates.",
    ],
  },
  {
    id: "davimart-exp",
    organization: "Davimart Provisions",
    role: "Store Manager & Operations Support",
    period: "2015 – 2025",
    location: "Ekiti State, Nigeria",
    track: "Professional",
    summary:
      "Managed retail operations, inventory control, pricing, and community customer service for an everyday provisions business.",
    highlights: [
      "Oversaw daily stock reconciliation, supplier coordination, and customer-first retail operations in Ekiti State.",
    ],
  },
  {
    id: "wccrm-leadership",
    organization: "WCCRM FUTA & Ekiti · NYSC OBS Media · Church Media Team",
    role: "Academic Coordinator · Treasurer · Secretary · IT & Media Volunteer",
    period: "2018 – Present",
    location: "Akure & Ado-Ekiti, Nigeria",
    track: "Leadership & Volunteering",
    summary:
      "Sustained community, academic, and technical stewardship across university fellowships, NYSC media studio, and church ICT operations.",
    highlights: [
      "Academic Coordinator, WCCRM Ekiti (Present); Treasurer, WCCRM FUTA (2023–2024); Secretary, WCCRM FUTA (2019–2022).",
      "NYSC OBS Media Studio IT & Multimedia Support Volunteer (Ekiti State, 2024)—supported live streams and studio IT troubleshooting.",
      "Church ICT & Media Team Volunteer (2018–Present)—sound systems, live broadcasting, website updates, and training junior volunteers.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "software-dev",
    category: "Software & Frontend Development",
    subtitle: "Core immediate career track — translating designs into clean, responsive interfaces",
    skills: [
      {
        name: "HTML5, CSS3 & Responsive Design",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Taught to 100+ Kinplus learners & applied across web projects",
      },
      {
        name: "JavaScript (ES6+) & TypeScript",
        evidenceLevel: "Working Knowledge",
        evidenceNote: "Applied in frontend interfaces, CBT runners & portfolio systems",
      },
      {
        name: "React & Tailwind CSS",
        evidenceLevel: "Working Knowledge",
        evidenceNote: "Component architecture, state management & design-system styling",
      },
      {
        name: "Python Programming",
        evidenceLevel: "Working Knowledge",
        evidenceNote: "Cisco & Coursera certified; used for FastAPI & M.Tech AI research",
      },
      {
        name: "Git, GitHub & VS Code",
        evidenceLevel: "Working Knowledge",
        evidenceNote: "Version control workflows and repository collaboration",
      },
    ],
  },
  {
    id: "product-design",
    category: "UI/UX & Digital Product Design",
    subtitle: "Human-centered systems thinking from research to interactive prototypes",
    skills: [
      {
        name: "UI/UX Design & Wireframing",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Axia Africa certified; applied across Datamesolution & BizMIO",
      },
      {
        name: "Figma & Interactive Prototyping",
        evidenceLevel: "Production & Applied",
        evidenceNote: "High-fidelity interfaces, component libraries & visual systems",
      },
      {
        name: "User Research & Design Thinking",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Customer discovery, usability evaluation & flow simplification",
      },
      {
        name: "Visual Branding (Canva, Photoshop)",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Led rebrand at RightMInd Africa (+200% engagement growth)",
      },
    ],
  },
  {
    id: "ai-tech",
    category: "AI & Emerging Systems",
    subtitle: "Long-term engineering specialization — grounded, useful intelligence",
    skills: [
      {
        name: "Google AI Studio & Gemini API",
        evidenceLevel: "Working Knowledge",
        evidenceNote: "Exploring grounded tutoring & financial coaching workflows",
      },
      {
        name: "Prompt Engineering & Structured Outputs",
        evidenceLevel: "Working Knowledge",
        evidenceNote: "Applied in ActionAI extraction & SkillPath pedagogical constraints",
      },
      {
        name: "Multi-Agent & ML Foundations",
        evidenceLevel: "Active Study & Research",
        evidenceNote: "ALX/AWS & Udacity certified; M.Tech precision agriculture thesis",
      },
      {
        name: "LLM API Exploration (Groq, OpenRouter)",
        evidenceLevel: "Active Study & Research",
        evidenceNote: "Evaluating latency, fallback routing & open-model tradeoffs",
      },
    ],
  },
  {
    id: "product-business",
    category: "Product Strategy & Business Operations",
    subtitle: "Connecting user problems, operations, and sustainable unit economics",
    skills: [
      {
        name: "Digital Product Management & Strategy",
        evidenceLevel: "Production & Applied",
        evidenceNote: "4+ years leading Datamesolution Technologies (15,000+ users)",
      },
      {
        name: "Requirements Gathering & Developer Coordination",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Translating operational bottlenecks into shipped platform updates",
      },
      {
        name: "Data Reporting (Microsoft Excel & Google Workspace)",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Transaction analysis, cohort tracking & operational reporting",
      },
      {
        name: "CBT Systems & Network Troubleshooting",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Maintained exam networks & hardware at Brainbench (2024–2025)",
      },
    ],
  },
  {
    id: "leadership-edu",
    category: "Teaching, Leadership & Communication",
    subtitle: "Empowering learners and stewarding teams with clarity and integrity",
    skills: [
      {
        name: "Technical Instruction & Curriculum Delivery",
        evidenceLevel: "Production & Applied",
        evidenceNote: "700+ Brainbench learners · 100+ Kinplus & 3MTT developers",
      },
      {
        name: "Mentoring & Code/Design Review",
        evidenceLevel: "Production & Applied",
        evidenceNote: "Guiding beginners from zero markup to functional projects",
      },
      {
        name: "Team & Community Stewardship",
        evidenceLevel: "Production & Applied",
        evidenceNote: "WCCRM Secretary, Treasurer & Academic Coordinator roles",
      },
      {
        name: "Languages",
        evidenceLevel: "Production & Applied",
        evidenceNote: "English (Fluent) · Igbo (Native) · Yoruba (Intermediate) · French (Beginner)",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "mtech-futa",
    degree: "Master of Technology (M.Tech), Information Technology",
    institution: "Federal University of Technology, Akure (FUTA), Nigeria",
    period: "2025/2026 Academic Session – Present",
    status: "Coursework Completed · Research / Thesis Stage",
    details: [
      "Focus Areas: Artificial Intelligence, Data Systems, Internet of Things (IoT), Software Systems, Digital Innovation.",
      "Thesis (Working Title, In Progress): Agentic AI framework for precision crop management and resource optimization in Southwestern Nigeria — multi-agent system using public soil/weather data and FAO-56 methods.",
    ],
  },
  {
    id: "btech-futa",
    degree: "Bachelor of Technology (B.Tech), Computer Science",
    institution: "Federal University of Technology, Akure (FUTA), Nigeria",
    period: "2019 – 2024",
    status: "Graduated · Second Class Upper Honours (2:1) · CGPA: 4.32 / 5.00",
    details: [
      "MTN Foundation ICT Scholarship Recipient (2020–2024) for academic excellence and leadership.",
      "Federal Government Scholarship Board Award (2022–2023).",
      "Dean's List Recognition on four (4) occasions.",
      "Relevant Coursework: Artificial Intelligence, Human-Computer Interaction, Networking Fundamentals, Cybersecurity.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "axia-ux",
    title: "Product Design & UX",
    issuer: "Axia Africa",
    year: "2025",
    status: "Completed",
    domain: "Design & Product",
  },
  {
    id: "udacity-ml",
    title: "Machine Learning / Introduction to Generative AI",
    issuer: "Udacity",
    year: "2025",
    status: "Completed",
    domain: "AI & Data",
  },
  {
    id: "alx-aws-ml",
    title: "AI & Machine Learning Foundations",
    issuer: "ALX / AWS",
    year: "2025",
    status: "Completed",
    domain: "AI & Data",
  },
  {
    id: "alx-aice",
    title: "AI Career Essentials, Virtual Assistant & Professional Foundations",
    issuer: "ALX Africa",
    year: "2024 – 2025",
    status: "Completed",
    domain: "AI & Data",
  },
  {
    id: "coursera-google",
    title: "UX Design Foundations, Cybersecurity, Python & Digital Marketing Courses",
    issuer: "Coursera & Google",
    year: "2023 – 2024",
    status: "Completed",
    domain: "Design & Product",
  },
  {
    id: "cisco-suite",
    title: "Python Essentials, JavaScript Essentials, Cybersecurity & IoT",
    issuer: "Cisco Networking Academy",
    year: "2023",
    status: "Completed",
    domain: "Software & Web",
  },
  {
    id: "mtn-meta",
    title: "Meta × MTN ICT Business Skills Program",
    issuer: "MTN & Meta",
    year: "2023",
    status: "Completed",
    domain: "Design & Product",
  },
  {
    id: "brainbench-cert",
    title: "UI/UX Design & Web Development Fundamentals",
    issuer: "Brainbench Academy",
    year: "2024",
    status: "Completed",
    domain: "Software & Web",
  },
  {
    id: "google-ux-cert",
    title: "Google UX Design Professional Certificate",
    issuer: "Google / Coursera",
    year: "Ongoing",
    status: "In Progress",
    domain: "Design & Product",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "MTN Foundation ICT Scholar",
    period: "2020 – 2024",
    detail: "Competitive national merit scholarship awarded for top academic standing in Computer Science.",
  },
  {
    title: "Federal Government Scholarship Award",
    period: "2022 – 2023",
    detail: "Federal Scholarship Board award recognizing outstanding undergraduate academic performance.",
  },
  {
    title: "4× Dean's List Recognition",
    period: "FUTA Undergraduate",
    detail: "Sustained academic distinction across four semesters toward a 4.32/5.00 CGPA.",
  },
  {
    title: "Nigeria Tech Expo Top 10 / Finalist",
    period: "2021 / 2023 (Verify Year)",
    detail: "Recognized among top national student/emerging technology project teams.",
  },
  {
    title: "Unity Bank Corpreneurship Challenge Participant",
    period: "NYSC 2024",
    detail: "Selected participant pitching structured digital-commerce entrepreneurship.",
  },
  {
    title: "World Bank-Supported Digital Training Contributor",
    period: "2024 – 2025",
    detail: "Trained 700+ participants in practical digital literacy and UI/UX foundations at Brainbench.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Olosunde Vincent",
    role: "Design Collaborator & Partner",
    organization: "Creative Partner",
    avatar: "/avatars/timi.jpg",
    quote:
      "David's structured content and clarity made my design workflow noticeably smoother, boosting both productivity and consistency across deliverables.",
    context: "Verified testimonial carried from previous portfolio",
  },
  {
    name: "Micheal",
    role: "Digital Literacy Trainee",
    organization: "Training Cohort",
    avatar: "/avatars/micheal.jpg",
    quote:
      "David's patient, hands-on teaching style broke down digital tools in a way that left me genuinely confident applying them on my own.",
    context: "Verified learner feedback carried from previous portfolio",
  },
  {
    name: "Marvellous A.",
    role: "Campus Stakeholder",
    organization: "Institutional User",
    avatar: "/avatars/marvellous.jpeg",
    quote:
      "Datamesolution gave students reliable access to affordable data and utility services when standard channels were costly and fragmented.",
    context: "Note: Previous quote cited 'over 1000 users'; kept qualitatively without unverified count",
  },
];

export const DISCREPANCIES_AUDIT: DiscrepancyItem[] = [
  {
    topic: "Undergraduate Degree Title (B.Tech vs B.Sc.)",
    sourcesFound: "AI CV, MTN CV & Master Prompt list B.Tech; IT CV lists B.Sc.",
    currentDisplay: "Displayed as B.Tech, Computer Science (FUTA standard)",
    actionNeeded: "Confirm B.Tech across your IT CV so all resumes match your FUTA transcript.",
  },
  {
    topic: "Datamesolution User Count (15,000+ vs 2,000+ vs 12,000+)",
    sourcesFound:
      "AI CV, MTN CV & Master Prompt cite 15,000+ users; Technical CV summary says 2,000+ while experience says 15,000+; Old Site said 12,000+ & 50K monthly txns.",
    currentDisplay: "Displayed as 15,000+ users (latest CVs); 50K monthly txns omitted per Part 3.",
    actionNeeded: "Verify exact registered user count & active transaction period from your admin database.",
  },
  {
    topic: "Nigeria Tech Expo Year (2021 vs 2023)",
    sourcesFound: "AI, Technical & MTN CVs list 'Tech EXPO 2021 – Top 10 Team'; IT CV lists 'Nigeria Tech Expo Finalist (2023)'.",
    currentDisplay: "Noted as '2021 / 2023 (Verify Year)'",
    actionNeeded: "Confirm whether you participated once or twice and exact certificate year.",
  },
  {
    topic: "Federal Scholarship Dates (2022–2023 vs 2020–2024)",
    sourcesFound: "Uploaded CVs list 2022–2023; Master Prompt lists 2020–2024.",
    currentDisplay: "Displayed as 2022–2023 per uploaded CV PDFs.",
    actionNeeded: "Confirm exact award disbursement years.",
  },
  {
    topic: "City Location (Ado-Ekiti vs Lagos)",
    sourcesFound: "AI, Technical & MTN CVs list Ado-Ekiti, Ekiti State; IT CV lists Lagos, Nigeria.",
    currentDisplay: "Displayed as Ado-Ekiti, Ekiti State, Nigeria.",
    actionNeeded: "Update to preferred target job market city or 'Open to Relocation (Lagos / Remote)'.",
  },
  {
    topic: "Pending Details & Unverified Items",
    sourcesFound:
      "Talent Nation fellowship exact dates; Self-Healing description; Google Cloud / KCNA / LFS158 progress; M.Tech thesis supervisor & exact enrollment years.",
    currentDisplay: "Marked honestly as in-progress or pending rather than fabricated.",
    actionNeeded: "Supply exact dates/links in src/data/portfolioData.ts when ready.",
  },
];

export const RECOMMENDED_ROADMAP: RecommendedProject[] = [
  {
    title: "1. Jambyte Live Interactive Demo + Technical Post-Mortem",
    priority: "Immediate Priority",
    whyItMatters:
      "Right now Jambyte is your flagship EdTech+AI story, but recruiters need a clickable live URL and a public GitHub repo showing clean React/TypeScript CBT state and grounded AI tutor API calls.",
    skillsDemonstrated: ["React + TypeScript", "REST API Integration", "Accessible CBT UI", "Prompt Grounding"],
    careerTarget: "Frontend Engineering",
  },
  {
    title: "2. Python + FastAPI Document / Syllabus RAG Assistant",
    priority: "Immediate Priority",
    whyItMatters:
      "Pairs directly with your SkillPath AI and Jambyte stack. Demonstrates real Python backend engineering, vector/hybrid retrieval over Nigerian curriculum PDFs, and citation-backed answers.",
    skillsDemonstrated: ["Python & FastAPI", "RAG Architecture", "PostgreSQL / pgvector", "Evaluation Discipline"],
    careerTarget: "AI Engineering",
  },
  {
    title: "3. Datamesolution Analytics & Reconciliation Dashboard (Sanitized Demo)",
    priority: "Next Milestone",
    whyItMatters:
      "Proves frontend data visualization mastery (charts, filterable tables, tabular numbers, loading/empty states) grounded in your real-world digital commerce domain.",
    skillsDemonstrated: ["Data Visualization", "Complex State Filtering", "Tabular Typography", "Product Thinking"],
    careerTarget: "Frontend Engineering",
  },
  {
    title: "4. FAO-56 Precision Crop Multi-Agent Notebook & API",
    priority: "Capstone",
    whyItMatters:
      "Turns your M.Tech research into an inspectable GitHub repository with reproducible Python simulations, open soil/weather API ingestion, and clear architectural diagrams.",
    skillsDemonstrated: ["Agentic Workflows", "Scientific Python", "Domain Modeling", "Technical Writing"],
    careerTarget: "AI Engineering",
  },
];
