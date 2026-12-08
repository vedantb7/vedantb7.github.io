/**
 * Single source of truth for every project.
 * To add a project: append one object. Home shows the slugs in FEATURED_ORDER (mark them `featured: true`);
 * /projects lists all of them; /projects/<slug> is generated for each.
 */
export type Project = {
  slug: string;
  /** Old ?id= value from project-detail.html, kept so old links redirect. */
  legacyId: number;
  title: string;
  category: string;
  year: string;
  featured?: boolean;
  tags: string[];
  thumbnail: string;
  /** Alt text when the image is not a screenshot (defaults to "Screenshot of <title>"). */
  thumbnailAlt?: string;
  summary: string;
  overview: string[];
  features: string[];
  results?: string[];
  links: { repo?: string; live?: string; /** further sources, e.g. an earlier version */ more?: { label: string; url: string }[] };
};

export const PROJECTS: Project[] = [
  {
    slug: "intelligent-network-assistant",
    legacyId: 11, // new project: no legacy page, id kept unique
    title: "Intelligent Network Assistant",
    category: "Networking & AI",
    year: "2026",
    featured: true,
    tags: ["Python", "MCP", "LLM", "nftables", "Raspberry Pi"],
    thumbnail: "/img/proj-11.webp",
    thumbnailAlt: "Intelligent Network Assistant cover: a plain-language request passes a policy shield to a router that limits one device and blocks another",
    summary: "Configure a network by asking in plain language: an LLM picks the action, a policy guard decides if it is allowed.",
    overview: [
      "A natural-language configuration assistant for a Linux router, built as a team of four for CS 331 (Computer Networks) at IIT Gandhinagar.",
      "An operator types a request such as limiting a device's bandwidth or blocking a client. An LLM turns it into a call to an MCP tool; the MCP server checks the call against a schema and a set of safety rules before anything touches the network, and logs every decision.",
      "Version 1 ran on a simulated network in Docker containers. Version 2 moved to real hardware: a Raspberry Pi 5 acting as the Wi-Fi router, with a rule-based parser that keeps it working without the LLM.",
    ],
    features: [
      "Natural-language requests turned into MCP tool calls by an LLM (OpenRouter)",
      "Rule-based intent parser as an offline fallback",
      "Policy engine with declarative safety rules: protected devices and bounded rates",
      "Firewalling and client blocking with nftables",
      "DHCP reservations tied to MAC-IP sets to stop spoofing",
      "Audit log of every request and decision",
      "Version 1: Docker network simulation; version 2: Raspberry Pi 5 Wi-Fi router",
    ],
    links: {
      repo: "https://github.com/vedantb7/CS331-T009-IntelligentNetworkAssistant",
      more: [{ label: "Version 1 source", url: "https://github.com/vedantb7/inaV1" }],
    },
  },
  {
    slug: "attack-generalization-study",
    legacyId: 10, // new project: no legacy page, id kept unique
    title: "Unseen Attack Generalization",
    category: "Machine Learning & Security",
    year: "2026",
    featured: true,
    tags: ["Python", "scikit-learn", "XGBoost", "NSL-KDD", "React"],
    thumbnail: "/img/proj-10.webp",
    summary: "Do simple models catch never-seen network attacks better than ensembles? A controlled study on NSL-KDD.",
    overview: [
      "A machine learning study for ES 335 at IIT Gandhinagar, written with Dhruv Meshram. It asks whether simpler intrusion detectors (logistic regression, a single decision tree) generalise to unseen attack types better than high-capacity ensembles (random forest, XGBoost).",
      "The study uses a leakage-free pipeline, five random seeds and 17 attack types that appear only in the test set. The results are published as an interactive research website.",
    ],
    features: [
      "Leakage-free preprocessing: 41 features expanded to 122 input columns",
      "Five model families compared under one protocol across five seeds",
      "Threshold-free (ROC-AUC) and fixed false-positive-rate evaluation",
      "Statistical tests with Holm-Bonferroni correction",
      "Compute and model-size comparison for deployment",
      "Interactive React and TypeScript website with an unseen-attack explorer",
    ],
    results: [
      "Ensembles rank unseen attacks best: ROC-AUC 0.943 (XGBoost) and 0.941 (random forest) against 0.883 (logistic regression) and 0.746 (decision tree), in every seed",
      "The reported \"collapse\" of random forest on new attacks comes from judging every model at the default 0.5 threshold",
      "Within one model family, stronger regularisation helps: logistic regression's unseen-attack AUC rises from 0.710 to 0.881",
      "Simple models score a flow in about 3.4 ms and fit in 4-5 KB; random forest takes 46 ms and 2.9 MB",
    ],
    links: {
      live: "https://vedantb7.github.io/attack-generalization-study/",
      repo: "https://github.com/vedantb7/attack-generalization-study",
    },
  },
  {
    slug: "modified-wallz",
    legacyId: 9, // new project: no legacy page, id kept unique
    title: "Modified Wallz",
    category: "Artificial Intelligence",
    year: "2026",
    tags: ["Python", "PyTorch", "Reinforcement Learning", "Flask", "React"],
    thumbnail: "/img/proj-9.webp",
    summary: "Quoridor with three new rules, and four AI agents that play it, from a greedy baseline to a deep Q-network.",
    overview: [
      "A multi-agent AI project for CS 329 (Foundations of AI) at IIT Gandhinagar. It changes the board game Quoridor with three rules (reusable walls, a one-time hop and temporary cell blocks) and studies how different decision-makers handle the race.",
      "A single game engine drives every agent and the web app. You can play the agents, watch them play each other, and check each published result against the file it came from.",
    ],
    features: [
      "Game engine verified by 461 tests and a fuzzing pass with no invariant failures",
      "Greedy agent with shortest-path lookahead",
      "Minimax with alpha-beta pruning and iterative deepening",
      "Exact retrograde solver for small boards, up to 462,606 states",
      "Double deep Q-network with legal-action masking and self-play",
      "Flask API and React web app to play, watch and inspect results",
    ],
    results: [
      "A 640-game factorial ablation shows the one-time hop is the only rule change with a significant effect",
      "The deep Q-network agrees with the exact solver's game value on 96% of 3x3 positions",
    ],
    links: { repo: "https://github.com/vedantb7/FAI_project" },
  },
  {
    slug: "phishingshield",
    legacyId: 5,
    title: "PhishingShield",
    category: "Cybersecurity & AI",
    year: "2026",
    tags: ["PyTorch", "DistilBERT", "NLP", "Machine Learning"],
    thumbnail: "/img/proj-5.webp",
    summary: "Context-aware phishing detection that reads both the message and its URLs.",
    overview: [
      "An AI-powered cybersecurity project that combines NLP and URL analysis to identify phishing attempts.",
      "It captures the intent, manipulation patterns and impersonation signals common in phishing campaigns.",
    ],
    features: [
      "DistilBERT-based message analysis",
      "URL feature extraction and modelling",
      "Multi-task classification pipeline",
      "Ensemble scoring for more reliable verdicts",
      "Risk scores with interpretable outputs",
    ],
    results: [
      "About 75% accuracy",
      "F1 score of about 0.76",
      "Better detection than either single-modality approach",
    ],
    links: { repo: "https://github.com/Naveen-Pal/Phishing-detector" },
  },
  {
    slug: "zerovpn",
    legacyId: 8,
    title: "ZeroVPN",
    category: "Systems Programming",
    year: "2026",
    featured: true,
    tags: ["C++", "Linux", "Networking", "Cybersecurity"],
    thumbnail: "/img/proj-8.webp",
    summary: "A VPN built from scratch: encrypted tunnelling, Linux TUN interfaces and packet forwarding.",
    overview: [
      "A secure tunnelling system written in C++ on Linux that carries encrypted traffic through virtual TUN interfaces.",
      "It grew from an application-layer encrypted tunnel into a system-level VPN with secure internet access, multiple clients and flexible routing.",
    ],
    features: [
      "End-to-end encryption with libsodium",
      "Linux TUN interface integration",
      "Raw IP packet forwarding",
      "Dynamic VPN IP allocation",
      "Split tunnelling and full tunnelling",
      "Multi-client architecture",
      "Internet and DNS routing through the VPN",
      "Traffic monitoring and connection statistics",
      "Interactive CLI management",
      "Automated setup and clean-up scripts",
    ],
    results: [
      "A complete VPN stack implemented from scratch in C++",
      "Integrates Linux networking primitives, including TUN devices and NAT",
      "Secure multi-client communication with encrypted packet forwarding",
      "Modular client-server design built for extension and performance",
    ],
    links: { repo: "https://github.com/vedantb7/ZeroVPN" },
  },
  {
    slug: "freshwash",
    legacyId: 7,
    title: "FreshWash",
    category: "Database Systems",
    year: "2026",
    tags: ["C++", "Python", "SQL", "Database Systems"],
    thumbnail: "/img/proj-7.webp",
    summary: "Laundry management platform running on a custom B+ tree indexing engine.",
    overview: [
      "A scalable laundry management platform built around a custom database engine and indexing system.",
      "It joins full-stack application work with storage-engine design.",
    ],
    features: [
      "Role-based access control",
      "REST API architecture",
      "End-to-end laundry order management",
      "Custom B+ tree indexing engine",
      "ACID-compliant transactions",
      "Write-ahead logging",
      "Horizontal sharding",
    ],
    results: [
      "Faster queries through custom indexing",
      "Rollback and recovery mechanisms",
      "Scalable, concurrency-safe operations",
    ],
    links: { repo: "https://github.com/vedantb7/Database-Freshwash" },
  },
  {
    slug: "trado",
    legacyId: 6,
    title: "Trado",
    category: "Full Stack",
    year: "2026",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    thumbnail: "/img/proj-6.webp",
    summary: "Real-time campus marketplace with live negotiation and trust scores.",
    overview: [
      "A real-time marketplace where campus communities buy, sell and negotiate safely.",
      "Built during HackRush '26, it focuses on trustworthy peer-to-peer trading through live interaction and community reputation.",
    ],
    features: [
      "Product listings and marketplace management",
      "Secure authentication and role-based access control",
      "Real-time messaging with Socket.io",
      "Live offers and counter-offers",
      "Karma scores and trust mechanisms",
      "Moderation tools for safer transactions",
    ],
    links: { live: "https://trado-j935.onrender.com/" },
  },
  {
    slug: "kyt",
    legacyId: 2,
    title: "KYT",
    category: "Generation Engine",
    year: "2026",
    featured: true,
    tags: ["Rust", "Cargo", "CLI"],
    thumbnail: "/img/proj-2.webp",
    summary: "Know Your Target: a fast, persona-driven password generation engine in Rust.",
    overview: [
      "KYT models how people build passwords from personal, professional and contextual details, and generates candidates from that model.",
    ],
    features: [
      "Authorised red-team simulations",
      "Enterprise IAM password-policy auditing",
      "CTF challenge development",
    ],
    links: { repo: "https://github.com/vedantb7/kyt" },
  },
  {
    slug: "urlx",
    legacyId: 1,
    title: "urlX",
    category: "Full Stack",
    year: "2025",
    tags: ["NextJS", "MongoDB", "Vercel"],
    thumbnail: "/img/proj-1.webp",
    summary: "URL shortener built with the Next.js App Router and MongoDB.",
    overview: [
      "urlX turns long URLs into short, shareable links and redirects visitors instantly.",
    ],
    features: ["Short link generation", "Instant redirects", "Next.js App Router with MongoDB storage"],
    links: { live: "https://urlx-s.vercel.app" },
  },
  {
    slug: "passop",
    legacyId: 3,
    title: "PassOP",
    category: "Web Dev",
    year: "2025",
    tags: ["React", "Tailwind", "React Router"],
    thumbnail: "/img/proj-3.webp",
    summary: "A minimal password manager built with React and Tailwind CSS.",
    overview: [
      "A password manager built with React, Vite and Tailwind CSS for storing and organising credentials.",
      "A learning project built to production standards.",
    ],
    features: [
      "Dashboard to add, view, edit and delete credentials",
      "Masked password display",
      "Per-user vault structure (frontend)",
      "Client-side routing for the home and manage pages",
      "Responsive layout, deployed on Vercel",
    ],
    links: { live: "https://passop-manage.vercel.app/home" },
  },
  {
    slug: "urtodo",
    legacyId: 4,
    title: "urTODO",
    category: "Web Dev",
    year: "2025",
    tags: ["React", "JavaScript", "CSS"],
    thumbnail: "/img/proj-4.webp",
    summary: "A simple to-do app built with React.",
    overview: [
      "A clean to-do app for adding, managing, completing and deleting daily tasks.",
      "My first complete React application, covering state management, component structure, routing, responsiveness and deployment.",
    ],
    features: [
      "Add, edit and delete to-dos",
      "Mark to-dos as done, and show or hide finished ones",
      "Persistent storage with localStorage",
      "Responsive on mobile and desktop",
    ],
    links: { live: "https://todo-57.vercel.app" },
  },
];

/** Home page selection, in this order. */
const FEATURED_ORDER = ["intelligent-network-assistant", "attack-generalization-study", "zerovpn", "kyt"];
export const FEATURED = FEATURED_ORDER.map((slug) => PROJECTS.find((p) => p.slug === slug)!);
export const findProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
