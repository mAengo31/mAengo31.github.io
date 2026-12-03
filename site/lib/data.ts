export const site = {
  name: "Edward Kim",
  title: "Edward Kim — founding engineer at Causality, founder of Proreus",
  description:
    "Edward (Mingeon) Kim is a founding engineer at Causality and the founder of Proreus, and studies physics at Seoul National University. Judge at two national-security hackathons in Seoul; GIGDC 2021 Grand Prize winner.",
  url: "https://maengo31.github.io",
  email: "maen90313@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/mAengo31" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mingeon--kim/" },
    { label: "X", href: "https://x.com/mAeng31" },
  ],
};

export const now = [
  {
    org: "Causality",
    role: "Founding Engineer",
    period: "2026 — now",
    href: "https://causality.ai",
    domain: "causality.ai",
    pitch: "AI that learns how experts judge, decide and act.",
    body: "Causal Trajectory Learning keeps the experience behind a decision, so the context of one call can shape the next. As technical lead I took the platform to production: the move to Google Kubernetes Engine and Cloud Run, the deployment pipelines, and a clean split between development and production.",
    stack: ["Agents", "FastAPI", "Next.js", "GKE", "Cloud Run"],
  },
  {
    org: "Proreus",
    role: "Founder",
    period: "2025 — now",
    href: "https://www.proreus.co",
    domain: "proreus.co",
    pitch: "International sourcing and trading, run with agents.",
    body: "A Korea-based sourcing and trading company with operations in the US and membership in the Korea Importers Association. We find and verify suppliers and buyers across six continents. I built Proreus OS, the business brain behind it: durable workflows, MCP servers and agents for sourcing, RFQs and buyer outreach, with a person approving every message that leaves.",
    stack: ["Agents", "MCP", "Durable workflows", "Python"],
  },
];

export const also = [
  {
    title: "The Residency",
    detail: "Founder in residence, Chapter 7, San Francisco. Winter 2026.",
    href: "https://www.linkedin.com/posts/live-the-residency_were-only-as-strong-as-the-residents-we-activity-7419826319183613952-oamR",
  },
  {
    title: "Forbes Technology Council",
    detail: "Member since October 2026.",
  },
  {
    title: "Defense hackathon judge",
    detail: "Judged two national-security hackathons in Seoul in 2026.",
    href: "#record",
  },
];

export const areas = ["Research", "Edge AI", "Video", "Markets", "Tools", "Games"] as const;
export type Area = (typeof areas)[number];

export interface Project {
  name: string;
  year: string;
  area: Area;
  blurb: string;
  stack: string[];
  repo?: string;
  live?: string;
}

const gh = (repo: string) => `https://github.com/mAengo31/${repo}`;

export const projects: Project[] = [
  {
    name: "CASK",
    year: "2026",
    area: "Edge AI",
    blurb:
      "Two-tier edge perception. Jetson nodes run detection on live video and stream compact, sealed messages over UDP to a command gateway that resolves entities. Built at the xTech × Cerebral Valley NatSec Hackathon in San Francisco.",
    stack: ["Python", "CUDA", "Jetson Orin Nano", "UDP"],
    repo: gh("Vectorized-Tactical-Semantics"),
  },
  {
    name: "Gausian",
    year: "2026",
    area: "Video",
    blurb:
      "Open-source, Rust-based local video editor for AI video production, with 930+ GitHub stars. It came out of Seequence Studio, where I was founder and CTO, building a platform that takes a video from script to storyboard, shots, edit and render.",
    stack: ["Rust", "Generative video", "Twelve Labs"],
    repo: "https://github.com/gausian-AI/Gausian_native_editor",
    live: "https://seequence.xyz",
  },
  {
    name: "Prediction Desk",
    year: "2026",
    area: "Markets",
    blurb:
      "Research backend for prediction markets: replayable market data, contract-rule analysis, cross-venue matching, divergence signals and pre-trade checks. Paper-trades against live public data and never places an order.",
    stack: ["Python", "PostgreSQL", "Azure"],
    repo: gh("prediction_fund"),
  },
  {
    name: "MathSpeech",
    year: "2025",
    area: "Research",
    blurb:
      "Turns spoken math into LaTeX. At SNU's AIDAS Lab I built the dataset and data pipeline, turning lecture transcripts into more than 80,000 training examples. The project was published at AAAI 2025.",
    stack: ["Python", "Speech recognition", "LaTeX"],
    live: "https://aidaslab.github.io/MathSpeech/",
  },
  {
    name: "KINTSUGI",
    year: "2025",
    area: "Research",
    blurb:
      "Neuro-symbolic solver for ARC-AGI-2. A router sends each puzzle to DSL program search, a test-time-trained sketcher or analogy retrieval, and a verifier checks every candidate program.",
    stack: ["Python", "Program synthesis", "MCTS", "Test-time training"],
    repo: gh("kintsugi"),
  },
  {
    name: "HyphaMind",
    year: "2025",
    area: "Research",
    blurb:
      "Hypothesis generator for CS research. Turns arXiv papers into problem–method pairs, maps the idea space with embeddings, and drafts cross-domain hypotheses that cite their sources.",
    stack: ["Python", "arXiv", "Embeddings", "LLM pipeline"],
    repo: gh("HyphaMind"),
  },
  {
    name: "GovProcure",
    year: "2026",
    area: "Tools",
    blurb:
      "Reads U.S. government solicitations, pulls out the requirements, finds suppliers, and prepares compliance reviews and RFQs. Awal.org uses it in its procurement workflow.",
    stack: ["Document parsing", "LLMs", "Procurement"],
  },
  {
    name: "Overlap plugin",
    year: "2026",
    area: "Tools",
    blurb:
      "Installs Overlap from inside Claude Code or Codex in one command, so a team's coding agents back up their work and can read each other's.",
    stack: ["Claude Code", "Codex"],
    repo: gh("overlap-plugin"),
    live: "https://overlap-topaz-xi.vercel.app",
  },
  {
    name: "QuikPark",
    year: "2026",
    area: "Edge AI",
    blurb:
      "Android parking spotter. An INT8 TFLite detector finds vehicles in dashcam video and projects them onto a 3D bird's-eye view that marks open gaps in real time.",
    stack: ["Kotlin", "TFLite", "CameraX"],
    repo: gh("quikpark-ml-demo"),
  },
  {
    name: "Ollama World",
    year: "2025",
    area: "Games",
    blurb:
      "Top-down WebGL game whose NPCs are characters from Studio BIC's titles, run on local language models through Ollama. Walk up to one and ask it about its world.",
    stack: ["WebGL", "Ollama"],
    repo: gh("Ollama-World"),
    live: "https://delightful-faun-d72be8.netlify.app",
  },
  {
    name: "Cuttoso",
    year: "2026",
    area: "Tools",
    blurb:
      "Chrome extension that reads an Amazon product page and checks eBay, Walmart and Best Buy for the same item at a lower price.",
    stack: ["TypeScript", "Chrome extension", "Node.js"],
    repo: gh("cuttoso"),
  },
  {
    name: "Poker Chip Tracker",
    year: "2025",
    area: "Games",
    blurb:
      "Chips for home games that have none: players, bets, pots, split wins and folds, all in a phone browser.",
    stack: ["JavaScript", "Python"],
    repo: gh("Poker-chip-tracker"),
    live: "https://poker-chip-tracker-nine.vercel.app",
  },
];

