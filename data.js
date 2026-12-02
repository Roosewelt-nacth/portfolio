/* All portfolio content lives here. To add a project, copy one object in `projects` and edit it.
   Fields: slug, name, cat, status (live|done|wip|plan|exp|draft), card (a card id), short, detail, challenge, role, exploration[], process[], solution, outcome, learned, tech[],
   timeline, partLabel, link, linkLabel, review[] (shown as "to confirm"), conf (confidentiality note). Only what the project files and history support. */
window.PORTFOLIO = {
  "brand": {
    "name": "The 53rd Card",
    "mark": "53"
  },
  "contact": {
    "email": null,
    "linkedin": null,
    "github": "https://github.com/Roosewelt-nacth",
    "endpoint": null
  },
  "ticker": [
    "Engineering",
    "Automation",
    "AI",
    "Design",
    "Development",
    "Experimentation",
    "Creative technology"
  ],
  "cats": [
    {
      "id": "pro",
      "label": "Professional engineering"
    },
    {
      "id": "client",
      "label": "Client and freelance"
    },
    {
      "id": "personal",
      "label": "Personal products"
    },
    {
      "id": "community",
      "label": "Community builds"
    },
    {
      "id": "creative",
      "label": "Creative and visual"
    },
    {
      "id": "experiment",
      "label": "Experiments"
    }
  ],
  "rooms": [
    {
      "n": "01",
      "title": "Software engineering",
      "tag": "C++, systems, builds",
      "card": "magician",
      "desc": "Writing and porting C++ that has to build and behave the same on several compilers and CPUs, and keeping the build system honest while it does.",
      "tech": [
        "C++",
        "CMake",
        "Ninja",
        "Clang / clang-cl",
        "LLVM",
        "Git / LFS / submodules",
        "TBB",
        "Python"
      ],
      "projects": [
        "jetstream",
        "workloads",
        "embree-prefetch"
      ],
      "learned": "Most \"it works on my machine\" problems are an ABI, a linker flag or a missing include, and the fastest fix is reading the build log slowly.",
      "related": [
        "Windows ARM64 ABI crash",
        "Aligned-load fix in an AVX-512 path"
      ]
    },
    {
      "n": "02",
      "title": "AI and automation",
      "tag": "Workflows that run themselves",
      "card": "priestess",
      "desc": "Using AI as a working tool and building the plumbing around it: handoff documents so a session can resume, scripted renders, scheduled exports and ordering flows that end in one message.",
      "tech": [
        "AI-assisted coding",
        "Cloudflare Workers",
        "Apps Script",
        "GitHub Actions",
        "Python",
        "Node scripts"
      ],
      "projects": [
        "reels",
        "spendtap",
        "bunbun"
      ],
      "learned": "An automation I have not watched fail is not finished. Writing the handoff notes is part of the build.",
      "related": [
        "Image-to-3D character route (planned)",
        "Order chat that ends in WhatsApp"
      ]
    },
    {
      "n": "03",
      "title": "Performance engineering",
      "tag": "Measure first",
      "card": "hermit",
      "desc": "Benchmarking, comparing and explaining why one build is faster than another, with methods that keep the noise from fooling you.",
      "tech": [
        "Benchmark design",
        "Compiler flags",
        "AVX2 / AVX-512",
        "Disassembly checks",
        "Paired statistics"
      ],
      "projects": [
        "parkdale-study",
        "embree-prefetch",
        "rosedale"
      ],
      "learned": "The change that \"obviously\" helps is often invisible until it is measured against a baseline that was built twice.",
      "related": [
        "Prefetch hint that silently became the wrong instruction"
      ]
    },
    {
      "n": "04",
      "title": "Web development",
      "tag": "Fast, distinctive sites",
      "card": "chariot",
      "desc": "Static-first sites with no build step: hand-written HTML, CSS and JavaScript, tuned until they are quick on a mid-range phone.",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "GitHub Pages",
        "Cloudflare",
        "GSAP",
        "Service workers"
      ],
      "projects": [
        "ajgroups",
        "bunbun",
        "vimusement",
        "carols"
      ],
      "learned": "Speed is mostly start-up work on the device. Move heavy work off the main thread and load the rest later.",
      "related": [
        "3D logo shape built in a Web Worker"
      ]
    },
    {
      "n": "05",
      "title": "Creative design",
      "tag": "Type, brand, poster",
      "card": "empress",
      "desc": "Brand marks, typography, posters and packaging for small ventures and community events.",
      "tech": [
        "Typography",
        "Brand systems",
        "Posters",
        "SVG",
        "Figma (learning)"
      ],
      "projects": [
        "hooplife",
        "vimusement",
        "design"
      ],
      "learned": "Quiet beats busy. Removing a decorative element usually makes the page more premium.",
      "related": [
        "Logo rounds 1 to 8"
      ]
    },
    {
      "n": "06",
      "title": "Visual experimentation",
      "tag": "Motion and image",
      "card": "moon",
      "desc": "Reels, launch films and 3D reveals rendered from code, plus image and video experiments with AI tools.",
      "tech": [
        "Headless Chrome",
        "Frame-stepped rendering",
        "Synthesised audio",
        "Image-to-video",
        "Blender (learning)"
      ],
      "projects": [
        "reels",
        "plum-video",
        "crib"
      ],
      "learned": "A deterministic render beats a screen recording: every run gives the same film.",
      "related": [
        "Procedural soundtracks in Python"
      ]
    },
    {
      "n": "07",
      "title": "Creative technology",
      "tag": "Where it meets",
      "card": "lovers",
      "desc": "WebGL and three.js, interactive storytelling and spatial design, the places where code and craft overlap.",
      "tech": [
        "three.js",
        "WebGL / GLSL",
        "Signed-distance shapes",
        "Interactive storytelling"
      ],
      "projects": [
        "ajgroups",
        "bunbun",
        "crib",
        "wedding"
      ],
      "learned": "The most interesting results come from joining two disciplines, not choosing one.",
      "related": [
        "Ray-marched 3D logo"
      ]
    }
  ],
  "projects": [
    {
      "slug": "jetstream",
      "name": "Jetstream workload suite",
      "cat": "pro",
      "status": "wip",
      "card": "temperance",
      "partLabel": "Contributor (workload ports, build)",
      "short": "A CMake and C++ superproject of CPU workloads and microbenchmarks, built to track performance gaps on CPU benchmarking.",
      "detail": "A private superproject that gathers workloads and microbenchmarks into one buildable suite, with a runner that executes and aggregates them. It includes suites based on Geekbench 6 and Geekbench 7 workloads.",
      "challenge": "Many workloads, each with its own dependencies, compilers and CPU targets, have to build and run as one suite on several operating systems and architectures.",
      "role": "Git history shows a large share of the commits across the superproject and the Geekbench 7 suite: porting workloads, CMake and submodule setup, dependency version bumps (physics, threading and formatting libraries), regression tests, and Windows and ARM64 link fixes.",
      "exploration": [
        "CMake and Ninja with clang-cl on Windows",
        "Dependency pinning through submodules and LFS",
        "Cross-architecture builds (x86 AVX2 / AVX-512, Arm NEON / SVE)",
        "Reporting only runtimes so results are comparable"
      ],
      "outcome": "A working multi-suite build. No metrics are published here.",
      "learned": "A build system is a product: it needs tests, notes and tidy dependencies.",
      "tech": [
        "C++",
        "CMake",
        "Ninja",
        "LLVM / clang-cl",
        "Git LFS",
        "TBB",
        "Python"
      ],
      "timeline": "Mar to Nov 2026",
      "review": [
        "Details still to be confirmed."
      ],
      "conf": "The suite is private and builds on licensed benchmark code, so no source or screenshots are shown. Descriptions are kept high level."
    },
    {
      "slug": "workloads",
      "name": "Geekbench workload ports",
      "cat": "pro",
      "status": "done",
      "card": "emperor",
      "partLabel": "Porting and fixing",
      "short": "Porting background_blur, text_processing and structure_from_motion workloads into the suite, across x86 and Arm.",
      "detail": "Three Geekbench 6 workloads (background_blur, text_processing and structure_from_motion) were ported into the Jetstream suite as shared workload libraries, then aligned with Geekbench 7 conventions.",
      "challenge": "Each workload pulls in its own libraries (image codecs, threading, memory allocators) and had to compile, link and give identical results on Windows x64 and Windows ARM64.",
      "role": "Per Git history: initial structure_from_motion port, CMake and submodule setup (TBB, zlib, libpng, libjpeg-turbo), a Windows ARM64 SVE name-mangling crash fix, a tile-offset bug in an SVE fp16 blur path, an AVX-512 aligned-load fix, and scalar-reference tests that must match exactly.",
      "exploration": [
        "Scalar reference implementations versus TBB-parallel versions",
        "NEON and SVE linking on Windows ARM64",
        "AVX-512 alignment faults",
        "Shared file-loading code"
      ],
      "process": [
        "Port the workload and get it compiling",
        "Add a scalar reference and compare outputs exactly",
        "Find and fix the architecture-specific differences",
        "Align with the newer suite conventions"
      ],
      "outcome": "Workloads build as shared libraries and match their scalar reference. No speed-ups are claimed.",
      "learned": "Writing the slow, obvious reference first is what makes the fast version trustworthy.",
      "tech": [
        "C++14/17",
        "CMake",
        "NASM",
        "LLVM 16",
        "TBB",
        "AVX-512",
        "NEON / SVE",
        "Windows ARM64"
      ],
      "timeline": "Aug to Oct 2026",
      "review": [
        "Details still to be confirmed."
      ],
      "conf": "Derived from licensed Geekbench source, so only this description is shown. No code, images or workload details beyond the names."
    },
    {
      "slug": "rosedale",
      "name": "Rosedale investigation",
      "cat": "pro",
      "status": "draft",
      "card": "devil",
      "partLabel": "To be confirmed",
      "short": "Investigation work on the Geekbench 6 codebase (Rosedale): how its workloads build and behave.",
      "detail": "Rosedale is the codebase behind Geekbench 6, according to its own readme and version file. It is the source several ported workloads came from.",
      "role": "The Git history of the Rosedale source shows no commits from you, so the investigation work you described cannot be shown from this folder.",
      "exploration": [
        "Background blur and text processing workloads",
        "Multithreading behaviour",
        "Profiling and CPU utilisation"
      ],
      "tech": [
        "C++",
        "SCons",
        "Python"
      ],
      "timeline": "To be confirmed",
      "review": [
        "Details still to be confirmed."
      ],
      "conf": "Licensed source. Nothing from it is published."
    },
    {
      "slug": "parkdale-study",
      "name": "Performance PR evaluation",
      "cat": "pro",
      "status": "done",
      "card": "justice",
      "partLabel": "To be confirmed",
      "short": "A method for deciding which proposed performance patches really help: one build per patch, a baseline built twice, interleaved runs and paired confidence intervals.",
      "detail": "A study that benchmarked a series of proposed performance changes for ray tracing, physics, PDF rendering and file compression on four machines (desktop CPUs from two vendors and an Apple laptop), with accuracy checks on the rendered output.",
      "challenge": "Run-to-run noise is as large as many of the gains, so a fair comparison needs a noise floor, matched conditions and a check that results are still correct.",
      "role": "The folder has no Git history, so your exact role is not recorded.",
      "exploration": [
        "Baseline built twice to measure the noise floor",
        "Interleaved, randomised rounds and medians",
        "Paired 95% confidence intervals",
        "Image and state-dump accuracy checks",
        "Cross-machine comparison"
      ],
      "process": [
        "One build per patch",
        "Interleave and randomise runs",
        "Compare medians with paired intervals",
        "Check outputs against the baseline"
      ],
      "outcome": "A consolidated report and reusable method. Numbers are held back until you confirm they may be shown.",
      "learned": "Consistent across machines is a stronger result than a big number on one.",
      "tech": [
        "Benchmarking",
        "Python",
        "Statistics",
        "Spreadsheets",
        "Multiple CPU architectures"
      ],
      "timeline": "Oct 2026",
      "review": [
        "Details still to be confirmed."
      ],
      "conf": "Internal analysis built on licensed benchmark code. Only the method is described."
    },
    {
      "slug": "embree-prefetch",
      "name": "Embree clang-cl prefetch fix",
      "cat": "pro",
      "status": "done",
      "card": "hermit",
      "partLabel": "Found, fixed and measured",
      "short": "On Windows with clang-cl, a cache-prefetch hint was being compiled as the wrong instruction. A one-header fix restores it and measures +8.1% on a micro-test.",
      "detail": "A change to Intelâ€™s open-source Embree ray tracing library. On clang-cl, the Windows headers redefine the prefetch hint constants, so the hint that should load data into all cache levels became a hint for the far cache only.",
      "challenge": "The bug is invisible in source. It only shows in the generated assembly, where the intended prefetch instruction never appears.",
      "role": "Two commits on a branch of a fork: the fix using the compilerâ€™s builtin, and a trim of the comments. Written up with a pull-request description.",
      "exploration": [
        "Compare disassembly before and after",
        "Count prefetch instructions in the AVX2 library",
        "Single-thread ray-tracing micro-benchmark"
      ],
      "process": [
        "Notice the hint compiles to prefetcht2",
        "Trace it to the Windows header redefinition",
        "Switch to __builtin_prefetch for clang on the MSVC ABI",
        "Count instructions and run the benchmark"
      ],
      "solution": "Use the compiler builtin in the shared intrinsics header so the intended instruction is always emitted.",
      "outcome": "On one machine (Ryzen 5 9600X, clang-cl 21.1.0, 2M rays against 1M triangles, one thread) throughput went from 1.976 to 2.135 Mrays/s, +8.1%. Prefetch instructions in the AVX2 library moved from 5,298 t2 hints to 5,298 t0 hints. Hit count identical. The full test suite and other CPUs were not run.",
      "learned": "Read the disassembly. A hint that compiles but does something else costs real speed without any error.",
      "tech": [
        "C++",
        "Compiler intrinsics",
        "clang-cl",
        "AVX2",
        "Disassembly"
      ],
      "timeline": "Nov 2026",
      "link": null,
      "review": [
        "Details still to be confirmed."
      ]
    },
    {
      "slug": "rocal",
      "name": "Rocal",
      "cat": "pro",
      "status": "draft",
      "card": "fool",
      "partLabel": "To be confirmed",
      "short": "A project I could not identify from the files. Marked for your input.",
      "detail": "No file in the folders searched names or explains this project.",
      "review": [
        "Details still to be confirmed."
      ],
      "tech": [],
      "timeline": "To be confirmed"
    },
    {
      "slug": "rpp",
      "name": "RPP",
      "cat": "pro",
      "status": "draft",
      "card": "judgement",
      "partLabel": "To be confirmed",
      "short": "A project I could not identify from the files. Marked for your input.",
      "detail": "No file in the folders searched names or explains this project, so the acronym is not expanded here.",
      "review": [
        "Details still to be confirmed."
      ],
      "tech": [],
      "timeline": "To be confirmed"
    },
    {
      "slug": "ajgroups",
      "name": "AJ GROUPS website",
      "cat": "client",
      "status": "live",
      "card": "moon",
      "partLabel": "Design, build and speed work",
      "short": "A swipe-through group site whose logo is a ray-marched 3D slab, tuned to stay smooth on phones.",
      "detail": "The home site for a group of small businesses: fifteen chapters, a 3D orb that becomes the groupâ€™s monogram, brand pages and legal pages. Static HTML, CSS and JavaScript, no build step.",
      "challenge": "Keep a full-screen shader scene fast on mid-range phones while the page also has to look premium and load quickly.",
      "role": "Design, front-end build, shader code and performance work (165 commits between 5 Nov and 1 Dec 2026). The logo files and brand direction came from the client.",
      "exploration": [
        "Signed-distance shapes built from the logo",
        "Compiling the shader in the background",
        "A resolution governor that lowers quality on slow phones",
        "Service-worker caching"
      ],
      "process": [
        "Turn the monogram into a signed-distance texture",
        "Move that work into a Web Worker",
        "Defer images until needed",
        "Measure on the live site"
      ],
      "solution": "The 3D logo is built off the main thread, the shader compiles in the background, and an adaptive resolution governor trades sharpness for smoothness.",
      "outcome": "Live at ajgroups.co. Measured on a fast desktop connection: first byte 0.14 s, page loaded 0.7 s, about 520 KB in 21 requests. Not yet tested on a real phone.",
      "learned": "The delay people feel is start-up work on their own device, not the network.",
      "tech": [
        "JavaScript",
        "GLSL / WebGL",
        "Web Workers",
        "Service workers",
        "HTML / CSS",
        "GitHub Pages"
      ],
      "timeline": "Nov 2026 to now",
      "link": "https://ajgroups.co/",
      "linkLabel": "the live site"
    },
    {
      "slug": "bunbun",
      "name": "Bun Bun Cafe",
      "cat": "client",
      "status": "live",
      "card": "empress",
      "partLabel": "Design, build and order flow",
      "short": "A bakery brand site with a guided order chat that ends in one WhatsApp message.",
      "detail": "A premium, brand-led page for a home bakery: cream and green palette, a menu of photo-led cards, a Christmas section and a tap-to-choose chat that builds the whole order.",
      "challenge": "Make a small bakery feel like an established brand without turning it into a shop with carts and payments, and keep ordering to what the baker can handle.",
      "role": "Design, build, photography preparation and the ordering flow. The brand kit came from the client. Roughly 100 of the 165 commits in the website repo are this site.",
      "exploration": [
        "Several landing concepts, kept or dropped by review",
        "An order chat with no server",
        "Procedural 3D desserts (earlier version)",
        "A Cloudflare Worker order backend (built, not switched on)"
      ],
      "outcome": "Opened publicly on 29 Nov 2026 at ajgroups.co/bunbun. Prices and batches are sample data until the client confirms them. No sales figures exist and none are claimed.",
      "learned": "Reviewing many versions with the owner and removing what felt childish mattered more than adding features.",
      "tech": [
        "JavaScript",
        "CSS",
        "three.js",
        "Cloudflare Workers",
        "WhatsApp links"
      ],
      "timeline": "Nov 2026",
      "link": "https://ajgroups.co/bunbun/",
      "linkLabel": "the live site",
      "review": [
        "Details still to be confirmed."
      ]
    },
    {
      "slug": "venture-sites",
      "name": "Alven, Fovo and Atelier sites",
      "cat": "client",
      "status": "wip",
      "card": "chariot",
      "partLabel": "Design and build",
      "short": "Brand sites for a marketing studio, a photography house and a clothing label.",
      "detail": "Three more sites in the same group, each with its own look: a studio brief form, a booking form for photography, and a clothing catalogue (not yet public).",
      "tech": [
        "HTML / CSS",
        "JavaScript",
        "three.js"
      ],
      "timeline": "Nov 2026",
      "review": [
        "Details still to be confirmed."
      ]
    },
    {
      "slug": "spendtap",
      "name": "Spend Tap",
      "cat": "personal",
      "status": "live",
      "card": "magician",
      "partLabel": "Whole product",
      "short": "Native Android and iOS apps that log a spend in two taps, with monthly analytics and a yearly spreadsheet export.",
      "detail": "A personal spending tracker. Android is Kotlin with Jetpack Compose; iOS is SwiftUI with an App Intents shortcut and Back Tap. A Google Sheets script writes the yearly export, and a GitHub Actions workflow builds and publishes a signed APK on every tag.",
      "challenge": "Logging a spend has to be faster than not bothering, so every screen was cut down to two taps.",
      "role": "Product, design, build and release, with AI-assisted coding. Earlier prototypes (desktop with Electron, mobile with Expo) were tried and set aside.",
      "exploration": [
        "Electron and Expo prototypes",
        "Android Room, DataStore and WorkManager",
        "iOS App Intents and Back Tap",
        "Apps Script export"
      ],
      "process": [
        "Prototype two ways",
        "Choose native for speed",
        "Write the plan documents first",
        "Automate the release"
      ],
      "outcome": "Android APK published on GitHub releases. Not on the Play Store. No usage figures.",
      "learned": "Planning documents written before the code kept the AI-assisted build on course.",
      "tech": [
        "Kotlin",
        "Jetpack Compose",
        "SwiftUI",
        "Room",
        "GitHub Actions",
        "Apps Script"
      ],
      "timeline": "Sep to Nov 2026",
      "link": "https://github.com/Roosewelt-nacth/spend-tap",
      "linkLabel": "the repository",
      "review": [
        "Details still to be confirmed."
      ]
    },
    {
      "slug": "vimusement",
      "name": "Vimusement 2026",
      "cat": "community",
      "status": "done",
      "card": "world",
      "partLabel": "Committee head, site and print design",
      "short": "A parish fundraiser site and its posters, built so next yearâ€™s committee can reuse it by editing one file.",
      "detail": "The public site for an annual parish fair, with stalls, programme, tickets, donations, gallery and a lucky draw, plus posters, pamphlets, optical-illusion artwork and a showreel.",
      "role": "Built the site (128 commits between September and mid-November 2026) and designed the printed pieces, while serving as the 2026 stall committee head.",
      "exploration": [
        "One config file per year",
        "Apps Script backend",
        "Print layouts from code",
        "Optical-illusion posters"
      ],
      "outcome": "The fair has taken place. No attendance or funds-raised figures are available, so none are claimed.",
      "learned": "Design for the person who takes it over next year.",
      "tech": [
        "HTML / CSS / JS",
        "Apps Script",
        "Python",
        "SVG / PDF",
        "Video"
      ],
      "timeline": "Sep to Nov 2026",
      "link": "https://roosewelt-nacth.github.io/Vimusement/",
      "linkLabel": "the live site",
      "review": [
        "Details still to be confirmed."
      ],
      "conf": "The private stall and settlement tooling is not shown."
    },
    {
      "slug": "carols",
      "name": "Carols planner",
      "cat": "community",
      "status": "done",
      "card": "judgement",
      "partLabel": "Build",
      "short": "Scheduling, maps and roles on a live database, in two languages, for a parish carolling team.",
      "detail": "A mobile and web app for a youth group: carols and prayers in Tamil and English, a visit flow and a schedule.",
      "tech": [
        "Expo / React Native",
        "TypeScript",
        "Supabase"
      ],
      "timeline": "Oct 2026",
      "link": "https://roosewelt-nacth.github.io/carols/",
      "linkLabel": "the live site",
      "review": [
        "Details still to be confirmed."
      ]
    },
    {
      "slug": "hooplife",
      "name": "HoopLife Community",
      "cat": "community",
      "status": "wip",
      "card": "tower",
      "partLabel": "Brand, art direction",
      "short": "A brand identity, keychain, mascot, 3D reveal and site for a Chennai basketball community.",
      "detail": "Logo exploration over eight rounds, a heartbeat basketball mark, a keychain with a 3D-printable file, a mascot character sheet, intro and reveal videos and a draft site.",
      "role": "Art direction and review with AI-assisted production. Four commits between 10 and 16 November 2026.",
      "outcome": "Awaiting approval by the community lead. No adoption figures.",
      "learned": "A logo is chosen by comparing many bad ones side by side.",
      "tech": [
        "SVG",
        "HTML / JS",
        "Python",
        "STL",
        "Video"
      ],
      "timeline": "Nov 2026",
      "link": "https://roosewelt-nacth.github.io/HoopLife/",
      "linkLabel": "the showcase",
      "review": [
        "Details still to be confirmed."
      ]
    },
    {
      "slug": "crib",
      "name": "Christmas crib: spatial design",
      "cat": "creative",
      "status": "wip",
      "card": "star",
      "partLabel": "Direction and planning",
      "short": "A 9 ft by 16 ft stage crib: forced-perspective diorama, lighting plan and a four-minute light show, planned on paper first.",
      "detail": "A large parish Christmas crib, \"That Night in Bethlehem\", with a 2023 layout and a 2026 plan: blueprints, block views, a lighting plan, banners and crew packs.",
      "role": "Directing the design and layout. The files credit commits to a different author name from your usual one, so please confirm your part.",
      "exploration": [
        "Forced-perspective layers",
        "Lighting sequence",
        "Block views from the visitorâ€™s eye height",
        "Crew packs"
      ],
      "outcome": "Opens 24 December 2026. It has not opened yet, so no outcome is claimed.",
      "learned": "Plan the view from where the audience stands.",
      "tech": [
        "Spatial planning",
        "Python layouts",
        "AI image prompts",
        "Print design"
      ],
      "timeline": "2023 and 2026",
      "review": [
        "Details still to be confirmed."
      ],
      "conf": "Plans mention real people and costs; they are not shown here."
    },
    {
      "slug": "reels",
      "name": "Code-rendered films",
      "cat": "experiment",
      "status": "done",
      "card": "wheel",
      "partLabel": "Pipeline and direction",
      "short": "Launch films rendered frame by frame from web pages, with a procedurally synthesised soundtrack.",
      "detail": "Brand reels and a launch film made without video editing software: pages rendered by headless Chrome on a stepped clock, then encoded with original music generated in Python.",
      "exploration": [
        "A stepped clock so every run is identical",
        "Python synthesis of the soundtrack",
        "Re-rendering when the site changes"
      ],
      "outcome": "Nine films and a poster made for review. Some still show earlier wording.",
      "learned": "If a film is a program, it can be re-rendered whenever the brand changes.",
      "tech": [
        "Headless Chrome",
        "Node",
        "Python",
        "NumPy / SciPy",
        "FFmpeg"
      ],
      "timeline": "Nov 2026",
      "review": [
        "Details still to be confirmed."
      ]
    },
    {
      "slug": "wedding",
      "name": "Interactive wedding invitation",
      "cat": "creative",
      "status": "draft",
      "card": "lovers",
      "partLabel": "To be confirmed",
      "short": "An interactive reception invitation built on the web. Not found in the folders searched.",
      "detail": "No files for this project were found.",
      "review": [
        "Details still to be confirmed."
      ],
      "tech": [],
      "timeline": "To be confirmed"
    },
    {
      "slug": "plum-video",
      "name": "AI plum cake advert",
      "cat": "experiment",
      "status": "draft",
      "card": "empress",
      "partLabel": "To be confirmed",
      "short": "An AI-assisted product advert: glaze movement and falling sugar from still images. Not found in the folders searched.",
      "detail": "No files for this experiment were found.",
      "review": [
        "Details still to be confirmed."
      ],
      "tech": [],
      "timeline": "To be confirmed"
    },
    {
      "slug": "design",
      "name": "Posters and brand experiments",
      "cat": "creative",
      "status": "draft",
      "card": "empress",
      "partLabel": "Design",
      "short": "Posters, pamphlets and logo studies from the community and venture work.",
      "detail": "Lucky-draw and cup-game posters, a donation pamphlet and optical-illusion artwork (Vimusement) and eight rounds of logo study (HoopLife). Figma, Illustrator, Photoshop and Blender work was not found in the folders.",
      "tech": [
        "SVG",
        "Typography",
        "Print layout"
      ],
      "timeline": "2026",
      "review": [
        "Details still to be confirmed."
      ]
    }
  ],
  "stages": [
    {
      "title": "Discover",
      "line": "Understand the problem.",
      "examples": [
        {
          "head": "A hint that did nothing",
          "text": "The prefetch fix began with one odd instruction count in the disassembly.",
          "slug": "embree-prefetch"
        },
        {
          "head": "The ownerâ€™s words",
          "text": "For Bun Bun the brief was a feeling, \"premium, not a regular bakery\", before any layout.",
          "slug": "bunbun"
        }
      ]
    },
    {
      "title": "Deconstruct",
      "line": "Break it into parts.",
      "examples": [
        {
          "head": "One workload at a time",
          "text": "Each ported workload was split into dependencies, build flags and a reference to compare against.",
          "slug": "workloads"
        },
        {
          "head": "One fair test",
          "text": "A patch is only compared against a baseline built twice, run interleaved.",
          "slug": "parkdale-study"
        }
      ]
    },
    {
      "title": "Explore",
      "line": "Research the options.",
      "examples": [
        {
          "head": "Two prototypes first",
          "text": "Spend Tap began as an Electron app and an Expo app before going native.",
          "slug": "spendtap"
        },
        {
          "head": "Image to 3D",
          "text": "A character-sheet route into 3D was researched but not built.",
          "fail": true
        }
      ]
    },
    {
      "title": "Experiment",
      "line": "Test ideas cheaply.",
      "examples": [
        {
          "head": "The satin ribbon",
          "text": "A ribbon that ran down every chapter was built, then rejected as immature and removed.",
          "slug": "bunbun",
          "fail": true
        },
        {
          "head": "Landing concepts",
          "text": "Several Bun Bun landings were drawn and tried; the original logo entry won.",
          "slug": "bunbun"
        }
      ]
    },
    {
      "title": "Connect",
      "line": "Join tools and disciplines.",
      "examples": [
        {
          "head": "Code as a film",
          "text": "A web page, a headless browser and a Python synth become a launch film.",
          "slug": "reels"
        },
        {
          "head": "Shader meets logo",
          "text": "A brand monogram becomes a signed-distance shape in a ray-marched scene.",
          "slug": "ajgroups"
        }
      ]
    },
    {
      "title": "Build",
      "line": "Make it work.",
      "examples": [
        {
          "head": "Port and match",
          "text": "Build the workload, then prove it matches the scalar reference exactly.",
          "slug": "workloads"
        },
        {
          "head": "Two taps",
          "text": "Android, iOS, spreadsheet export and a tagged release, all automated.",
          "slug": "spendtap"
        }
      ]
    },
    {
      "title": "Refine",
      "line": "Measure, then improve.",
      "examples": [
        {
          "head": "Off the main thread",
          "text": "Moving the 3D logo build to a Web Worker removed a long start-up pause (about 225 ms on a fast desktop, over a second on a phone, per the project notes).",
          "slug": "ajgroups"
        },
        {
          "head": "Less, again",
          "text": "Bun Bun lost its copy, extra animation and decoration in review, and read better for it.",
          "slug": "bunbun"
        }
      ]
    }
  ],
  "caps": [
    {
      "group": "Engineering",
      "items": [
        {
          "name": "C++",
          "level": "pro",
          "note": "Workload ports, intrinsics and compiler-specific fixes in a CPU benchmarking suite.",
          "projects": [
            "workloads",
            "jetstream",
            "embree-prefetch"
          ]
        },
        {
          "name": "CMake",
          "level": "pro",
          "note": "Superproject builds with submodules, dependency pins and cross-architecture targets.",
          "projects": [
            "jetstream",
            "workloads"
          ]
        },
        {
          "name": "Build systems",
          "level": "pro",
          "note": "Ninja, SCons and clang-cl toolchains on Windows and Arm.",
          "projects": [
            "jetstream",
            "rosedale"
          ]
        },
        {
          "name": "Debugging",
          "level": "pro",
          "note": "An ABI crash on Windows ARM64, an AVX-512 alignment fault and a tile-offset bug.",
          "projects": [
            "workloads"
          ]
        },
        {
          "name": "Performance analysis",
          "level": "pro",
          "note": "Benchmark design, noise floors, disassembly checks.",
          "projects": [
            "parkdale-study",
            "embree-prefetch"
          ]
        },
        {
          "name": "Python",
          "level": "proj",
          "note": "Soundtrack synthesis, photo preparation, report and layout generators.",
          "projects": [
            "reels",
            "parkdale-study"
          ]
        },
        {
          "name": "JavaScript",
          "level": "proj",
          "note": "Every site here is hand-written JavaScript with no framework.",
          "projects": [
            "ajgroups",
            "bunbun",
            "vimusement"
          ]
        }
      ]
    },
    {
      "group": "AI and automation",
      "items": [
        {
          "name": "AI-assisted workflows",
          "level": "proj",
          "note": "Planning documents and handoff notes so a build can be resumed and reviewed.",
          "projects": [
            "spendtap",
            "bunbun",
            "hooplife"
          ]
        },
        {
          "name": "Workflow automation",
          "level": "proj",
          "note": "Tagged releases, scripted renders and scheduled exports.",
          "projects": [
            "spendtap",
            "reels"
          ]
        },
        {
          "name": "API integrations",
          "level": "proj",
          "note": "Cloudflare Workers, Apps Script, form services and WhatsApp links.",
          "projects": [
            "bunbun",
            "vimusement"
          ]
        },
        {
          "name": "AI agents",
          "level": "exp",
          "note": "Exploring how far an agent can be trusted with a repeat task.",
          "projects": []
        },
        {
          "name": "Content automation",
          "level": "exp",
          "note": "Generating film and poster assets from code.",
          "projects": [
            "reels"
          ]
        }
      ]
    },
    {
      "group": "Creative",
      "items": [
        {
          "name": "Typography",
          "level": "proj",
          "note": "Type pairing and hierarchy across brand sites and posters.",
          "projects": [
            "bunbun",
            "design"
          ]
        },
        {
          "name": "Graphic design",
          "level": "proj",
          "note": "Posters, pamphlets and logo studies.",
          "projects": [
            "design",
            "hooplife",
            "vimusement"
          ]
        },
        {
          "name": "Visual storytelling",
          "level": "proj",
          "note": "Launch films and a stage-scale crib plan.",
          "projects": [
            "reels",
            "crib"
          ]
        },
        {
          "name": "Figma",
          "level": "exp",
          "note": "Currently learning.",
          "projects": []
        },
        {
          "name": "Blender",
          "level": "exp",
          "note": "On the learning path, nothing shown yet.",
          "projects": []
        }
      ]
    },
    {
      "group": "Digital experiences",
      "items": [
        {
          "name": "Responsive websites",
          "level": "proj",
          "note": "Phone-first layouts checked from 320 px upward.",
          "projects": [
            "ajgroups",
            "bunbun",
            "vimusement"
          ]
        },
        {
          "name": "Interactive interfaces",
          "level": "proj",
          "note": "Order chat, command bars and guided flows.",
          "projects": [
            "bunbun",
            "carols"
          ]
        },
        {
          "name": "Animation",
          "level": "proj",
          "note": "CSS and GSAP motion that respects reduced-motion settings.",
          "projects": [
            "ajgroups",
            "bunbun"
          ]
        },
        {
          "name": "Three.js and WebGL",
          "level": "proj",
          "note": "A ray-marched logo, procedural 3D desserts, a WebGL ripple.",
          "projects": [
            "ajgroups",
            "bunbun"
          ]
        },
        {
          "name": "React Native",
          "level": "proj",
          "note": "An Expo app with Supabase for a carolling team.",
          "projects": [
            "carols"
          ]
        }
      ]
    }
  ],
  "log": [
    {
      "date": "27 Nov 2026",
      "title": "Satin ribbon down the page",
      "text": "A twisting ribbon ran the length of the page and tied a bow at the footer.",
      "outcome": "Rejected as immature in review, and removed.",
      "tools": [
        "Canvas 2D",
        "JavaScript"
      ],
      "fail": true
    },
    {
      "date": "27 Nov 2026",
      "title": "Spend Tap in a burst",
      "text": "Android, iOS, a spreadsheet export and a release pipeline in two days, from plans written first.",
      "outcome": "A signed APK on GitHub releases.",
      "tools": [
        "Kotlin",
        "SwiftUI",
        "GitHub Actions"
      ]
    },
    {
      "date": "23 Nov 2026",
      "title": "Logo shape off the main thread",
      "text": "The signed-distance build for the 3D logo moved into a Web Worker.",
      "outcome": "About 225 ms on a fast desktop no longer blocks the page.",
      "tools": [
        "Web Workers",
        "WebGL"
      ]
    },
    {
      "date": "20 Nov 2026",
      "title": "The prefetch that was not",
      "text": "Found a cache hint compiling to the wrong instruction on clang-cl, and fixed it with a builtin.",
      "outcome": "+8.1% on a single-thread test.",
      "tools": [
        "C++",
        "clang-cl",
        "Disassembly"
      ]
    },
    {
      "date": "Oct 2026",
      "title": "Image-to-3D route",
      "text": "Researched turning AI character sheets into 3D models.",
      "outcome": "Planned, not built.",
      "tools": [
        "AI image tools"
      ],
      "fail": true
    },
    {
      "date": "6 Oct 2026",
      "title": "A blur that read the wrong pixels",
      "text": "An SVE blur path read the wrong source pixels for tiles right of the first column.",
      "outcome": "Fixed, with a scalar reference test that now guards it.",
      "tools": [
        "C++",
        "SVE",
        "Windows ARM64"
      ]
    }
  ],
  "exploring": [
    {
      "kind": "AI and automation",
      "title": "Agents I can leave alone",
      "text": "Where an AI agent can run a repeat task unattended, and the checks that stop it quietly going wrong.",
      "step": 2
    },
    {
      "kind": "Graphic design",
      "title": "Figma and brand craft",
      "text": "Learning Figma properly, and building a brand system before building the site.",
      "step": 2
    },
    {
      "kind": "Interactive web",
      "title": "Scenes that stay light",
      "text": "More WebGL that still runs smoothly on a mid-range phone.",
      "step": 3
    },
    {
      "kind": "Workflow engineering",
      "title": "Handoffs that survive",
      "text": "Documents that let any session or colleague pick the work up cold.",
      "step": 4
    }
  ],
  "about": {
    "paras": [
      "Iâ€™ve never been particularly interested in staying inside one discipline.",
      "I enjoy understanding how things work, figuring out why they donâ€™t, and discovering what can be built differently.",
      "One day that curiosity leads me into a complex engineering problem. Another day it takes me into an AI workflow, a design experiment or an interactive digital experience. I donâ€™t see these as unrelated. They are different ways of solving problems and expressing ideas.",
      "Iâ€™m still exploring. Iâ€™m still learning. And I intend to keep building."
    ],
    "facts": [
      [
        "Philosophy",
        "Jack of all trades, often better than a master of none."
      ],
      [
        "Day work",
        "C++ and build engineering on a CPU benchmarking suite."
      ],
      [
        "Beyond it",
        "Sites for small ventures, a parish community, a spending app and a stage-scale crib."
      ],
      [
        "Learning now",
        "Figma, Blender, AI agents."
      ]
    ]
  },
  "tombs": [
    {
      "title": "The satin ribbon",
      "date": "27 Nov 2026",
      "lesson": "A ribbon down every chapter looked clever and read as immature. Removing it made the page calmer."
    },
    {
      "title": "Crumbs on click",
      "date": "27 Nov 2026",
      "lesson": "The brief was design, not extra animation. If it is not asked for, it is clutter."
    },
    {
      "title": "The DNA helix",
      "date": "27 Nov 2026",
      "lesson": "A literal helix on a bakery page said nothing about bread. The idea must belong to the subject."
    },
    {
      "title": "Image to 3D",
      "date": "Oct 2026",
      "lesson": "Researched and planned, never built. Some routes are worth closing before spending a week on them."
    }
  ]
};
