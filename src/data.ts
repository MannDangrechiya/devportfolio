import {
  Code2,
  Database,
  Layout,
  Smartphone,
  Server,
  Cloud,
  GitBranch,
  Cpu,
  Globe,
  Terminal,
  ShieldCheck,
  Zap,
  Bluetooth,
} from 'lucide-react';
import {
  Project,
  DartPackage,
  Skill,
  ExperienceRecord,
  EducationRecord,
  Certification,
} from './types';

export const PERSONAL_INFO = {
  name: 'Mann Dangrechiya',
  title: 'Flutter Developer & Package Author',
  tagline: 'Building production Flutter apps, offline-first systems & pub.dev packages',
  phone: '+91 8866945433',
  email: 'manndangrechiya@gmail.com',
  location: 'Gandhinagar / Ahmedabad, Gujarat',
  github: 'https://github.com/MannDangrechiya',
  linkedin: 'https://www.linkedin.com/in/mann-dangrechiya-b00276254/',
  pubDev: 'https://pub.dev/packages?q=MannDangrechiya',
  resumeUrl: './resume.pdf',
  avatarUrl: './profile1.png',
  objective:
    'Passionate and hands-on Flutter developer with production experience at a print-tech startup, building cross-platform apps end to end—from social photo import, payment checkout flows, and Shorebird OTA code-push releases to offline-first Drift SQLite sync and BLE/POS hardware integration. Author of 6 published Dart & Flutter packages on pub.dev (each scoring 160/160 pub points) alongside full-stack Next.js, FastAPI, and Medusa commerce platforms.',
};

export const SKILLS: Skill[] = [
  {
    name: 'Flutter',
    category: 'Mobile & Frameworks',
    icon: Smartphone,
    level: 95,
    proficiency: 'Advanced',
    description:
      'Cross-platform app development for Android, iOS, Windows, and Web with custom widget systems, responsive layouts, and 60fps UI.',
    highlights: ['Android & iOS Apps', 'Custom Canvas & 3D Flipbook', 'Clean Architecture', 'Responsive Layouts'],
  },
  {
    name: 'Dart & Package Authoring',
    category: 'Mobile & Frameworks',
    icon: Code2,
    level: 95,
    proficiency: 'Advanced',
    description:
      'Strongly-typed Dart engineering, zero-dependency pub.dev packages, Freezed code generation, and pure-Dart binary/hardware protocols.',
    highlights: ['6 pub.dev Packages', 'Freezed & Codegen', 'Async / Streams', 'Pure Dart Protocols'],
  },
  {
    name: 'Riverpod, GetX & Provider',
    category: 'State Management',
    icon: Layout,
    level: 92,
    proficiency: 'Advanced',
    description:
      'Predictable state management, compile-safe dependency injection, and reactive offline-first state patterns for production apps.',
    highlights: ['Riverpod & Codegen', 'GetX Controllers', 'Provider', 'Dependency Injection'],
  },
  {
    name: 'Shorebird (OTA Code Push)',
    category: 'Tools & Deployment',
    icon: Zap,
    level: 90,
    proficiency: 'Proficient',
    description:
      'Over-the-air (OTA) Dart code push updates for production Flutter apps, enabling rapid bug fixes and instant patches without store review delays.',
    highlights: ['OTA Dart Patches', 'Release Channels', 'Patch Verification', 'Production Hotfixes'],
  },
  {
    name: 'Drift SQLite & Offline Sync',
    category: 'Backend & Database',
    icon: Database,
    level: 90,
    proficiency: 'Proficient',
    description:
      'Local-first persistence with type-safe Drift SQLite, offline mutation queues, duplicate collision detection, and background cloud sync.',
    highlights: ['Drift (SQLite)', 'Offline Sync Queue', 'Conflict Resolution', 'Persistent Disk Cache'],
  },
  {
    name: 'BLE & Store Hardware',
    category: 'Mobile & Frameworks',
    icon: Bluetooth,
    level: 88,
    proficiency: 'Proficient',
    description:
      'Direct Dart & Python hardware integration: Bluetooth Low Energy telemetry SDKs, ESC/POS thermal printing over TCP, RJ11 cash drawers, barcode scanners, and weighing scales.',
    highlights: ['BLE (flutter_blue_plus)', 'ESC/POS TCP Printing', 'Barcode Wedge / Scale', 'HCI Snoop Analysis'],
  },
  {
    name: 'Firebase & AWS S3',
    category: 'Backend & Database',
    icon: Cloud,
    level: 90,
    proficiency: 'Proficient',
    description:
      'Cloud backends with Firebase Auth, Firestore, Cloud Functions, Crashlytics, FCM, and direct AWS S3 media upload pipelines.',
    highlights: ['Firebase Auth & Firestore', 'Cloud Functions & FCM', 'AWS S3 Uploads', 'Multi-Tenant Rules'],
  },
  {
    name: 'Full-Stack Web & APIs',
    category: 'Backend & Database',
    icon: Server,
    level: 86,
    proficiency: 'Proficient',
    description:
      'End-to-end backend and web development with FastAPI, PostgreSQL, Next.js 15/16, Medusa 2.22, Dio, and Dockerized deployments.',
    highlights: ['FastAPI & PostgreSQL', 'Next.js 15 / 16', 'Medusa 2.22 & Razorpay', 'Dio & REST APIs'],
  },
  {
    name: 'Git, CI/CD & Testing',
    category: 'Tools & Deployment',
    icon: GitBranch,
    level: 90,
    proficiency: 'Proficient',
    description:
      'Automated GitHub Actions CI pipelines, widget/unit/integration testing suites, Docker Compose, Caddy/Nginx, and Firebase/GitHub Pages hosting.',
    highlights: ['GitHub Actions CI', 'Unit & Widget Tests', 'Docker & Caddy/Nginx', 'Android & Web Releases'],
  },
  {
    name: 'Flame Engine & Shaders',
    category: 'Mobile & Frameworks',
    icon: Cpu,
    level: 85,
    proficiency: 'Proficient',
    description:
      'Interactive 2D/3D game loops, Rive animations, and custom GLSL shaders inside Flutter.',
    highlights: ['Flame Engine', 'Rive 3D & 2D', 'GLSL Shaders', 'Collision Physics'],
  },
];