export interface Entry {
  date: string;
  kind: string;
  title: string;
  detail: string;
  href?: string;
}

export const record: Entry[] = [
  {
    date: "Oct 2026",
    kind: "Judge",
    title: "D4D × EDTH Hackathon",
    detail: "Judged the open-source intelligence (OSINT) track of the defense hackathon at Ark Gangnam, Seoul.",
  },
  {
    date: "Oct 2026",
    kind: "Member",
    title: "Forbes Technology Council",
    detail: "Invited to join the council in October 2026.",
  },
  {
    date: "Jul 2026",
    kind: "Talk",
    title: "SF200 | The Korea → SF Experience",
    detail: "Hosted and spoke with NAVER D2SF in Seoul on 200 days as a student founder in San Francisco.",
    href: "https://luma.com/g9svc6tv",
  },
  {
    date: "Jul 2026",
    kind: "Judge",
    title: "D4D: Deploy for Defense Hackathon",
    detail: "Judge and mentor at the national-security hackathon hosted by EGCED Tech in Seoul.",
    href: "https://www.etnews.com/20260608000247",
  },
  {
    date: "May 2026",
    kind: "Hackathon",
    title: "xTech × Cerebral Valley NatSec Hackathon",
    detail: "Built CASK, an edge-AI perception system on Jetson hardware, in San Francisco.",
    href: gh("Vectorized-Tactical-Semantics"),
  },
  {
    date: "Mar 2026",
    kind: "Demo Day",
    title: "The Residency Demo Day",
    detail: "Presented Proreus in San Francisco.",
    href: "https://luma.com/rt39ip3d",
  },
  {
    date: "Jan 2026",
    kind: "Residency",
    title: "The Residency, Chapter 7",
    detail: "Joined the founders' residency in San Francisco for its winter 2026 chapter.",
  },
  {
    date: "Aug 2025",
    kind: "Founded",
    title: "Proreus",
    detail: "Started Proreus, self-funded.",
    href: "https://www.proreus.co",
  },
  {
    date: "2025",
    kind: "Research",
    title: "MathSpeech, AAAI 2025",
    detail: "Built the dataset and data pipeline at SNU's AIDAS Lab.",
    href: "https://aidaslab.github.io/MathSpeech/",
  },
  {
    date: "Nov 2021",
    kind: "Award",
    title: "Grand Prize, 2021 Global Indie Game Development Competition",
    detail: "GENERATION won the Minister of Culture, Sports and Tourism Award in the middle and high school division.",
    href: "https://www.thisisgame.com/articles/136399",
  },
  {
    date: "Sep 2021",
    kind: "Press",
    title: "Kuki News interview",
    detail: "On Studio BIC and GENERATION, “a game that twists fantasy clichés.”",
    href: "https://www.kukinews.com/article/view/kuk202109160197",
  },
  {
    date: "2019",
    kind: "Founded",
    title: "Studio BIC",
    detail: "An indie game studio, where I was the solo developer.",
  },
];
