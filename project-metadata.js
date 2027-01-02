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
      "description": "A quest-based AI learning platform for data engineering and analytics, with interview preparation, coding exercises, certification exam prep, a concept library, grounded AI tutoring and AI agents (live mock interviewer, bug finder, study coach). Ships as a web app and an Android app.",
      "stack": [
        "Cloudflare D1",
        "RAG",
        "Workers AI",
        "JavaScript",
        "Cloudflare Workers",
        "Groq",
        "Gemini",
        "Android (Trusted Web Activity)"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://datakul.pages.dev/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/datakul/releases/latest"
        }
      ],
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
      "description": "An offline-first task planner with Google Keep import, speech dictation in English, Hinglish, Kannada and Tamil, recurring tasks, due-time and place-based reminders, weekly planning and a red/amber/green dashboard. Ships as an installable web app and Android app, with iOS preparation documented.",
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
      "description": "An Instagram workflow companion for photographers and product workspaces: edit photos, create branded carousels and collages, plan posts, prepare reels, inspect reach signals and learn from manually logged results.",
      "stack": [
        "JavaScript",
        "PWA",
        "IndexedDB",
        "Cloudflare Pages",
        "Cloudflare Functions",
        "Gemini",
        "OpenRouter",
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
      "description": "Transforms YouTube tutorials, podcasts and web articles into structured study guides with insights, action checklists, sourced links, claim and version checks, transcript-grounded Q&A, flashcards, quizzes and export formats. Includes library agents, optional sync across devices and an Android app.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "Chrome Extension MV3",
        "IndexedDB",
        "Gemini",
        "GitHub Pages",
        "SM-2",
        "Cloudflare Workers",
        "Cloudflare D1",
        "Capacitor",
        "Android"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/annotated/"
        },
        {
          "label": "Extension zip",
          "url": "https://m4roon3d.github.io/annotated/annotated-extension.zip"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/annotated/releases/tag/android-latest"
        }
      ],
      "screenshot": "assets/screens/annotated.webp",
      "private": false,
      "kind": "Web app + extension + Android",
      "repoId": 1465013811,
      "rank": 7,
      "track": "product"
    },
    "trove": {
      "description": "A native Android personal AI memory hub for capturing shared content, screenshots and voice notes, organising local collections, reviewing expenses and asking multiple AI models about saved memories, with background agents (trips, gifts, renewals, weekend plans, recaps) that propose actions for approval. Comes with two companion apps, Meter Mate and Radar.",
      "stack": [
        "Kotlin",
        "Jetpack Compose",
        "Room",
        "SQLite",
        "ML Kit OCR",
        "WorkManager",
        "Gemini",
        "OpenAI",
        "Perplexity",
        "Open-Meteo",
        "WeatherAPI.com"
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
      "description": "A local-first AI workout coach that logs sets, recommends progressive overload, builds multi-week training blocks, plans nutrition and answers fitness questions using a user-provided Gemini key. Runs as a web app and an Android app with a lock-screen rest timer, home-screen widget, automatic backups and Health Connect sync.",
      "stack": [
        "React 19",
        "Vite",
        "JavaScript",
        "Gemini API",
        "PWA",
        "Vitest",
        "Local Storage",
        "Capacitor",
        "Android",
        "Health Connect"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/repwise/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/repwise/releases/tag/android-latest"
        }
      ],
      "screenshot": "",
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1468444708,
      "rank": 11,
      "track": "product"
    },
    "skyband": {
      "description": "A location-aware world radio player that combines an interactive globe and maps with searchable live radio stations, resilient streaming playback, ambient listening features and optional AI (describe a vibe, song ID, dead-station repair). The Android app adds Android Auto, Chromecast and rewind for live radio.",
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
        "Gemini",
        "Claude API",
        "Android Auto",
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
    },
    "dataloom": {
      "description": "A browser-based workbench for data engineers: model schemas, write source-to-target mappings with append, merge or SCD type 2 loads, preview the effect in DuckDB, and export warehouse SQL, dbt models and Airflow DAGs. Files and schemas stay on the machine.",
      "stack": [
        "TypeScript",
        "Next.js",
        "React",
        "DuckDB-Wasm",
        "Zustand",
        "IndexedDB",
        "Tailwind CSS",
        "Vitest",
        "PGlite",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/dataloom/"
        }
      ],
      "private": false,
      "kind": "PWA",
      "repoId": 1518144099,
      "rank": 14,
      "track": "data"
    },
    "datapantry": {
      "description": "A library of tested code recipes for data engineers, analysts and scientists in pandas, Polars, PySpark, SQL and Excel. Each recipe's test runs in the browser with Pyodide, and recipes can run on your own file, be timed against each other, or be exported as a script, Airflow DAG or notebook.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "Pyodide",
        "Python",
        "pandas",
        "Polars",
        "DuckDB",
        "sqlglot",
        "GitHub Actions",
        "GitHub Pages",
        "Gemini",
        "Claude API"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/datapantry/"
        }
      ],
      "private": false,
      "kind": "Web app",
      "repoId": 1489833891,
      "rank": 15,
      "track": "data"
    },
    "standfirst": {
      "description": "A news reader that checks the public feeds of about 700 outlets every five minutes, groups reports of the same event into one story, and shows who carries it and how reliable they are, with checked AI summaries and breaking-news alerts.",
      "stack": [
        "JavaScript",
        "Node.js",
        "HTML",
        "CSS",
        "GitHub Actions",
        "GitHub Pages",
        "Cloudflare Workers",
        "Workers AI",
        "Durable Objects",
        "Gemini",
        "Web Push",
        "Android (Java)"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/standfirst/"
        },
        {
          "label": "Android APK",
          "url": "https://m4roon3d.github.io/standfirst/standfirst.apk"
        }
      ],
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1511108149,
      "rank": 16,
      "track": "product"
    },
    "airside": {
      "description": "A flight radar, flight status tracker, fare scout and seat planner that runs entirely in the browser or as an Android app. It drafts passenger-rights claims for delays and sends alerts for followed flights and fare drops.",
      "stack": [
        "JavaScript",
        "React",
        "Vite",
        "Tailwind CSS",
        "globe.gl",
        "d3-geo",
        "Capacitor",
        "Gemini",
        "localStorage",
        "GitHub Actions",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/airside/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/airside/releases/latest"
        }
      ],
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1517378699,
      "rank": 17,
      "track": "product"
    },
    "farstone": {
      "description": "A world map for phone and desktop browsers with search, routes and turn-by-turn navigation, plus an Android app. India gets its own offline search index, Namma Metro planning, Kannada and Hindi, tolls and local traffic data.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "MapLibre GL JS",
        "Kotlin",
        "Python",
        "Cloudflare Workers",
        "Durable Objects",
        "Workers AI",
        "Valhalla",
        "GitHub Actions",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/farstone/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/farstone/releases/latest"
        }
      ],
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1508657644,
      "rank": 18,
      "track": "product"
    },
    "platemark": {
      "description": "A food diary for people who eat every cuisine. Log a meal from a photo, menu, label, barcode or voice, check the portions, and plan the week, with about 10,000 foods built in and everything stored on the device.",
      "stack": [
        "JavaScript",
        "React",
        "Vite",
        "Capacitor",
        "Vitest",
        "Gemini",
        "Open Food Facts",
        "ZXing",
        "Health Connect",
        "localStorage",
        "Python",
        "GitHub Actions",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/platemark/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/platemark/releases/tag/android-latest"
        }
      ],
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1508473750,
      "rank": 19,
      "track": "product"
    },
    "medfolio": {
      "description": "Keeps blood tests, scans and other medical reports in one place on your device. AI reads each report, and the app shows which lab markers are out of range, how they changed, and what to ask a doctor.",
      "stack": [
        "Flutter",
        "Dart",
        "Gemini",
        "Claude",
        "shared_preferences",
        "PBKDF2 + AES-GCM",
        "GitHub Actions",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/medfolio/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/medfolio/releases/latest"
        }
      ],
      "private": false,
      "kind": "Web + Android",
      "repoId": 1504943103,
      "rank": 20,
      "track": "product"
    },
    "cadence": {
      "description": "Voice dictation that turns what you say into clean writing. An Android voice keyboard types it into any app after a preview, a Windows tray app pastes it where you were typing, and a web app works in the browser.",
      "stack": [
        "Flutter",
        "Dart",
        "Kotlin",
        "JavaScript",
        "HTML",
        "CSS",
        "Gemini",
        "Whisper (transformers.js)",
        "Service worker",
        "GitHub Actions",
        "GitHub Pages",
        "Inno Setup"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/cadence/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/cadence/releases/tag/android-latest"
        },
        {
          "label": "Windows .exe",
          "url": "https://github.com/m4roon3d/cadence/releases/tag/windows-latest"
        }
      ],
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1505606722,
      "rank": 21,
      "track": "product"
    },
    "papertrail": {
      "description": "A private PDF workbench for the web and Android. Merge, split, compress, scan, sign, redact and OCR PDFs entirely on the device, with no upload, sign-in or limits, and it works offline.",
      "stack": [
        "TypeScript",
        "React",
        "Vite",
        "PDF.js",
        "pdf-lib",
        "MuPDF.js",
        "OpenCV.js",
        "Tesseract.js",
        "Capacitor",
        "IndexedDB",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/papertrail/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/papertrail/releases/latest"
        }
      ],
      "private": false,
      "kind": "PWA + Android",
      "repoId": 1516045954,
      "rank": 22,
      "track": "product"
    },
    "pullquote": {
      "description": "A daily tech news edition built from trending GitHub repositories. An hourly scanner ranks repos by star velocity, reads their READMEs and issues, and files short stories with a verdict and notes from real issues, published as a static site and an Android app.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "Node.js",
        "GitHub Actions",
        "GitHub REST API",
        "Gemini",
        "OpenAI-compatible API",
        "Capacitor",
        "Android",
        "Playwright",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/pullquote/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/pullquote/releases/latest"
        }
      ],
      "private": false,
      "kind": "Web + Android",
      "repoId": 1519486323,
      "rank": 23,
      "track": "product"
    },
    "vouch": {
      "description": "A private CV builder where every line must trace back to a fact in your own evidence bank. It scores CVs with explained rules, tailors them to job ads, and tracks applications, all in the browser.",
      "stack": [
        "TypeScript",
        "React",
        "Vite",
        "react-pdf",
        "PDF.js",
        "docx",
        "mammoth",
        "Gemini",
        "Google Drive API",
        "localStorage",
        "Vitest",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/vouch/"
        }
      ],
      "private": false,
      "kind": "Web app",
      "repoId": 1509432913,
      "rank": 24,
      "track": "product"
    },
    "lumenworks": {
      "description": "A free multi-track video editor that runs in the browser on desktop and Android, for reels, shorts and long-form videos. Media and projects stay on the device and export is recorded in the browser.",
      "stack": [
        "JavaScript",
        "HTML",
        "CSS",
        "Canvas 2D",
        "WebGL2",
        "Web Audio",
        "MediaRecorder",
        "IndexedDB",
        "Capacitor",
        "GitHub Actions",
        "GitHub Pages"
      ],
      "links": [
        {
          "label": "Live app",
          "url": "https://m4roon3d.github.io/lumenworks/"
        },
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/lumenworks/releases/latest"
        }
      ],
      "private": false,
      "kind": "Web + Android",
      "repoId": 1505132348,
      "rank": 25,
      "track": "product"
    },
    "metermate": {
      "description": "An Android app that tracks your electricity bill through the month. Snap the meter and Gemini reads the kWh, and the app projects the cycle's units and bill and warns before you pass your Gruha Jyothi free units.",
      "stack": [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "WorkManager",
        "OkHttp",
        "Gemini",
        "SharedPreferences",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "Android APK",
          "url": "https://github.com/m4roon3d/metermate/releases/latest"
        }
      ],
      "private": false,
      "kind": "Android app",
      "repoId": 1501383916,
      "rank": 26,
      "track": "product"
    },
    "jetkit": {
      "description": "A single Windows .exe that explains in plain words why a PC is slow, lets you switch startup apps, services and tasks off, and applies 12 Windows tweaks with a full undo.",
      "stack": [
        "Go",
        "WebView2",
        "Win32 API",
        "Windows Registry",
        "PowerShell",
        "HTML",
        "JavaScript",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "Windows .exe",
          "url": "https://github.com/m4roon3d/jetkit/releases/latest"
        }
      ],
      "private": false,
      "kind": "Windows app",
      "repoId": 1503092773,
      "rank": 27,
      "track": "product"
    },
    "sweepkit": {
      "description": "A small, safe declutter tool for Windows 10/11 in a single .exe. It measures and empties caches that rebuild themselves, finds build folders in code projects, and shows what is using disk space.",
      "stack": [
        "Go",
        "HTML",
        "JavaScript",
        "PowerShell",
        "go-winres",
        "GitHub Actions"
      ],
      "links": [
        {
          "label": "Windows .exe",
          "url": "https://github.com/m4roon3d/sweepkit/releases/latest"
        }
      ],
      "private": false,
      "kind": "Windows app",
      "repoId": 1502004428,
      "rank": 28,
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
          "Keyword + embedding match on 303 cards",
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
    },
    "dataloom": {
      "nodes": [
        [
          "File intake",
          "CSV, Parquet, Excel, X12 EDI, PowerCenter XML, DDL",
          0
        ],
        [
          "Workspace store",
          "Zustand + localStorage; file contents in IndexedDB",
          1
        ],
        [
          "DuckDB-Wasm",
          "Uploaded rows, or synthetic rows consistent across FKs",
          2
        ],
        [
          "Mappings & loads",
          "Column rules; append, full, merge, SCD2; dry run",
          2
        ],
        [
          "Pipelines & lineage",
          "Steps in dependency waves; column-level graph",
          3
        ],
        [
          "Warehouse exports",
          "5 dialects; load SQL, dbt, Airflow DAG, mapping sheet",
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
          1,
          3
        ],
        [
          3,
          2
        ],
        [
          3,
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
    "datapantry": {
      "nodes": [
        [
          "Built-in recipes",
          "30 recipes, 38 variants, inside index.html",
          0
        ],
        [
          "Weekly picks",
          "picks/*.json, validated by tools/pantry.py",
          0
        ],
        [
          "Monthly health check",
          "Actions reruns every test on latest libraries",
          1
        ],
        [
          "Single-page app",
          "Search, playbooks; user's pantry in localStorage",
          1
        ],
        [
          "Pyodide web worker",
          "Run test, run on my file, race versions",
          2
        ],
        [
          "Optional AI calls",
          "User's Gemini or Anthropic key, from the browser",
          2
        ],
        [
          "Exports",
          "CLI script, Airflow DAG, notebook; SQL via sqlglot",
          3
        ]
      ],
      "edges": [
        [
          0,
          3
        ],
        [
          1,
          3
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
          3,
          4
        ],
        [
          3,
          5
        ],
        [
          3,
          6
        ]
      ]
    },
    "standfirst": {
      "nodes": [
        [
          "Outlet feeds",
          "698 outlets, 968 feeds, robots.txt respected",
          0
        ],
        [
          "Collector",
          "GitHub Actions every 5 min; polite fetch, back-off",
          1
        ],
        [
          "Match & edition",
          "Rare shared words; rank by trusted outlets",
          2
        ],
        [
          "AI texts",
          "Gemini / Workers AI write, rules + 2nd model check",
          2
        ],
        [
          "Static JSON on Pages",
          "Editions, week, search, breaking.json",
          3
        ],
        [
          "Reader app",
          "Plain JS PWA; Android shell reads the same site",
          4
        ],
        [
          "Cloudflare Workers",
          "Web Push alerts, Ask the news, 5-min timer",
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
          3,
          4
        ],
        [
          2,
          4
        ],
        [
          4,
          5
        ],
        [
          4,
          6
        ],
        [
          6,
          5
        ]
      ]
    },
    "airside": {
      "nodes": [
        [
          "Web app",
          "React + Vite, five tabs, on GitHub Pages",
          0
        ],
        [
          "Android app",
          "Capacitor shell; native HTTP gets past CORS",
          0
        ],
        [
          "Live APIs",
          "OpenSky, ADSB.lol, AeroDataBox, SerpApi, Open-Meteo",
          1
        ],
        [
          "Demo & offline maths",
          "Simulated traffic, fare estimates, sun path",
          1
        ],
        [
          "Gemini (own key)",
          "Fare query parsing, claim email; local fallback",
          1
        ],
        [
          "localStorage",
          "Keys, TTL cache, followed flights, fare watches",
          2
        ],
        [
          "Alert checker",
          "watchcore.js in a tab or the Background Runner",
          3
        ]
      ],
      "edges": [
        [
          1,
          0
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
          2,
          5
        ],
        [
          5,
          6
        ],
        [
          6,
          2
        ]
      ]
    },
    "farstone": {
      "nodes": [
        [
          "Android app",
          "Kotlin shell: GPS, voice, Android Auto, watch",
          0
        ],
        [
          "Web app",
          "One page joined from plain JS; nine themes",
          0
        ],
        [
          "Search index",
          "OSM + Overture cells, built monthly",
          1
        ],
        [
          "Open map services",
          "Tiles, Valhalla/OSRM, Transitous, weather",
          1
        ],
        [
          "Offline areas",
          "Per-state map, roads and search packs",
          1
        ],
        [
          "Cloudflare Worker",
          "Encrypted sync, road reports, traffic, Ask",
          2
        ],
        [
          "Workers AI",
          "Gemma 4, Qwen behind it; question to a strict wish",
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
          4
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
          5
        ],
        [
          5,
          6
        ]
      ]
    },
    "platemark": {
      "nodes": [
        [
          "Capture",
          "Photo, menu, label, barcode, voice, text",
          0
        ],
        [
          "Gemini (own key)",
          "Names foods and portions, no arithmetic",
          1
        ],
        [
          "Food database",
          "9,990 foods: USDA, INDB, own recipes",
          1
        ],
        [
          "Check screen",
          "Portions and oil; database numbers win",
          2
        ],
        [
          "Read-only links",
          "Repwise, medfolio, Health Connect",
          2
        ],
        [
          "On-device diary",
          "localStorage: log, plans, recipes, streak",
          3
        ],
        [
          "Share links",
          "Recipe or plan compressed into the URL",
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
          1,
          3
        ],
        [
          2,
          3
        ],
        [
          3,
          5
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
    "medfolio": {
      "nodes": [
        [
          "Add a record",
          "PDF, one or more photos, or pasted text",
          0
        ],
        [
          "AI read",
          "Gemini or Claude, own key; lab test or scan",
          1
        ],
        [
          "Check & fix",
          "Correct value, unit or range before saving",
          2
        ],
        [
          "On-device store",
          "Records per person in shared_preferences",
          3
        ],
        [
          "Marker trends",
          "Units aligned: mg/dL and mmol/L on one line",
          4
        ],
        [
          "Views & outputs",
          "Attention, tests due, AI brief, doctor PDF",
          5
        ],
        [
          "Backup file",
          "Optional passphrase; moves data phone ↔ web",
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
          3,
          4
        ],
        [
          4,
          5
        ],
        [
          3,
          6
        ]
      ]
    },
    "cadence": {
      "nodes": [
        [
          "Voice keyboard & bubble",
          "Android keyboard; optional bubble beside any keyboard",
          0
        ],
        [
          "Web app & Windows tray",
          "Installable page; Ctrl+Shift+Space on Windows",
          0
        ],
        [
          "Hearing",
          "Phone or browser speech, on-device, or Gemini audio",
          1
        ],
        [
          "Rule cleanup",
          "Fillers, self-corrections, spoken punctuation; no AI",
          2
        ],
        [
          "Gemini styling",
          "Style per place: message, email, note, code",
          2
        ],
        [
          "Preview & insert",
          "Writes into the text box, or copies",
          3
        ],
        [
          "Local store",
          "One private JSON file; localStorage + IndexedDB on web",
          3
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
          3,
          5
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
    "papertrail": {
      "nodes": [
        [
          "Open or share in",
          "File picker, camera, Android Open with / Share",
          0
        ],
        [
          "Page workspace",
          "React; reorder, turn, merge, undo",
          1
        ],
        [
          "pdf-lib + PDF.js",
          "Rebuild documents, draw pages, marks, forms",
          2
        ],
        [
          "MuPDF worker",
          "Passwords, compression, redaction, PDF/A",
          2
        ],
        [
          "Scan + OCR",
          "OpenCV edges, Tesseract text layer, 13 languages",
          2
        ],
        [
          "Save out",
          "Download, Android Save as, share back",
          3
        ],
        [
          "IndexedDB",
          "Recents, recipes, signatures, OCR data",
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
          1,
          4
        ],
        [
          2,
          5
        ],
        [
          3,
          5
        ],
        [
          4,
          5
        ],
        [
          1,
          6
        ]
      ]
    },
    "pullquote": {
      "nodes": [
        [
          "Hourly scanner",
          "GitHub Actions at :17 UTC; queues its next run",
          0
        ],
        [
          "Search & rank",
          "9 desks; star velocity from data/history.json",
          1
        ],
        [
          "Story writer",
          "README + top issues; Gemini, OpenAI or automatic draft",
          2
        ],
        [
          "Checks",
          "Output validation, lookalike guard, check-feed.mjs",
          2
        ],
        [
          "feed.json + editions",
          "Committed each run; 120 days of past editions",
          3
        ],
        [
          "Static site",
          "GitHub Pages: front page, desks, reader, scan a repo",
          4
        ],
        [
          "Android app",
          "Capacitor; reads live feed, alerts, home widget",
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
          3,
          4
        ],
        [
          4,
          5
        ],
        [
          4,
          6
        ]
      ]
    },
    "vouch": {
      "nodes": [
        [
          "Import",
          "PDF, Word or text CV, read in the browser",
          0
        ],
        [
          "Evidence bank",
          "Facts, each with a proof note",
          1
        ],
        [
          "Master CVs",
          "Bullets reference a factId; scored out of 100",
          2
        ],
        [
          "Tailor + Gemini",
          "Job ad match; unbacked rewordings dropped",
          2
        ],
        [
          "Job tracker",
          "Six stages, sent-copy frozen at Applied",
          3
        ],
        [
          "PDF / Word export",
          "15 templates; PDF read back to check text",
          3
        ],
        [
          "Storage",
          "localStorage, optional drive.file copy",
          1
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
          3,
          4
        ],
        [
          2,
          5
        ],
        [
          3,
          5
        ],
        [
          1,
          6
        ]
      ]
    },
    "lumenworks": {
      "nodes": [
        [
          "Import",
          "Local video, audio and images; nothing uploaded",
          0
        ],
        [
          "IndexedDB store",
          "media and kv stores on the device",
          1
        ],
        [
          "Timeline",
          "Multi-track edits, keyframes, multicam",
          1
        ],
        [
          "Canvas compositor",
          "Canvas 2D; WebGL2 for .cube LUTs",
          2
        ],
        [
          "Web Audio graph",
          "EQ, cleanup, ducking, loudness",
          2
        ],
        [
          "MediaRecorder export",
          "Canvas stream + audio, real time",
          3
        ],
        [
          "Android shell",
          "Capacitor: save, share, keep awake",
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
        ],
        [
          5,
          6
        ]
      ]
    },
    "metermate": {
      "nodes": [
        [
          "Meter or bill photo",
          "Camera, or type the reading in",
          0
        ],
        [
          "Gemini read",
          "JSON answer; falls back across 3 model ids",
          1
        ],
        [
          "Sanity check",
          "Flags readings that go backwards or jump",
          2
        ],
        [
          "Local store",
          "Readings, bills, plan per meter",
          2
        ],
        [
          "Bill math",
          "Units a day, projection, estimate, free-unit budget",
          3
        ],
        [
          "Tabs",
          "Today, Usage, Appliances, Bills, Settings",
          4
        ],
        [
          "Daily worker",
          "Over-limit warning; nudge after 3 days",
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
          0,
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
        ],
        [
          4,
          6
        ]
      ]
    },
    "jetkit": {
      "nodes": [
        [
          "Jetkit.exe",
          "Go, no install; asks for admin only when needed",
          0
        ],
        [
          "WebView2 window",
          "ui.html; browser tab fallback with token",
          1
        ],
        [
          "Performance sampler",
          "NtQuerySystemInformation + PDH over 1.5 s",
          2
        ],
        [
          "Startup + tuning",
          "Run keys, services, tasks, 12 registry tweaks",
          2
        ],
        [
          "Health checks",
          "Disk, RAM, drivers, uptime; score out of 100",
          2
        ],
        [
          "Undo store",
          "Original values in %LOCALAPPDATA%\\Jetkit\\undo.json",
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
          1,
          4
        ],
        [
          3,
          5
        ]
      ]
    },
    "sweepkit": {
      "nodes": [
        [
          "Sweepkit.exe",
          "Go, no install, no dependencies",
          0
        ],
        [
          "Local web server",
          "127.0.0.1 only; per-run token on every call",
          1
        ],
        [
          "Browser UI",
          "ui.html: Caches, Build junk, Disk usage",
          1
        ],
        [
          "Cache scanner",
          "26 known cache folders + browser profiles",
          2
        ],
        [
          "Project scanner",
          "Build folders matched to their project file",
          2
        ],
        [
          "Safe delete",
          "Refuses roots and system folders; skips links",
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
          1,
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
        "Keyword + embedding match on 303 cards"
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
    ],
    "dataloom": [
      [
        "File intake",
        "CSV, Parquet, Excel, X12 EDI, PowerCenter XML, DDL"
      ],
      [
        "Workspace store",
        "Zustand + localStorage; file contents in IndexedDB"
      ],
      [
        "DuckDB-Wasm",
        "Uploaded rows, or synthetic rows consistent across FKs"
      ],
      [
        "Mappings & loads",
        "Column rules; append, full, merge, SCD2; dry run"
      ],
      [
        "Pipelines & lineage",
        "Steps in dependency waves; column-level graph"
      ],
      [
        "Warehouse exports",
        "5 dialects; load SQL, dbt, Airflow DAG, mapping sheet"
      ]
    ],
    "datapantry": [
      [
        "Built-in recipes",
        "30 recipes, 38 variants, inside index.html"
      ],
      [
        "Weekly picks",
        "picks/*.json, validated by tools/pantry.py"
      ],
      [
        "Monthly health check",
        "Actions reruns every test on latest libraries"
      ],
      [
        "Single-page app",
        "Search, playbooks; user's pantry in localStorage"
      ],
      [
        "Pyodide web worker",
        "Run test, run on my file, race versions"
      ],
      [
        "Optional AI calls",
        "User's Gemini or Anthropic key, from the browser"
      ],
      [
        "Exports",
        "CLI script, Airflow DAG, notebook; SQL via sqlglot"
      ]
    ],
    "standfirst": [
      [
        "Outlet feeds",
        "698 outlets, 968 feeds, robots.txt respected"
      ],
      [
        "Collector",
        "GitHub Actions every 5 min; polite fetch, back-off"
      ],
      [
        "Match & edition",
        "Rare shared words; rank by trusted outlets"
      ],
      [
        "AI texts",
        "Gemini / Workers AI write, rules + 2nd model check"
      ],
      [
        "Static JSON on Pages",
        "Editions, week, search, breaking.json"
      ],
      [
        "Reader app",
        "Plain JS PWA; Android shell reads the same site"
      ],
      [
        "Cloudflare Workers",
        "Web Push alerts, Ask the news, 5-min timer"
      ]
    ],
    "airside": [
      [
        "Web app",
        "React + Vite, five tabs, on GitHub Pages"
      ],
      [
        "Android app",
        "Capacitor shell; native HTTP gets past CORS"
      ],
      [
        "Live APIs",
        "OpenSky, ADSB.lol, AeroDataBox, SerpApi, Open-Meteo"
      ],
      [
        "Demo & offline maths",
        "Simulated traffic, fare estimates, sun path"
      ],
      [
        "Gemini (own key)",
        "Fare query parsing, claim email; local fallback"
      ],
      [
        "localStorage",
        "Keys, TTL cache, followed flights, fare watches"
      ],
      [
        "Alert checker",
        "watchcore.js in a tab or the Background Runner"
      ]
    ],
    "farstone": [
      [
        "Android app",
        "Kotlin shell: GPS, voice, Android Auto, watch"
      ],
      [
        "Web app",
        "One page joined from plain JS; nine themes"
      ],
      [
        "Search index",
        "OSM + Overture cells, built monthly"
      ],
      [
        "Open map services",
        "Tiles, Valhalla/OSRM, Transitous, weather"
      ],
      [
        "Offline areas",
        "Per-state map, roads and search packs"
      ],
      [
        "Cloudflare Worker",
        "Encrypted sync, road reports, traffic, Ask"
      ],
      [
        "Workers AI",
        "Gemma 4, Qwen behind it; question to a strict wish"
      ]
    ],
    "platemark": [
      [
        "Capture",
        "Photo, menu, label, barcode, voice, text"
      ],
      [
        "Gemini (own key)",
        "Names foods and portions, no arithmetic"
      ],
      [
        "Food database",
        "9,990 foods: USDA, INDB, own recipes"
      ],
      [
        "Check screen",
        "Portions and oil; database numbers win"
      ],
      [
        "Read-only links",
        "Repwise, medfolio, Health Connect"
      ],
      [
        "On-device diary",
        "localStorage: log, plans, recipes, streak"
      ],
      [
        "Share links",
        "Recipe or plan compressed into the URL"
      ]
    ],
    "medfolio": [
      [
        "Add a record",
        "PDF, one or more photos, or pasted text"
      ],
      [
        "AI read",
        "Gemini or Claude, own key; lab test or scan"
      ],
      [
        "Check & fix",
        "Correct value, unit or range before saving"
      ],
      [
        "On-device store",
        "Records per person in shared_preferences"
      ],
      [
        "Marker trends",
        "Units aligned: mg/dL and mmol/L on one line"
      ],
      [
        "Views & outputs",
        "Attention, tests due, AI brief, doctor PDF"
      ],
      [
        "Backup file",
        "Optional passphrase; moves data phone ↔ web"
      ]
    ],
    "cadence": [
      [
        "Voice keyboard & bubble",
        "Android keyboard; optional bubble beside any keyboard"
      ],
      [
        "Web app & Windows tray",
        "Installable page; Ctrl+Shift+Space on Windows"
      ],
      [
        "Hearing",
        "Phone or browser speech, on-device, or Gemini audio"
      ],
      [
        "Rule cleanup",
        "Fillers, self-corrections, spoken punctuation; no AI"
      ],
      [
        "Gemini styling",
        "Style per place: message, email, note, code"
      ],
      [
        "Preview & insert",
        "Writes into the text box, or copies"
      ],
      [
        "Local store",
        "One private JSON file; localStorage + IndexedDB on web"
      ]
    ],
    "papertrail": [
      [
        "Open or share in",
        "File picker, camera, Android Open with / Share"
      ],
      [
        "Page workspace",
        "React; reorder, turn, merge, undo"
      ],
      [
        "pdf-lib + PDF.js",
        "Rebuild documents, draw pages, marks, forms"
      ],
      [
        "MuPDF worker",
        "Passwords, compression, redaction, PDF/A"
      ],
      [
        "Scan + OCR",
        "OpenCV edges, Tesseract text layer, 13 languages"
      ],
      [
        "Save out",
        "Download, Android Save as, share back"
      ],
      [
        "IndexedDB",
        "Recents, recipes, signatures, OCR data"
      ]
    ],
    "pullquote": [
      [
        "Hourly scanner",
        "GitHub Actions at :17 UTC; queues its next run"
      ],
      [
        "Search & rank",
        "9 desks; star velocity from data/history.json"
      ],
      [
        "Story writer",
        "README + top issues; Gemini, OpenAI or automatic draft"
      ],
      [
        "Checks",
        "Output validation, lookalike guard, check-feed.mjs"
      ],
      [
        "feed.json + editions",
        "Committed each run; 120 days of past editions"
      ],
      [
        "Static site",
        "GitHub Pages: front page, desks, reader, scan a repo"
      ],
      [
        "Android app",
        "Capacitor; reads live feed, alerts, home widget"
      ]
    ],
    "vouch": [
      [
        "Import",
        "PDF, Word or text CV, read in the browser"
      ],
      [
        "Evidence bank",
        "Facts, each with a proof note"
      ],
      [
        "Master CVs",
        "Bullets reference a factId; scored out of 100"
      ],
      [
        "Tailor + Gemini",
        "Job ad match; unbacked rewordings dropped"
      ],
      [
        "Job tracker",
        "Six stages, sent-copy frozen at Applied"
      ],
      [
        "PDF / Word export",
        "15 templates; PDF read back to check text"
      ],
      [
        "Storage",
        "localStorage, optional drive.file copy"
      ]
    ],
    "lumenworks": [
      [
        "Import",
        "Local video, audio and images; nothing uploaded"
      ],
      [
        "IndexedDB store",
        "media and kv stores on the device"
      ],
      [
        "Timeline",
        "Multi-track edits, keyframes, multicam"
      ],
      [
        "Canvas compositor",
        "Canvas 2D; WebGL2 for .cube LUTs"
      ],
      [
        "Web Audio graph",
        "EQ, cleanup, ducking, loudness"
      ],
      [
        "MediaRecorder export",
        "Canvas stream + audio, real time"
      ],
      [
        "Android shell",
        "Capacitor: save, share, keep awake"
      ]
    ],
    "metermate": [
      [
        "Meter or bill photo",
        "Camera, or type the reading in"
      ],
      [
        "Gemini read",
        "JSON answer; falls back across 3 model ids"
      ],
      [
        "Sanity check",
        "Flags readings that go backwards or jump"
      ],
      [
        "Local store",
        "Readings, bills, plan per meter"
      ],
      [
        "Bill math",
        "Units a day, projection, estimate, free-unit budget"
      ],
      [
        "Tabs",
        "Today, Usage, Appliances, Bills, Settings"
      ],
      [
        "Daily worker",
        "Over-limit warning; nudge after 3 days"
      ]
    ],
    "jetkit": [
      [
        "Jetkit.exe",
        "Go, no install; asks for admin only when needed"
      ],
      [
        "WebView2 window",
        "ui.html; browser tab fallback with token"
      ],
      [
        "Performance sampler",
        "NtQuerySystemInformation + PDH over 1.5 s"
      ],
      [
        "Startup + tuning",
        "Run keys, services, tasks, 12 registry tweaks"
      ],
      [
        "Health checks",
        "Disk, RAM, drivers, uptime; score out of 100"
      ],
      [
        "Undo store",
        "Original values in %LOCALAPPDATA%\\Jetkit\\undo.json"
      ]
    ],
    "sweepkit": [
      [
        "Sweepkit.exe",
        "Go, no install, no dependencies"
      ],
      [
        "Local web server",
        "127.0.0.1 only; per-run token on every call"
      ],
      [
        "Browser UI",
        "ui.html: Caches, Build junk, Disk usage"
      ],
      [
        "Cache scanner",
        "26 known cache folders + browser profiles"
      ],
      [
        "Project scanner",
        "Build folders matched to their project file"
      ],
      [
        "Safe delete",
        "Refuses roots and system folders; skips links"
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
          "303",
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
          "700–800",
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
          "29",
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
        "The Android app saves a backup automatically once a week (keeping the last 4); on the web, backups are manual JSON files.",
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
          "1",
          "optional Cloudflare Worker: page reader, sync and daily curator"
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
        "Data lives in one browser unless the person exports it or turns on sync through their own Cloudflare Worker and a sync key.",
        "Quality depends on Gemini model availability on the user's key; the app reads the model list from the API rather than hard-coding it."
      ],
      "atScale": [
        "Move the AI calls behind a gateway with caching and usage limits, so learners don't need their own key.",
        "Replace the shared sync key with accounts, keeping local-first as the default.",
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
          "96",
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
      "tradeoff": "No backend keeps it free to run, and AI features only use a key the listener adds, but it depends on a community directory whose data quality varies.",
      "numbers": [
        [
          "289",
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
          "servers; AI features use the listener's own optional key"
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
    },
    "dataloom": {
      "problem": "Source-to-target mapping work is usually split across an Excel mapping sheet, hand-written load SQL per warehouse and a separate orchestration file, so the sheet, the code and the real data drift apart and a load's effect is only seen after it runs.",
      "decision": "Keep schemas, mappings and load settings as one model in the browser, run them against real or synthetic rows in DuckDB-Wasm before shipping, and generate the load script, dbt files, Airflow DAG and mapping sheet from that same model.",
      "tradeoff": "Running everything in the browser means no server and no data leaving the machine, but dataset size is bounded by the browser's memory and the generated scripts are checked in the test suite rather than against a live warehouse.",
      "numbers": [
        [
          "5",
          "warehouse dialects: Snowflake, BigQuery, PostgreSQL, Databricks SQL, T-SQL"
        ],
        [
          "4",
          "load patterns: append, full refresh, merge, SCD type 2"
        ],
        [
          "4",
          "X12 EDI transaction sets read into tables: 204, 210, 214, 990"
        ],
        [
          "52",
          "test cases in 7 Vitest files, incl. load scripts run on PGlite and DuckDB"
        ]
      ],
      "decisions": [
        {
          "title": "DuckDB as the canonical SQL form",
          "choice": "Dialect translation goes through DuckDB: SQL is rewritten from the source warehouse into DuckDB and from there into the target, with a note for every function, interval, quoting or cast rule applied. The same DuckDB form is what runs in the browser.",
          "alternatives": "Writing a separate rule set for every pair of warehouses, or shipping a full SQL parser to the browser."
        },
        {
          "title": "Dry run before the load",
          "choice": "\"What changes\" runs the mapping inside DuckDB and counts new, updated, unchanged and closed rows, repeated keys and rows older than the last load, without touching the target table.",
          "alternatives": "Generating SQL only and finding out what it does after it runs in the warehouse."
        },
        {
          "title": "Test generated SQL by running it",
          "choice": "The tests run the merge, full refresh and SCD2 scripts twice on PostgreSQL (PGlite) and on DuckDB and check the final rows each time, so loads are shown to be idempotent. Every pattern is also generated for every dialect and checked for gaps.",
          "alternatives": "Snapshot tests of the SQL text, which pass even when the script is wrong."
        },
        {
          "title": "Pipelines ordered by the tables they touch",
          "choice": "Each step's read and write tables are worked out from its mapping, steps are grouped into waves where everything in a wave can run at once, and the same plan exports as an Airflow DAG (imports for Airflow 2 and 3) or a dbt project.",
          "alternatives": "Asking the user to draw dependencies by hand."
        }
      ],
      "tradeoffs": [
        "The PowerCenter import rebuilds source qualifier, expression, filter, sorter, lookup and update strategy, but not joiners, aggregators, routers or unions; it lists those and leaves their columns unmapped.",
        "The static GitHub Pages build cannot run the /api/ai proxy route, so live AI calls go from the browser to the user's configured endpoint; a built-in query writer works without a key.",
        "Workspaces live in one browser; moving them means a .dataloom backup file."
      ],
      "atScale": [
        "Run the same load scripts against a real warehouse connection in CI, not only PGlite and DuckDB.",
        "Store mappings and pipelines in a shared repository with review, instead of per-browser workspaces.",
        "Push large files to a server-side DuckDB or the warehouse itself rather than browser memory."
      ]
    },
    "datapantry": {
      "problem": "Snippets for everyday data tasks (validating a file, incremental loads, upserts, SCD2 merges) are easy to find but rarely come with a test, so it is unclear whether they still work on current library versions or on your own data.",
      "decision": "Ship every recipe with a small test on deliberately messy synthetic data, run those tests in the browser with Pyodide, and rerun all of them monthly in GitHub Actions on the latest library versions, publishing the result as health.json.",
      "tradeoff": "Running Python in the browser keeps user files local and needs no server, but only libraries with a Pyodide build can run there; PySpark, Delta and AWS recipes are tested only in the Actions job.",
      "numbers": [
        [
          "30",
          "built-in recipes, 10 each for engineers, analysts and scientists"
        ],
        [
          "56 / 56",
          "testable versions passing in the latest monthly health check"
        ],
        [
          "7",
          "SQL dialects for Switch dialect (sqlglot)"
        ],
        [
          "3",
          "timed runs per version when racing versions on a file"
        ]
      ],
      "decisions": [
        {
          "title": "One test harness in two places",
          "choice": "tools/pantry.py builds each test exactly like the page's Run test (harness header, setup, recipe, checks, footer) and counts it as passed only if it exits 0 and prints \"checks passed\". The same harness runs in the browser worker and in CI.",
          "alternatives": "A separate pytest suite, which can drift from what users actually run on the site."
        },
        {
          "title": "Scheduled health check on latest libraries",
          "choice": "A monthly workflow installs the newest versions of the requirements, runs every testable version, commits health.json and triggers a Pages redeploy, so the site shows which recipes still pass.",
          "alternatives": "Pinning library versions, which hides breakage from new pandas, Polars or DuckDB releases."
        },
        {
          "title": "Python in a browser worker",
          "choice": "Pyodide 0.27.7 loads from jsDelivr in a web worker, with extra wheels (openpyxl, xlsxwriter, sqlglot) served from the repo, so tests and user files run locally without blocking the page.",
          "alternatives": "A hosted Python execution service, which costs money and means uploading user files."
        },
        {
          "title": "Bring-your-own AI key",
          "choice": "AI features call Gemini or Anthropic directly from the browser with the user's key, kept in localStorage. Suggest the call sends the recipe and column names and types, never the rows. Copy-and-paste prompts work with any chat model.",
          "alternatives": "A backend proxy holding one shared key."
        }
      ],
      "tradeoffs": [
        "Recipes that import libraries without a browser build (psycopg2, Airflow, Snowflake connector and others) are flagged as not runnable in the page.",
        "The whole app and its built-in recipes live in one 4,200-line index.html: simple to deploy, harder to change safely; the deploy workflow at least checks the page's scripts parse.",
        "A user's own recipes, playbooks and pins stay in one browser unless they use Export pantry."
      ],
      "atScale": [
        "Move recipes out of index.html into one file per recipe, with the health check running them in parallel.",
        "Track pass/fail per recipe across monthly runs to spot which library upgrades break which recipes.",
        "Offer optional sync for user pantries instead of export files."
      ]
    },
    "standfirst": {
      "problem": "The same event is reported by dozens of outlets of very different reliability, and a feed reader shows them as dozens of separate items with no sense of who is carrying the story.",
      "decision": "Collect public feeds on a schedule, group reports of the same event into one story, rank stories by how many trusted outlets carry them using Wikipedia editors' reliability ratings, and publish the result as static files with no server of its own.",
      "tradeoff": "Running the collector on GitHub Actions and the extras on free Cloudflare and Gemini allowances keeps the cost at zero, but freshness depends on GitHub's scheduler and AI summaries stop when a daily allowance runs out.",
      "numbers": [
        [
          "698",
          "outlets in the collector's list"
        ],
        [
          "65",
          "topics in 7 groups, 16 of them local news"
        ],
        [
          "5 min",
          "collection interval"
        ],
        [
          "152",
          "labelled real headlines used to tune story matching"
        ]
      ],
      "decisions": [
        {
          "title": "Match stories by rare shared words",
          "choice": "match.js tokenises headlines with stemming and phrase rules, weights each word by how rare it is across recent reports, and discounts common words and background clauses. It is tuned against a labelled set of real headlines, scoring both pairs found and joins that are right.",
          "alternatives": "Embedding every report with a model, which costs money per run and is harder to test; the project's rule is that a wrong join is worse than a missed one."
        },
        {
          "title": "AI text only when it passes two checks",
          "choice": "Summaries run on free tiers only: Gemini Flash-Lite writes and Flash checks, falling back to Gemma 4 26B and gpt-oss-120b on Workers AI. fault() in collect/ai.js throws out any number or name the reports don't have, copied text and empty phrases, and a second model checks line by line. Failures get one retry, then the outlet's own summary is shown.",
          "alternatives": "Publishing the writer model's output directly, which risks invented facts under a news label."
        },
        {
          "title": "Content-free push alerts",
          "choice": "breaking.js flags a story when at least four outlets, two rated reliable, report it within three hours. A Cloudflare Worker with a Durable Object stores push addresses and sends an empty Web Push; the service worker then reads breaking.json itself, so no headline or reader data passes through the Worker.",
          "alternatives": "A push service that sends headlines and keeps reader profiles."
        },
        {
          "title": "State in the Actions cache, output as static files",
          "choice": "The last seven and a half days of reports are kept between runs in the Actions cache. Each run writes per-topic editions, a week archive, a one-line-per-story search index and now.json to site/data, and Pages serves them. If the cache is lost, the next run rebuilds most of the week from the feeds.",
          "alternatives": "A database and API server, which needs hosting and maintenance."
        }
      ],
      "tradeoffs": [
        "GitHub runs the schedule only as close to every five minutes as it manages, so a Cloudflare cron Worker also starts runs; and GitHub pauses scheduled workflows after 60 days without a commit.",
        "The Workers AI free allowance is 10,000 units a day; the collector stops at 9,000 and spends at most about 1,200 an hour, so on busy days some stories keep the outlet's own summary.",
        "Outlets that don't allow framing take over the page instead of opening inside the app; only the Android app's second web view can show every outlet in place."
      ],
      "atScale": [
        "Move report storage from the Actions cache to a real store with history, so the archive can go beyond a week and survive cache loss.",
        "Run the collector on a dedicated scheduler or queue instead of GitHub's cron, with per-feed health reporting.",
        "Pay for AI capacity with caching per story version, so every multi-outlet story gets a checked summary instead of only those that fit in the free allowance."
      ]
    },
    "airside": {
      "problem": "A traveller checking a flight jumps between a radar site, the airline's status page, fare search engines and regulations for delay compensation, and most of the useful flight APIs cost money or block browsers.",
      "decision": "Put radar, status, airport boards, fare search and a seat planner in one static app with no backend. Users bring their own optional API keys, every tab falls back to a demo or offline mode, and the same build ships as an Android app that can reach APIs browsers can't.",
      "tradeoff": "No server means no hosting cost and no keys to protect, but several live sources (OpenSky, ADSB.lol, SerpApi, AviationStack's free plan) only work in the Android app or through a self-deployed proxy.",
      "numbers": [
        [
          "5",
          "tabs: Radar, Status, Airports, Fare Scout, Seat Planner"
        ],
        [
          "105",
          "airports built in, so the Seat Planner works offline"
        ],
        [
          "4",
          "passenger-rights rule sets: DGCA, EU261, UK261, US DOT"
        ],
        [
          "15",
          "automated test cases run before each deploy"
        ]
      ],
      "decisions": [
        {
          "title": "Bring your own keys, demo mode by default",
          "choice": "Every API key is optional and kept in localStorage, sent only to its own service. Without keys each tab falls back on its own: about 580 simulated flights on great circles, hand-made status examples for each rule set, and fare estimates from distance and season. A header badge says DEMO MODE, ESTIMATES, LIVE or OFFLINE MATH.",
          "alternatives": "A hosted backend holding shared API keys, which costs money per lookup and needs rate limiting and abuse protection."
        },
        {
          "title": "One build, two targets",
          "choice": "The Vite build is published to GitHub Pages and wrapped in Capacitor for Android. In the app, Capacitor's native HTTP sends requests through the phone's network stack, so services without CORS headers (OpenSky, ADSB.lol, SerpApi) work there without a proxy.",
          "alternatives": "A separate native app, or a CORS proxy for every service; the repo only ships an optional 20-line Cloudflare Worker for SerpApi."
        },
        {
          "title": "Rules in code, AI for wording",
          "choice": "rules.js decides which regulation applies from departure and arrival country and carrier, and lists what is owed at the actual delay. Gemini only drafts the claim email, and rule-based templates take over when there is no key. Fare queries are parsed by Gemini in JSON mode or by a local parser.",
          "alternatives": "Asking the model which compensation applies, which is harder to check and can state rules that don't exist."
        },
        {
          "title": "Spend lookups by how close the flight is",
          "choice": "Followed flights are checked every 12 h until a day out, every 3 h on the day, every 30 min in the last hours and every 15 min around boarding, then stop after landing. Lookups count against a monthly budget (150 AeroDataBox by default), and fare watches stop automatic checks at 200 SerpApi searches to keep 50 for the user.",
          "alternatives": "Polling at a fixed interval, which would exhaust free API plans in days."
        }
      ],
      "tradeoffs": [
        "Alerts on the website only arrive while a tab is open; background checks exist only in the Android app, about every 15 minutes at Android's discretion.",
        "Live aircraft positions are not available in a plain browser today, so the web radar shows demo traffic unless run in the app.",
        "The CI keeps the APK signing key in the Actions cache by default; if the cache expires after 7 days unused, the next APK needs a fresh install unless repo secrets are set."
      ],
      "atScale": [
        "Move API calls behind a small shared gateway with caching, so flight status and positions are fetched once per flight rather than once per user.",
        "Replace browser-only storage of follows and watches with optional accounts and server-side push, so alerts work with the app closed on any device.",
        "Keep the rule tables for each regulation as versioned data with tests per case, since regulations change."
      ]
    },
    "farstone": {
      "problem": "Everyday map apps cover India poorly in the details people need on a drive: local languages, metro and bus times, tolls, speed breakers, flyovers, and search that still works on a weak signal.",
      "decision": "Build one plain-JavaScript map page on open data and free services, with its own India search index built monthly in GitHub Actions, and wrap the same page in a small Kotlin app for GPS, voice, offline areas and Android Auto.",
      "tradeoff": "Free, shared open services keep running costs near zero, but they have fair-use limits; the README says a public launch would need paid or self-hosted ones.",
      "numbers": [
        [
          "9",
          "map themes"
        ],
        [
          "939",
          "phrases translated into Kannada and Hindi"
        ],
        [
          "850",
          "Ask questions a day across everyone, then it stops"
        ],
        [
          "124",
          "Ask test questions, pass mark 85%"
        ]
      ],
      "decisions": [
        {
          "title": "Own search index, served as static files",
          "choice": "A monthly workflow thins the OpenStreetMap extracts for India, adds Overture business listings, tolls, metro and usual road speeds, and writes JSON cells by quarter-degree square. A web worker searches them on the phone, so search and nearby places work offline.",
          "alternatives": "Calling Photon or Nominatim for every search, which the app keeps only as a fallback."
        },
        {
          "title": "The AI only reads the question",
          "choice": "Ask sends the question and the time of day to Workers AI, which turns it into a strict wish; clean() lets nothing else through. The places, routes and times come from farstone's own data on the phone, and the AI never gets a location or writes what the person reads.",
          "alternatives": "Letting a model answer directly from location and saved places, which leaks private data and invents places."
        },
        {
          "title": "Private data stays on the phone",
          "choice": "Sync and trip links are encrypted with AES-GCM on the device before they reach the Worker's Durable Objects. Parked car, road roughness, trip history and learned traffic light cycles are never synced or sent.",
          "alternatives": "Accounts with readable data on a server."
        },
        {
          "title": "One page inside a thin Android app",
          "choice": "The Android app loads the same site from its own files through Web.kt and adds GPS, spoken turns with the screen off, the lock screen, Android Auto and offline areas, with no Google libraries. Routing offline uses Valhalla on the phone.",
          "alternatives": "A separate native app built on Google's Maps SDK and Play services."
        }
      ],
      "tradeoffs": [
        "Free tile, routing and timetable services suit personal use; Transitous data also means the app must stay open source and non-commercial.",
        "Live traffic from Ola Maps is capped at 90,000 requests a month to stay inside the free tier, and only works in India with a key.",
        "Bengaluru's signal timings aren't published, so light waits are learned from the person's own drives rather than shown live."
      ],
      "atScale": [
        "Move tiles, routing and geocoding to paid or self-hosted services with their own capacity.",
        "Replace the shared daily Ask cap and the monthly traffic cap with per-user quotas on paid plans.",
        "Extend the monthly index and offline area builds beyond India, which means longer or split workflow runs."
      ]
    },
    "platemark": {
      "problem": "Calorie apps are built around packaged Western food. Home-cooked Indian and world dishes are missing or badly estimated, and logging them by hand is slow enough that people stop.",
      "decision": "Let Gemini recognise what is on the plate, but do every number in code from a built-in food database, and pass everything the AI produces through a Check screen before it is saved.",
      "tradeoff": "No server, account or analytics keeps the diary private and free to run, but each person brings their own Gemini key and the data lives on one device.",
      "numbers": [
        [
          "9,990",
          "foods built in and usable offline"
        ],
        [
          "17",
          "nutrients tracked per food"
        ],
        [
          "3",
          "Gemini calls at most to plan a week"
        ],
        [
          "85",
          "automated test cases in the Vitest suite"
        ]
      ],
      "decisions": [
        {
          "title": "AI names, code counts",
          "choice": "Gemini returns food names and portions in JSON; calories, nutrients, goals and allergy checks are computed in code. When platemark knows a dish or an ingredient, its own numbers replace the AI's.",
          "alternatives": "Trusting the model's calorie estimates directly."
        },
        {
          "title": "A checked planning loop",
          "choice": "The week planner lets Gemini draft a plan, checks every dish in code, and sends back only the problems, with at most 3 calls. An avoided food is never shown, and nothing is saved until the person agrees.",
          "alternatives": "One prompt whose plan is saved as returned."
        },
        {
          "title": "A food database built from licensed sources",
          "choice": "scripts/build-foods.py builds the database from USDA FoodData Central, the Indian Nutrient Databank (CC BY, with frying oil and cooking losses corrected) and about 150 standard recipes, so lookups work offline. Copyrighted tables such as IFCT 2017 are not used.",
          "alternatives": "Calling an online nutrition API for every lookup."
        },
        {
          "title": "No server, even for sharing",
          "choice": "The diary is kept in localStorage. A shared recipe or week plan is deflate-compressed into the link after the #, never carries goals, diary entries or names, and is treated as untrusted when opened.",
          "alternatives": "Accounts and a backend to store and share plans."
        }
      ],
      "tradeoffs": [
        "Dish numbers are estimates because oil and portions vary; the Check screen asks about them rather than hiding it.",
        "Without exact-alarm permission, Android may deliver meal reminders up to an hour late.",
        "The Android build is a debug-signed sideload prerelease, not a store release."
      ],
      "atScale": [
        "Put Gemini behind a gateway with usage limits so people don't need their own key.",
        "Add optional encrypted sync across devices, keeping on-device storage as the default.",
        "Sign release builds and ship through an app store, with the food database versioned separately from the app."
      ]
    },
    "medfolio": {
      "problem": "Medical reports arrive as PDFs and photos from different labs, in different units, so it is hard to see which values are out of range or how a marker has moved over the years.",
      "decision": "Let AI read each report into structured values that the person checks before saving, keep everything on the device, and build per-marker trends, a list of what needs attention and a doctor visit summary from the saved data.",
      "tradeoff": "No server or analytics means health data never leaves the device except to the AI provider the person chooses, but there is no sync: moving data between phone and web is a manual backup file.",
      "numbers": [
        [
          "5",
          "tabs: Overview, Attention, Markers, AI insights, Records"
        ],
        [
          "2",
          "AI providers to pick from: Gemini or Claude"
        ],
        [
          "22",
          "test-specific unit conversions, e.g. glucose mg/dL ↔ mmol/L"
        ],
        [
          "210,000",
          "PBKDF2-SHA256 iterations protecting backup files"
        ]
      ],
      "decisions": [
        {
          "title": "AI reads, the person confirms",
          "choice": "One prompt reads a PDF, photos or text, decides whether it is a lab test or a scan, and returns every value with its reference range, or the findings and impression. The result opens in an editor to fix any misread value, unit or range before it is saved.",
          "alternatives": "Saving AI output directly, or typing every value in by hand."
        },
        {
          "title": "Bring your own key, two providers",
          "choice": "The app calls Gemini or Claude straight from the device with the person's own key, and the provider can be switched in Settings.",
          "alternatives": "A hosted backend that proxies AI calls and stores reports, which would hold health data on a server."
        },
        {
          "title": "Line up units before drawing trends",
          "choice": "Results in different units are converted onto the marker's latest unit using generic and test-specific factors; if no conversion is known, the value is placed by its own lab range or kept apart.",
          "alternatives": "Plotting raw numbers, which breaks a trend whenever a lab reports in another unit."
        },
        {
          "title": "Encrypted, portable backups",
          "choice": "Export writes one file that can include AI chats; with a passphrase it is wrapped with PBKDF2-SHA256 and AES-256-GCM, and the passphrase is never stored.",
          "alternatives": "Cloud accounts with sync."
        }
      ],
      "tradeoffs": [
        "Report reading depends on the AI model; the edit step catches misreads but relies on the person checking.",
        "Tests-due dates come from fixed recheck gaps per lab group plus advice printed on reports, not from clinical guidance for the individual.",
        "App lock with fingerprint, face or PIN works on Android only."
      ],
      "atScale": [
        "Add optional end-to-end encrypted sync so a family's records follow them across devices without a manual backup file.",
        "Build a labelled set of real report layouts to measure extraction accuracy per model before changing defaults.",
        "Map markers to standard codes (such as LOINC) so results from many labs merge without name matching."
      ]
    },
    "cadence": {
      "problem": "Speech-to-text gives you fillers, false starts and no punctuation, and it doesn't land where you are actually typing: a chat, an email or a code editor.",
      "decision": "Tidy speech with deterministic rules first, optionally rewrite it with Gemini in a style chosen for the kind of app you're in, and deliver it where you type: an Android voice keyboard, a Windows hotkey, or a copy from the web app.",
      "tradeoff": "Everything runs on the device with the person's own Gemini key, so there is no backend, but AI styling needs a key and the web version can only copy, not type into other apps.",
      "numbers": [
        [
          "7",
          "built-in writing styles, from \"Fix my English\" to \"In Kannada\""
        ],
        [
          "4",
          "kinds of place a style is picked for: message, email, note, code"
        ],
        [
          "3",
          "ways to hear on the web: browser speech, on-device Whisper, Gemini"
        ],
        [
          "16",
          "speech languages to choose from, including 8 Indian languages"
        ]
      ],
      "decisions": [
        {
          "title": "Rules before AI",
          "choice": "A rule-based cleanup removes fillers, keeps only the corrected part of \"2 pm actually 3 pm\", and turns spoken punctuation into marks, with the rule \"when unsure, leave the words alone\". It runs with no key and no network, and Gemini only styles the result.",
          "alternatives": "Sending every dictation straight to an AI model, which costs a request each time and can change meaning."
        },
        {
          "title": "One Dart brain for every surface",
          "choice": "The Android keyboard and bubble run the same Dart code as the app through a headless Flutter engine, and the Windows app imports mobile/lib by path, so cleanup, styles and Gemini calls are written once.",
          "alternatives": "Re-implementing the pipeline in Kotlin for the keyboard and again for Windows."
        },
        {
          "title": "Style picked from the app you're in",
          "choice": "Cadence guesses the place from the app or window title (Outlook or Gmail is email, an editor or terminal is code) and applies that place's default style, which the person can override.",
          "alternatives": "A single global style, which is wrong for either chat or email most of the time."
        },
        {
          "title": "Be honest about where audio goes",
          "choice": "Each way of listening says who hears the audio: the browser's speech service, nobody (Whisper runs in a web worker after a one-time model download), or Google under the person's own key.",
          "alternatives": "Hiding the engine choice behind one microphone button."
        }
      ],
      "tradeoffs": [
        "The web app's cleanup is JavaScript and the apps' is Dart, so the two files have to be kept in step by hand, each with its own tests.",
        "The optional bubble needs Android accessibility access, which Android blocks for apps installed outside the Play Store until the person allows it.",
        "On phones the browser stops the microphone when the screen locks, and live words and a saved recording can't run together, so there is no playback for those."
      ],
      "atScale": [
        "Put Gemini behind a small gateway with usage limits so people don't need their own key.",
        "Publish through the Play Store and a signed Windows installer instead of GitHub releases, removing the restricted-settings and unknown-app warnings.",
        "Generate the web cleanup from the Dart rules, or share one rules file, instead of maintaining two copies."
      ]
    },
    "papertrail": {
      "problem": "Everyday PDF jobs like compressing for an upload portal, redacting an ID number or merging scans usually mean uploading private documents to a website with limits, ads or a sign-in.",
      "decision": "Do every PDF job in the browser with WebAssembly libraries, ship the same code as an installable web app and a Capacitor Android app, and never send a file anywhere.",
      "tradeoff": "No server means no upload risk and no hosting cost, but heavy work like OCR and compression runs on the user's own phone or laptop, and the app bundle carries large libraries.",
      "numbers": [
        [
          "25",
          "tool groups listed in the README, from merge to PDF/A"
        ],
        [
          "13",
          "OCR languages; English bundled, 12 Indian languages download once"
        ],
        [
          "9",
          "compression steps binary-searched to hit a target file size"
        ],
        [
          "AES-256",
          "encryption when locking a PDF with a password"
        ]
      ],
      "decisions": [
        {
          "title": "Split PDF work across libraries",
          "choice": "PDF.js draws pages, pdf-lib rebuilds documents and copies pages in runs per source, and MuPDF.js in a background worker handles passwords, compression and straightening, so the page stays responsive.",
          "alternatives": "One library for everything, which either lacks features (pdf-lib has no encryption) or blocks the page during heavy jobs."
        },
        {
          "title": "Compress to a size, not a level",
          "choice": "\"Under a size\" binary-searches a 9-step ladder of image size and JPEG quality for the gentlest setting under the target, and only flattens pages to images if allowed and still too big.",
          "alternatives": "Fixed presets only, which leave people guessing until a portal accepts the file."
        },
        {
          "title": "Real redaction with pattern finding",
          "choice": "Redaction deletes the text and image pixels underneath. A tested pattern set finds Aadhaar, PAN, passport, voter ID and driving licence numbers, Luhn-checked card numbers, phones and emails, with an option to keep the last four characters.",
          "alternatives": "Drawing black boxes over the page, which leaves the text selectable underneath."
        },
        {
          "title": "One codebase for web and Android",
          "choice": "Capacitor wraps the built web app, plus a small native plugin for Open with, Share and Save as. CI builds the APK, opens it on an emulator, shares a PDF to it, then publishes the release and the web app together.",
          "alternatives": "A separate native Android app, which doubles the work for every tool."
        }
      ],
      "tradeoffs": [
        "OCR language data for 12 languages is removed from the APK to keep it small, so each downloads once before working offline.",
        "The Android build falls back to a public test signing key until a private key is added to repo secrets, so early installs must be removed before switching keys.",
        "Using MuPDF makes the project AGPL-3.0, which limits how others can reuse the code."
      ],
      "atScale": [
        "Measure bundle size and cold-start time per tool, and lazy-load the heaviest libraries more aggressively for low-end phones.",
        "Move to a private signing key and a store listing so updates install cleanly.",
        "Build the iOS version described in docs/iphone.md, which needs a Mac and native Swift for Open with, Share and Save as."
      ]
    },
    "pullquote": {
      "problem": "Trending GitHub repos in automation and AI move fast, and a star count alone says little about what a project does, whether people can set it up, or whether it is a copycat of a known product.",
      "decision": "Run a scheduled scanner in GitHub Actions that picks breakout repos by star velocity, writes a short story from each README and its most-reacted issues, validates the result and commits it as a static feed that both the website and the Android app read.",
      "tradeoff": "Hourly batch updates and a JSON file in the repo instead of a live backend: no hosting cost and no API load from readers, but news is up to an hour old.",
      "numbers": [
        [
          "14",
          "stories at most per edition, at least one per desk, three at most"
        ],
        [
          "9",
          "desks, each with its own GitHub search topics"
        ],
        [
          "1 h",
          "scan interval, with a 7-day cooldown before a repo is covered again"
        ],
        [
          "120",
          "days of past editions kept and searchable"
        ]
      ],
      "decisions": [
        {
          "title": "Day-over-day star velocity",
          "choice": "The scanner keeps a star snapshot about every 6 hours in data/history.json and ranks by stars gained per day since a snapshot at least about 20 hours old; a repo with no history falls back to its lifetime average.",
          "alternatives": "Ranking by total stars, which favours old, large projects over new breakouts."
        },
        {
          "title": "AI is optional and checked",
          "choice": "With a Gemini or OpenAI key the story is model-written; output that is not valid JSON is replaced by a rule-based draft from the README and issues, and any off-spec field falls back to that draft's value, and a Field Note keeps its issue link only if that issue was actually given to the model.",
          "alternatives": "Publishing model output as-is, or requiring a paid key to run at all."
        },
        {
          "title": "Lookalike guard",
          "choice": "A repo named after a paid product or well-known project but not from its makers is scored on account age, a burst of new repos, a github.io landing page and stars with almost no forks; a score of 3 or more gets a \"Possible lookalike\" label.",
          "alternatives": "Trusting trending lists, which copycat repos spreading malware can game."
        },
        {
          "title": "One codebase for web and Android",
          "choice": "The static site is wrapped with Capacitor. The app reads the live feed.json, so hourly editions need no new APK; a background runner checks for alerts about every 30 minutes, and CI installs each APK on an emulated phone before releasing it.",
          "alternatives": "A separate native app with its own data layer and release for every content update."
        }
      ],
      "tradeoffs": [
        "GitHub's scheduler did not start the hourly workflow reliably, so each run waits and queues the next one itself; the cron stays as a backup and runs skip if the edition is under 35 minutes old.",
        "Saved stories, the watchlist and scan keys live in the browser or on the phone, not in an account.",
        "Until a personal signing key is added, APKs are signed with a test key committed to the repo, which anyone can use."
      ],
      "atScale": [
        "Move star history out of a committed JSON file into a small database once many more repos are tracked.",
        "Use a GitHub App token with higher rate limits, or cache README and issue reads between runs.",
        "Send alerts through a push service instead of a background check on each phone."
      ]
    },
    "vouch": {
      "problem": "CVs drift away from what a person can actually back up, especially once AI tools start rewording lines for each job ad.",
      "decision": "Keep the person's evidence once, make every CV bullet point to a fact in it, and treat AI output as a suggestion that is thrown away if it adds a number, skill or leadership claim the evidence doesn't hold.",
      "tradeoff": "Strict traceability means some AI suggestions are discarded and the person answers more questions, but nothing on the CV is a claim they can't defend in an interview.",
      "numbers": [
        [
          "100",
          "point quality score: results 30, wording 25, completeness 20, dates 10, country fit 15"
        ],
        [
          "6",
          "country rule sets: India, US, UK, Germany, UAE/Gulf, Australia"
        ],
        [
          "15",
          "CV templates"
        ],
        [
          "63",
          "unit tests across 6 test files"
        ]
      ],
      "decisions": [
        {
          "title": "Bullets reference evidence, not free text",
          "choice": "Each CV bullet carries a factId, and unbacked() compares any new wording against the fact, its proof note, confirmed aliases, title and employer.",
          "alternatives": "A free-text CV editor with AI rewriting, where invented numbers slip in unnoticed."
        },
        {
          "title": "Explainable rule-based scoring",
          "choice": "The score is plain rules split into five weighted parts, and every lost point comes with a fix the person can apply there and then. The README states there is no universal ATS score.",
          "alternatives": "An opaque AI or \"ATS\" score that can't say what to change."
        },
        {
          "title": "No server, optional Drive",
          "choice": "Data lives in the browser. Google Drive is optional, uses only the drive.file scope, and stores one JSON file per profile; sync conflicts keep both versions.",
          "alternatives": "A hosted backend with accounts, which means holding other people's CVs."
        },
        {
          "title": "Narrow data sent to Gemini",
          "choice": "The person's own Gemini key stays in the browser. Requests carry the job ad, titles, dates, CV lines and skills, but leave out name, contact details, employer and proof notes. Missing numbers come back as a [blank] to fill, never a guess.",
          "alternatives": "Sending the whole profile to the model for better context."
        }
      ],
      "tradeoffs": [
        "The unbacked-claim check can't catch every subtle exaggeration, so each AI rewording still needs reading.",
        "Google access lasts about an hour and then needs a tap to reconnect; work is saved on the device in between.",
        "Role readiness for data roles uses a bundled snapshot of shoreless.dev skill counts, refreshed by a script, so it can go stale between refreshes."
      ],
      "atScale": [
        "Move from localStorage to IndexedDB or a synced store as evidence banks and tracked jobs grow.",
        "Run AI calls through a shared gateway so people don't need their own Gemini key, keeping the same field filtering.",
        "Build a labelled set of rewordings to measure how often the unbacked check misses an exaggeration."
      ]
    },
    "lumenworks": {
      "problem": "Creators who make both short vertical clips and long YouTube videos need a real multi-track editor, but the capable ones are paid desktop installs and the free web ones upload your footage.",
      "decision": "Build the whole editor as one self-contained index.html using only browser APIs, keep media and projects in IndexedDB, and wrap the same file for Android with Capacitor.",
      "tradeoff": "Recording the export with MediaRecorder needs no encoder download, but it runs in real time and the tab has to stay open and on screen.",
      "numbers": [
        [
          "50",
          "templates: 38 reel, 12 long-form with chapters"
        ],
        [
          "24",
          "motion graphics designs"
        ],
        [
          "9",
          "multicam angles, synced by audio"
        ],
        [
          "1",
          "file: index.html, no build step"
        ]
      ],
      "decisions": [
        {
          "title": "One file, no build",
          "choice": "The editor is a single index.html of plain JavaScript; the only external load is Google Fonts. CI checks the script parses and copies the file to Pages.",
          "alternatives": "A framework app with a bundler, which adds a build pipeline and dependencies."
        },
        {
          "title": "Export by recording the canvas",
          "choice": "The compositor canvas is captured with captureStream, joined with the Web Audio output and recorded by MediaRecorder to MP4 or WebM, up to 4K, with chapters, SRT subtitles and thumbnails alongside.",
          "alternatives": "A WebAssembly encoder such as ffmpeg.wasm, which is a large download."
        },
        {
          "title": "Local-only storage",
          "choice": "Media and project state live in an IndexedDB database with media and kv stores; an earlier database is copied across once so old projects survive the rename.",
          "alternatives": "Uploading media to cloud storage, which costs money and takes footage off the device."
        },
        {
          "title": "Same file as the Android app",
          "choice": "Capacitor 9 wraps index.html; the page detects the native shell and saves exports through the Filesystem and Share plugins, with KeepAwake holding the screen on during export. CI builds a signed APK when keystore secrets exist and a debug one otherwise.",
          "alternatives": "A separate native Android editor."
        }
      ],
      "tradeoffs": [
        "Real-time export means a 10-minute video takes about 10 minutes, and switching tabs can spoil it.",
        "A single large file is easy to ship but hard to test; the repo has no tests beyond a parse check.",
        "Without signing secrets the APK is debug-signed, so updates need an uninstall first."
      ],
      "atScale": [
        "Encode with WebCodecs in a worker for faster-than-real-time export.",
        "Split the file into modules with unit tests around the timeline and audio code.",
        "Add optional project sync and shared asset libraries, keeping local storage as the default."
      ]
    },
    "metermate": {
      "problem": "Under the Gruha Jyothi scheme on BESCOM bills, a household pays nothing within its free units, pays for the extra up to 200 units, and pays the whole bill above 200, but you only find out which case you're in when the bill arrives.",
      "decision": "Read the meter from a photo during the month, set up the tariff from a photo of the last BESCOM bill, and project where the cycle will end with simple, unit-tested sums, warning before the free limit is crossed.",
      "tradeoff": "Projections come from a few readings a week rather than smart-meter data, so they are estimates; in return the app needs nothing but the phone's camera.",
      "numbers": [
        [
          "200",
          "units a month above which the whole bill is payable"
        ],
        [
          "14 days",
          "of recent readings used for the units-a-day rate"
        ],
        [
          "3 days",
          "without a meter photo before a nudge"
        ],
        [
          "15",
          "unit tests on the bill math and usage insights"
        ]
      ],
      "decisions": [
        {
          "title": "Photo reading with strict prompts",
          "choice": "Gemini is asked for JSON only and told exactly which register to read (cumulative kWh, not kVAh, maximum demand or the serial number); bill photos return the reading date, present reading, charges and free units. Temperature is 0, and the app tries known model ids in turn since Google retires them.",
          "alternatives": "On-device OCR, which can't tell which number on a digital meter's screen is the kWh register."
        },
        {
          "title": "Pure, tested sums",
          "choice": "The bill estimate, usage rate, cycle rollover and free-unit budget live in MeterMath and Insights as pure functions with unit tests, separate from the Compose UI.",
          "alternatives": "Calculating inside the screens, which can't be tested without a device."
        },
        {
          "title": "Recent usage counts more",
          "choice": "Units a day come from the slope of the last two weeks of readings when there are at least two, else the cycle average, so a seasonal change shows up quickly.",
          "alternatives": "A plain average since the last bill."
        },
        {
          "title": "Catch misreads at entry",
          "choice": "A reading lower than the last one, or more than 80 units a day since it, is flagged before saving.",
          "alternatives": "Accepting every value and letting a bad reading skew the projection."
        }
      ],
      "tradeoffs": [
        "The estimate ignores rounding and adjustments on the real bill, and the README says it is a guide.",
        "The tariff logic is written for BESCOM bills and the Gruha Jyothi scheme, so other states' tariffs aren't handled.",
        "CI publishes a debug-signed APK, so updates install over each other but the build isn't a store release."
      ],
      "atScale": [
        "Move tariffs into data per electricity supplier so more states and slab structures work without code changes.",
        "Check the photo reader against a labelled set of meter and bill photos and track accuracy per model.",
        "Offer optional backup or sync, since readings and photos now live only on one phone."
      ]
    },
    "jetkit": {
      "problem": "When a Windows PC feels slow, most people can't tell whether it's a Defender scan, indexing, a browser, low disk space or too many startup apps, and \"PC optimiser\" tools often change things that don't help and can't be undone.",
      "decision": "Measure first and explain the cause in plain words, then offer only real, reversible changes: startup items switched the way Task Manager does it, services set to Manual, and a short list of documented settings, each saved before it changes.",
      "tradeoff": "Leaving out registry cleaners and \"RAM boosters\" makes Jetkit look like it does less, but everything it changes can be put back exactly.",
      "numbers": [
        [
          "4",
          "tabs: Why is it slow, Startup, Tuning, Health"
        ],
        [
          "12",
          "Windows tuning settings, each with status and undo"
        ],
        [
          "1.5 s",
          "sampling window for CPU, memory, disk and processes"
        ],
        [
          "2",
          "builds per push: x64 and ARM64"
        ]
      ],
      "decisions": [
        {
          "title": "One Go binary with a web UI",
          "choice": "The whole interface is one ui.html shown in a WebView2 window, with Go functions bound to it. If WebView2 is missing, it serves the page on 127.0.0.1 and only accepts calls carrying a per-run secret token.",
          "alternatives": "A native WinForms or WPF app, which needs .NET and is harder to build cross-platform in CI."
        },
        {
          "title": "Undo before every change",
          "choice": "Before touching a registry value, service or power plan, Jetkit writes the original to undo.json, including the fact that a value didn't exist, so Undo can delete it again.",
          "alternatives": "Relying only on Windows restore points, which are coarse and need admin. A restore point is offered as an extra step."
        },
        {
          "title": "Disable the way Windows does",
          "choice": "Startup apps are turned off through the StartupApproved flags Task Manager uses, services move from Automatic to Manual, and Microsoft's own services are not listed.",
          "alternatives": "Deleting Run keys or services, which can't be reversed cleanly."
        },
        {
          "title": "Demo backend for non-Windows",
          "choice": "On Linux or macOS, go run opens the interface with demo data and never touches the system, so the UI can be worked on anywhere.",
          "alternatives": "Developing only on a Windows machine."
        }
      ],
      "tradeoffs": [
        "The exe isn't code-signed, so SmartScreen warns on first run.",
        "Several items need administrator rights, so the app offers a relaunch as admin rather than running elevated by default.",
        "The diagnosis is a fixed set of rules, so causes outside those rules aren't named."
      ],
      "atScale": [
        "Code-sign the exe and publish through winget so installs don't hit SmartScreen.",
        "Extend the Windows smoke test in CI to cover more tweaks and admin-only changes on a clean VM.",
        "Collect anonymous, opt-in counts of which findings fire, to decide which rules to add next."
      ]
    },
    "sweepkit": {
      "problem": "Developer machines fill up with package-manager caches and build folders like node_modules, venvs and Gradle outputs, but deleting the wrong folder by hand can break a project or follow a link into real data.",
      "decision": "Only offer things that regenerate: a fixed list of known cache locations, and build folders matched only when the project file that creates them sits next to them. Everything else is view-only.",
      "tradeoff": "Deletion skips the Recycle Bin, so it is fast and actually frees space, which is why it is limited to caches and build outputs that can be rebuilt.",
      "numbers": [
        [
          "26",
          "fixed cache locations on Windows, plus Chrome, Edge and Brave profiles"
        ],
        [
          "25",
          "build-folder names recognised, each tied to a project file"
        ],
        [
          "3",
          "tabs: Caches, Project build junk, Disk usage"
        ],
        [
          "0",
          "dependencies outside the Go standard library"
        ]
      ],
      "decisions": [
        {
          "title": "Match build folders by their project file",
          "choice": "node_modules counts only next to package.json, target only next to Cargo.toml or pom.xml, build only next to a Gradle file or pubspec.yaml, and a venv only if it holds pyvenv.cfg.",
          "alternatives": "Matching folder names anywhere, which would flag a user's own folder called build or env."
        },
        {
          "title": "Never follow links",
          "choice": "Symlinks and junctions are never walked or counted. The Windows smoke test in CI creates a junction inside node_modules, deletes it, and checks the junction's target is untouched.",
          "alternatives": "A plain recursive delete, which on Windows can follow a junction and delete the real files."
        },
        {
          "title": "Browser UI from a locked-down local server",
          "choice": "The exe listens on 127.0.0.1 on a random port, opens the default browser, and rejects any API call without the right host and a random per-run token.",
          "alternatives": "A native GUI toolkit, or an unprotected localhost API that any website could call."
        },
        {
          "title": "Standard library only",
          "choice": "go.mod has no requirements; the icon and version info are embedded with go-winres at build time, and CI checks they are present.",
          "alternatives": "Pulling in a GUI or file-walking library, adding supply-chain surface to a tool that deletes files."
        }
      ],
      "tradeoffs": [
        "Permanent deletion frees space immediately but can't be undone from the Recycle Bin.",
        "The console window must stay open while the UI is in use; closing it quits the app.",
        "Admin-only caches like Windows Update downloads need the user to relaunch the exe as administrator."
      ],
      "atScale": [
        "Code-sign the exe and distribute through winget to avoid SmartScreen warnings.",
        "Make the cache list a data file that can be updated without a new build.",
        "Add the roadmap items from the README, such as a startup impact manager and performance history."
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