export const DART_PACKAGES: DartPackage[] = [
  {
    id: 'pkg-1',
    name: 'flutter_universal_core',
    version: '1.1.0',
    description:
      'Zero-UI Dart primitives for normalized failures, four-state verification evidence, and audit reports. Pure Dart with zero dependencies.',
    pubUrl: 'https://pub.dev/packages/flutter_universal_core',
    repoUrl: 'https://github.com/MannDangrechiya/flutter-universal/tree/main/packages/flutter_universal_core',
    category: 'Core & Architecture',
    pubPoints: 160,
    testsCount: 16,
    highlights: ['Zero Dependencies', 'Normalized Failures', 'Verification Evidence', 'Audit Reports'],
    status: 'Stable',
  },
  {
    id: 'pkg-2',
    name: 'flutter_universal_testing',
    version: '1.2.0',
    description:
      'Widget-test harness for a fixed responsive matrix: small phone, keyboard insets, tablet, landscape, large text scaling, and layout-overflow capture.',
    pubUrl: 'https://pub.dev/packages/flutter_universal_testing',
    repoUrl: 'https://github.com/MannDangrechiya/flutter-universal/tree/main/packages/flutter_universal_testing',
    category: 'Testing & Quality',
    pubPoints: 160,
    testsCount: 12,
    highlights: ['6-Viewport Matrix', 'Text Scale Checks', 'Keyboard Insets', 'Overflow Capture'],
    status: 'Stable',
  },
  {
    id: 'pkg-3',
    name: 'dart_core_toolkit',
    version: '0.2.1',
    description:
      'Lightweight, zero-dependency Dart core toolkit providing Result types, AppException hierarchy, Money value objects, phone validation, and structured logging.',
    pubUrl: 'https://pub.dev/packages/dart_core_toolkit',
    repoUrl: 'https://github.com/MannDangrechiya/flutter-universal/tree/main/packages/dart_core_toolkit',
    category: 'Core & Architecture',
    pubPoints: 160,
    testsCount: 67,
    highlights: ['Result<T>', 'AppException Hierarchy', 'Money Value Object', 'AppLogger'],
    status: 'Published',
  },
  {
    id: 'pkg-4',
    name: 'dart_api_response_kit',
    version: '0.2.1',
    description:
      'Lightweight networking abstractions for Dart and Flutter: ApiResponse, ApiException with HTTP semantics, PagedResult, and exponential-backoff RetryPolicy.',
    pubUrl: 'https://pub.dev/packages/dart_api_response_kit',
    repoUrl: 'https://github.com/MannDangrechiya/flutter-universal/tree/main/packages/dart_api_response_kit',
    category: 'Networking',
    pubPoints: 160,
    testsCount: 58,
    highlights: ['ApiResponse', 'HTTP ApiException', 'PagedResult', 'Backoff RetryPolicy'],
    status: 'Published',
  },
  {
    id: 'pkg-5',
    name: 'flutter_glass_ui',
    version: '0.2.1',
    description:
      'Reusable Flutter glassmorphic UI components featuring frosted GlassCard and GlassButton widgets, responsive breakpoints, pressable-scale feedback, and status badges.',
    pubUrl: 'https://pub.dev/packages/flutter_glass_ui',
    repoUrl: 'https://github.com/MannDangrechiya/flutter-universal/tree/main/packages/flutter_glass_ui',
    category: 'UI & Widgets',
    pubPoints: 160,
    testsCount: 22,
    highlights: ['GlassCard & GlassButton', 'Breakpoints', 'Press Feedback', 'Status Badges'],
    status: 'Published',
  },
  {
    id: 'pkg-6',
    name: 'flutter_book_viewer',
    version: '0.2.1',
    description:
      'Flutter widgets and layout models for interactive photo books: two-page spreads (BookFlipViewer), swipeable page viewer, normalized collage grid slots, and page indicators.',
    pubUrl: 'https://pub.dev/packages/flutter_book_viewer',
    repoUrl: 'https://github.com/MannDangrechiya/flutter-universal/tree/main/packages/flutter_book_viewer',
    category: 'UI & Widgets',
    pubPoints: 160,
    testsCount: 25,
    highlights: ['BookFlipViewer', '2-Page Spreads', 'Collage Grid Slots', 'Page Indicator'],
    status: 'Published',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Go Retail POS System',
    description:
      'Offline-first commercial Flutter POS for fruit retail & wholesale: sub-5-second checkout, direct ESC/POS thermal printing, cash drawer kicks, scale streams & GST compliance.',
    longDescription:
      'Engineered an offline-first commercial Point-of-Sale terminal (v2.0.0) across Android, Windows, and Web using Flutter, GetX, and Firebase (Firestore, Auth, Cloud Functions). Features a widescreen 2-pane terminal, multi-cart hold/recall (up to 5 parked carts), dynamic on-screen UPI QR payments, pure-Dart ESC/POS thermal printing over TCP (58mm/80mm), RJ11 cash drawer auto-kick, <80ms hardware barcode scanner wedge input, RS232/USB/TCP weighing scale streams, Customer Facing Display, 5% CGST/SGST receipts, wholesale crate tiers, Customer Khata credit ledger, RBAC with manager-PIN overrides, and blind shift-close Z-reports. Verified with 56 passing tests and 0 analyzer issues.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'GetX', 'Firebase', 'ESC/POS TCP', 'UPI QR', '56 Tests'],
    category: 'Mobile',
    githubUrl: 'https://github.com/MannDangrechiya/POS',
  },
  {
    id: '2',
    title: 'CineVault OS',
    description:
      'Enterprise entertainment knowledge platform & media OS with an offline-first Flutter client, Next.js 15 OLED web app, FastAPI monolith, and Celery AI worker.',
    longDescription:
      'Architected a full-stack modular monorepo combining an offline-first Flutter 3.24+ client (Riverpod, Drift SQLite, Dio, secure storage), a Next.js 15 / React 19 OLED dark web client, a FastAPI modular monolith backed by PostgreSQL with Flyway migrations (V1.0–V3.8), and a Celery AI worker for embeddings and artwork sync. Orchestrated with Docker, Caddy TLS, Keycloak SSO, MinIO, Prometheus/Loki/OTEL, and automated GitHub Actions CI across pytest, Flutter tests, and Next.js builds.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Riverpod', 'Drift SQLite', 'FastAPI', 'Next.js 15', 'Docker'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/MannDangrechiya/CineVault',
  },
  {
    id: '3',
    title: 'My Revolt – RV400 Companion App',
    description:
      'Local-first BLE telemetry cockpit & ride logbook for the Revolt RV400 electric motorcycle with mid-ride GPS fallback, offline sync queue & 148 CI tests.',
    longDescription:
      'Built a production-grade companion app (v2.3.1) for the Revolt RV400 electric motorcycle using Flutter, hooks_riverpod, and Drift SQLite. Delivers a live BLE cockpit HUD (battery %, State of Health, motor/battery thermals, Eco/Normal/Sport modes, and controller/BMS fault decoding) with resilient disconnect recovery and GPS velocity fallback. Includes a Drift SQLite ride/charging/expense logbook with confidence-scored offline cloud sync, weekday 8:00 AM commute intelligence, Sound Studio, anti-theft guard, and 148 passing tests on GitHub Actions.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Riverpod', 'Drift SQLite', 'BLE', 'GPS Tracking', '148 Tests'],
    category: 'Mobile',
    githubUrl: 'https://github.com/MannDangrechiya/revolt_data',
  },
  {
    id: '4',
    title: 'Revolt BLE Toolkit & Flutter SDK',
    description:
      'BLE reverse-engineering suite for Android HCI Snoop Logs featuring a Python 3.12 analysis pipeline, PySide6 desktop GUI, Bleak live client & Flutter BLE SDK.',
    longDescription:
      'Created an end-to-end Bluetooth Low Energy protocol reverse-engineering toolkit (v1.0.0) for Android btsnoop_hci.log captures. Combines a layered Python 3.12 pipeline (HCI/ATT PDU decoders, GATT hierarchy analyzer, heuristic protocol classifier, cross-capture comparator, CSV/JSON/Markdown exporter), a dark-themed PySide6 desktop GUI, a Bleak live BLE client, and a companion revolt_ble_sdk Flutter package built on flutter_blue_plus with full CI (Ruff, Black, MyPy, pytest, Gitleaks).',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
    tags: ['Python 3.12', 'PySide6', 'Bleak', 'Flutter BLE SDK', 'HCI/ATT', 'CI/CD'],
    category: 'Tools & SDK',
    githubUrl: 'https://github.com/MannDangrechiya/revolt_ble_toolkit',
  },
  {
    id: '5',
    title: 'The Hidden Label – E-Commerce & Atelier',
    description:
      'Multi-brand luxury streetwear, sneaker resale & bespoke tailoring platform built with Medusa 2.22, Next.js 16 storefront/admin, Razorpay & Shiprocket.',
    longDescription:
      'Engineered an omnichannel Indian luxury commerce monorepo combining a Medusa 2.22.7 backend, Next.js 16 customer storefront, Next.js 16 operations admin dashboard, and shared GST/UI workspace packages on PostgreSQL 18 and Redis 7. Integrated Razorpay prepaid checkout (UPI/Cards with cryptographic webhook verification), Shiprocket logistics (AWB, labels, reverse RMA), automated 12%/18% Indian GST invoices (CGST/SGST vs. IGST), a 5-stage bespoke tailoring workflow, and Docker/Nginx production deployment.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000',
    tags: ['Medusa 2.22', 'Next.js 16', 'TypeScript', 'PostgreSQL 18', 'Razorpay', 'Shiprocket'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/MannDangrechiya/Hidden-Label',
  },
  {
    id: '6',
    title: 'Flutter Universal — Toolkit, CLI & AI Skills',
    description:
      'Open-source Flutter engineering ecosystem housing 6 pub.dev packages (160/160 pub points each), a Dart CLI inspector, and 10 AI-agent engineering skills.',
    longDescription:
      'Authored and published an open-source Flutter quality ecosystem featuring 6 modular Dart/Flutter packages on pub.dev (flutter_universal_core, flutter_universal_testing, dart_core_toolkit, dart_api_response_kit, flutter_glass_ui, flutter_book_viewer — each scoring 160/160 pub points), a Dart CLI inspector (doctor, fix, inspect, audit with 29 CLI tests), the FU-UI-001 responsive-overflow standard, and 10 canonical engineering skills with adapters for Claude Code, Codex, and Cursor.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000',
    tags: ['Dart CLI', '6 pub.dev Packages', '160/160 Pub Points', 'CI/CD', 'AI Skills'],
    category: 'Tools & SDK',
    githubUrl: 'https://github.com/MannDangrechiya/flutter-universal',
  },
];

