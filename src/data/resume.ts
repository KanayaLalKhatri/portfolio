// ─────────────────────────────────────────────────────────────
// Edit this file to update your portfolio content.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Kanaya Lal Khatri",
  firstName: "Kanaya Lal",
  title: "Senior Mobile & Kotlin Multiplatform Developer",
  tagline: "Kotlin Multiplatform · Compose Multiplatform · Android · iOS · Flutter",
  location: "Karachi, Pakistan",
  email: "kanayalal.khatri7@gmail.com",
  phone: "+92 336 3762106",
  linkedin: "https://www.linkedin.com/in/kanayalalkhatri-mobile-app-developer/",
  github: "https://github.com/KanayaLalKhatri",
  resumeUrl: "/Kanaya_Lal_Khatri_Senior_Mobile_Developer.pdf",
  intro:
    "I build secure, production-grade mobile apps and SDKs for banking, fintech, and digital identity — now shipping one Kotlin Multiplatform codebase to both Android and iOS. With 7+ years of experience, I specialize in KYC, biometrics, NFC passports, and on-device ML — delivering polished apps for enterprise clients across Pakistan, UAE, and Europe.",
  about: [
    "I'm a Senior Mobile Application Developer with 7+ years of experience designing, developing, and shipping high-performance Android and cross-platform apps. My core stack is Kotlin Multiplatform, Compose Multiplatform, Jetpack Compose, Flutter, Ktor, Koin and SQLDelight — backed by Clean Architecture, MVI/MVVM, and modular design. Recently I rewrote a production KYC SDK (~84k LOC) to KMP, shipping one .aar for Android and one .xcframework for iOS.",
    "I've led cross-functional mobile teams and delivered apps integrating biometric authentication, KYC, OCR, and machine-learning models. From Tier-1 banking apps to AI-powered digital onboarding, I focus on security, performance, and long-term maintainability.",
  ],
  stats: [
    { value: "7+", label: "Years Experience" },
    { value: "20+", label: "Apps & SDKs Shipped" },
    { value: "3", label: "Regions (PK · UAE · EU)" },
    { value: "KMP", label: "Android + iOS, one codebase" },
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "DivDash LLC",
    role: "Senior Mobile / KMP Developer",
    period: "Sep 2025 – Present",
    points: [
      "Rewrote the Idenex KYC SDK (~84k LOC) from Android to Kotlin Multiplatform + Compose Multiplatform — 17 modules merged into one .aar (Android) and one .xcframework (iOS), published as com.idenex:idenex:2.0.0 with zero public-API breakage.",
      "Delivered face liveness (MiniFASNet anti-spoof), TFLite YOLO document OCR and NFC eMRTD passport reading on both platforms (JMRTD on Android, CoreNFC on iOS).",
      "Built shared-Kotlin crypto for ISO 18013-5 mDoc, COSE/JWS and a from-scratch CBOR codec — 16-test RFC/NIST conformance suite passing on JVM and Kotlin/Native.",
      "Migrated client apps (Quepass, Use Case App, Idp wallet, Angle) to KMP with Ktor, Koin, SQLDelight and MVI; CI runs the shared test suite on JVM and iOS simulator.",
      "Built Avix — an airport check-in kiosk for an aviation client (KMP, Android + iOS) with hardware-backed device identity: P-256 keys in Android Keystore / iOS Secure Enclave, signed handshake, heartbeat and per-visit SDK credentials.",
      "Built the FaceSign KMP SDK — a face-verified e-signing journey (Android AAR + iOS XCFramework) with end-to-end sealed requests (ECDH P-256, HKDF, AES-256-GCM) and 197 tests.",
      "Built Face Pass, a biometric rail-gate kiosk shown at GITEX — passenger booking + Face Pass activation, kiosk face match that opens the physical e-gate, prod hardening and a GitLab CI pipeline with Semgrep and DefectDojo.",
      "Built Camel Race Registration — a KMP Android + iOS app for on-site event registration with Emirates ID government verification, kiosk mode and full Arabic / RTL support.",
      "Hardened and extended the Quepass SDK (Android + native iOS): hardware-backed device keys, App Attest, signed image bundles, frame-integrity watermarking, R8 release gate, and front-camera document capture for kiosks.",
      "Led the Quepass SDK team through the 2.0.2 release line — liveness UX overhaul, journey timeout / Expired / Blocked states, Gov Verification on every journey, Express Onboarding, tablet support and performance work across the SDK and demo app.",
      "Worked on Copnex360, a compliance journey platform (Fastify / TypeScript Turborepo) — case-manager console, rule catalogue, tiers and brand identities — plus its KMP SDK.",
      "Delivered web projects end to end, e.g. a Next.js + Supabase store website with a mobile-first admin PWA for stock, prices and photo uploads.",
      "Set up release pipelines on GitHub Actions: SDK publishing to GitHub Packages with auto version stamps, Android & signed iOS builds to Firebase App Distribution / TestFlight, Crashlytics on both platforms.",
      "Led end-to-end development of KYC and Digital Onboarding solutions — Face Liveness detection, OCR document scanning, and biometric authentication — reducing verification time by 35%.",
      "Architected production-grade Android apps from scratch using MVVM and Clean Architecture for scalability and maintainability.",
      "Built reusable SDK-based Android solutions enabling seamless third-party integrations across multiple client products.",
      "Integrated REST APIs and OAuth-based secure auth, optimizing real-time biometric and image-processing pipelines.",
    ],
  },
  {
    company: "Veripark",
    role: "Senior Mobile Developer (Android)",
    period: "Sep 2023 – Feb 2025",
    location: "Dubai, UAE (Remote)",
    points: [
      "Developed secure mobile banking features for Tier-1 banks with SSL Pinning, jailbreak/root detection, and biometric authentication.",
      "Implemented digital onboarding journeys with liveness detection and document verification for retail banking clients.",
      "Led modular MVVM development using Kotlin Coroutines, Flow, and Jetpack libraries across multiple banking products.",
      "Worked within the Veripark ES5 framework, customizing banking modules for clients in the MEA region.",
    ],
  },
  {
    company: "Love for Data",
    role: "Team Lead – Mobile App Development",
    period: "Jun 2022 – Sep 2023",
    points: [
      "Led Android and Flutter teams delivering AI-powered apps for digital identity and onboarding.",
      "Integrated and optimized YOLO object-detection models for real-time computer vision on Android.",
      "Implemented on-device image processing and ML inference optimizations, reducing latency by ~40% on mid-range hardware.",
      "Mentored junior developers and established coding standards and Git workflows.",
    ],
  },
  {
    company: "Symmetry Group",
    role: "Senior Android Developer",
    period: "Apr 2021 – Jun 2022",
    points: [
      "Led a cross-platform team building secure mobile banking apps for enterprise clients.",
      "Migrated legacy codebase from MVP (Java) to MVVM (Kotlin), improving architecture and testability.",
      "Implemented SEAL encryption, SSL pinning, jailbreak detection, and custom Cordova plugins.",
      "Drove CI/CD setup using Jenkins and Fastlane, and owned Play Store releases.",
    ],
  },
  {
    company: "Intersys",
    role: "Senior Android Developer",
    period: "Feb 2019 – Mar 2021",
    points: [
      "Optimized Android performance and integrated multiple third-party libraries.",
      "Conducted security and vulnerability testing to ensure compliance with industry standards.",
      "Contributed to Flutter cross-platform development with Clean Architecture and responsive UI.",
    ],
  },
  {
    company: "Celeritas",
    role: "Associate Android Developer",
    period: "Jan 2018 – Jan 2019",
    points: [
      "Developed native Android and Flutter apps with a focus on performance and clean code.",
      "Spearheaded coding standards and code reviews, improving code quality by 30% and reducing production bugs by 20%.",
    ],
  },
];

