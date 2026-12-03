export const site = {
  name: "Edward Kim",
  title: "Edward Kim — physics, AI systems, the odd game",
  description:
    "Edward (Mingeon) Kim studies physics at Seoul National University and builds AI systems: puzzle solvers, research agents, edge perception and prediction-market tools. Founder of the indie game studio Studio BIC.",
  url: "https://maengo31.github.io",
  email: "maen90313@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/mAengo31" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mingeon--kim/" },
    { label: "X", href: "https://x.com/mAeng31" },
  ],
};

export const areas = ["Research", "Edge AI", "Markets", "Tools", "Games"] as const;
export type Area = (typeof areas)[number];

export interface Project {
  name: string;
  year: string;
  area: Area;
  blurb: string;
  stack: string[];
  repo: string;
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
    name: "Prediction Desk",
    year: "2026",
    area: "Markets",
    blurb:
      "Research backend for prediction markets: replayable market data, contract-rule analysis, cross-venue matching, divergence signals and pre-trade checks. Paper-trades against live public data and never places an order.",
    stack: ["Python", "PostgreSQL", "Azure"],
    repo: gh("prediction_fund"),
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

export const timeline = [
  {
    year: "2019",
    title: "Founded Studio BIC",
    body: "An indie game studio. We shipped titles in several genres and entered indie game competitions.",
  },
  {
    year: "2021",
    title: "GENERATIONS wins a national award",
    body: "The Minister of Culture, Sports and Tourism Award at the Global Indie Game Development Competition.",
  },
  {
    year: "2025",
    title: "Language, speech and reasoning",
    body: "NLP and speech-recognition research at SNU AI Lab. Built KINTSUGI for ARC-AGI-2 and HyphaMind for hypothesis generation.",
  },
  {
    year: "2026",
    title: "Edge AI, markets and agents",
    body: "CASK at the NatSec Hackathon in San Francisco, Prediction Desk for market research, and tools for coding agents.",
  },
];