export const EXPERIENCE: ExperienceRecord[] = [
  {
    id: '1',
    role: 'Flutter Developer Intern',
    company: 'PrintDeed · Gandhinagar, Gujarat',
    period: 'Jul 2026 – Dec 2026',
    achievements: [
      'Developing Pixovo, a production photo book printing app where customers import photos from their device, Google Photos, or Facebook, then order prints with FedEx shipping and Authorize.Net payment checkout.',
      'Built the interactive photo book editor featuring collage layouts, drag-and-drop page reordering, text overlays, background colors, and a 3D flipbook preview.',
      'Integrated Google, Facebook, and Apple sign-in alongside a WebView-based Google Photos picker, backed by direct AWS S3 photo uploads and end-to-end order checkout.',
      'Engineered HEIC image normalization, on-device photo quality checks, and persistent disk caching for high-speed thumbnail rendering.',
      'Implemented Shorebird Code Push for over-the-air (OTA) Dart updates, shipped 25+ internal Android builds, and delivered two companion Flutter apps for the same client (a paper products store and a delivery app).',
    ],
    technologies: ['Flutter', 'Dart', 'Riverpod', 'Freezed', 'Dio', 'Shorebird OTA', 'AWS S3', 'Authorize.Net'],
  },
  {
    id: '2',
    role: 'Flutter Developer Intern',
    company: 'TechyPanther · Ahmedabad, Gujarat',
    period: 'Sep 2025 – Feb 2026',
    achievements: [
      'Developed cross-platform mobile applications using Flutter and Dart with responsive UI design.',
      'Implemented state management (Provider / GetX) for efficient data flow and scalable architecture.',
      'Integrated REST APIs and handled backend communication efficiently.',
      'Used Firebase services (Authentication, Firestore, Storage) for real-time data handling.',
      'Optimized app performance, fixed bugs, and collaborated with the team to design, test, and deploy features.',
    ],
    technologies: ['Flutter', 'Dart', 'Provider', 'GetX', 'Firebase', 'REST APIs'],
  },
];

export const EDUCATION: EducationRecord[] = [
  {
    id: '1',
    degree: 'Computer Engineering (B.E.)',
    institution: 'LDRP Institute of Technology and Research, KSV University',
    location: 'Gandhinagar, Gujarat',
    period: '2022 – 2026',
    details: 'CGPA 7.76 / 10',
  },
];

export const CERTIFICATIONS: Certification[] = [
  { id: '1', title: 'Flutter & Dart', issuer: 'Udemy' },
  { id: '2', title: 'Python for Data Science', issuer: 'NPTEL' },
  { id: '3', title: 'Enhancing Soft Skills & Personality', issuer: 'NPTEL' },
];
