(() => {
  const STORAGE_KEY = "lang";
  const SUPPORTED = ["en", "fr"];

  const dict = {
    en: {
      "nav.home": "Home",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.freelance": "Services",
      "nav.studio": "LevelWeb Studio",
      "nav.contact": "Contact",
      "nav.lang": "FR",
      "nav.menuToggle": "Open navigation menu",
      "nav.side.home": "Home",
      "nav.side.featured": "Featured project",
      "nav.side.experience": "Experience",
      "nav.side.projects": "My projects",
      "nav.side.contact": "Contact",

      "home.hero.eyebrow": "Gameplay & Engine Programmer",
      "home.hero.lead":
        "I build modular gameplay systems and engine foundations in C++, with hands-on experience on custom engines, Unreal Engine, and Unity.",
      "home.cta.resume": "View Resume",
      "home.cta.github": "GitHub",
      "home.cta.linkedin": "LinkedIn",
      "home.cta.itch": "Itch.io",
      "home.cta.freelance": "My freelance services",
      "home.status.label": "Developer · Open to collaboration",
      "home.status.text":
        "I am already building and shipping projects in Gameplay, Engine, and Generalist Programming. If you have an interesting project, let’s talk !",
      "home.featured.title": "Featured project",
      "home.featured.tag": "Engine · C++ · SFML · Box2D",
      "home.featured.summary":
        "Custom C++ engine with modular systems (game loop, scenes, rendering, physics), showcased through Last Wing - a full solo shoot-em-up, with a 2-player co-op mode built on the same engine. Playable directly in your browser, on desktop and mobile - just click the screenshot.",
      "home.featured.point1": "Deterministic update order & scene transitions",
      "home.featured.point2": "Box2D integrated with gameplay entities",
      "home.featured.point3": "Architecture designed for maintainable engine growth",
      "home.featured.cta": "Explore technical breakdown",
      "home.featured.playCue": "Click or tap to play",
      "home.featured.playAgain": "Play again",
      "home.featured.closeGame": "Close",
      "home.featured.mobileNotice":
        "This demo needs a keyboard and isn't playable on mobile yet - come back on a desktop to try it!",
      "home.featured.resultWin": "Victory!",
      "home.featured.resultLoss": "Defeat",
      "home.featured.resultScore": "Score:",
      "home.featured.demoEndTitle": "Demo complete",
      "home.featured.demoEndBody": "Thanks for playing the Last Wing demo!",
      "home.featured.discoverGame": "Discover Last Wing",
      "home.shmup.badge": "Mobile exclusive",
      "home.shmup.summary":
        "A small vertical shoot-em-up built with the same C++ engine, made for touch: drag to move, it fires on its own.",
      "home.shmup.play": "Play on your phone",
      "home.experience.title": "Professional experience",
      "home.exp1.type": "Freelance",
      "home.exp1.period": "2025 - Present",
      "home.exp1.role": "Web & Game Development - Freelance",
      "home.exp1.item1": "Ongoing front-end, back-end & SQL maintenance on a client's production website",
      "home.exp1.item2": "Full site rebuild on a modern stack (ASP.NET Core), completed as an internship",
      "home.exp2.type": "Academic / Personal",
      "home.exp2.period": "2023 - Present",
      "home.exp2.role": "Gameplay & Engine Projects - Solo Developer",
      "home.exp2.item1": "Designed and implemented a modular 2D game engine (SFML + Box2D)",
      "home.exp2.item2": "Shipped Last Wing, a full shoot-em-up with 2-player co-op, compiled to WebAssembly",
      "home.exp2.item3": "Owned technical architecture decisions, debugging, and milestone delivery",
      "home.exp3.type": "University",
      "home.exp3.period": "Oct 2025 - May 2026",
      "home.exp3.role": "Life Awake - Gameplay Programmer",
      "home.exp3.item1": "Designing worlds distinct and recognizable enough to feel varied, without breaking the game's overall coherence",
      "home.exp3.item2": "Puzzle and trial systems: rotating valves, light-reflection puzzles, and telescope observation",
      "home.exp3.item3": "Portal traversal connecting the game's distinct worlds",
      "home.projects.title": "Projects",
      "home.projects.viewAll": "View all my work",
      "home.card.enter": "▶ SEE",
      "home.allWork.title": "All my work",
      "home.allWork.cat.engines": "Game Engines",
      "home.allWork.cat.games": "Games",
      "home.card.platform.custom": "Custom C++ engine",
      "home.card.platform.unreal": "Unreal Engine 5",
      "home.card.platform.unity": "Unity",
      "home.card.platform.desktop": "C# · WPF",
      "home.allWork.cat.web": "Web Development",
      "home.allWork.cat.prototypes": "Technical Prototypes",
      "home.card.engine.tag": "2D Engine",
      "home.card.engine.summary": "C++ · SFML · Box2D · modular architecture",
      "home.card.engine3d.tag": "3D Engine",
      "home.card.engine3d.summary": "C++ · OpenGL · lighting · model loading",
      "home.card.shmup.tag": "Shoot'em up",
      "home.card.shmup.summary": "3 game modes · 32 bosses · Android, PC & Web",
      "home.card.lifeawake.tag": "3D puzzle",
      "home.card.lifeawake.summary": "Adventure · portals & puzzles",
      "home.card.ue.minecraft.tag": "Prototype · Unreal Engine",
      "home.card.ue.minecraft.summary": "Block placement & destruction",
      "home.card.ue.stamina.tag": "Prototype · Unreal Engine",
      "home.card.ue.stamina.summary": "Running · exhaustion · recovery",
      "home.card.ue.boardgame.tag": "Prototype · Unreal Engine",
      "home.card.ue.boardgame.summary": "Dice rolling & movement",
      "home.card.unity.shoot.tag": "Prototype · Unity",
      "home.card.unity.shoot.summary": "Shoot · animation · physics",
      "home.card.escape.tag": "Thriller FPS",
      "home.card.escape.summary": "First-person · puzzles · atmosphere",
      "home.card.nightlife.tag": "Narrative · Hackathon",
      "home.card.nightlife.summary": "5 days · branching choices",
      "home.card.platypus.tag": "3D platformer",
      "home.card.platypus.summary": "48h game jam",
      "home.card.gametalk.tag": "Full-stack web",
      "home.card.gametalk.summary": "Go · REST API · forum systems",
      "home.card.elecjobs.tag": "Web platform · Freelance",
      "home.card.elecjobs.summary": "ASP.NET Core · SQL · CSS",
      "home.card.taisaku.tag": "Action-adventure",
      "home.card.taisaku.summary": "Third-person · Yōkai · cel-shading",
      "home.card.pokemon.tag": "Desktop app",
      "home.card.pokemon.summary": "WPF · MVVM · SQL Server",
      "home.footer.about":
        "This portfolio highlights engineering decisions and system design - built as a lightweight static site (HTML/CSS/JS).",
      "home.footer.version": "Portfolio v1.6",
      "home.footer.updated": "Updated December 2026",

      "home.contact.title": "Contact",
      "home.contact.name": "Name",
      "home.contact.email": "Email",
      "home.contact.message": "Message",
      "home.contact.send": "Send",
      "home.contact.sent": "Your message has been sent!",
      "home.contact.fail": "Failed to send message:",

      "project.challenges": "Challenges",
      "project.techChallenges": "Technical Challenges",
      "project.overview": "Overview",
      "project.whatBuilt": "What I built",
      "project.technologies": "Technologies used",
      "project.tech.title": "Technical focus",
      "project.decisions.title": "Key decisions",
      "project.workflow.title": "Workflow",
      "project.links": "Links",
      "project.demoVideo": "Demo video",
      "project.github": "GitHub",
      "project.itch": "Itch.io",
      "project.copyright": "Copyright",

      "project.escape.subtitle":
        "A psychological thriller made with Unreal Engine 5 (escape-room inspired).",
      "project.escape.description":
        "Escape is a first-person thriller blending exploration, tension, and puzzle-solving. You wake up in a dark room with only a flickering flashlight. To survive, you must investigate, solve escape room-style puzzles, and uncover fragments of the story before time runs out.",
      "project.escape.challengeHighlight":
        "Atmosphere above all: lighting, sound, and pacing needed to support tension while keeping puzzles readable.",
      "project.escape.challenge1":
        "Maintaining clarity in a dark environment (flashlight-driven exploration)",
      "project.escape.challenge2":
        "Designing puzzle progression that reveals story beats",
      "project.escape.challenge3":
        "Time-pressure mechanic that increases tension without explicit timers",
      "project.escape.built1":
        "First-person exploration with flashlight-based navigation",
      "project.escape.built2":
        "Escape room-style puzzles tied to investigation and story",
      "project.escape.built3": "Unsettling ambiance and tension-driven pacing",
      "project.escape.tech.note":
        "Gameplay systems prioritize readable interaction in low light: flashlight-driven exploration, inspectable objects, and puzzle gates tied to narrative beats.",
      "project.escape.decision1":
        "Implicit time pressure via audio/visual cues instead of on-screen timers",
      "project.escape.decision2": "Modular puzzle actors with shared interaction interface",
      "project.escape.decision3": "Lighting volumes tuned per room for consistent readability",
      "project.escape.workflow":
        "Blockout → gameplay pass → lighting/audio polish → playtest for puzzle clarity and pacing.",
      "project.pokemon.subtitle":
        "A C# / WPF app inspired by the Pokemon battle system.",
      "project.pokemon.description":
        "PokemonMonster is a desktop application built with WPF to recreate (in a simplified way) the classic Pokemon battle loop. The project includes authentication, catalogs for Pokemon and abilities, and a battle mode with progression to keep runs engaging.",
      "project.pokemon.challengeHighlight":
        "The focus was building a solid, readable app structure (MVVM) while keeping the battle logic simple, consistent, and fun.",
      "project.pokemon.challenge1":
        "Implementing MVVM while keeping navigation practical",
      "project.pokemon.challenge2":
        "Connecting and initializing the database reliably (SQL Server)",
      "project.pokemon.challenge3":
        "Balancing simple rules with meaningful progression",
      "project.pokemon.built1": "Login / registration flow",
      "project.pokemon.built2":
        "Catalog of the first 151 Pokemon (stats + abilities)",
      "project.pokemon.built3":
        "Abilities catalog (details + compatible Pokemon)",
      "project.pokemon.built4":
        "Battle system with dynamic difficulty after 3 victories",
      "project.pokemon.built5":
        "Top navigation bar to switch between key pages",
      "project.pokemon.tech.note":
        "MVVM separation keeps views thin; battle logic and data access live in testable services with SQL-backed catalogs.",
      "project.pokemon.decision1":
        "ViewModels expose commands for navigation - no logic in code-behind",
      "project.pokemon.decision2": "Repository layer for Pokémon/ability data initialization",
      "project.pokemon.decision3": "Battle rules kept deterministic and easy to extend",

      "project.gametalk.subtitle":
        "A video game forum built with Go (API + server) and vanilla web tech.",
      "project.gametalk.description":
        "GameTalk is a forum dedicated to video games. Users can log in, browse categories, create topics, react with likes/dislikes, and discuss via comments. The project is split into two Go apps (API + server) and a classic HTML/CSS/JavaScript front-end.",
      "project.gametalk.challengeHighlight":
        "The goal was a complete end-to-end forum flow: authentication, content creation, and interactions, while keeping it simple to run locally.",
      "project.gametalk.challenge1":
        "Designing clean topic/category navigation",
      "project.gametalk.challenge2":
        "Implementing interactions (likes/dislikes) on posts and comments",
      "project.gametalk.challenge3":
        "Handling cross-origin requests during development",
      "project.gametalk.built1": "Landing page + authentication flow",
      "project.gametalk.built2": "Categories view listing existing topics",
      "project.gametalk.built3": "Create topic flow (left menu)",
      "project.gametalk.built4":
        "Topic page: like/dislike + comments (+ like/dislike comments)",
      "project.gametalk.built5": "Profile/settings access (right menu)",
      "project.gametalk.tech.note":
        "Split API and server processes keep concerns isolated; the front-end consumes JSON endpoints for auth, topics, and reactions.",
      "project.gametalk.decision1": "Separate API binary for clearer deployment and testing",
      "project.gametalk.decision2": "Session/auth handled before topic mutations",
      "project.gametalk.decision3": "CORS configuration documented for local dev",

      "project.elecjobs.subtitle":
        "A web platform I worked on as a freelance developer: CSS fixes, database changes and a full rebuild from ASP.NET to ASP.NET Core.",
      "project.elecjobs.description":
        "ElecJobs is a web platform on which I worked as a freelance developer. I first maintained the existing ASP.NET site (styling fixes and database changes), then rebuilt it entirely on ASP.NET Core, back office included.",
      "project.elecjobs.missions": "My freelance missions",
      "project.elecjobs.mission1":
        "CSS corrections: fixing and improving the styling of the existing site.",
      "project.elecjobs.mission2":
        "Database changes: SQL modifications to support requested features and fixes.",
      "project.elecjobs.mission3":
        "Full rebuild: migration of the whole site from ASP.NET to ASP.NET Core, back office included.",

      "project.taisaku.subtitle":
        "A stylized third-person action-adventure prototype built with Unreal Engine 5, set in a fantasy world inspired by Asia.",
      "project.taisaku.description":
        "You play a minor deity forgotten by the Celestial Kingdom, who has descended on the troubled island of Taisaku, now besieged by Yōkai. Combat, exploration and quests blend together as you try to make a name for yourself in the legends of this haunted island.",
      "project.taisaku.art":
        "With striking visuals inspired by games such as Genshin Impact and Zelda: Breath of the Wild, the project puts a strong emphasis on atmosphere and art direction. The result is a playable prototype designed to demonstrate the game's potential.",
      "project.taisaku.features": "Main features",
      "project.taisaku.feature1":
        "Stylized third-person gameplay: explore a richly detailed island with a distinctive cel-shading look, from ancient shrines to corrupted forests and hidden paths.",
      "project.taisaku.feature2":
        "Action-oriented combat: fight mystical Yōkai by combining melee attacks and special powers, with fluid controls and animations to dodge, strike and survive.",
      "project.taisaku.feature3":
        "Quests and storytelling: talk to villagers, divine spirits and remnants of the past, and complete quests to uncover your forgotten identity.",
      "project.taisaku.contextTitle": "Team and context",
      "project.taisaku.context":
        "Developed as a creative team project at Ynov Lyon by second-year students: a team of eight, made up of four developers (I was one of them) and four 3D artists. This is a non-commercial educational prototype and it is not publicly available.",
      "project.taisaku.tech1": "Unreal Engine 5",
      "project.taisaku.tech2": "Blueprint / C++",
      "project.taisaku.built1": "Inventory system",
      "project.taisaku.built2": "Weapon switching system",
      "project.taisaku.built3": "Lanterns that light up",
      "project.taisaku.built4": "Applying the skin to the character and its animations",

      "project.nightlife.subtitle":
        "A 3D first-person Unreal Engine 5 game made in 5 days (hackathon).",
      "project.nightlife.description":
        "NightLife was created during a five-day hackathon with the theme nightlife. The game starts inside a nightclub, then sends the player into the city at night, where choices, exploration, and unexpected events drive a comedic and absurd adventure.",
      "project.nightlife.challengeHighlight":
        "Shipping a complete Unreal project in 5 days means ruthless prioritization: readable levels, stable interactions, and fast iteration.",
      "project.nightlife.challenge1":
        "Designing a branching, choice-driven flow under tight time constraints",
      "project.nightlife.challenge2":
        "Maintaining strong atmosphere (night city) while keeping navigation clear",
      "project.nightlife.challenge3":
        "Audio integration with all voices in French to support the comedic tone",
      "project.nightlife.built1":
        "First-person exploration and interaction moments (club to city)",
      "project.nightlife.built2":
        "Choice-driven situations (talk, drink, bouncer conflict, etc.)",
      "project.nightlife.built3":
        "Easter eggs and inside jokes for an unpredictable run",
      "project.nightlife.tech.note":
        "Branching choice flow built with reusable interaction components; scope cut to shippable vertical slice (club → city).",
      "project.nightlife.decision1": "Priority on stable interactions over content volume",
      "project.nightlife.decision2": "French VO integrated early for comedic timing",
      "project.nightlife.decision3": "Navigation landmarks in night city for readability",

      "project.engine.subtitle":
        "A C++ 2D game engine (SFML + Box2D), with Last Wing as its flagship playable demo.",
      "project.engine.description":
        "This project is a custom 2D engine built in C++ using SFML for rendering/input and Box2D for physics. Its main showcase is Last Wing, a full solo shoot-em-up built on top of it - with a 2-player co-op mode too - not just a demo, but a complete game in its own right.",
      "project.engine.challengeHighlight":
        "Building a modular engine means defining clear system boundaries while keeping the demo game fun and stable.",
      "project.engine.challenge1":
        "Integrating Box2D physics cleanly with gameplay logic",
      "project.engine.challenge2":
        "Scene/level management and reliable transitions",
      "project.engine.challenge3":
        "Maintaining a predictable game loop and update order",
      "project.engine.built1":
        "Core engine systems: game loop, scenes/levels, rendering pipeline",
      "project.engine.built2":
        "Entity/gameplay systems: player controller, collisions, basic enemies, health and game state",
      "project.engine.built3":
        "Level management: two playable levels with structured platformer layout",
      "project.engine.built4":
        "UI systems: main menu, game over, score and timer",
      "project.engine.arch.title": "Architecture",
      "project.engine.arch.note":
        "Systems are layered: a fixed-timestep game loop drives scene updates; each scene owns entity lists and delegates rendering, physics, and gameplay in a strict order.",
      "project.engine.core.title": "Engine core",
      "project.engine.core1": "Fixed update step with accumulator (decouples physics from frame rate)",
      "project.engine.core2": "Scene stack: menu, gameplay levels, game over",
      "project.engine.core3": "Centralized resource loading for textures and fonts",
      "project.engine.systems2d.title": "2D systems",
      "project.engine.systems2d1": "Sprite rendering pipeline with camera-relative transforms",
      "project.engine.systems2d2": "Tile-based level layout with collision proxies",
      "project.engine.systems2d3": "Player controller, enemies, health, and game state flags",
      "project.engine.render.title": "Rendering",
      "project.engine.render.body":
        "SFML handles windowing, input polling, and draw calls. The render pass runs after simulation so visuals always reflect the latest physics state.",
      "project.engine.physics.title": "Physics",
      "project.engine.physics.body":
        "Box2D bodies are owned by gameplay entities. Collisions trigger gameplay events (damage, pickups) without tight coupling to the physics library internals.",
      "project.engine.modular.title": "Modular growth (3D-ready separation)",
      "project.engine.modular.body":
        "Rendering and simulation are isolated behind scene interfaces so future 3D backends could replace SFML draw paths without rewriting gameplay rules.",
      "project.engine.decisions.title": "Key engineering decisions",
      "project.engine.decision1": "Single-threaded loop first - predictable debugging before optimization",
      "project.engine.decision2": "Data-oriented entity lists per scene instead of deep inheritance trees",
      "project.engine.decision3": "Explicit scene transitions to avoid stale physics bodies",
      "project.engine.workflow.title": "Development workflow",
      "project.engine.workflow.body":
        "Iteration cycle: implement engine feature → validate in the demo games → refactor boundaries → document update order. Git branches per system (physics, UI, levels).",
      "project.engine.timeline.title": "Progression",
      "project.engine.t1.title": "Phase 1 - Core loop",
      "project.engine.t1.body": "Window, input, scene switching, empty gameplay scene",
      "project.engine.t2.title": "Phase 2 - Physics & player",
      "project.engine.t2.body": "Box2D integration, movement, collisions, basic enemies",
      "project.engine.t3.title": "Phase 3 - Content & UI",
      "project.engine.t3.body": "Two levels, menus, score/timer, game over flow",
      "project.engine.playSpaceShooter": "Play Last Wing",
      "project.engine.playButton": "Play the platformer",
      "project.engine.platformerBonus":
        "The engine's original platformer demo is still included too, kept as a bonus: the concrete scenario (movement, collisions, enemies, levels, UI) the core systems were first built and tested against.",
      "project.engine.mobileCta": "Try Last Wing instead",

      "project.shmup.subtitle":
        "A pixel-art arcade shoot'em up built on my custom C++ engine, released on Android, PC and in the browser from a single codebase.",
      "project.shmup.description":
        "Last Wing started as a simple validation demo for the 2D engine's Box2D integration, then grew into a full game released on three platforms. It has three modes (Waves, Endless and Hardcore), 32 bosses that each fight differently, 11 power-ups, upgrades to pick after every wave and boss, and a ship collection with levels and rewards. The same C++ code runs on Android, Windows and, through WebAssembly, in the browser - the web version being a free, deliberately limited demo that keeps the 2-player co-op.",
      "project.shmup.tech.note":
        "Every system had to work for one or two ships sharing the same scene, without assuming a single player: in co-op the life bar, pickups and boosts are shared, and enemy and boss HP (and the Hardcore spawn rate) scale up so two ships stay challenged.",
      "project.shmup.decision1":
        "In 2-player co-op, both ships share a single life bar and every boost either one catches, and they fly through each other: only enemies can hurt you. Enemies and bosses get tougher to match, so a second ship doesn't trivialize the game",
      "project.shmup.decision2":
        "Infinite mode's difficulty had to keep pace with power-up stacking, not just player skill - enemy HP and speed climb on a second, much slower ramp than the spawn-rate curve, specifically to counter what stacked power-ups make possible over a long run",
      "project.shmup.decision3":
        "Sound design leaned fully into 80s arcade cabinets - short, punchy chiptune-style cues over anything modern or cinematic, to match the pixel art instead of fighting it",
      "project.shmup.decision4": "The web version is a free discovery build, on purpose: same game, but without the full progression (levels, ship collection, rewards), which stays on Android and PC",
      "project.shmup.workflow":
        "The browser version came out first, as a beta that testers played and commented on. Their feedback drove a long balancing pass (difficulty choice, readable power-ups, a sense of progression), and every new mechanic followed the same loop: implement → test in real conditions → rebalance from feedback.",
      "project.shmup.musicCredit":
        "All the music in the game comes from Clement Panchout and his <a href=\"https://clement-panchout.itch.io/yet-another-free-music-pack\" target=\"_blank\" rel=\"noopener noreferrer\">Yet Another Free Music Pack</a>.",
      "project.shmup.challengeHighlight":
        "Getting a fast, physics-driven C++ game to run smoothly on a phone, a PC and in a browser, and to stay fair from a first short run to a very long one.",
      "project.shmup.challenge1":
        "Porting one codebase to Android, Windows and Emscripten/WebAssembly, with unified touch and keyboard input",
      "project.shmup.challenge2":
        "Making 2-player co-op work in every mode: one shared life bar and shared boosts, with the difficulty scaled for two ships",
      "project.shmup.challenge3":
        "Balancing 11 power-ups, upgrades and 32 bosses so runs stay exciting without becoming trivial",
      "project.shmup.built1":
        "Three game modes: Waves (a boss every five waves), Endless and Hardcore (survival under rain and storms), plus 2-player co-op in the web version",
      "project.shmup.built2":
        "32 bosses with their own behaviors - regeneration, shields, rebirth, poison, lightning, wind, rifts, decoys, eclipses and meteor showers",
      "project.shmup.built3":
        "11 power-ups (fire rate, multi-shot, double shot, shield, heal, coin magnet, slow-motion, bomb, damage up, ally drone, score multiplier) and the upgrades picked after each wave and boss",
      "project.shmup.built4":
        "A progression layer: ship collection, player levels and rewards",
      "project.shmup.built5": "The release on three platforms from one C++ codebase: Android (Google Play), Windows (itch.io) and the browser (Emscripten/WebAssembly)",
      "project.shmup.built6": "Engine-side additions the game needed: per-player scoring, a reusable damage-immunity flag, and safe inert-entity handling",
      "project.shmup.versions.title": "Play Last Wing",
      "project.shmup.versions.android.name": "Android",
      "project.shmup.versions.android.price": "Free, with ads",
      "project.shmup.versions.android.desc": "The full game, built for touch.",
      "project.shmup.versions.android.cta": "Get it on Google Play",
      "project.shmup.versions.pc.name": "PC",
      "project.shmup.versions.pc.price": "€2.99",
      "project.shmup.versions.pc.desc": "The full game on Windows, with all the progression.",
      "project.shmup.versions.pc.cta": "Buy on itch.io",
      "project.shmup.versions.web.name": "Web",
      "project.shmup.versions.web.price": "Free",
      "project.shmup.versions.web.desc": "A limited demo, right here in your browser, with 2-player co-op.",
      "project.shmup.versions.web.cta": "Play now",
      "project.shmup.playButtonSolo": "Play Last Wing",
      "project.shmup.engineLink": "Engine project",
      "project.shmup.studioLink": "Game page",
      "project.shmup.settingsAriaLabel": "Audio settings",
      "project.shmup.settingsTitle": "Audio settings",
      "project.shmup.musicLabel": "Music",
      "project.shmup.sfxLabel": "Sound effects",
      "project.shmup.muteMusicAriaLabel": "Mute music",
      "project.shmup.muteSfxAriaLabel": "Mute sound effects",
      "project.shmup.addPlayer": "Add a player",
      "project.shmup.removePlayer": "Remove player 2",
      "project.shmup.playersInfo": "About the 2-player mode",

      "project.engine3d.subtitle":
        "A C++ 3D game engine built with OpenGL - modular rendering architecture validated through a basic demo scene.",
      "project.engine3d.description":
        "This project is a custom 3D engine developed in C++ with OpenGL. It focuses on building a modular and extensible architecture capable of handling core 3D rendering features such as lighting, shadows, and model loading. Unlike a full game project, the engine does not include a gameplay demo - instead, a basic scene composed of a textured cube and lighting validates the rendering pipeline.",
      "project.engine3d.challengeHighlight":
        "Building a 3D rendering pipeline from scratch requires careful separation between rendering, materials, and asset loading while keeping the architecture extensible.",
      "project.engine3d.challenge1":
        "Implementing multiple light types (directional, point, spotlight) with shadow mapping",
      "project.engine3d.challenge2":
        "Parsing OBJ/MTL files and structuring mesh and submesh data",
      "project.engine3d.challenge3":
        "Designing a material and texture system integrated with the OpenGL pipeline",
      "project.engine3d.tech1": "C++ - core engine implementation",
      "project.engine3d.tech2": "OpenGL - rendering pipeline",
      "project.engine3d.tech3": "GLAD - OpenGL loader",
      "project.engine3d.tech4": "GLM - mathematics library",

      "project.lifeawake.subtitle":
        "A puzzle-adventure built in Unreal Engine 5.",
      "project.lifeawake.description":
        "In Life Awake, you guide a small gecko on a journey to bring Isumera, the great tree whose roots once linked every world, back to life. Traveling between distinct realms through interactive portals, you solve a variety of puzzles, each one restoring a piece of Isumera.",
      "project.lifeawake.tech.note":
        "Shared interaction, portal-traversal, and progression systems let each world plug in its own puzzle logic without ever breaking the game's overall consistency.",
      "project.lifeawake.decision1":
        "Isumera's visible regrowth as tangible progress, not a checklist",
      "project.lifeawake.decision2":
        "One shared interaction system (clues, keys, chests) across all worlds",
      "project.lifeawake.decision3":
        "Contemplative pacing: observation and understanding over reflexes or timers",
      "project.lifeawake.workflow":
        "Puzzle design → Blueprint prototyping → integration into each world → playtest to tune difficulty and pacing.",
      "project.lifeawake.challengeHighlight":
        "Two things shaped most of the year: keeping distinct, recognizable worlds feeling like one coherent game, and getting the camera system right.",
      "project.lifeawake.challenge1":
        "Designing worlds distinct and recognizable enough to feel varied, without breaking the game's overall coherence",
      "project.lifeawake.challenge2":
        "Camera placement, plus a dedicated top-down \"overview\" mode to read the level from above",
      "project.lifeawake.challenge3":
        "Reworking player movement to stay readable relative to the camera at all times",
      "project.lifeawake.challenge4":
        "Shaping level and game design decisions around the camera's constraints all year",
      "project.lifeawake.built1":
        "Puzzle and trial systems: rotating valves, light-reflection puzzles, and telescope observation",
      "project.lifeawake.built2":
        "Portal traversal connecting the game's distinct worlds",
      "project.lifeawake.built3":
        "Interaction and inventory systems (clue papers, keys, and chests)",
      "project.lifeawake.built4":
        "Progression logic tying puzzle completion to Isumera's regrowth",
      "project.lifeawake.demoVideo": "Demo video",
      "project.ue.minecraft.subtitle":
        "Unreal Engine technical prototype - block placement and destruction system.",
      "project.ue.minecraft.description":
        "This Unreal Engine prototype isolates a voxel-style block interaction system: placing and destroying blocks in a grid-based world. It is a technical demonstration of an isolated gameplay system, not a complete game.",
      "project.ue.minecraft.challengeHighlight":
        "Implementing reliable block placement and destruction with grid alignment and player interaction feedback.",
      "project.ue.minecraft.challenge1":
        "Grid-based block placement with valid placement rules",
      "project.ue.minecraft.challenge2":
        "Block destruction and world state updates",
      "project.ue.minecraft.challenge3":
        "Player interaction raycasting and block targeting",
      "project.ue.minecraft.tech1": "Unreal Engine",
      "project.ue.minecraft.tech2": "Gameplay scripting",

      "project.ue.stamina.subtitle":
        "Unreal Engine technical prototype - running, exhaustion, recovery, and animations.",
      "project.ue.stamina.description":
        "This Unreal Engine prototype demonstrates an isolated stamina gameplay system: running consumes stamina, exhaustion limits player actions, and recovery restores capacity over time with supporting animations. It is a technical demonstration, not a complete game.",
      "project.ue.stamina.challengeHighlight":
        "Coordinating stamina drain, recovery rates, movement states, and animation transitions for responsive player feedback.",
      "project.ue.stamina.challenge1":
        "Balancing stamina drain during running vs recovery at rest",
      "project.ue.stamina.challenge2":
        "Handling exhaustion state and movement restrictions",
      "project.ue.stamina.challenge3":
        "Syncing animation states with stamina-driven gameplay",
      "project.ue.stamina.tech1": "Unreal Engine",
      "project.ue.stamina.tech2": "Animation Blueprint",
      "project.ue.stamina.tech3": "Gameplay scripting",

      "project.ue.boardgame.subtitle":
        "Unreal Engine technical prototype - dice rolling and board movement.",
      "project.ue.boardgame.description":
        "This Unreal Engine prototype isolates core board game mechanics: dice rolling to determine movement and token progression along a board path. It is a technical demonstration of an isolated gameplay system, not a complete game.",
      "project.ue.boardgame.challengeHighlight":
        "Connecting dice roll results to deterministic board movement with clear player feedback.",
      "project.ue.boardgame.challenge1":
        "Dice roll randomization and result presentation",
      "project.ue.boardgame.challenge2":
        "Token movement along board waypoints",
      "project.ue.boardgame.challenge3":
        "Turn flow and state management for board progression",
      "project.ue.boardgame.tech1": "Unreal Engine",
      "project.ue.boardgame.tech2": "Gameplay scripting",

      "project.unity.shoot.subtitle":
        "Unity technical prototype - character animation and ball shooting based on shot angle.",
      "project.unity.shoot.description":
        "This Unity prototype focuses on a simple shooting mechanic: the character can switch between an idle state and a kicking animation, while the ball receives a force when the shot is performed. The shooting force is determined by the selected shot angle. It is a technical demonstration of an isolated gameplay system, not a complete game.",
      "project.unity.shoot.challengeHighlight":
        "Coordinating the character animation with the shot input and applying the correct physical force to the ball according to the shooting angle.",
      "project.unity.shoot.challenge1":
        "Character idle and kicking animation states",
      "project.unity.shoot.challenge2":
        "Ball physics and force application when the kick connects",
      "project.unity.shoot.challenge3":
        "Shot direction and force based on the selected shooting angle",
      "project.unity.shoot.tech1": "Unity",
      "project.unity.shoot.tech2": "Gameplay scripting",

      "project.platypus.subtitle":
        "A dreamlike 3D platformer made in Unity during a 48h Game Jam, now playable directly in your browser.",
      "project.platypus.description":
        "Platypus of Corner is a short 3D platformer created in 48 hours with the theme Onirique (dreamlike). You play as a mysterious creature trapped in a surreal floating world, racing against time to recover 3 dream fragments. Originally a downloadable build, it has since been ported to WebGL so you can play it right here, no download required.",
      "project.platypus.challengeHighlight":
        "Building a complete platformer experience in 48 hours required fast iteration, clean scope, and strong readability.",
      "project.platypus.challenge1":
        "Designing levels with distinct mechanics/puzzles under strict time",
      "project.platypus.challenge2":
        "Making exploration readable while keeping the dreamlike vibe",
      "project.platypus.challenge3":
        "Polishing core interactions and game feel quickly",
      "project.platypus.built1":
        "Time-limited exploration (3 minutes) with 3 collectible fragments",
      "project.platypus.built2":
        "3D platforming plus small puzzles and interactions (E key)",
      "project.platypus.built3":
        "Player controls: movement (ZQSD) plus camera (arrow keys)",
      "project.platypus.built4":
        "A Unity WebGL port with a custom JS bridge for in-browser scoring and game-over reporting",
      "project.platypus.tech.note":
        "Tight scope: one movement controller, three collectibles, timer-driven pressure, and E-key interactions reused across levels.",
      "project.platypus.decision1": "Single interaction component for puzzles and pickups",
      "project.platypus.decision2": "Readable silhouettes and floating paths for dreamlike navigation",
      "project.platypus.decision3": "Polish budget spent on jump feel and camera",
      "project.platypus.playButton": "Play Platypus Of Corner",
      "project.platypus.mobileCta": "Platypus Of Corner needs a keyboard - try Last Wing instead",
    },
    fr: {
      "nav.home": "Accueil",
      "nav.experience": "Expérience",
      "nav.projects": "Projets",
      "nav.freelance": "Services",
      "nav.studio": "LevelWeb Studio",
      "nav.contact": "Contact",
      "nav.lang": "EN",
      "nav.menuToggle": "Ouvrir le menu de navigation",
      "nav.side.home": "Accueil",
      "nav.side.featured": "Projet phare",
      "nav.side.experience": "Expérience",
      "nav.side.projects": "Mes projets",
      "nav.side.contact": "Contact",

      "home.hero.eyebrow": "Programmeur Gameplay & Moteur",
      "home.hero.lead":
        "Je conçois des systèmes de gameplay modulaires et des fondations de moteur en C++, avec une expérience concrète sur moteurs maison, Unreal Engine et Unity.",
      "home.cta.resume": "Voir le CV",
      "home.cta.github": "GitHub",
      "home.cta.linkedin": "LinkedIn",
      "home.cta.itch": "Itch.io",
      "home.cta.freelance": "Mes services freelance",
      "home.status.label": "Développeur · Ouvert aux collaborations",
      "home.status.text":
        "Je travaille déjà sur des projets de gameplay, de moteur et de programmation généraliste. Vous avez un projet intéressant ? Parlons-en !",
      "home.featured.title": "Projet phare",
      "home.featured.tag": "Moteur · C++ · SFML · Box2D",
      "home.featured.summary":
        "Moteur C++ maison avec systèmes modulaires (boucle de jeu, scènes, rendu, physique), mis en valeur par Last Wing - un shoot-em-up jouable en solo, avec un mode coopératif à 2 joueurs sur le même moteur. Jouable directement dans votre navigateur, sur PC comme mobile - il suffit de cliquer sur la capture d'écran.",
      "home.featured.point1": "Ordre d'update déterministe et transitions de scènes",
      "home.featured.point2": "Box2D intégré aux entités gameplay",
      "home.featured.point3": "Architecture pensée pour faire évoluer le moteur",
      "home.featured.cta": "Voir le détail technique",
      "home.featured.playCue": "Cliquer ou toucher pour jouer",
      "home.featured.playAgain": "Rejouer",
      "home.featured.closeGame": "Fermer",
      "home.featured.mobileNotice":
        "Cette démo nécessite un clavier et n'est pas encore jouable sur mobile - revenez sur ordinateur pour l'essayer !",
      "home.featured.resultWin": "Victoire !",
      "home.featured.resultLoss": "Défaite",
      "home.featured.resultScore": "Score :",
      "home.featured.demoEndTitle": "Fin de la démo",
      "home.featured.demoEndBody": "Merci d'avoir joué à la démo de Last Wing !",
      "home.featured.discoverGame": "Découvrir Last Wing",
      "home.shmup.badge": "Exclusivité mobile",
      "home.shmup.summary":
        "Un petit shoot-em-up vertical construit avec le même moteur C++, pensé pour le tactile : glissez pour vous déplacer, il tire tout seul.",
      "home.shmup.play": "Jouer sur ton téléphone",
      "home.experience.title": "Expérience professionnelle",
      "home.exp1.type": "Freelance",
      "home.exp1.period": "2025 - Aujourd'hui",
      "home.exp1.role": "Développement Web & Jeu - Freelance",
      "home.exp1.item1": "Maintenance front-end, back-end & SQL d'un site client en production",
      "home.exp1.item2": "Refonte complète du site sur une stack moderne (ASP.NET Core), réalisée sous forme de stage",
      "home.exp2.type": "Académique / Personnel",
      "home.exp2.period": "2023 - Aujourd'hui",
      "home.exp2.role": "Projets Gameplay & Moteur - Développeur solo",
      "home.exp2.item1": "Conception et implémentation d'un moteur 2D modulaire (SFML + Box2D)",
      "home.exp2.item2": "Développement de Last Wing, un shoot-em-up complet avec coop à 2 joueurs, compilé en WebAssembly",
      "home.exp2.item3": "Décisions d'architecture, debug et respect des jalons",
      "home.exp3.type": "Université",
      "home.exp3.period": "Oct. 2025 - Mai 2026",
      "home.exp3.role": "Life Awake - Programmeur Gameplay",
      "home.exp3.item1": "Concevoir des mondes assez distincts et reconnaissables pour varier l'expérience, sans nuire à la cohérence globale",
      "home.exp3.item2": "Systèmes d'énigmes et d'épreuves : valves rotatives, jeux de réflexion de lumière et observation au télescope",
      "home.exp3.item3": "Traversée des portails reliant les différents mondes du jeu",
      "home.projects.title": "Projets",
      "home.projects.viewAll": "Voir tout mon travail",
      "home.card.enter": "▶ VOIR",
      "home.allWork.title": "Tous mes projets",
      "home.allWork.cat.engines": "Moteurs de jeu",
      "home.allWork.cat.games": "Jeux",
      "home.card.platform.custom": "Moteur maison C++",
      "home.card.platform.unreal": "Unreal Engine 5",
      "home.card.platform.unity": "Unity",
      "home.card.platform.desktop": "C# · WPF",
      "home.allWork.cat.web": "Développement web",
      "home.allWork.cat.prototypes": "Prototypes techniques",
      "home.card.engine.tag": "Moteur 2D",
      "home.card.engine.summary": "C++ · SFML · Box2D · architecture modulaire",
      "home.card.engine3d.tag": "Moteur 3D",
      "home.card.engine3d.summary": "C++ · OpenGL · éclairage · chargement de modèles",
      "home.card.shmup.tag": "Shoot'em up",
      "home.card.shmup.summary": "3 modes de jeu · 32 boss · Android, PC et Web",
      "home.card.lifeawake.tag": "Puzzle 3D",
      "home.card.lifeawake.summary": "Aventure · portails & énigmes",
      "home.card.ue.minecraft.tag": "Prototype · Unreal Engine",
      "home.card.ue.minecraft.summary": "Placement & destruction de blocs",
      "home.card.ue.stamina.tag": "Prototype · Unreal Engine",
      "home.card.ue.stamina.summary": "Course · épuisement · récupération",
      "home.card.ue.boardgame.tag": "Prototype · Unreal Engine",
      "home.card.ue.boardgame.summary": "Lancer de dés & déplacement",
      "home.card.unity.shoot.tag": "Prototype · Unity",
      "home.card.unity.shoot.summary": "Tir · animation · physique",
      "home.card.escape.tag": "Thriller FPS",
      "home.card.escape.summary": "Vue à la première personne · énigmes · atmosphère",
      "home.card.nightlife.tag": "Narratif · Hackathon",
      "home.card.nightlife.summary": "5 jours · choix narratifs",
      "home.card.platypus.tag": "Plateformer 3D",
      "home.card.platypus.summary": "Game jam de 48h",
      "home.card.gametalk.tag": "Full-stack web",
      "home.card.gametalk.summary": "Go · API REST · système de forum",
      "home.card.elecjobs.tag": "Plateforme web · Freelance",
      "home.card.elecjobs.summary": "ASP.NET Core · SQL · CSS",
      "home.card.taisaku.tag": "Action-aventure",
      "home.card.taisaku.summary":
        "Troisième personne · Yōkai · cel-shading",
      "home.card.pokemon.tag": "Application de bureau",
      "home.card.pokemon.summary": "WPF · MVVM · SQL Server",
      "home.footer.about":
        "Ce portfolio met en avant les choix d'ingénierie et l'organisation des systèmes - site statique léger (HTML/CSS/JS).",
      "home.footer.version": "Portfolio v1.6",
      "home.footer.updated": "Mis à jour - décembre 2026",

      "home.contact.title": "Contact",
      "home.contact.name": "Nom",
      "home.contact.email": "Email",
      "home.contact.message": "Message",
      "home.contact.send": "Envoyer",
      "home.contact.sent": "Ton message a bien été envoyé !",
      "home.contact.fail": "Échec de l’envoi :",

      "project.challenges": "Défis",
      "project.techChallenges": "Défis techniques",
      "project.overview": "Aperçu",
      "project.whatBuilt": "Ce que j’ai fait",
      "project.technologies": "Technologies utilisées",
      "project.tech.title": "Focus technique",
      "project.decisions.title": "Décisions clés",
      "project.workflow.title": "Workflow",
      "project.links": "Liens",
      "project.demoVideo": "Vidéo de démo",
      "project.github": "GitHub",
      "project.itch": "Itch.io",
      "project.copyright": "Copyright",

      "project.escape.subtitle":
        "Un thriller psychologique réalisé avec Unreal Engine 5 (inspiré des escape games).",
      "project.escape.description":
        "Escape est un thriller à la première personne qui mêle exploration, tension et résolution d'énigmes. Vous vous réveillez dans une pièce sombre avec pour seule aide une lampe torche vacillante. Pour survivre, vous devez enquêter, résoudre des puzzles façon escape game et reconstituer des fragments d'histoire avant la fin du temps.",
      "project.escape.challengeHighlight":
        "L'atmosphère avant tout : l'éclairage, le son et le rythme devaient soutenir la tension tout en gardant les énigmes lisibles.",
      "project.escape.challenge1":
        "Garder de la lisibilité dans un environnement sombre (exploration à la lampe torche)",
      "project.escape.challenge2":
        "Concevoir une progression d'énigmes qui révèle le récit",
      "project.escape.challenge3":
        "Mettre en place une pression temporelle sans minuteur explicite",
      "project.escape.built1":
        "Exploration à la première personne avec navigation à la lampe torche",
      "project.escape.built2":
        "Puzzles type escape game liés à l'enquête et au récit",
      "project.escape.built3":
        "Ambiance oppressante et rythme axé sur la tension",
      "project.escape.tech.note":
        "Les systèmes gameplay privilégient une interaction lisible dans l'obscurité : exploration à la lampe, objets inspectables et énigmes liées au récit.",
      "project.escape.decision1":
        "Pression temporelle implicite via audio/visuel plutôt que minuteurs à l'écran",
      "project.escape.decision2": "Acteurs d'énigmes modulaires avec interface d'interaction commune",
      "project.escape.decision3": "Volumes de lumière réglés par pièce pour une lisibilité constante",
      "project.escape.workflow":
        "Blockout → passe gameplay → polish lumière/audio → playtests clarté des énigmes.",
      "project.pokemon.subtitle":
        "Une application C# / WPF inspirée du système de combat de Pokemon.",
      "project.pokemon.description":
        "PokemonMonster est une application desktop développée avec WPF pour recréer (de manière simplifiée) la boucle de combat classique de Pokemon. Le projet inclut l'authentification, des catalogues de Pokemon et de capacités, ainsi qu'un mode combat avec progression pour garder des parties intéressantes.",
      "project.pokemon.challengeHighlight":
        "L'objectif principal était de construire une structure applicative solide et lisible (MVVM), tout en conservant une logique de combat simple, cohérente et amusante.",
      "project.pokemon.challenge1":
        "Implémenter MVVM tout en gardant une navigation pratique",
      "project.pokemon.challenge2":
        "Connecter et initialiser la base de données de manière fiable (SQL Server)",
      "project.pokemon.challenge3":
        "Équilibrer des règles simples avec une progression intéressante",
      "project.pokemon.built1": "Parcours de connexion / inscription",
      "project.pokemon.built2":
        "Catalogue des 151 premiers Pokemon (stats + capacités)",
      "project.pokemon.built3":
        "Catalogue des capacités (détails + Pokemon compatibles)",
      "project.pokemon.built4":
        "Système de combat avec difficulté dynamique après 3 victoires",
      "project.pokemon.built5":
        "Barre de navigation haute pour passer entre les pages clés",
      "project.pokemon.tech.note":
        "Séparation MVVM : vues légères, logique de combat et accès données dans des services testables avec catalogues SQL.",
      "project.pokemon.decision1":
        "ViewModels avec commandes de navigation - pas de logique dans le code-behind",
      "project.pokemon.decision2": "Couche repository pour l'initialisation des données Pokémon/capacités",
      "project.pokemon.decision3": "Règles de combat déterministes et faciles à étendre",

      "project.gametalk.subtitle":
        "Un forum de jeux vidéo construit avec Go (API + serveur) et des technos web natives.",
      "project.gametalk.description":
        "GameTalk est un forum dédié aux jeux vidéo. Les utilisateurs peuvent se connecter, parcourir les catégories, créer des sujets, réagir avec des likes/dislikes et échanger via les commentaires. Le projet est séparé en deux applications Go (API + serveur) et un front-end HTML/CSS/JavaScript classique.",
      "project.gametalk.challengeHighlight":
        "Le but était d'obtenir un flux forum complet de bout en bout : authentification, création de contenu et interactions, tout en restant simple à lancer en local.",
      "project.gametalk.challenge1":
        "Concevoir une navigation claire entre sujets et catégories",
      "project.gametalk.challenge2":
        "Implémenter les interactions (likes/dislikes) sur les posts et les commentaires",
      "project.gametalk.challenge3":
        "Gérer les requêtes cross-origin pendant le développement",
      "project.gametalk.built1":
        "Page d'accueil + parcours d'authentification",
      "project.gametalk.built2":
        "Vue catégories listant les sujets existants",
      "project.gametalk.built3":
        "Parcours de création de sujet (menu gauche)",
      "project.gametalk.built4":
        "Page sujet : like/dislike + commentaires (+ like/dislike des commentaires)",
      "project.gametalk.built5":
        "Accès profil/paramètres (menu droit)",
      "project.gametalk.tech.note":
        "API et serveur séparés : le front consomme des endpoints JSON pour auth, sujets et réactions.",
      "project.gametalk.decision1": "Binaire API distinct pour déploiement et tests plus clairs",
      "project.gametalk.decision2": "Auth/session avant les mutations de contenu",
      "project.gametalk.decision3": "Configuration CORS documentée pour le dev local",

      "project.elecjobs.subtitle":
        "Une plateforme web sur laquelle j'ai travaillé en freelance : corrections CSS, modifications de base de données et refonte complète d'ASP.NET vers ASP.NET Core.",
      "project.elecjobs.description":
        "ElecJobs est une plateforme web sur laquelle j'ai travaillé en tant que développeur freelance. J'ai d'abord assuré la maintenance du site ASP.NET existant (corrections de style et modifications de base de données), puis je l'ai entièrement refait sous ASP.NET Core, backoffice inclus.",
      "project.elecjobs.missions": "Mes missions freelance",
      "project.elecjobs.mission1":
        "Corrections CSS : correction et amélioration du style du site existant.",
      "project.elecjobs.mission2":
        "Modifications de base de données : évolutions SQL pour supporter les fonctionnalités et correctifs demandés.",
      "project.elecjobs.mission3":
        "Refonte complète : migration de tout le site d'ASP.NET vers ASP.NET Core, backoffice inclus.",

      "project.taisaku.subtitle":
        "Un prototype d'action-aventure stylisé à la troisième personne, développé sous Unreal Engine 5, dans un monde fantastique inspiré de l'Asie.",
      "project.taisaku.description":
        "Vous incarnez une divinité mineure oubliée du Royaume Céleste, descendue sur l'île troublée de Taisaku, désormais assaillie par des Yōkai. Combat, exploration et quêtes se mêlent tandis que vous inscrivez votre nom dans les légendes de cette île hantée.",
      "project.taisaku.art":
        "Avec des visuels marquants inspirés de titres comme Genshin Impact et Zelda: Breath of the Wild, le projet met fortement l'accent sur l'atmosphère et la direction artistique. Le résultat est un prototype jouable, conçu pour démontrer le potentiel du jeu.",
      "project.taisaku.features": "Fonctionnalités principales",
      "project.taisaku.feature1":
        "Gameplay stylisé à la troisième personne : explorez une île richement détaillée à l'esthétique cel-shading distinctive, des sanctuaires anciens aux forêts corrompues et chemins cachés.",
      "project.taisaku.feature2":
        "Combat orienté action : affrontez de mystiques Yōkai en combinant attaques au corps-à-corps et pouvoirs spéciaux, avec des contrôles et animations fluides pour esquiver, frapper et survivre.",
      "project.taisaku.feature3":
        "Quêtes et narration : interagissez avec des villageois, des esprits divins et des vestiges du passé, et accomplissez des quêtes pour découvrir votre identité oubliée.",
      "project.taisaku.contextTitle": "Équipe et contexte",
      "project.taisaku.context":
        "Développé dans le cadre d'un projet d'équipe créatif à Ynov Lyon, par des étudiants de deuxième année : une équipe de huit personnes, composée de quatre développeurs (dont moi) et de quatre artistes 3D. C'est un prototype pédagogique non commercial, qui n'est pas disponible publiquement.",
      "project.taisaku.tech1": "Unreal Engine 5",
      "project.taisaku.tech2": "Blueprint / C++",
      "project.taisaku.built1": "L'inventaire",
      "project.taisaku.built2": "Le système de changement d'armes",
      "project.taisaku.built3": "Les lanternes qui s'allument",
      "project.taisaku.built4": "L'application du skin sur le personnage et sur les animations",

      "project.nightlife.subtitle":
        "Un jeu 3D à la première personne sous Unreal Engine 5 réalisé en 5 jours (hackathon).",
      "project.nightlife.description":
        "NightLife a été créé pendant un hackathon de cinq jours sur le thème nightlife. Le jeu commence dans une boîte de nuit, puis envoie le joueur dans la ville de nuit, où les choix, l'exploration et des événements inattendus créent une aventure comique et absurde.",
      "project.nightlife.challengeHighlight":
        "Livrer un projet Unreal complet en 5 jours exige une priorisation drastique : niveaux lisibles, interactions stables et itérations rapides.",
      "project.nightlife.challenge1":
        "Concevoir un déroulé à embranchements centré sur les choix avec un temps limité",
      "project.nightlife.challenge2":
        "Conserver une forte ambiance (ville nocturne) tout en gardant une navigation claire",
      "project.nightlife.challenge3":
        "Intégrer l'audio avec toutes les voix en français pour renforcer le ton comique",
      "project.nightlife.built1":
        "Exploration à la première personne et moments d'interaction (boîte vers ville)",
      "project.nightlife.built2":
        "Situations basées sur les choix (parler, boire, conflit avec un videur, etc.)",
      "project.nightlife.built3":
        "Easter eggs et blagues internes pour une partie imprévisible",
      "project.nightlife.tech.note":
        "Flux à embranchements avec composants d'interaction réutilisables ; scope réduit à une tranche verticale livrable (boîte → ville).",
      "project.nightlife.decision1": "Priorité aux interactions stables plutôt qu'au volume de contenu",
      "project.nightlife.decision2": "VO française intégrée tôt pour le timing comique",
      "project.nightlife.decision3": "Repères de navigation dans la ville nocturne",

      "project.engine.subtitle":
        "Un moteur de jeu 2D en C++ (SFML + Box2D), avec Last Wing comme démo phare jouable.",
      "project.engine.description":
        "Ce projet est un moteur 2D personnalisé développé en C++ avec SFML pour le rendu/les entrées et Box2D pour la physique. Sa vitrine principale est Last Wing, un véritable shoot-em-up jouable en solo construit dessus - avec aussi un mode coopératif à 2 joueurs - pas une simple démo, mais un jeu complet à part entière.",
      "project.engine.challengeHighlight":
        "Construire un moteur modulaire implique de définir des frontières de systèmes claires tout en gardant la démo fun et stable.",
      "project.engine.challenge1":
        "Intégrer la physique Box2D proprement avec la logique gameplay",
      "project.engine.challenge2":
        "Gérer les scènes/niveaux et des transitions fiables",
      "project.engine.challenge3":
        "Maintenir une boucle de jeu et un ordre d'update prévisibles",
      "project.engine.built1":
        "Systèmes coeur du moteur : boucle de jeu, scènes/niveaux, pipeline de rendu",
      "project.engine.built2":
        "Systèmes entités/gameplay : contrôleur joueur, collisions, ennemis basiques, santé et état de jeu",
      "project.engine.built3":
        "Gestion de niveaux : deux niveaux jouables avec un layout de platformer structuré",
      "project.engine.built4":
        "Systèmes UI : menu principal, game over, score et timer",
      "project.engine.arch.title": "Architecture",
      "project.engine.arch.note":
        "Systèmes en couches : boucle à pas fixe, scènes propriétaires des entités, rendu/physique/gameplay dans un ordre strict.",
      "project.engine.core.title": "Cœur du moteur",
      "project.engine.core1": "Update à pas fixe avec accumulateur (physique découplée du framerate)",
      "project.engine.core2": "Pile de scènes : menu, niveaux, game over",
      "project.engine.core3": "Chargement centralisé des textures et polices",
      "project.engine.systems2d.title": "Systèmes 2D",
      "project.engine.systems2d1": "Pipeline de sprites avec transforms relatifs à la caméra",
      "project.engine.systems2d2": "Niveaux en tuiles avec proxies de collision",
      "project.engine.systems2d3": "Joueur, ennemis, santé et états de jeu",
      "project.engine.render.title": "Rendu",
      "project.engine.render.body":
        "SFML gère fenêtre, entrées et draw calls. Le rendu suit la simulation pour refléter l'état physique.",
      "project.engine.physics.title": "Physique",
      "project.engine.physics.body":
        "Les corps Box2D appartiennent aux entités gameplay. Les collisions déclenchent des événements sans couplage fort à la lib.",
      "project.engine.modular.title": "Croissance modulaire (séparation prête 3D)",
      "project.engine.modular.body":
        "Rendu et simulation isolés derrière des interfaces de scène pour pouvoir remplacer le backend draw plus tard.",
      "project.engine.decisions.title": "Décisions d'ingénierie",
      "project.engine.decision1": "Boucle mono-thread d'abord - debug prévisible avant optimisation",
      "project.engine.decision2": "Listes d'entités orientées données plutôt qu'arbres d'héritage profonds",
      "project.engine.decision3": "Transitions de scène explicites pour éviter les corps physiques obsolètes",
      "project.engine.workflow.title": "Workflow de développement",
      "project.engine.workflow.body":
        "Feature moteur → validation dans les jeux de démo → refactor des frontières → documentation de l'ordre d'update.",
      "project.engine.timeline.title": "Progression",
      "project.engine.t1.title": "Phase 1 - Boucle cœur",
      "project.engine.t1.body": "Fenêtre, entrées, changement de scène, scène gameplay vide",
      "project.engine.t2.title": "Phase 2 - Physique & joueur",
      "project.engine.t2.body": "Intégration Box2D, déplacements, collisions, ennemis basiques",
      "project.engine.t3.title": "Phase 3 - Contenu & UI",
      "project.engine.t3.body": "Deux niveaux, menus, score/timer, flux game over",
      "project.engine.playSpaceShooter": "Jouer à Last Wing",
      "project.engine.playButton": "Jouer au platformer",
      "project.engine.platformerBonus":
        "La démo platformer d'origine du moteur reste également incluse, conservée en bonus : le scénario concret (déplacements, collisions, ennemis, niveaux, interface) sur lequel les systèmes du moteur ont d'abord été construits et testés.",
      "project.engine.mobileCta": "Essayer Last Wing à la place",

      "project.shmup.subtitle":
        "Un shoot'em up arcade en pixel art construit sur mon moteur C++ maison, sorti sur Android, PC et navigateur à partir d'une seule base de code.",
      "project.shmup.description":
        "Last Wing a commencé comme une simple démo de validation pour l'intégration Box2D du moteur 2D, avant de devenir un jeu complet sorti sur trois plateformes. Il propose trois modes (Vagues, Infini et Hardcore), 32 boss qui se battent chacun à leur façon, 11 bonus, des améliorations à choisir après chaque vague et chaque boss, et une collection de vaisseaux avec niveaux et récompenses. Le même code C++ tourne sur Android, Windows et, via WebAssembly, dans le navigateur - la version web étant une démo gratuite volontairement limitée, qui garde le coop à 2 joueurs.",
      "project.shmup.tech.note":
        "Chaque système devait fonctionner pour un ou deux vaisseaux partageant la même scène, sans supposer un joueur unique : en coop, la barre de vie, les pickups et les bonus sont partagés, et les PV des ennemis et des boss (ainsi que le rythme d'apparition en Hardcore) montent pour que deux vaisseaux restent mis au défi.",
      "project.shmup.decision1":
        "En coop à 2 joueurs, les deux vaisseaux partagent une seule barre de vie et tous les bonus ramassés par l'un ou l'autre, et ils se traversent : seuls les ennemis font mal. Ennemis et boss deviennent plus coriaces en conséquence, pour qu'un second vaisseau ne rende pas le jeu trivial",
      "project.shmup.decision2":
        "La difficulté du mode infini devait suivre l'empilement des boost, pas seulement la compétence du joueur - les PV et la vitesse des ennemis montent sur une seconde rampe, bien plus lente que celle du taux de spawn, pensée pour contrer ce que les boost empilés permettent sur une longue run",
      "project.shmup.decision3":
        "Le sound design est parti à fond sur les bornes d'arcade 80s - des sons courts et percutants façon chiptune plutôt que quelque chose de moderne ou cinématique, pour coller au pixel art au lieu de le contredire",
      "project.shmup.decision4": "La version web est une version de découverte gratuite, volontairement : même jeu, mais sans la progression complète (niveaux, collection de vaisseaux, récompenses), réservée à Android et PC",
      "project.shmup.workflow":
        "La version navigateur est sortie en premier, en bêta, jouée et commentée par des testeurs. Leurs retours ont dicté un long chantier d'équilibrage (choix de difficulté, bonus plus lisibles, sensation de progression), et chaque nouvelle mécanique suivait la même boucle : implémentation → test en condition réelle → réajustement.",
      "project.shmup.musicCredit":
        "Toutes les musiques du jeu proviennent de Clement Panchout et de son pack <a href=\"https://clement-panchout.itch.io/yet-another-free-music-pack\" target=\"_blank\" rel=\"noopener noreferrer\">Yet Another Free Music Pack</a>.",
      "project.shmup.challengeHighlight":
        "Faire tourner un jeu C++ rapide et piloté par la physique sans accroc sur téléphone, PC et navigateur, et rester équilibré d'une première partie courte à une très longue.",
      "project.shmup.challenge1":
        "Porter une seule base de code vers Android, Windows et Emscripten/WebAssembly, avec tactile et clavier unifiés",
      "project.shmup.challenge2":
        "Faire fonctionner le coop à 2 joueurs dans tous les modes : une barre de vie et des bonus partagés, avec une difficulté adaptée à deux vaisseaux",
      "project.shmup.challenge3":
        "Équilibrer 11 bonus, les améliorations et 32 boss pour que les parties restent excitantes sans devenir triviales",
      "project.shmup.built1":
        "Trois modes de jeu : Vagues (un boss toutes les cinq vagues), Infini et Hardcore (survie sous la pluie et les orages), plus le coop à 2 joueurs dans la version web",
      "project.shmup.built2":
        "32 boss aux comportements propres - régénération, boucliers, renaissance, poison, foudre, vent, failles, leurres, éclipses et pluies de météores",
      "project.shmup.built3":
        "11 bonus (cadence de tir, tir multiple, double tir, bouclier, soin, aimant à pièces, ralenti, bombe, dégâts accrus, drone allié, multiplicateur de score) et les améliorations choisies après chaque vague et chaque boss",
      "project.shmup.built4":
        "Une couche de progression : collection de vaisseaux, niveaux du joueur et récompenses",
      "project.shmup.built5": "La sortie sur trois plateformes à partir d'une seule base C++ : Android (Google Play), Windows (itch.io) et navigateur (Emscripten/WebAssembly)",
      "project.shmup.built6": "Ajouts côté moteur nécessaires au jeu : score par joueur, un flag d'immunité réutilisable, et une gestion sûre des entités inertes",
      "project.shmup.versions.title": "Jouer à Last Wing",
      "project.shmup.versions.android.name": "Android",
      "project.shmup.versions.android.price": "Gratuit, avec publicités",
      "project.shmup.versions.android.desc": "Le jeu complet, pensé pour le tactile.",
      "project.shmup.versions.android.cta": "Télécharger sur Google Play",
      "project.shmup.versions.pc.name": "PC",
      "project.shmup.versions.pc.price": "2,99 €",
      "project.shmup.versions.pc.desc": "Le jeu complet sur Windows, avec toute la progression.",
      "project.shmup.versions.pc.cta": "Acheter sur itch.io",
      "project.shmup.versions.web.name": "Web",
      "project.shmup.versions.web.price": "Gratuit",
      "project.shmup.versions.web.desc": "Une démo limitée, ici dans votre navigateur, avec coop à 2 joueurs.",
      "project.shmup.versions.web.cta": "Jouer maintenant",
      "project.shmup.playButtonSolo": "Jouer à Last Wing",
      "project.shmup.engineLink": "Projet du moteur",
      "project.shmup.studioLink": "Page du jeu",
      "project.shmup.settingsAriaLabel": "Réglages audio",
      "project.shmup.settingsTitle": "Réglages audio",
      "project.shmup.musicLabel": "Musique",
      "project.shmup.sfxLabel": "Effets sonores",
      "project.shmup.muteMusicAriaLabel": "Couper la musique",
      "project.shmup.muteSfxAriaLabel": "Couper les effets sonores",
      "project.shmup.addPlayer": "Ajouter un joueur",
      "project.shmup.removePlayer": "Retirer le joueur 2",
      "project.shmup.playersInfo": "À propos du mode 2 joueurs",

      "project.engine3d.subtitle":
        "Un moteur de jeu 3D en C++ avec OpenGL - architecture de rendu modulaire validée par une scène de démo basique.",
      "project.engine3d.description":
        "Ce projet est un moteur 3D personnalisé développé en C++ avec OpenGL. Il se concentre sur une architecture modulaire et extensible capable de gérer les fonctionnalités de rendu 3D essentielles : éclairage, ombres et chargement de modèles. Contrairement à un jeu complet, le moteur n'inclut pas de démo gameplay - une scène basique avec un cube texturé et un éclairage valide le pipeline de rendu.",
      "project.engine3d.challengeHighlight":
        "Construire un pipeline de rendu 3D from scratch exige une séparation claire entre rendu, matériaux et chargement d'assets tout en gardant une architecture extensible.",
      "project.engine3d.challenge1":
        "Implémenter plusieurs types de lumières (directionnelle, ponctuelle, spot) avec shadow mapping",
      "project.engine3d.challenge2":
        "Parser les fichiers OBJ/MTL et structurer les meshes et sous-meshes",
      "project.engine3d.challenge3":
        "Concevoir un système de matériaux et textures intégré au pipeline OpenGL",
      "project.engine3d.tech1": "C++ - implémentation cœur du moteur",
      "project.engine3d.tech2": "OpenGL - pipeline de rendu",
      "project.engine3d.tech3": "GLAD - chargeur OpenGL",
      "project.engine3d.tech4": "GLM - bibliothèque mathématique",

      "project.lifeawake.subtitle":
        "Un jeu d'aventure-puzzle, développé sous Unreal Engine 5.",
      "project.lifeawake.description":
        "Dans Life Awake, vous incarnez un petit gecko parti raviver Isumera, le grand arbre dont les racines reliaient autrefois tous les mondes. En voyageant entre des royaumes distincts grâce à des portails interactifs, vous résolvez des énigmes variées, chacune ramenant une partie d'Isumera à la vie.",
      "project.lifeawake.tech.note":
        "Des systèmes d'interaction, de traversée de portails et de progression partagés permettent à chaque monde de brancher sa propre logique de puzzle, sans jamais casser la cohérence d'ensemble du jeu.",
      "project.lifeawake.decision1":
        "Repousse visible d'Isumera à chaque énigme résolue, pour une progression tangible",
      "project.lifeawake.decision2":
        "Système d'interaction commun (indices, clés, coffres) partagé par tous les mondes",
      "project.lifeawake.decision3":
        "Rythme contemplatif : l'observation prime sur les réflexes ou le chronométrage",
      "project.lifeawake.workflow":
        "Conception des énigmes → prototypage en Blueprint → intégration dans chaque monde → playtest pour ajuster la difficulté et le rythme.",
      "project.lifeawake.challengeHighlight":
        "Deux choses ont occupé l'essentiel de l'année : donner à chaque monde une identité distincte et reconnaissable sans casser la cohérence du jeu, et faire fonctionner le système de caméra.",
      "project.lifeawake.challenge1":
        "Concevoir des mondes assez distincts et reconnaissables pour varier l'expérience, sans nuire à la cohérence globale",
      "project.lifeawake.challenge2":
        "Emplacement de la caméra, plus un mode \"vue globale\" dédié pour lire le niveau depuis le dessus",
      "project.lifeawake.challenge3":
        "Retravailler le déplacement du joueur pour qu'il reste lisible par rapport à la caméra",
      "project.lifeawake.challenge4":
        "Adapter le level design et le game design aux contraintes de la caméra tout au long de l'année",
      "project.lifeawake.built1":
        "Systèmes d'énigmes et d'épreuves : valves rotatives, jeux de réflexion de lumière et observation au télescope",
      "project.lifeawake.built2":
        "Traversée des portails reliant les différents mondes du jeu",
      "project.lifeawake.built3":
        "Systèmes d'interaction et d'inventaire (indices, clés et coffres)",
      "project.lifeawake.built4":
        "Logique de progression reliant la résolution des énigmes à la renaissance d'Isumera",
      "project.lifeawake.demoVideo": "Vidéo de démo",
      "project.ue.minecraft.subtitle":
        "Prototype technique Unreal Engine - système de placement et destruction de blocs.",
      "project.ue.minecraft.description":
        "Ce prototype Unreal Engine isole un système d'interaction type voxel : placer et détruire des blocs dans un monde basé sur une grille. C'est une démonstration technique d'un système gameplay isolé, pas un jeu complet.",
      "project.ue.minecraft.challengeHighlight":
        "Implémenter un placement et une destruction de blocs fiables avec alignement sur grille et retour d'interaction joueur.",
      "project.ue.minecraft.challenge1":
        "Placement de blocs sur grille avec règles de validité",
      "project.ue.minecraft.challenge2":
        "Destruction de blocs et mise à jour de l'état du monde",
      "project.ue.minecraft.challenge3":
        "Raycast d'interaction joueur et ciblage de blocs",
      "project.ue.minecraft.tech1": "Unreal Engine",
      "project.ue.minecraft.tech2": "Scripting gameplay",

      "project.ue.stamina.subtitle":
        "Prototype technique Unreal Engine - course, épuisement, récupération et animations.",
      "project.ue.stamina.description":
        "Ce prototype Unreal Engine démontre un système de stamina isolé : la course consomme la stamina, l'épuisement limite les actions du joueur, et la récupération restaure la capacité au fil du temps avec des animations associées. C'est une démonstration technique, pas un jeu complet.",
      "project.ue.stamina.challengeHighlight":
        "Coordonner la consommation de stamina, les taux de récupération, les états de déplacement et les transitions d'animation pour un retour joueur réactif.",
      "project.ue.stamina.challenge1":
        "Équilibrer la consommation de stamina en course vs récupération au repos",
      "project.ue.stamina.challenge2":
        "Gérer l'état d'épuisement et les restrictions de mouvement",
      "project.ue.stamina.challenge3":
        "Synchroniser les états d'animation avec le gameplay basé sur la stamina",
      "project.ue.stamina.tech1": "Unreal Engine",
      "project.ue.stamina.tech2": "Animation Blueprint",
      "project.ue.stamina.tech3": "Scripting gameplay",

      "project.ue.boardgame.subtitle":
        "Prototype technique Unreal Engine - lancer de dés et déplacement sur plateau.",
      "project.ue.boardgame.description":
        "Ce prototype Unreal Engine isole les mécaniques de base d'un jeu de plateau : lancer de dés pour déterminer le déplacement et progression du pion le long d'un chemin. C'est une démonstration technique d'un système gameplay isolé, pas un jeu complet.",
      "project.ue.boardgame.challengeHighlight":
        "Relier les résultats du lancer de dés à un déplacement déterministe sur le plateau avec un retour joueur clair.",
      "project.ue.boardgame.challenge1":
        "Randomisation du lancer de dés et présentation du résultat",
      "project.ue.boardgame.challenge2":
        "Déplacement du pion le long des waypoints du plateau",
      "project.ue.boardgame.challenge3":
        "Flux de tour et gestion d'état pour la progression sur le plateau",
      "project.ue.boardgame.tech1": "Unreal Engine",
      "project.ue.boardgame.tech2": "Scripting gameplay",

      "project.unity.shoot.subtitle":
        "Prototype technique Unity - animation de personnage et tir de balle en fonction de l'angle de tir.",
      "project.unity.shoot.description":
        "Ce prototype Unity se concentre sur un mécanisme de tir simple : le personnage peut passer d'un état d'inaction à une animation de coup de pied, tandis que le ballon subit une force lorsque le tir est effectué. La force du tir est déterminée par l'angle de tir sélectionné. Il s'agit d'une démonstration technique d'un système de gameplay isolé, et non d'un jeu complet.",
      "project.unity.shoot.challengeHighlight":
        "Coordonner l'animation du personnage avec les données de tir et appliquer la force physique appropriée à la balle en fonction de l'angle de tir.",
      "project.unity.shoot.challenge1":
        "États d'animation du personnage au repos et lors du tir",
      "project.unity.shoot.challenge2":
        "Physique du ballon et application de la force lorsque le tir touche la cible",
      "project.unity.shoot.challenge3":
        "Direction et puissance du tir en fonction de l'angle de tir sélectionné",
      "project.unity.shoot.tech1": "Unity",
      "project.unity.shoot.tech2": "Scripting gameplay",

      "project.platypus.subtitle":
        "Un platformer 3D onirique réalisé sur Unity pendant une Game Jam de 48h, désormais jouable directement dans votre navigateur.",
      "project.platypus.description":
        "Platypus of Corner est un court platformer 3D créé en 48 heures sur le thème Onirique. Vous incarnez une créature mystérieuse piégée dans un monde flottant surréaliste, qui doit récupérer 3 fragments de rêve avant la fin du temps. À l'origine une build à télécharger, il a depuis été porté en WebGL pour être jouable directement ici, sans téléchargement.",
      "project.platypus.challengeHighlight":
        "Construire une expérience de platformer complète en 48 heures a demandé des itérations rapides, un scope propre et une forte lisibilité.",
      "project.platypus.challenge1":
        "Concevoir des niveaux avec des mécaniques/énigmes distinctes sous forte contrainte de temps",
      "project.platypus.challenge2":
        "Rendre l'exploration lisible tout en conservant l'ambiance onirique",
      "project.platypus.challenge3":
        "Polir rapidement les interactions clés et le game feel",
      "project.platypus.built1":
        "Exploration limitée dans le temps (3 minutes) avec 3 fragments à collecter",
      "project.platypus.built2":
        "Platforming 3D avec petites énigmes et interactions (touche E)",
      "project.platypus.built3":
        "Contrôles joueur : déplacement (ZQSD) et caméra (flèches)",
      "project.platypus.built4":
        "Un portage Unity WebGL avec un pont JS sur mesure pour le score et la fin de partie dans le navigateur",
      "project.platypus.tech.note":
        "Scope serré : un contrôleur, trois collectibles, timer, interactions touche E réutilisées.",
      "project.platypus.decision1": "Un composant d'interaction pour énigmes et collectibles",
      "project.platypus.decision2": "Silhouettes lisibles et chemins flottants pour l'exploration onirique",
      "project.platypus.decision3": "Budget polish sur le saut et la caméra",
      "project.platypus.playButton": "Jouer à Platypus Of Corner",
      "project.platypus.mobileCta": "Platypus Of Corner nécessite un clavier - essayez plutôt Last Wing",
    },
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    return "fr";
  }

  function setLang(lang) {
    const next = SUPPORTED.includes(lang) ? lang : "fr";
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  }

  function t(key) {
    const lang = getLang();
    return dict[lang]?.[key] ?? dict.en[key] ?? key;
  }

  function apply(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = dict[lang]?.[key] ?? dict.en[key] ?? el.textContent;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      el.innerHTML = dict[lang]?.[key] ?? dict.en[key] ?? el.innerHTML;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      el.setAttribute(
        "placeholder",
        dict[lang]?.[key] ?? dict.en[key] ?? el.getAttribute("placeholder") ?? ""
      );
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (!key) return;
      el.setAttribute(
        "aria-label",
        dict[lang]?.[key] ?? dict.en[key] ?? el.getAttribute("aria-label") ?? ""
      );
    });

    // Google Play link(s): the store page follows the visitor's language.
    document.querySelectorAll("a[data-store-hl]").forEach((el) => {
      if (!el.dataset.storeBase) el.dataset.storeBase = el.getAttribute("href");
      el.setAttribute("href", el.dataset.storeBase + "&hl=" + lang);
    });

    const toggle = document.querySelector("[data-lang-toggle]");
    if (toggle) toggle.textContent = dict[lang]["nav.lang"];

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  function init() {
    apply(getLang());

    const toggle = document.querySelector("[data-lang-toggle]");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = getLang();
        setLang(current === "en" ? "fr" : "en");
      });
    }
  }

  window.__i18n = { getLang, setLang, t, apply };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
