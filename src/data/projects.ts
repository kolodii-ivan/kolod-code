// Every project on the page. `status` decides the section and the badge:
// live — public and linked; private — used by me or a team, sign-in only; testing — not released yet;
// soon — still in development. `media` names a 960x600 poster `/cases/<media>.webp` (or a full path),
// and `video` marks a short muted hover loop `/cases/<media>.mp4` next to it.
export type ProjectStatus = "live" | "private" | "testing" | "soon";

export interface Project {
  name: string;
  slug: string;
  description: string;
  /** How long the first working version took with Claude Code. */
  buildTime?: string;
  url?: string;
  media: string;
  video?: boolean;
  techStack: string[];
  status: ProjectStatus;
}

export const projects: Project[] = [
  {
    name: "Rodoteka",
    slug: "rodoteka",
    description:
      "A family chronicle: tree, photos, documents and a printable family book. Its own MCP server with 20 tools lets Claude extend the tree from archive records.",
    buildTime: "MVP in 68 min",
    url: "https://rodoteka.com/",
    media: "rodoteka",
    video: true,
    techStack: ["Next.js", "Cloudflare D1", "GEDCOM", "MCP"],
    status: "live",
  },
  {
    name: "IF City",
    slug: "if-city",
    description:
      "A multiplayer 3D race through the real streets of Ivano-Frankivsk. Players join from their phones via QR, a live map runs on the projector, load-tested with 60 bots.",
    buildTime: "game in 8 hours",
    url: "https://gta.ikolodiy.com/",
    media: "if-city",
    video: true,
    techStack: ["Three.js", "Multiplayer", "OpenStreetMap"],
    status: "live",
  },
  {
    name: "StatsWar",
    slug: "statswar",
    description:
      "Daily Russian losses from the General Staff of Ukraine: trends, a 12-month forecast, four languages. Seven months of manual work from 2023, rewritten in one day.",
    buildTime: "rewritten in a day",
    url: "https://statswar.com/",
    media: "statswar",
    video: true,
    techStack: ["Cloudflare Workers", "Cron", "SVG charts"],
    status: "live",
  },
  {
    name: "Headache Weather",
    slug: "weather",
    description:
      "Weather, air quality and pollen with an honest headache risk score: every factor and its confidence is visible, six models instead of one opaque number. The former Air Quality app now lives here as the Air & Pollen tab.",
    buildTime: "MVP in 2 h",
    url: "https://weather.ikolodiy.com/",
    media: "weather",
    video: true,
    techStack: ["Next.js", "Open-Meteo", "NOAA", "Cloudflare D1"],
    status: "live",
  },
  {
    name: "Games",
    slug: "games",
    description:
      "Battleship, Words, Draughts and Long Nardy for two on one device, nardy against a bot, and six quizzes from Millionaire to flags. Bilingual, free and offline; the rules are shared with the CABIN iOS app.",
    url: "https://games.ikolodiy.com/",
    media: "games",
    video: true,
    techStack: ["Next.js", "PWA", "Offline", "SVG"],
    status: "live",
  },
  {
    name: "Land Lab",
    slug: "land-lab",
    description:
      "Land listings for the Ivano-Frankivsk region from OLX, DIM.RIA, LUN, Rieltor and Telegram on one map, with filters by price, area, price per sotka and land type, and search inside a drawn area.",
    url: "https://land.ikolodiy.com/",
    media: "land-lab",
    video: true,
    techStack: ["Next.js", "Supabase", "PostGIS", "Leaflet"],
    status: "live",
  },
  {
    name: "Yana's World",
    slug: "yana",
    description:
      "Safe games for a toddler learning the keyboard and trackpad: no flashing, a session timer, and it works offline.",
    buildTime: "prototype in a day",
    url: "https://yana.ikolodiy.com/",
    media: "yana",
    video: true,
    techStack: ["Next.js", "PWA", "Offline"],
    status: "live",
  },
  {
    name: "Waiting at Home",
    slug: "waiting-home",
    description:
      "A loyalty programme of the 102nd Territorial Defence Brigade: local businesses give soldiers certificates and discounts. Claude covered the 2024 backend with tests and upgraded it in an evening. 133 soldiers and 21 businesses so far.",
    buildTime: "MVP in one night",
    url: "https://102.if.ua/waiting-at-home/",
    media: "waiting-home",
    techStack: ["Laravel", "Filament", "Claude"],
    status: "live",
  },
  {
    name: "Perekur",
    slug: "perekur",
    description:
      "A 3D copy of the office terrace for a team in four countries. One click in Slack and you are on the terrace with spatial voice, nothing to install.",
    buildTime: "MVP in 8 hours",
    media: "perekur",
    video: true,
    techStack: ["Three.js", "Realtime voice", "Slack"],
    status: "private",
  },
  {
    name: "CTO Bot",
    slug: "cto-bot",
    description:
      "A Telegram bot across 15 projects: voice → issue → PR → Approve → production, plus monitoring alerts and a morning digest.",
    buildTime: "built in 2 days",
    media: "cto-bot",
    video: true,
    techStack: ["Claude", "GitHub", "Telegram"],
    status: "private",
  },
  {
    name: "Kino",
    slug: "kino",
    description:
      "A home film library for two: blind picks by stills and plain-language search. Claude tagged 85,000 films, so \"gangster movies\" finds exactly that.",
    buildTime: "first version in 75 min",
    media: "kino",
    techStack: ["Claude", "Vectorize", "Workers AI"],
    status: "private",
  },
  {
    name: "Tasks Bot",
    slug: "tasks-bot",
    description:
      "A personal to-do and reminder list in Telegram: text, voice and screenshots become tasks with contexts like @pharmacy. Its MCP endpoint lets Claude answer \"what haven't I done yet?\".",
    media: "tasks-bot",
    techStack: ["Cloudflare Workers", "D1", "Whisper", "MCP"],
    status: "private",
  },
  {
    name: "finfam",
    slug: "finfam",
    description:
      "A family finance tracker: net worth with history, asset valuation rules, monthly balances and budget envelopes. An MCP server lets Claude record balances and spending.",
    media: "finfam",
    techStack: ["Rust", "workers-rs", "React", "MCP"],
    status: "private",
  },
  {
    name: "Second Brain",
    slug: "second-brain",
    description:
      "A knowledge base on Obsidian: files, photos and links dropped into Telegram are filed into notes by Claude, with an MCP connector on top.",
    buildTime: "MVP in 10 min",
    media: "second-brain",
    techStack: ["Obsidian", "MCP", "Telegram"],
    status: "private",
  },
  {
    name: "Currency Radar",
    slug: "currency-radar",
    description:
      "Hourly Telegram alerts when bank card rates beat the cash-market reference, to catch the rare windows for buying EUR or USD within the monthly online FX limit.",
    media: "currency-radar",
    techStack: ["GitHub Actions", "Cron", "Telegram"],
    status: "private",
  },
  {
    name: "CABIN",
    slug: "cabin",
    description:
      "Messages and games for two people side by side on a plane, over Bluetooth with no internet: Battleship, draughts, backgammon, quizzes.",
    buildTime: "first games in 80 min",
    media: "cabin",
    techStack: ["React Native", "Bluetooth LE", "Swift"],
    status: "testing",
  },
  {
    name: "Roads Quality",
    slug: "roads-quality",
    description:
      "Data aggregation platform for analyzing road quality across Ukrainian oblast capitals. Interactive maps, city comparisons, contractor rankings, and 8 integrated data sources.",
    media: "/screenshots/roads-quality.jpg",
    techStack: ["React", "FastAPI", "PostGIS", "Celery"],
    status: "soon",
  },
  {
    name: "SMM Desk",
    slug: "smm-desk",
    description:
      "AI-powered social media management platform. Draft, generate, and optimize content across X, LinkedIn, Facebook, Telegram, and more with dual LLM support and trend intelligence.",
    media: "/screenshots/smm-desk.png",
    techStack: ["Angular", "NestJS", "Claude API", "Gemini"],
    status: "soon",
  },
  {
    name: "Investment Desk",
    slug: "inv-desk",
    description:
      "Personal investment analysis tool with AI-powered research, tax optimization insights, and leverage analysis for building and managing investment portfolios.",
    media: "/screenshots/inv-desk.png",
    techStack: ["React", "Express", "SQLite", "Claude API"],
    status: "soon",
  },
];

export const SECTIONS: { id: string; status: ProjectStatus[]; title: string; intro: string }[] = [
  { id: "live", status: ["live"], title: "Live", intro: "Public and open to everyone" },
  {
    id: "private",
    status: ["private", "testing"],
    title: "Private & in testing",
    intro: "Used every day by my family or a team, behind a sign-in, or not released yet",
  },
  { id: "soon", status: ["soon"], title: "In development", intro: "Work in progress" },
];

export function posterSrc(project: Project): string {
  return project.media.startsWith("/") ? project.media : `/cases/${project.media}.webp`;
}

export function videoSrc(project: Project): string | undefined {
  return project.video ? `/cases/${project.media}.mp4` : undefined;
}
