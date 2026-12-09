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
      "screenshot": "",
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
      "screenshot": "",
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
      "screenshot": "",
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
      "screenshot": "",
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
      "screenshot": "",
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
      "links": [],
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
        "Radio Browser API",
        "hls.js",
        "GitHub Pages",
        "Node.js"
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
          "Web / Android interface",
          "Tasks, Plan, Dashboard and Import"
        ],
        [
          "Core task engine",
          "Parsing, recurrence and prioritisation"
        ],
        [
          "Dexie + IndexedDB",
          "On-device tasks, backup and restore"
        ],
        [
          "Platform adapters",
          "Speech, haptics and file handling"
        ],
        [
          "Reminder engine",
          "Native local alerts / browser notifications"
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
          0,
          3
        ],
        [
          1,
          4
        ],
        [
          4,
          3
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
          "Installable PWA",
          "Create, grid, plan, reels and reach check"
        ],
        [
          "IndexedDB + share target",
          "Offline posts, settings and gallery imports"
        ],
        [
          "Cloudflare Pages Function",
          "Passcode-protected AI proxy"
        ],
        [
          "Gemini / optional fallback",
          "Captions, concepts and reach suggestions"
        ],
        [
          "Claude artifact runtime",
          "Alternative synced artifact experience"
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
          0,
          4
        ]
      ]
    },
    "annotated": {
      "nodes": [
        [
          "YouTube MV3 extension",
          "Video metadata and best-effort captions"
        ],
        [
          "Study-guide web app",
          "Understand, Act and Retain views"
        ],
        [
          "Gemini extraction + web check",
          "Structured analysis and source-grounded updates"
        ],
        [
          "IndexedDB library",
          "Saved guides, notes and review queue"
        ],
        [
          "Export / review",
          "Markdown, Anki, Obsidian and spaced repetition"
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
          3,
          4
        ]
      ]
    },
    "trove": {
      "nodes": [
        [
          "Android capture surfaces",
          "Share sheet, floating key, quick tile and voice"
        ],
        [
          "ML Kit OCR",
          "On-device screenshot and receipt text extraction"
        ],
        [
          "Room / SQLite",
          "Memories, collections, expenses and suggestions"
        ],
        [
          "Mind Pilot",
          "Ask / agent modes across BYOK providers"
        ],
        [
          "WorkManager digest",
          "Scheduled suggestions from recent memories"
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
          "React / Vite PWA",
          "Workout plans, logs, coach and exercise library"
        ],
        [
          "Local training state",
          "Profile, workouts, logs and backups"
        ],
        [
          "Progression engine",
          "Offline double-progression suggestions"
        ],
        [
          "Gemini AI coach",
          "BYOK plans, Q&A and optional photo form checks"
        ],
        [
          "Exercise animation UI",
          "Parametric exercise demonstrations"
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
          0,
          3
        ],
        [
          0,
          4
        ]
      ]
    },
    "skyband": {
      "nodes": [
        [
          "Single-page radio UI",
          "Floating search dock and player"
        ],
        [
          "Interactive maps",
          "D3 globe, Leaflet street/satellite and day/night"
        ],
        [
          "Radio Browser API",
          "Nearby and worldwide station discovery"
        ],
        [
          "Stream playback",
          "Native HLS / hls.js with stall recovery"
        ],
        [
          "Static GitHub Pages",
          "Test-gated deployment with no backend"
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
        "Vite + JavaScript UI",
        "Tasks · Plan · Dashboard · Import"
      ],
      [
        "Core + Dexie storage",
        "Date parsing · recurrence · offline data"
      ],
      [
        "Capacitor platform layer",
        "Android native shell · speech · haptics"
      ],
      [
        "Notification adapters",
        "Native scheduled reminders · web alerts"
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
        "PWA / Claude artifact",
        "Two runtimes for planning and creating posts"
      ],
      [
        "Local workspace store",
        "Per-account posts, brand settings and results"
      ],
      [
        "Cloudflare AI function",
        "Server-side Gemini key and passcode gate"
      ],
      [
        "Export + Instagram share",
        "Slides, MP4 reels and native share sheet"
      ]
    ],
    "annotated": [
      [
        "YouTube capture",
        "Extension transfers metadata and transcript"
      ],
      [
        "Analysis pipeline",
        "Gemini extraction, link checks and timestamps"
      ],
      [
        "Study library",
        "IndexedDB guides, notes and search"
      ],
      [
        "Retention workflow",
        "SM-2 flashcards, quiz and exports"
      ]
    ],
    "trove": [
      [
        "Kotlin + Compose",
        "Native Android capture and memory screens"
      ],
      [
        "ML Kit + SpeechRecognizer",
        "Local OCR and voice transcription"
      ],
      [
        "Room persistence",
        "On-device memory, receipts and collections"
      ],
      [
        "Mind Pilot + WorkManager",
        "Optional multi-model reasoning and daily digest"
      ]
    ],
    "repwise": [
      [
        "React + Vite PWA",
        "Personal coach, workout log and exercise library"
      ],
      [
        "Local progression logic",
        "Offline rep targets and load suggestions"
      ],
      [
        "Gemini BYOK integration",
        "Coach chat, plan generation and photo form help"
      ],
      [
        "Exercise animations",
        "20 animation patterns across 68 exercises"
      ]
    ],
    "skyband": [
      [
        "Static HTML / JavaScript app",
        "Search, map modes, playback and explore"
      ],
      [
        "D3 + Leaflet map layer",
        "Globe, flat, street and satellite views"
      ],
      [
        "Radio Browser + stream player",
        "Station search, HLS playback and failover"
      ],
      [
        "GitHub Actions + Pages",
        "Automated tests before static deployment"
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
      "problem": "Make daily and weekly task planning reliable on a phone, including offline use, repeat schedules and timely reminders, without requiring an account.",
      "decision": "Share framework-free JavaScript modules between a Vite PWA and a Capacitor Android app; keep task data in IndexedDB via Dexie, separate pure task logic from platform adapters, and use native local notifications for closed-app reminders.",
      "tradeoff": "Local-only data avoids a backend and account system but does not sync across devices; users transfer JSON backups. Browser reminders are more limited when the web app is closed, and exact Android alarms may require additional permission."
    },
    "tradeprint": {
      "problem": "Help a trader discover which setups and habits improve or damage performance, without requiring a hosted trading account.",
      "decision": "Keep the journal local-first in IndexedDB, isolate analytics and tradebook parsing in testable JavaScript modules, and make Drive sync and provider-key AI review opt-in.",
      "tradeoff": "Single-user local storage protects autonomy but requires backup or optional OAuth sync. Broker imports are not yet validated against real exports, and estimated charges differ from actual broker charges."
    },
    "reachloop": {
      "problem": "Help photographers and small brands post consistently and learn from results without requiring a full marketing platform.",
      "decision": "Ship a single-file offline-capable PWA with separate workspaces, plus a Cloudflare Pages Function that keeps the Gemini API key server-side; retain a Claude-artifact runtime for its native AI and storage features.",
      "tradeoff": "AI availability depends on configured secrets and providers. Insights are entered manually, and automated Instagram Graph API retrieval and publishing remain roadmap items."
    },
    "annotated": {
      "problem": "Turn passive tutorial watching into usable knowledge, practical actions and long-term retention.",
      "decision": "Use a static single-page app and MV3 extension, split extraction from web verification, and ground quotes and timestamps in available transcripts before saving guides for spaced-repetition review.",
      "tradeoff": "YouTube caption extraction is best-effort and can fail. AI analysis requires a user-supplied Gemini key; transcript-only basic extraction is available without one."
    },
    "trove": {
      "problem": "Capture fragmented personal information across Android apps and turn it into searchable memories and useful follow-up suggestions.",
      "decision": "Build Android-native capture entry points and local OCR around a Room database, keeping memories on-device while allowing user-supplied keys for optional Gemini, OpenAI and Perplexity reasoning.",
      "tradeoff": "System overlays and screen capture require explicit Android permissions. External AI calls are optional but send selected context to providers; the repository documents local storage rather than cross-device synchronization."
    },
    "repwise": {
      "problem": "Make personalised training plans and progression tracking accessible without an account or hosted fitness backend.",
      "decision": "Use a React/Vite installable PWA with offline progression logic, on-device training history and opt-in Gemini coaching through the user's own API key.",
      "tradeoff": "AI coaching and photo analysis require a configured external API and transmit selected inputs to Gemini. Local-first data requires user-managed backups rather than automatic cross-device synchronization."
    },
    "skyband": {
      "problem": "Make radio discovery feel geographic and exploratory while keeping live playback dependable.",
      "decision": "Use a single static HTML app with D3 and Leaflet map views, the public Radio Browser directory, browser-native audio and HLS fallback, plus a stream stall guard.",
      "tradeoff": "No backend or API keys simplifies deployment, but station availability and stream quality depend on external providers. Location-aware discovery requires browser permission and HTTPS."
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
