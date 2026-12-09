/* Reviewed project metadata. Keep project keys consistent across all four registries.
   details.<name>: kind, private, repoId (GitHub repo id, used for "newest" sort),
   links [{label,url}] for live demos/APKs, screenshot (path or URL, optional),
   rank (1 = shown first in the default "Recommended" order), track ("data" or "product").
   profile: contact and career info; empty fields are simply not shown.
   Edit visibility.hidden to hide projects from the published portfolio. */
(()=>{
const projects = {
  "details": {
    "dashadisha": {
      "description": "A Vedic astrology app featuring birth charts, planetary periods, panchang, compatibility matching and personalised readings.",
      "stack": [
        "Flutter",
        "Dart",
        "Python",
        "FastAPI",
        "Swiss Ephemeris"
      ],
      "links": [],
      "screenshot": "",
      "private": true,
      "kind": "Flutter app",
      "repoId": 1444641180,
      "rank": 13,
      "track": "product"
    },
    "seedbed": {
      "description": "A data engineering practice environment generating reproducible, realistically messy datasets with duplicates, late records, schema drift and answer keys.",
      "stack": [
        "Python",
        "DuckDB",
        "Pyodide",
        "React",
        "Vite",
        "Capacitor",
        "Docker",
        "Render"
      ],
      "links": [],
      "screenshot": "",
      "private": true,
      "kind": "Web + mobile",
      "repoId": 1444333453,
      "rank": 2,
      "track": "data"
    },
    "datakul": {
      "description": "A quest-based AI learning platform for data engineering and analytics, with interview preparation, coding exercises, a concept library and grounded AI tutoring.",
      "stack": [
        "Cloudflare D1",
        "RAG",
        "Workers AI",
        "JavaScript",
        "Cloudflare Workers",
        "Groq",
        "Gemini"
      ],
      "links": [],
      "screenshot": "assets/screens/datakul.webp",
      "private": false,
      "kind": "Web app",
      "repoId": 1435646692,
      "rank": 4,
      "track": "data"
    },
    "hodlr": {
      "description": "A cryptocurrency market companion for live prices, charts, watchlists, portfolio tracking and tax reporting across Android and the web.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "Android",
        "Java",
        "PWA",
        "GitHub Actions"
      ],
      "links": [],
      "screenshot": "",
      "private": true,
      "kind": "PWA + Android",
      "repoId": 1416555696,
      "rank": 6,
      "track": "product"
    },
    "nelabele": {
      "description": "A Bengaluru property intelligence platform providing indicative land, independent-house and apartment price ranges alongside government guidance values and confidence indicators.",
      "stack": [
        "Python",
        "Neon PostgreSQL",
        "PostGIS",
        "pdfplumber",
        "Neon Data API",
        "Flutter",
        "Dart",
        "MapLibre",
        "OpenFreeMap",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/nelabele/"
        }
      ],
      "screenshot": "",
      "private": false,
      "kind": "Flutter app",
      "repoId": 1451456491,
      "rank": 1,
      "track": "data"
    },
    "shorelessdev": {
      "description": "A remote data careers feed for India-based professionals. A scheduled pipeline pulls roles from 240+ company hiring systems and job feeds, classifies who can apply and the skills asked for, and publishes a static site with stack-demand trends.",
      "stack": [
        "Python",
        "Requests",
        "GitHub Actions",
        "Render",
        "JSON",
        "JavaScript",
        "HTML",
        "CSS"
      ],
      "links": [],
      "screenshot": "assets/screens/shorelessdev.webp",
      "private": false,
      "kind": "Web app",
      "repoId": 1452438191,
      "rank": 3,
      "track": "data"
    },
    "done-and-dusted": {
      "description": "An offline-first task planner with Google Keep import, speech dictation, recurring tasks, due-time reminders, weekly planning and a red/amber/green dashboard. Ships as an installable web app and Android app, with iOS preparation documented.",
      "stack": [
        "JavaScript",
        "Vite",
        "Dexie",
        "IndexedDB",
        "Capacitor 8",
        "PWA",
        "Android",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://done-and-dusted.onrender.com/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/done-and-dusted/releases/latest"
        }
      ],
      "screenshot": "assets/screens/done-and-dusted.webp",
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1453415783,
      "rank": 9,
      "track": "product"
    },
    "tradeprint": {
      "description": "An offline-first trading journal for reviewing trades, importing Dhan and Zerodha tradebooks, measuring trading habits and generating optional BYOK AI reviews. Private Google Drive app-data sync is optional.",
      "stack": [
        "IndexedDB",
        "Google Drive API",
        "JavaScript",
        "PWA",
        "Claude",
        "OpenAI",
        "Gemini",
        "Node.js"
      ],
      "links": [],
      "screenshot": "",
      "private": true,
      "kind": "PWA",
      "repoId": 1436664423,
      "rank": 5,
      "track": "data"
    },
    "reachloop": {
      "description": "An Instagram workflow companion for photographers and product workspaces: create branded carousels, plan posts, prepare reels, inspect reach signals and learn from manually logged results.",
      "stack": [
        "JavaScript",
        "PWA",
        "IndexedDB",
        "Cloudflare Pages",
        "Cloudflare Functions",
        "Gemini",
        "Claude Artifacts",
        "WebCodecs"
      ],
      "links": [],
      "screenshot": "assets/screens/reachloop.webp",
      "private": false,
      "kind": "PWA",
      "repoId": 1461216192,
      "rank": 10,
      "track": "product"
    },
    "annotated": {
      "description": "Transforms YouTube tutorials into structured study guides with insights, action checklists, sourced links, transcript-grounded Q&A, flashcards, quizzes and export formats.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "Chrome Extension MV3",
        "IndexedDB",
        "Gemini",
        "GitHub Pages",
        "SM-2"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/annotated/"
        },
        {
          "label": "Extension zip",
          "url": "https://m4roon3d.github.io/annotated/annotated-extension.zip"
        }
      ],
      "screenshot": "assets/screens/annotated.webp",
      "private": false,
      "kind": "Chrome extension",
      "repoId": 1465013811,
      "rank": 7,
      "track": "product"
    },
    "trove": {
      "description": "A native Android personal AI memory hub for capturing shared content, screenshots and voice notes, organising local collections, reviewing expenses and asking multiple AI models about saved memories.",
      "stack": [
        "Kotlin",
        "Jetpack Compose",
        "Room",
        "SQLite",
        "ML Kit OCR",
        "WorkManager",
        "Gemini",
        "OpenAI",
        "Perplexity"
      ],
      "links": [
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/trove/releases"
        }
      ],
      "screenshot": "",
      "private": false,
      "kind": "Android app",
      "repoId": 1466424283,
      "rank": 8,
      "track": "product"
    },
    "repwise": {
      "description": "A local-first AI workout coach that logs sets, recommends progressive overload, builds multi-week training blocks and answers fitness questions using a user-provided Gemini key.",
      "stack": [
        "React 19",
        "Vite",
        "JavaScript",
        "Gemini API",
        "PWA",
        "Vitest",
        "Local Storage"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/repwise/"
        }
      ],
      "screenshot": "",
      "private": false,
      "kind": "PWA",
      "repoId": 1468444708,
      "rank": 11,
      "track": "product"
    },
    "skyband": {
      "description": "A location-aware world radio player that combines an interactive globe and maps with searchable live radio stations, resilient streaming playback and ambient listening features.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "D3",
        "Leaflet",
        "hls.js",
        "Radio Browser API",
        "Flutter",
        "Chrome Extension MV3",
        "GitHub Actions",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/skyband/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/skyband/releases"
        }
      ],
      "screenshot": "",
      "private": false,
      "kind": "Web + Android",
      "repoId": 1467600698,
      "rank": 12,
      "track": "product"
    }
  },
  "topology": {
    "datakul": {
      "nodes": [
        [
          "Learner app (PWA)",
          "Quests, library, practice, exam prep",
          0
        ],
        [
          "In-browser retrieval",
          "Keyword + embedding match on 274 cards",
          1
        ],
        [
          "Cloudflare Worker gateway",
          "Grounded prompt, keys, provider fallback",
          2
        ],
        [
          "LLM providers",
          "Groq → Workers AI → Gemini → …",
          3
        ],
        [
          "D1 database",
          "Answer cache, misses, accounts, usage",
          3
        ],
        [
          "Nightly job",
          "Cluster misses, draft + grade new cards",
          4
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          4,
          5
        ]
      ]
    },
    "seedbed": {
      "nodes": [
        [
          "React / Capacitor",
          "Web and Android clients"
        ],
        [
          "Python API / CLI",
          "Generation and dataset workspace"
        ],
        [
          "Scenario generator",
          "Seeded dirty datasets and answer keys"
        ],
        [
          "DuckDB SQL",
          "Server-side read-only queries"
        ],
        [
          "Pyodide Python",
          "Browser-side coding"
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          0,
          4
        ]
      ]
    },
    "nelabele": {
      "nodes": [
        [
          "Public sources",
          "Gazette PDFs, OSM, census, market reports",
          0
        ],
        [
          "Parse & clean",
          "PDF tables → standard CSV, units, names",
          1
        ],
        [
          "Geo build",
          "OSM places + census villages → points",
          1
        ],
        [
          "Postgres + PostGIS",
          "Area tree + every rate, in ₹/sq ft",
          2
        ],
        [
          "Rate engine",
          "Materialised views: P25–P75, confidence",
          3
        ],
        [
          "Read-only Data API",
          "Public views + RPC; tables behind RLS",
          3
        ],
        [
          "Flutter app",
          "Map, search, market vs guidance",
          4
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          1,
          3
        ],
        [
          2,
          3
        ],
        [
          3,
          4
        ],
        [
          4,
          5
        ],
        [
          5,
          6
        ]
      ]
    },
    "dashadisha": {
      "nodes": [
        [
          "Flutter Android",
          "Charts and readings UI"
        ],
        [
          "FastAPI",
          "Calculation and reading endpoints"
        ],
        [
          "Swiss Ephemeris",
          "Planetary positions"
        ],
        [
          "Rules engine",
          "Deterministic interpretations"
        ],
        [
          "Optional LLM",
          "Narrative responses"
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ]
    },
    "shorelessdev": {
      "nodes": [
        [
          "ATS adapters",
          "Greenhouse, Lever, Ashby, Workday …",
          0
        ],
        [
          "Job feeds",
          "HN Who's Hiring, Remotive, RemoteOK …",
          0
        ],
        [
          "Normalise & classify",
          "Role, level, stack, who can apply",
          1
        ],
        [
          "De-duplicate & merge",
          "Same company + title; 36 h carry-over",
          2
        ],
        [
          "jobs.json snapshot",
          "Committed by GitHub Actions every 6 h",
          3
        ],
        [
          "Static site on Render",
          "Today, Browse, Pipeline, Pulse",
          4
        ]
      ],
      "edges": [
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          3,
          4
        ],
        [
          4,
          5
        ]
      ]
    },
    "hodlr": {
      "nodes": [
        [
          "PWA / Android shell",
          "Market and portfolio screens"
        ],
        [
          "Market data feeds",
          "Prices, charts and news"
        ],
        [
          "Local portfolio data",
          "Holdings and preferences"
        ],
        [
          "Reporting features",
          "Insights and tax estimates"
        ],
        [
          "GitHub Actions",
          "Android APK builds"
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          4,
          0
        ]
      ]
    },
    "done-and-dusted": {
      "nodes": [
        [
          "Input",
          "Typing, dictation, Google Keep import",
          0
        ],
        [
          "Core logic",
          "Date parsing, repeats, categories; unit-tested",
          1
        ],
        [
          "IndexedDB (Dexie)",
          "Tasks on the device; JSON backups",
          2
        ],
        [
          "Reminders",
          "Native notifications; web chime + .ics",
          2
        ],
        [
          "Web app (PWA)",
          "Hosted on Render",
          3
        ],
        [
          "Android app",
          "Capacitor 8, APK built in CI",
          3
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ]
    },
    "tradeprint": {
      "nodes": [
        [
          "PWA screens",
          "Log, trades, dashboard, calendar and insights"
        ],
        [
          "Trade analysis engine",
          "Charges, CSV pairing, strategies and performance"
        ],
        [
          "IndexedDB store",
          "Trades, journal, settings and screenshots"
        ],
        [
          "Optional Drive sync",
          "OAuth and private app-data merge"
        ],
        [
          "Optional AI review",
          "Direct browser calls to BYOK LLM providers"
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          0,
          4
        ],
        [
          3,
          2
        ]
      ]
    },
    "reachloop": {
      "nodes": [
        [
          "Single-file app",
          "index.html, no build step",
          0
        ],
        [
          "Phone (PWA)",
          "IndexedDB, offline, share target",
          1
        ],
        [
          "Inside Claude",
          "Artifact runtime: sync, assets, AI",
          1
        ],
        [
          "Pages Function",
          "Holds the Gemini key; passcode check",
          2
        ],
        [
          "Instagram",
          "Share sheet; results logged by hand",
          2
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ]
    },
    "annotated": {
      "nodes": [
        [
          "Chrome extension",
          "\"Study in annotated\" under YouTube videos",
          0
        ],
        [
          "Web app",
          "Library, queue, review; single page",
          0
        ],
        [
          "Extraction pass",
          "Gemini JSON mode, fixed schema, no web",
          1
        ],
        [
          "Post-processing",
          "Verify quotes, merge links, snap timestamps",
          2
        ],
        [
          "Web check pass",
          "Grounded search; every claim gets a source",
          2
        ],
        [
          "IndexedDB library",
          "Guides, notes, SM-2 cards, chats, audio",
          3
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          3,
          5
        ],
        [
          4,
          5
        ]
      ]
    },
    "trove": {
      "nodes": [
        [
          "Capture",
          "Share sheet, floating key, Quick Settings tile",
          0
        ],
        [
          "On-device processing",
          "ML Kit OCR, speech recognition",
          1
        ],
        [
          "Room database",
          "Memories, collections, expenses; v11",
          2
        ],
        [
          "Mind Pilot",
          "Ask Gemini, OpenAI, Perplexity side by side",
          3
        ],
        [
          "WorkManager",
          "Daily digest and suggestions",
          3
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ]
    },
    "repwise": {
      "nodes": [
        [
          "Guided setup",
          "Profile, PAR-Q+ health check, injuries",
          0
        ],
        [
          "Rules engine",
          "Safety filters, progression, nutrition targets",
          1
        ],
        [
          "Gemini (own key)",
          "Plans, coach chat, report reading",
          1
        ],
        [
          "Validation layer",
          "Parse, clamp and de-duplicate AI output",
          2
        ],
        [
          "On-device storage",
          "Profiles, plans, logs, chats",
          3
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          2,
          3
        ],
        [
          1,
          3
        ],
        [
          3,
          4
        ]
      ]
    },
    "skyband": {
      "nodes": [
        [
          "Radio Browser API",
          "Open directory of live stations",
          0
        ],
        [
          "Station logic",
          "Scope, search, failover, playability score",
          1
        ],
        [
          "Web app",
          "Single index.html, map + player",
          2
        ],
        [
          "Android app",
          "Flutter, background play, widget",
          2
        ],
        [
          "Browser extension",
          "MV3 toolbar mini player",
          2
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ]
    }
  },
  "architectures": {
    "dashadisha": [
      [
        "Flutter Android app",
        "Birth charts · Dasha · Match"
      ],
      [
        "FastAPI service",
        "Chart / Panchang / Reading endpoints"
      ],
      [
        "Swiss Ephemeris",
        "Planetary calculations"
      ],
      [
        "Rules + optional LLM",
        "Interpretations and narratives"
      ]
    ],
    "seedbed": [
      [
        "React + Capacitor",
        "Web / Android experience"
      ],
      [
        "Python REST API + CLI",
        "Dataset generation and validation"
      ],
      [
        "Scenario generator",
        "Late data · duplicates · drift"
      ],
      [
        "DuckDB + Pyodide",
        "SQL / Python practice + answer keys"
      ]
    ],
    "datakul": [
      [
        "Learner app (PWA)",
        "Quests, library, practice, exam prep"
      ],
      [
        "In-browser retrieval",
        "Keyword + embedding match on 274 cards"
      ],
      [
        "Cloudflare Worker gateway",
        "Grounded prompt, keys, provider fallback"
      ],
      [
        "LLM providers",
        "Groq → Workers AI → Gemini → …"
      ],
      [
        "D1 database",
        "Answer cache, misses, accounts, usage"
      ],
      [
        "Nightly job",
        "Cluster misses, draft + grade new cards"
      ]
    ],
    "hodlr": [
      [
        "Android shell / PWA",
        "Market and portfolio screens"
      ],
      [
        "Market data services",
        "Prices · charts · news"
      ],
      [
        "On-device portfolio",
        "Holdings · alerts · settings"
      ],
      [
        "Reporting tools",
        "Analytics · tax estimates"
      ]
    ],
    "nelabele": [
      [
        "Public sources",
        "Gazette PDFs, OSM, census, market reports"
      ],
      [
        "Parse & clean",
        "PDF tables → standard CSV, units, names"
      ],
      [
        "Geo build",
        "OSM places + census villages → points"
      ],
      [
        "Postgres + PostGIS",
        "Area tree + every rate, in ₹/sq ft"
      ],
      [
        "Rate engine",
        "Materialised views: P25–P75, confidence"
      ],
      [
        "Read-only Data API",
        "Public views + RPC; tables behind RLS"
      ],
      [
        "Flutter app",
        "Map, search, market vs guidance"
      ]
    ],
    "shorelessdev": [
      [
        "ATS adapters",
        "Greenhouse, Lever, Ashby, Workday …"
      ],
      [
        "Job feeds",
        "HN Who's Hiring, Remotive, RemoteOK …"
      ],
      [
        "Normalise & classify",
        "Role, level, stack, who can apply"
      ],
      [
        "De-duplicate & merge",
        "Same company + title; 36 h carry-over"
      ],
      [
        "jobs.json snapshot",
        "Committed by GitHub Actions every 6 h"
      ],
      [
        "Static site on Render",
        "Today, Browse, Pipeline, Pulse"
      ]
    ],
    "done-and-dusted": [
      [
        "Input",
        "Typing, dictation, Google Keep import"
      ],
      [
        "Core logic",
        "Date parsing, repeats, categories; unit-tested"
      ],
      [
        "IndexedDB (Dexie)",
        "Tasks on the device; JSON backups"
      ],
      [
        "Reminders",
        "Native notifications; web chime + .ics"
      ],
      [
        "Web app (PWA)",
        "Hosted on Render"
      ],
      [
        "Android app",
        "Capacitor 8, APK built in CI"
      ]
    ],
    "tradeprint": [
      [
        "Browser PWA",
        "Quick log, dashboard, calendar, insights"
      ],
      [
        "Pure JS modules",
        "Tradebook parsing, charges and analytics"
      ],
      [
        "IndexedDB + sync",
        "Local journal, screenshots and optional Drive"
      ],
      [
        "BYOK AI review",
        "Direct provider requests and saved reviews"
      ]
    ],
    "reachloop": [
      [
        "Single-file app",
        "index.html, no build step"
      ],
      [
        "Phone (PWA)",
        "IndexedDB, offline, share target"
      ],
      [
        "Inside Claude",
        "Artifact runtime: sync, assets, AI"
      ],
      [
        "Pages Function",
        "Holds the Gemini key; passcode check"
      ],
      [
        "Instagram",
        "Share sheet; results logged by hand"
      ]
    ],
    "annotated": [
      [
        "Chrome extension",
        "\"Study in annotated\" under YouTube videos"
      ],
      [
        "Web app",
        "Library, queue, review; single page"
      ],
      [
        "Extraction pass",
        "Gemini JSON mode, fixed schema, no web"
      ],
      [
        "Post-processing",
        "Verify quotes, merge links, snap timestamps"
      ],
      [
        "Web check pass",
        "Grounded search; every claim gets a source"
      ],
      [
        "IndexedDB library",
        "Guides, notes, SM-2 cards, chats, audio"
      ]
    ],
    "trove": [
      [
        "Capture",
        "Share sheet, floating key, Quick Settings tile"
      ],
      [
        "On-device processing",
        "ML Kit OCR, speech recognition"
      ],
      [
        "Room database",
        "Memories, collections, expenses; v11"
      ],
      [
        "Mind Pilot",
        "Ask Gemini, OpenAI, Perplexity side by side"
      ],
      [
        "WorkManager",
        "Daily digest and suggestions"
      ]
    ],
    "repwise": [
      [
        "Guided setup",
        "Profile, PAR-Q+ health check, injuries"
      ],
      [
        "Rules engine",
        "Safety filters, progression, nutrition targets"
      ],
      [
        "Gemini (own key)",
        "Plans, coach chat, report reading"
      ],
      [
        "Validation layer",
        "Parse, clamp and de-duplicate AI output"
      ],
      [
        "On-device storage",
        "Profiles, plans, logs, chats"
      ]
    ],
    "skyband": [
      [
        "Radio Browser API",
        "Open directory of live stations"
      ],
      [
        "Station logic",
        "Scope, search, failover, playability score"
      ],
      [
        "Web app",
        "Single index.html, map + player"
      ],
      [
        "Android app",
        "Flutter, background play, widget"
      ],
      [
        "Browser extension",
        "MV3 toolbar mini player"
      ]
    ]
  },
  "caseStudies": {
    "datakul": {
      "problem": "Learners preparing for data roles need answers they can trust, but a free product can't afford hallucinating chatbots or paid LLM APIs.",
      "decision": "Ground every AI answer in a reviewed concept library, route it through a gateway that rotates free-tier providers, and grow the library from the questions it can't answer.",
      "tradeoff": "Free tiers keep the running cost at ₹0, at the price of variable latency and daily quotas, which the cache and fallback chain absorb.",
      "numbers": [
        [
          "274",
          "reviewed concept cards across 4 tracks"
        ],
        [
          "5",
          "LLM providers in the fallback chain"
        ],
        [
          "₹0",
          "running cost on free tiers"
        ],
        [
          "180 days",
          "retention for anonymous unanswered questions"
        ]
      ],
      "decisions": [
        {
          "title": "Retrieval in the browser",
          "choice": "The app matches each question to library entries (keyword search, plus embeddings when available) and sends strong matches as reference notes. Anything beyond the library is flagged in the answer.",
          "alternatives": "A hosted vector database, which adds cost and another service."
        },
        {
          "title": "Gateway with provider fallback",
          "choice": "A Cloudflare Worker holds all API keys, builds the grounded prompt, streams the reply and switches provider on errors or quota limits: Groq → Workers AI (Llama) → Gemini → OpenRouter → Mistral.",
          "alternatives": "Calling one provider from the browser, which exposes keys and fails when its quota runs out."
        },
        {
          "title": "Answer cache keyed by the prompt",
          "choice": "Grounded first questions are cached in D1 under a SHA-256 of the whole prompt, so any change to rules or library notes produces a new key. Personal-looking questions are never cached, and rows unused for 30 days are deleted.",
          "alternatives": "No cache, which spends free quota on repeated questions."
        },
        {
          "title": "Library that grows from gaps",
          "choice": "Unanswered questions are stored anonymously with PII masked, clustered nightly by embedding similarity (cosine 0.8), drafted into new cards by the LLM, checked by the app's own grader, and published only after human review.",
          "alternatives": "Writing every card by hand, or publishing AI drafts unreviewed."
        },
        {
          "title": "Privacy by design",
          "choice": "Without an account, no IP or user id is stored; a per-day pseudonym counts distinct askers without tracking anyone across days. It is designed around India's DPDP principles of notice, purpose limitation and retention.",
          "alternatives": "Standard analytics and logging, which collect more than the feature needs."
        }
      ],
      "tradeoffs": [
        "Free-tier limits change without notice, so the fallback order and model list need upkeep.",
        "Library-grounded answers are shorter and narrower than open chat, by design.",
        "Human review keeps quality high but caps how fast the library grows."
      ],
      "atScale": [
        "Move retrieval to a managed vector index once the library outgrows what the browser can hold.",
        "Add offline evaluation of answer quality per provider and model to tune the fallback order with data.",
        "Use paid tiers with budgets and rate limits per learner once usage justifies them."
      ]
    },
    "seedbed": {
      "problem": "Provide realistic, repeatable data engineering exercises rather than pristine toy datasets.",
      "decision": "Build a seeded Python generation engine shared by CLI, REST API and React/Capacitor clients, with DuckDB SQL and client-side Pyodide Python.",
      "tradeoff": "Browser-side Python reduces server execution risk but requires additional client downloads."
    },
    "nelabele": {
      "problem": "Property prices around Bengaluru are opaque. The only official numbers are government guidance values, published as scanned gazette PDFs, and they rarely match what buyers actually pay.",
      "decision": "Model every rate as an observation in a single Postgres + PostGIS store, and derive ranges, guidance and confidence in materialised views served through a read-only API.",
      "tradeoff": "Indicative ranges with a confidence level are more honest than point valuations, but need enough market observations per area to be useful.",
      "numbers": [
        [
          "27.5k",
          "guidance value rows from 2023 gazettes, 6 districts"
        ],
        [
          "8.1k",
          "village boundaries"
        ],
        [
          "14.8k",
          "map points"
        ],
        [
          "219",
          "market prices from published reports, with sources"
        ]
      ],
      "decisions": [
        {
          "title": "One observation table, not one table per source",
          "choice": "Guidance values, listings and manual entries all land in rate_observation with a source, batch id and the raw rate and unit. ₹/sq ft is a generated column, so unit conversion (acre, guntha, sq m, sq yd) happens once, in the database.",
          "alternatives": "Separate guidance and market tables joined at query time; converting units in the app."
        },
        {
          "title": "Derived ranges in materialised views",
          "choice": "rate_summary computes the 25th–75th percentile of the last 12 months of market prices, the latest guidance value and a confidence level (high at 10+ observations, medium at 3+). It is refreshed after each load and each new entry.",
          "alternatives": "Computing percentiles per request; storing precomputed numbers in the app."
        },
        {
          "title": "Hierarchical geo model",
          "choice": "Districts, taluks, hoblis and villages (rural) and zones, wards and localities (urban) form one tree in geo_area, with aliases for spelling variants and trigram indexes for fuzzy search. Every rate hangs off a node.",
          "alternatives": "Flat locality list keyed by name, which breaks on duplicate and misspelt names."
        },
        {
          "title": "Re-runnable, validated loads",
          "choice": "The loader rejects the whole file if any row is invalid, matches areas by name or alias, warns when a new name looks like a misspelling of an existing one (85% similarity), and replaces a batch on re-run.",
          "alternatives": "Append-only loads that duplicate data on retries."
        },
        {
          "title": "Database as the API",
          "choice": "The app reads public views and calls RPC functions through Neon's PostgREST-compatible Data API with a read-only token. Base tables sit in a private schema behind row-level security; only the owner's token can log new market rates, through a function that validates every value.",
          "alternatives": "A custom backend service, which would add hosting, cost and code to maintain."
        }
      ],
      "tradeoffs": [
        "The 2023 gazettes use legacy Kannada fonts that can't be extracted, so the parser reads rows by their English names and number patterns. Rows without an English name are skipped and logged.",
        "Market coverage is thin outside well-reported localities, so many areas show guidance plus a low-confidence estimate rather than a market range.",
        "Loads are run on demand from GitHub Actions rather than on a schedule, because guidance values change every few years."
      ],
      "atScale": [
        "Move from on-demand scripts to an orchestrated pipeline (e.g. Airflow or Dagster) with data-quality checks between stages.",
        "Add slowly changing history for guidance revisions so past valuations can be reproduced.",
        "Bring in registration transaction data, which would turn indicative ranges into evidence-based ones."
      ]
    },
    "dashadisha": {
      "problem": "Deliver consistent Vedic calculations across charts, dashas, panchang and matching.",
      "decision": "Separate Flutter presentation from a FastAPI calculation service powered by Swiss Ephemeris.",
      "tradeoff": "Interpretation can use optional LLM narration while deterministic rules remain available."
    },
    "shorelessdev": {
      "problem": "Remote data roles that are genuinely open to candidates in India are scattered across hundreds of company hiring systems, and general job boards are full of region-locked or stale postings.",
      "decision": "Pull directly from source hiring systems on a schedule, normalise and classify every role, and publish the result as a static JSON snapshot. There is no server to run.",
      "tradeoff": "Six-hourly batch freshness instead of real time, in exchange for zero hosting cost and no load on job boards from visitors.",
      "numbers": [
        [
          "248",
          "sources per run (company boards + feeds)"
        ],
        [
          "~800",
          "open roles in the feed"
        ],
        [
          "15+",
          "hiring-system adapters"
        ],
        [
          "6 h",
          "refresh interval; Workday daily"
        ]
      ],
      "decisions": [
        {
          "title": "Batch pipeline, static output",
          "choice": "A GitHub Actions cron job runs the Python pipeline every 6 hours and commits static/jobs.json. Render only serves files; the build explicitly refuses to re-fetch on the host, so job boards aren't hit twice.",
          "alternatives": "A Flask/FastAPI service querying sources per visit, which is slower, costs money and gets rate-limited."
        },
        {
          "title": "Source adapters behind one interface",
          "choice": "Each hiring system (Greenhouse, Lever, Ashby, SmartRecruiters, Workable, Workday, Oracle Recruiting Cloud, Eightfold, Avature) and each feed is an adapter returning raw postings. Companies are config: a slug per board.",
          "alternatives": "Scraping aggregator sites, which is fragile and duplicates listings."
        },
        {
          "title": "Rule-based classification",
          "choice": "Regex rules tag role family, seniority, the stack named in the description, supply-chain relevance and who can apply (India remote, India office, APAC, Worldwide, Unclear, Region-locked), with fallbacks that read the description when the location field is vague.",
          "alternatives": "An LLM per posting, which costs money per run and is harder to test and reproduce."
        },
        {
          "title": "Failure-aware freshness",
          "choice": "A board that answers is authoritative, so its closed roles disappear. Roles from searched feeds, or from a board that failed this run, are kept for up to 36 hours, so a rate limit doesn't wipe the feed.",
          "alternatives": "Replacing the snapshot wholesale each run, which empties the feed whenever a source fails."
        },
        {
          "title": "Parallel fetch with a source report",
          "choice": "16 worker threads fetch sources concurrently, and every run records per-source success, totals and kept counts alongside the jobs.",
          "alternatives": "Sequential fetching with silent failures."
        }
      ],
      "tradeoffs": [
        "Regex classification is transparent and free but misses unusual phrasing; the \"Unclear\" bucket makes that visible instead of guessing.",
        "Workday sites are slow and rate-limit aggressively, so they run in a separate daily job whose result is merged if it is under three days old.",
        "Saves and the application pipeline live in the browser: private and free, but not synced across devices."
      ],
      "atScale": [
        "Land raw postings in object storage and model them in a warehouse with history, enabling time-series questions such as how long roles stay open.",
        "Add source-level SLAs and alerting on the per-source report rather than reading logs.",
        "Evaluate an LLM classifier against the rules on a labelled sample before switching."
      ]
    },
    "hodlr": {
      "problem": "Bring market data, portfolio monitoring and reporting into one lightweight companion.",
      "decision": "Reuse web screens in a PWA and Android native shell, with local portfolio data.",
      "tradeoff": "Local-first storage improves privacy but requires users to manage their own backups."
    },
    "done-and-dusted": {
      "problem": "Tasks lived in Google Keep notes, which have no due times, reminders or a sense of what is late.",
      "decision": "One framework-free JavaScript codebase that ships as an installable web app and an Android app, with all data on the device.",
      "tradeoff": "No server or account keeps it private and free to run, but there is no automatic sync between devices.",
      "numbers": [
        [
          "1",
          "codebase for web and Android (iOS prepared)"
        ],
        [
          "0",
          "servers or accounts"
        ],
        [
          "27",
          "unit tests on the core logic"
        ],
        [
          "7",
          "themes"
        ]
      ],
      "decisions": [
        {
          "title": "Plain JavaScript with Vite",
          "choice": "No UI framework: plain modules bundled by Vite, with the logic (date parsing, repeats, categories) kept in a DOM-free core module that is unit-tested.",
          "alternatives": "React or a similar framework, which adds weight for a small app."
        },
        {
          "title": "Capacitor for native apps",
          "choice": "Capacitor wraps the same web app in a native shell for phone features such as local notifications with action buttons, haptics and speech recognition. GitHub Actions builds the APK.",
          "alternatives": "A separate native app, which doubles the code."
        },
        {
          "title": "Dictation without AI",
          "choice": "Speech is turned into text by the phone's or browser's recogniser, then a rule-based parser splits it into tasks with dates, categories and priority. No API key or AI service is involved.",
          "alternatives": "An LLM call per dictation, which adds cost, latency and a key."
        },
        {
          "title": "Reminders that fit each platform",
          "choice": "On phones, scheduled local notifications fire when the app is closed and carry Done and +1 hour buttons. On the web, the app chimes while open and can export a calendar file for alerts when it is closed.",
          "alternatives": "Push notifications, which need a server."
        }
      ],
      "tradeoffs": [
        "Web reminders can't fire when the browser is closed, so the app offers calendar export instead.",
        "Backups are manual JSON files.",
        "The rule-based parser handles common phrasing but not every way people speak."
      ],
      "atScale": [
        "Add optional end-to-end encrypted sync.",
        "Publish to the Play Store and App Store with signed builds.",
        "Add usage analytics, with consent, to see which features people use."
      ]
    },
    "tradeprint": {
      "problem": "Help a trader discover which setups and habits improve or damage performance, without requiring a hosted trading account.",
      "decision": "Keep the journal local-first in IndexedDB, isolate analytics and tradebook parsing in testable JavaScript modules, and make Drive sync and provider-key AI review opt-in.",
      "tradeoff": "Single-user local storage protects autonomy but requires backup or optional OAuth sync. Broker imports are not yet validated against real exports, and estimated charges differ from actual broker charges."
    },
    "reachloop": {
      "problem": "A photographer reviving an Instagram account needs to post consistently and learn what works, without becoming a full-time marketer or paying for social media tools.",
      "decision": "One self-contained HTML file that runs both as an installable phone app and inside Claude, with AI features routed through a small serverless function.",
      "tradeoff": "Results are logged by hand from Instagram Insights instead of an API integration, which keeps the app simple and avoids Meta app review.",
      "numbers": [
        [
          "1",
          "HTML file for the whole app"
        ],
        [
          "2",
          "runtimes: phone PWA and Claude"
        ],
        [
          "1080×1920",
          "MP4 reels built in the browser"
        ],
        [
          "20",
          "photos per post"
        ]
      ],
      "decisions": [
        {
          "title": "One file, two runtimes",
          "choice": "The same index.html detects where it runs. As a PWA it stores data in IndexedDB and works offline; inside Claude it uses the artifact runtime for sync between devices, photo storage and AI.",
          "alternatives": "Separate mobile and desktop apps."
        },
        {
          "title": "Secrets stay server-side",
          "choice": "In the phone app, AI requests go to a Cloudflare Pages Function that holds the Gemini key. The app sends a passcode the owner chooses, and AI features stay hidden until one is entered.",
          "alternatives": "Putting an API key in the browser."
        },
        {
          "title": "Media processing in the browser",
          "choice": "Camera data and GPS are read from the files, crops and borders are applied locally, and reels are rendered to MP4 in the browser.",
          "alternatives": "Server-side image and video processing."
        },
        {
          "title": "A feedback loop from real results",
          "choice": "After posting, the owner logs Insights numbers. Rates per reach feed back into captions, reach checks and the weekly plan.",
          "alternatives": "Generic best-practice tips with no feedback from the account itself."
        }
      ],
      "tradeoffs": [
        "Manual result logging takes discipline.",
        "A single file is easy to deploy but harder to maintain as features grow.",
        "Phone and Claude data stay separate unless moved with a backup file."
      ],
      "atScale": [
        "Use the Instagram Graph API for results once there are enough users to justify app review.",
        "Split the single file into modules with a build step and tests.",
        "Add per-user authentication in place of a shared passcode."
      ]
    },
    "annotated": {
      "problem": "Technical videos are a poor study format: the useful ideas, commands and links are buried in an hour of footage and forgotten a week later.",
      "decision": "Turn each video into a structured study guide with a two-pass AI pipeline, verify what the model says against the transcript, and keep everything in a local library with spaced repetition.",
      "tradeoff": "Running entirely in the browser with the user's own Gemini key means no backend or hosting cost, but each person has to bring a key.",
      "numbers": [
        [
          "2",
          "AI passes: extraction, then grounded web check"
        ],
        [
          "±90 s",
          "window for snapping timestamps to the transcript"
        ],
        [
          "SM-2",
          "spaced-repetition schedule for flashcards"
        ],
        [
          "0",
          "servers: static page + MV3 extension"
        ]
      ],
      "decisions": [
        {
          "title": "Separate extraction from web research",
          "choice": "The first pass uses JSON mode with a fixed schema and no web access. A second pass uses Google Search grounding and a simple line format, so every caveat, reading or next step carries its sources, and anything unsourced is labelled \"No source found\".",
          "alternatives": "One prompt that extracts and researches at once, which mixes video facts with web facts and loses source attribution."
        },
        {
          "title": "Verify the model against the source",
          "choice": "Quotes are kept only if they appear word for word in the transcript, timestamps snap to the best-matching transcript line, and links are merged from the description, transcript and AI output, de-duplicated and restricted to http/https.",
          "alternatives": "Trusting model output as-is."
        },
        {
          "title": "Normalise everything through one validator",
          "choice": "normalizeVideo() validates and coerces every record and also reads the v1 schema, so older saved guides keep working after the schema changed.",
          "alternatives": "Version-specific rendering code."
        },
        {
          "title": "Local-first storage",
          "choice": "Guides, notes, flashcard schedules, chats and recorded audio recaps live in IndexedDB; localStorage holds only settings. The extension hands videos to the web app or a batch queue.",
          "alternatives": "A hosted database with accounts, which adds cost and privacy obligations."
        }
      ],
      "tradeoffs": [
        "Scanned PDFs without a text layer go to Gemini directly, so their quotes can't be verified; the record says so.",
        "Data lives in one browser unless exported.",
        "Quality depends on Gemini model availability on the user's key; the app reads the model list from the API rather than hard-coding it."
      ],
      "atScale": [
        "Move the AI calls behind a gateway with caching and usage limits, so learners don't need their own key.",
        "Add accounts with optional sync, keeping local-first as the default.",
        "Track extraction quality per model with a small evaluation set of videos."
      ]
    },
    "trove": {
      "problem": "Useful things on a phone (screenshots, links, receipts, voice notes) end up scattered across apps and are hard to find or act on later.",
      "decision": "Capture everything into one on-device database, extract text locally first, and call cloud AI models only when asked, with the user's own keys.",
      "tradeoff": "Local-first storage protects privacy and avoids a backend, but there is no cross-device sync.",
      "numbers": [
        [
          "11",
          "database schema versions, with migrations"
        ],
        [
          "3",
          "AI models queried side by side"
        ],
        [
          "62",
          "test files"
        ],
        [
          "0",
          "cloud storage: memories stay on the device"
        ]
      ],
      "decisions": [
        {
          "title": "Native Android, not a web wrapper",
          "choice": "Kotlin and Jetpack Compose give access to the share sheet, a floating capture key, a Quick Settings tile, screen capture and background work, which a web app can't reach.",
          "alternatives": "A PWA or cross-platform wrapper with weaker system integration."
        },
        {
          "title": "Process on the device first",
          "choice": "ML Kit reads text from screenshots and receipts locally before any optional cloud call, so raw images never need to leave the phone.",
          "alternatives": "Sending every image to a cloud vision model."
        },
        {
          "title": "Bring-your-own-key, multiple models",
          "choice": "API keys for Gemini, OpenAI and Perplexity are kept in EncryptedSharedPreferences. Ask mode sends the same question, grounded in saved memories, to all three and shows the answers side by side.",
          "alternatives": "One vendor, or a hosted proxy holding a shared key."
        },
        {
          "title": "Schema changes tested on an emulator",
          "choice": "Room migrations carry the database across 11 versions. A CI workflow installs an older build, saves a card, upgrades to the new build and checks the card survived and the app didn't crash.",
          "alternatives": "Destructive migrations that wipe user data on upgrade."
        }
      ],
      "tradeoffs": [
        "Screen capture and overlay permissions need careful, user-triggered flows to meet Google Play policies.",
        "Answers depend on which keys the user adds.",
        "Backups are manual because there is no server."
      ],
      "atScale": [
        "Add optional end-to-end encrypted sync for people with more than one device.",
        "Move semantic search on-device with a small embedding model.",
        "Replace debug APK releases with signed, staged Play Store releases."
      ]
    },
    "repwise": {
      "problem": "Generic workout apps ignore health conditions, injuries and blood results, and AI-generated plans can suggest things that aren't safe for a particular person.",
      "decision": "A local-first app where deterministic rules set the safety limits and AI fills in the detail, with every AI answer validated and clamped before it is used.",
      "tradeoff": "Bring-your-own-key AI keeps it free and private, but the AI features need a Gemini key; the rules, logging and progression all work offline.",
      "numbers": [
        [
          "99",
          "exercises with start and finish photos"
        ],
        [
          "330+",
          "automated tests"
        ],
        [
          "13",
          "blood markers checked against typical ranges"
        ],
        [
          "0",
          "servers: data stays on the device"
        ]
      ],
      "decisions": [
        {
          "title": "Rules set the limits, AI fills in",
          "choice": "Health conditions, injuries, pregnancy stages and blood results cap effort and remove unsuitable exercises in code. Gemini plans are clamped to the same limits, and a \"Why this plan\" view explains what changed and why.",
          "alternatives": "Letting the AI decide everything, which is impossible to guarantee safe."
        },
        {
          "title": "Validate every AI response",
          "choice": "Model output goes through JSON schemas and a validation layer that parses, clamps and de-duplicates it, for example limiting food estimates to sensible ranges.",
          "alternatives": "Rendering model output directly."
        },
        {
          "title": "Progression that works offline",
          "choice": "Double progression is pure logic: hit the top of the rep range on every set and the next weight is suggested; fall short and it suggests backing off.",
          "alternatives": "Asking the AI after every session."
        },
        {
          "title": "Transparent usage",
          "choice": "A diagnostics screen records every Gemini call (tokens, response time, errors, estimated cost) without storing prompts, replies or the key.",
          "alternatives": "No visibility into AI usage or cost."
        }
      ],
      "tradeoffs": [
        "Browser storage can be evicted, so the app asks the browser to keep it and offers backups.",
        "Blood-report reading is a guide, not a diagnosis, and the app says so.",
        "Two people can share one phone, but not one profile across devices."
      ],
      "atScale": [
        "Move storage to IndexedDB with encrypted cloud backup.",
        "Have the safety rules reviewed by qualified professionals.",
        "Run AI calls through a gateway with per-user limits so users don't need their own key."
      ]
    },
    "skyband": {
      "problem": "Exploring live radio around the world is fun, but directories are full of dead or flaky streams, and most players look like spreadsheets.",
      "decision": "A map-first player over an open station directory that tests and skips bad streams automatically, delivered as a single static page with Android and browser-extension companions.",
      "tradeoff": "No backend and no API keys keep it free to run, but it depends on a community directory whose data quality varies.",
      "numbers": [
        [
          "276",
          "automated tests that gate every deploy"
        ],
        [
          "3",
          "surfaces: web, Android, browser extension"
        ],
        [
          "7 s",
          "stall guard before skipping a dead stream"
        ],
        [
          "0",
          "servers or API keys"
        ]
      ],
      "decisions": [
        {
          "title": "Resilient playback",
          "choice": "Native HLS on Safari and hls.js elsewhere, a 7-second stall guard that skips dead streams, and a playability score for each station.",
          "alternatives": "Playing whatever the directory returns and letting it fail."
        },
        {
          "title": "Single static file for the web app",
          "choice": "The whole web app is one index.html with no build step. Mapping uses D3 with Natural Earth data for the globe and Leaflet with keyless tiles for street and satellite views.",
          "alternatives": "A framework build with a backend proxy."
        },
        {
          "title": "Tests run against the real page",
          "choice": "Node's test runner loads the actual index.html into jsdom, with audio, maps and the network stubbed. A failing test blocks the GitHub Pages deploy.",
          "alternatives": "Manual testing."
        },
        {
          "title": "Separate apps that share the idea, not the code",
          "choice": "The Android app (Flutter) adds background playback, lock-screen controls and a home-screen widget; the browser extension keeps playing after its popup closes. Each lives in its own folder and doesn't affect the web deploy.",
          "alternatives": "Wrapping the web page as the only app."
        }
      ],
      "tradeoffs": [
        "The wake-up alarm only rings while a tab is open, because browsers can't wake a sleeping phone.",
        "\"Now playing\" track names exist only where stations publish an open feed.",
        "Three surfaces mean features can drift apart."
      ],
      "atScale": [
        "Cache and pre-score stations in a scheduled job, so dead streams are filtered before anyone tries them.",
        "Share core logic across surfaces as a package.",
        "Add privacy-friendly analytics to find which stations and features people use."
      ]
    }
  },
  "visibility": {
    "hidden": []
  },
  "profile": {
    "name": "Ramanan Srinivasan Venkat",
    "handle": "m4roon3d",
    "title": "Data Architect · Lead Data Engineer",
    "availability": "",
    "linkedin": "https://www.linkedin.com/in/ramanan-srinivasan-9a3b6669/",
    "email": "",
    "github": "https://github.com/m4roon3d",
    "resume": ""
  }
};
window.PORTFOLIO_PROJECTS = projects;
})();