export type Project = {
  name: string;
  category: string;
  period?: string;
  description: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
  // Optional real screenshot. Drop a PNG into /public/projects/ and set the path,
  // e.g. image: "/projects/angle.png". If omitted, a styled mock screen is shown.
  image?: string;
  // Up to 3 real screenshots for the angled phone trio, e.g.
  // shots: ["/projects/angle/1.png", "/projects/angle/2.png", "/projects/angle/3.png"]
  shots?: string[];
  // Optional wide marketing banner (e.g. a Figma render) shown full-width
  // in the featured band instead of the phone trio.
  banner?: string;
  logo?: string; // real app launcher icon, shown as brand badge on the mock screen
  colors: [string, string]; // phone-mockup gradient [from, to]
  screenIcon: string; // emoji fallback shown on the mock app screen
  screenLabel: string; // short label on the mock app screen
};

export const projects: Project[] = [
  {
    name: "FaceSign SDK — Face-Verified e-Signing (KMP)",
    category: "KMP SDK · Android + iOS",
    period: "Dec 2026",
    featured: true,
    shots: ["/projects/facesign/1.jpg", "/projects/facesign/2.jpg", "/projects/facesign/3.jpg"],
    colors: ["#c9a85c", "#1f2937"],
    screenIcon: "✍️",
    screenLabel: "Sign document",
    description:
      "Kotlin Multiplatform SDK that runs a full document-signing journey inside any host app — consent, draw or upload a signature, place it on the document, confirm with a Quepass face check, then download the signed copy. Ships as an Android AAR and an iOS XCFramework, matching the web SDK's behaviour, calls and error codes.",
    highlights: [
      "End-to-end sealed transport: ECDH P-256 → HKDF-SHA-256 → AES-256-GCM per request",
      "Signature draw / upload (incl. TIFF), multi-page placement, in-app PDF viewer",
      "Brand colour + light / dark theming with 4.5:1 contrast kept automatically; large-font & tablet layouts",
      "197 tests; detekt, API check, Kover and AAR verification as release gates",
    ],
    tags: ["Kotlin Multiplatform", "Compose MP", "Cryptography", "Quepass SDK", "e-Signature"],
  },
  {
    name: "Face Pass — Biometric Rail Gate Kiosk",
    category: "GITEX 2026 Demo · Android",
    period: "Dec 2026",
    featured: true,
    shots: ["/projects/face-pass/1.jpg", "/projects/face-pass/2.jpg", "/projects/face-pass/3.jpg"],
    colors: ["#c8102e", "#6b0f1a"],
    screenIcon: "🚆",
    screenLabel: "Face Pass gate",
    description:
      "Walk-through face boarding for a national rail operator, demoed at GITEX. One Android app runs in two modes: a passenger app to book a journey and activate Face Pass, and a gate kiosk that matches the traveller's face with the Quepass SDK and opens the physical e-gate over a secure webhook.",
    highlights: [
      "Register + Kiosk modes in one APK; Fast Track activation and bookings with Face Pass",
      "Kiosk face match → e-gate open, countdown result screens, QR fallback and auto-return",
      "Prod build: release signing, R8, https-only network, FLAG_SECURE screens, PII-redacted logs, locked settings",
      "GitLab CI — Semgrep, unit tests, release APK to Firebase App Distribution, DefectDojo reports",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Hilt", "Quepass SDK", "GitLab CI", "Kiosk"],
  },
  {
    name: "Camel Race Registration",
    category: "Gov Registration · Kotlin Multiplatform",
    period: "Nov 2026",
    featured: true,
    shots: ["/projects/camel-race/1.jpg", "/projects/camel-race/2.jpg", "/projects/camel-race/3.jpg"],
    colors: ["#2f7d55", "#1b4332"],
    screenIcon: "🐪",
    screenLabel: "Register rider",
    description:
      "On-site registration and verification app for camel-race events, built as one Kotlin Multiplatform app for Android and iOS. Riders register at the venue, identity is checked against government records via Emirates ID, and organisers verify existing entries — with a self-service kiosk mode for the venue.",
    highlights: [
      "Register, verify and self-service kiosk flows from one Compose MP codebase",
      "Government identity verification (Emirates ID) inside the registration journey",
      "Full English / Arabic with RTL layouts, light & dark themes",
      "Production build with masked credentials, releases via Firebase App Distribution",
    ],
    tags: ["Kotlin Multiplatform", "Compose MP", "RTL / Arabic", "Kiosk", "Firebase"],
  },
  {
    name: "Zass — Laptop Store Website + Admin Portal",
    category: "Web · Next.js + Supabase",
    period: "Nov 2026",
    featured: true,
    banner: "/projects/zass/banner.jpg",
    shots: ["/projects/zass/1.jpg", "/projects/zass/2.jpg", "/projects/zass/3.jpg"],
    colors: ["#e8742a", "#9a3412"],
    screenIcon: "💻",
    screenLabel: "Laptop store",
    description:
      "Website and inventory admin for a Karachi laptop shop. Customers browse new & used laptops by brand and condition and ask for prices on WhatsApp; the shop owner manages stock, prices and photos from a mobile-first admin portal that installs like an app.",
    highlights: [
      "Next.js static site on GitHub Pages, live stock from Supabase",
      "Mobile-first admin PWA — add / edit laptops, featured & sold toggles, search",
      "Photos straight from the phone camera, compressed to WebP in the browser before upload",
      "Row-level security: public read, admin-only writes, sign-ups disabled",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "PWA"],
  },
  {
    name: "Copnex360 — Compliance Journey Platform",
    category: "KYC Platform · Web + KMP SDK",
    period: "Nov 2026",
    featured: true,
    shots: ["/projects/copnex/1.jpg", "/projects/copnex/2.jpg", "/projects/copnex/3.jpg"],
    colors: ["#b08a2e", "#3f3a2e"],
    screenIcon: "✅",
    screenLabel: "Verify identity",
    description:
      "Compliance and KYC journey platform: a case-manager console where teams configure rule catalogues, tiers and brand identities, and single-use verification links that run the customer journey — consent, identity checks and screening. The journey also ships as a Kotlin Multiplatform SDK for host apps.",
    highlights: [
      "Case-manager console — rule catalogue, tiers, per-client brand identities",
      "Single-use journey links with consent steps and clear error states",
      "Fastify + TypeScript Turborepo backend and web apps",
      "Copnex360 KMP SDK — journey UI, identity adapter, address map, signed requests — with a demo host app for Android and iOS",
    ],
    tags: ["TypeScript", "Fastify", "Turborepo", "Kotlin Multiplatform", "KYC"],
  },
  {
    name: "Avix — Airport Check-in Kiosk",
    category: "Airport Check-in · Kotlin Multiplatform",
    period: "Oct – Nov 2026",
    featured: true,
    shots: ["/projects/avix/1.jpg", "/projects/avix/2.jpg", "/projects/avix/3.jpg"],
    colors: ["#3b5bdb", "#14336b"],
    screenIcon: "✈️",
    screenLabel: "Kiosk check-in",
    description:
      "Biometric check-in kiosk for an aviation client, built as one Kotlin Multiplatform app for Android tablets and iPad on the Quepass KMP SDK. A kiosk enrols itself, proves its identity with a hardware-backed key, and then runs passenger journeys — secure kiosk face search, user registration, authentication and face login.",
    highlights: [
      "Device identity: P-256 key in Android Keystore / iOS Secure Enclave, signed handshake + heartbeat",
      "AVIX Secure Kiosk API — enrol, check-in, identify, baggage, boarding states",
      "Flight selection for check-in & boarding, kiosk settings, waiting screen between passengers",
      "Idenex v2 design foundation — Light / Dark and Navy / Gold themes, carried into the SDK screens",
      "Flight manifest, front-camera document capture and UI parity with the web kiosk",
      "146 automated tests; signed Android + iOS (Ad Hoc) releases to Firebase App Distribution",
    ],
    tags: ["Kotlin Multiplatform", "Compose MP", "Secure Enclave", "Keystore", "Quepass SDK", "CI/CD"],
  },
  {
    name: "Idenex KYC SDK — Kotlin Multiplatform",
    category: "KMP SDK · Android + iOS",
    period: "2025 – Present",
    featured: true,
    logo: "/projects/icons/kyc-agent.webp",
    shots: ["/projects/idenex-kmp/1.jpg", "/projects/idenex-kmp/2.jpg", "/projects/idenex-kmp/3.jpg"],
    colors: ["#f2c76e", "#c99a2e"],
    screenIcon: "🛡️",
    screenLabel: "Verify identity",
    description:
      "A full rewrite of a production KYC/identity SDK (~84k LOC) to Kotlin Multiplatform + Compose Multiplatform. 17 Gradle modules ship as one .aar for Android and one .xcframework for iOS, published as com.idenex:idenex:2.0.0.",
    highlights: [
      "Face liveness (active + passive, MiniFASNet anti-spoof)",
      "TFLite YOLO document OCR + NFC eMRTD passport chip reading",
      "Shared mDoc / COSE / CBOR crypto — RFC test vectors pass on JVM & iOS",
      "Ktor (47 endpoints) + Koin, adaptive design system, zero API breakage",
    ],
    tags: ["Kotlin Multiplatform", "Compose MP", "Ktor", "Koin", "CoreNFC", "TFLite"],
  },
  {
    name: "Quepass — Agent Kiosk (KMP)",
    category: "Compose Multiplatform · iOS + Android",
    featured: true,
    logo: "/projects/icons/quepass.webp",
    shots: ["/projects/quepass-kmp/1.jpg", "/projects/quepass-kmp/2.jpg", "/projects/quepass-kmp/3.jpg"],
    colors: ["#94a3b8", "#475569"],
    screenIcon: "🪪",
    screenLabel: "Agent Kiosk",
    description:
      "Biometric identity kiosk built on the Idenex KMP SDK — platform registration, express verification, face authentication and transactions — running natively on iPhone and Android from one Compose Multiplatform codebase.",
    highlights: [
      "Same UI & flows on iOS and Android; CI publishes the SDK and ships signed builds to Firebase / TestFlight",
      "Host theming API — appearance, accent seed & KioskStyle branding for kiosk and capture screens",
      "Security hardening — Keystore / Secure Enclave device keys, App Attest, signed image bundles, frame-integrity watermark, R8 release gate",
      "Front-camera document capture on Android + iOS — sharpest-frame pick, full-sensor stills, gates tuned for fixed-focus kiosk lenses",
      "Interactive processing loader, face-crop JPEG pipeline, extra request headers (Cloudflare Access) on every SDK call",
      "Liveness UX — gesture animations over a blurred feed, no-face pill, lighting gate, edge-peek guide; faster capture on slow devices",
      "Journey lifecycle — timeout exit countdown, Expired / Blocked / Abandoned states reported to the backend",
      "Gov Verification across Search, Express, Authentication & check-in; Express Onboarding; event registration with vendor, ticket & UID",
      "Tablet support, reused HTTP client and background activity sync; 2.0.2 releases shipped to client apps",
      "Lottie face overlays (Compottie), Crashlytics + shareable diagnostics log",
    ],
    tags: ["Compose Multiplatform", "iOS", "Android", "Idenex SDK"],
  },
  {
    name: "Idenex Use Case App",
    category: "SDK Consumer · Compose Multiplatform",
    logo: "/projects/icons/idenex-idp.webp",
    shots: ["/projects/usecase-cmp/1.jpg", "/projects/usecase-cmp/2.jpg", "/projects/usecase-cmp/3.jpg"],
    colors: ["#f2c76e", "#a16207"],
    screenIcon: "🎫",
    screenLabel: "Event check-in",
    description:
      "Reference app consuming the published Idenex KMP SDK — event registration, kiosk face & QR check-in, face search and credential verification journeys.",
    highlights: [
      "Consumes com.idenex:idenex:2.0.0",
      "Kiosk face / QR check-in for events",
      "Verifiable-presentation & credential checks",
    ],
    tags: ["Compose Multiplatform", "KMP", "Face Check-in", "QR"],
  },
  {
    name: "Angle Hybird (KMP rebuild)",
    category: "Family Fintech · Kotlin Multiplatform",
    logo: "/projects/icons/angle.png",
    featured: true,
    shots: ["/projects/angle-hybird/1.jpg", "/projects/angle-hybird/2.jpg", "/projects/angle-hybird/3.jpg"],
    colors: ["#6366f1", "#f97316"],
    screenIcon: "💳",
    screenLabel: "Parent & Child",
    description:
      "Kotlin Multiplatform rebuild of the Angle family-fintech app — shared Ktor + SQLDelight + Koin core, MVI, Compose Multiplatform UI for Android and iOS, with payments, cards, spending limits and Firestore realtime chat. Parity with the legacy app was delivered in five parallel feature branches, then merged and verified.",
    highlights: [
      "67 screens swept on device — 0 crashes; iOS launch verified",
      "68 legacy endpoints in shared Kotlin, SQLDelight cache + MVI",
      "Parent & child flows: funds, cards, market, top-ups, QR pay",
      "Firestore realtime chat, iOS edge-swipe back, responsive layouts",
    ],
    tags: ["KMP", "Compose MP", "SQLDelight", "Ktor", "Firestore"],
  },
  {
    name: "Hybird Idp — Credential Wallet (KMP)",
    category: "Digital Identity Wallet · Compose Multiplatform",
    logo: "/projects/icons/idenex-idp.webp",
    colors: ["#6366f1", "#312e81"],
    screenIcon: "🪪",
    screenLabel: "Wallet",
    description:
      "Kotlin Multiplatform port of the Idenex identity-provider wallet — dashboard, credential wallet, card details and sharing, documents with PDF viewing & signing, DTC and OCT credentials, and push notifications on Android (FCM) and iOS (APNs).",
    highlights: [
      "Wallet, documents & PDF signing in shared Compose UI",
      "DTC (passport-chip) and OCT credentials",
      "FCM + APNs push, secure storage & biometric seams",
    ],
    tags: ["Kotlin Multiplatform", "Compose MP", "mDoc", "Push"],
  },
  {
    name: "IndoorNav",
    category: "Indoor Wayfinding · Compose Multiplatform",
    colors: ["#22d3ee", "#7c3aed"],
    screenIcon: "🧭",
    screenLabel: "Find your way",
    description:
      "Indoor navigation app for Android and iOS — a custom Compose Canvas floor-map renderer with pinch-zoom/pan and a hand-written Dijkstra shortest-path router over JSON-defined buildings.",
    highlights: [
      "Dijkstra routing over a node/edge graph",
      "Custom Canvas map with zoom & pan",
      "Add buildings via JSON — no code change",
    ],
    tags: ["Compose Multiplatform", "Algorithms", "Canvas", "iOS"],
  },
  {
    name: "SolitaireKMP",
    category: "Game · Kotlin Multiplatform",
    colors: ["#10b981", "#065f46"],
    screenIcon: "🃏",
    screenLabel: "Solitaire",
    description:
      "Solitaire with a pure-Kotlin rules engine and a loop-aware auto-solver (board signatures prevent cycles) behind an MVI store, fully tested in commonTest.",
    highlights: [
      "Pure-Kotlin rules engine",
      "Auto-solver with cycle detection",
      "MVI + commonTest coverage",
    ],
    tags: ["Kotlin Multiplatform", "MVI", "Testing"],
  },
  {
    name: "Yapı Kredi Nederland",
    category: "Mobile Banking App",
    period: "Nov 2023 – Feb 2025",
    featured: true,
    colors: ["#7c83ff", "#4f46e5"],
    screenIcon: "🏦",
    screenLabel: "Digital Onboarding",
    description:
      "Digital onboarding journey letting customers open bank accounts entirely from mobile, eliminating in-branch visits — fully compliant with European banking regulations.",
    highlights: [
      "End-to-end mobile account opening",
      "Biometric login & secure authentication",
      "Portfolio overview: accounts, deposits, transactions",
    ],
    tags: ["Kotlin", "MVVM", "Biometric", "REST API", "Veripark ES5"],
  },
  {
    name: "InstaScan",
    category: "Biometric Verification & Onboarding",
    colors: ["#64ffda", "#0ea5a3"],
    screenIcon: "🔐",
    screenLabel: "Biometric Verify",
    description:
      "Biometric verification app integrating TensorFlow Lite models for fingerprint and NIC card detection with 98% identity-verification accuracy.",
    highlights: [
      "On-device TFLite fingerprint & NIC detection",
      "Streamlined onboarding via REST APIs (-30% time)",
      "Real-time biometric validation",
    ],
    tags: ["Kotlin", "TensorFlow Lite", "OCR", "Computer Vision"],
  },
  {
    name: "Angle",
    category: "Digital Wallet & Loyalty",
    shots: ["/projects/angle/1.jpg", "/projects/angle/2.jpg", "/projects/angle/3.jpg"],
    logo: "/projects/icons/angle.png",
    period: "Dec 2021 – Feb 2023",
    colors: ["#f59e0b", "#ef4444"],
    screenIcon: "💳",
    screenLabel: "Wallet & Loyalty",
    description:
      "Mobile commerce platform enabling users to purchase goods, redeem vouchers, and transfer money with 20–30% discounts.",
    highlights: [
      "Digital wallet — reduced cash reliance ~60%",
      "Vouchers & peer-to-peer money transfer",
      "Loyalty & discounts engine",
    ],
    tags: ["Android", "Kotlin", "Wallet", "Payments"],
  },
  {
    name: "Salaam-Nestlé (Frontier BNPL)",
    category: "Fintech Mobile App",
    period: "May 2022 – Dec 2022",
    colors: ["#10b981", "#059669"],
    screenIcon: "🛒",
    screenLabel: "Buy Now Pay Later",
    description:
      "Buy Now Pay Later (BNPL) fintech app for the Pakistani market — achieved 150% increase in customer engagement and doubled revenue in year one.",
    highlights: [
      "Full BNPL flow & credit journey",
      "150% engagement growth",
      "Doubled first-year revenue",
    ],
    tags: ["Android", "Kotlin", "Fintech", "REST API"],
  },
  {
    name: "Smart Attendance",
    category: "Face Recognition App",
    period: "Dec 2022 – Feb 2023",
    colors: ["#06b6d4", "#3b82f6"],
    screenIcon: "🙂",
    screenLabel: "Face Attendance",
    description:
      "Flutter employee-attendance app using ML Kit and on-device facial recognition, reducing manual attendance work by 40%.",
    highlights: [
      "On-device facial recognition (ML Kit)",
      "GPS-verified punch-ins",
      "10–20% accuracy improvement",
    ],
    tags: ["Flutter", "Dart", "ML Kit", "Face Recognition"],
  },
  {
    name: "KokTailz / Quiet Meets",
    category: "Location-Based Social App",
    period: "Jun 2019 – Dec 2019",
    colors: ["#ec4899", "#8b5cf6"],
    screenIcon: "📍",
    screenLabel: "Nearby Matches",
    description:
      "Flutter location-based social app letting users discover and connect with nearby matches using personalized preference-based matching.",
    highlights: [
      "Location-based discovery",
      "Preference matching (location, age, gender)",
      "Realtime connections",
    ],
    tags: ["Flutter", "Dart", "Maps", "Realtime"],
  },

  // ── Additional apps from my workspace ─────────────────────────
  {
    name: "Idenex IDP",
    category: "Digital Identity / Identity Provider",
    logo: "/projects/icons/idenex-idp.webp",
    colors: ["#6366f1", "#4338ca"],
    screenIcon: "🪪",
    screenLabel: "Identity Provider",
    description:
      "An Identity Provider (IdP) Android app for issuing and managing verifiable digital identities and mobile credentials, with secure OAuth-based authentication.",
    highlights: [
      "Issue & manage mobile digital IDs",
      "OAuth 2.0 secure authentication",
      "ISO mDoc credential support",
    ],
    tags: ["Kotlin", "OAuth 2.0", "mDoc", "Digital ID"],
  },
  {
    name: "Verifier App",
    category: "Credential Verification",
    logo: "/projects/icons/verifier.webp",
    colors: ["#22d3ee", "#0891b2"],
    screenIcon: "✅",
    screenLabel: "Credential Verify",
    description:
      "A verifier app that reads and validates mobile credentials / mDL (mobile driving licence) over NFC and BLE, confirming authenticity in real time.",
    highlights: [
      "Reads ISO 18013-5 mDoc / mDL",
      "NFC & BLE credential exchange",
      "Real-time authenticity validation",
    ],
    tags: ["Kotlin", "mDoc / mDL", "NFC", "BLE"],
  },
  {
    name: "Idenex VPN",
    category: "Security / VPN",
    logo: "/projects/icons/idenex-vpn.webp",
    colors: ["#0ea5e9", "#1d4ed8"],
    screenIcon: "🛡️",
    screenLabel: "Secure VPN",
    description:
      "A secure VPN Android app providing encrypted tunneling, server selection, and privacy-focused connection management.",
    highlights: [
      "Encrypted VPN tunneling",
      "Multi-server selection",
      "Privacy-first connection handling",
    ],
    tags: ["Kotlin", "Networking", "Security", "VPN"],
  },
  {
    name: "Finger Detection",
    category: "Biometrics / On-Device ML",
    logo: "/projects/icons/finger-detection.webp",
    shots: [
      "/projects/finger-detection/1.png",
      "/projects/finger-detection/2.png",
      "/projects/finger-detection/3.png",
    ],
    colors: ["#a855f7", "#7c3aed"],
    screenIcon: "👆",
    screenLabel: "Fingerprint ML",
    description:
      "An on-device fingerprint detection app using TensorFlow Lite and computer vision to capture and validate fingerprints from the camera.",
    highlights: [
      "TFLite fingerprint detection",
      "Camera-based capture & validation",
      "On-device, offline inference",
    ],
    tags: ["Kotlin", "TensorFlow Lite", "Computer Vision", "Biometrics"],
  },
  {
    name: "Recovery Driver",
    category: "Ride / Field Service — Driver App",
    logo: "/projects/icons/recovery-driver.webp",
    colors: ["#f97316", "#ea580c"],
    screenIcon: "🚖",
    screenLabel: "Driver Dashboard",
    description:
      "The driver-side app for a vehicle recovery / roadside-assistance service — receive job requests, navigate to the rider, and update job status with live GPS location sharing.",
    highlights: [
      "Accept & manage job requests",
      "Turn-by-turn navigation to rider",
      "Live location sharing & status updates",
    ],
    tags: ["Kotlin", "Google Maps", "GPS", "Realtime"],
  },
  {
    name: "Recovery Rider",
    category: "Ride / Field Service — Client App",
    featured: true,
    logo: "/projects/icons/recovery-rider.webp",
    shots: [
      "/projects/recovery-rider/1.png",
      "/projects/recovery-rider/2.png",
      "/projects/recovery-rider/3.png",
    ],
    colors: ["#2563eb", "#1d4ed8"],
    screenIcon: "📱",
    screenLabel: "Request a Recovery",
    description:
      "The rider/client-side app for the recovery service — request roadside assistance, track the assigned driver live on the map, and follow the job from request to completion.",
    highlights: [
      "Request recovery / roadside help",
      "Live driver tracking on map",
      "Trip status & history",
    ],
    tags: ["Kotlin", "Google Maps", "GPS", "Realtime"],
  },
  {
    name: "PulseMatch",
    category: "Social / Matchmaking",
    featured: true,
    logo: "/projects/icons/pulsematch.webp",
    shots: [
      "/projects/pulse-match/1.png",
      "/projects/pulse-match/2.png",
    ],
    banner: "/projects/pulse-match/banner.png",
    colors: ["#f97316", "#e11d48"],
    screenIcon: "💜",
    screenLabel: "Find Matches",
    description:
      "A social matchmaking app that connects users based on shared interests and preferences, with real-time chat and discovery.",
    highlights: [
      "Preference-based matching",
      "Real-time chat & discovery",
      "Profile & interests management",
    ],
    tags: ["Kotlin", "Android", "Realtime", "Social"],
  },
  {
    name: "Online Library",
    category: "E-Learning / Books",
    logo: "/projects/icons/online-library.webp",
    colors: ["#10b981", "#047857"],
    screenIcon: "📚",
    screenLabel: "Read & Borrow",
    description:
      "A digital library app for browsing, borrowing, and reading books, with search, categories, and offline reading lists.",
    highlights: [
      "Browse & borrow catalog",
      "Search & category filters",
      "Offline reading list (Room)",
    ],
    tags: ["Kotlin", "Android", "REST API", "Room"],
  },
];

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Kotlin", "Java", "Swift", "TypeScript", "Dart", "SQL"],
  },
  {
    category: "Mobile & UI",
    items: ["Kotlin Multiplatform", "Compose Multiplatform", "Jetpack Compose", "Android SDK", "iOS (CoreNFC)", "Flutter"],
  },
  {
    category: "Web & Backend",
    items: ["Next.js", "React", "Tailwind CSS", "Fastify", "Supabase / Postgres", "PWA"],
  },
  {
    category: "Architecture",
    items: ["MVVM", "MVI", "Clean Architecture", "Multi-Module", "VIPER"],
  },
  {
    category: "Libraries",
    items: ["Ktor", "Koin", "SQLDelight", "Hilt / Dagger 2", "Retrofit", "Room", "Coroutines & Flow"],
  },
  {
    category: "Security & Auth",
    items: ["NFC eMRTD", "ISO 18013-5 mDoc", "COSE / JWS / CBOR", "Biometric Auth", "SSL Pinning", "OAuth 2.0", "App Attest", "Secure Enclave / Keystore"],
  },
  {
    category: "AI / ML",
    items: ["TensorFlow Lite", "ML Kit", "YOLO", "OCR", "On-Device Inference"],
  },
  {
    category: "DevOps & Tools",
    items: ["GitHub Actions", "Firebase App Distribution", "GitLab CI", "Semgrep / DefectDojo", "Maven Publish", "Fastlane", "Crashlytics", "Play Console"],
  },
];

export const education = [
  {
    school: "Hamdard University, Karachi",
    degree: "B.E. — Computer Systems Engineering",
    period: "2012 – 2016",
  },
];

export const awards = [
  "Prime Minister's ICT Scholarship Program (2012) — four-year merit-based scholarship for academic excellence in Computer Systems Engineering.",
];
