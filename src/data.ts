import { Code2, Database, Layout, Smartphone, Server, Cloud, Figma, GitBranch, Cpu, Globe, Terminal, ShieldCheck } from 'lucide-react';
import { Project, Skill, ExperienceRecord, EducationRecord, Certification } from './types';

export const PERSONAL_INFO = {
  name: 'Mann Dangrechiya',
  title: 'Flutter Developer',
  tagline: 'Passionate Flutter Developer & Mobile App Engineer',
  phone: '+91 8866945433',
  email: 'manndangrechiya@gmail.com',
  location: 'Ahmedabad, Gujarat',
  github: 'https://github.com/MannDangrechiya',
  linkedin: 'https://www.linkedin.com/in/mann-dangrechiya-b00276254/',
  resumeUrl: '/resume.pdf',
  avatarUrl: '/profile1.png',
  objective: 'Passionate and hands-on Flutter developer with experience in building cross-platform mobile applications and integrating Firebase services. Skilled in designing responsive UI, managing application state, and implementing scalable solutions. Eager to leverage my technical expertise to develop innovative mobile applications while continuously growing in modern app development technologies.'
};

export const SKILLS: Skill[] = [
  { 
    name: 'Flutter', 
    category: 'Mobile & Frameworks', 
    icon: Smartphone, 
    level: 95,
    proficiency: 'Expert',
    description: 'Cross-platform app development for iOS & Android with rich native performance and custom Widget architectures.',
    highlights: ['iOS & Android Apps', 'Custom Animations', 'Clean Architecture', 'Figma to Code']
  },
  { 
    name: 'Dart', 
    category: 'Mobile & Frameworks', 
    icon: Code2, 
    level: 95,
    proficiency: 'Expert',
    description: 'Strongly-typed object-oriented language for high-speed client app execution and asynchronous programming.',
    highlights: ['Async / Streams', 'OOP Patterns', 'Null Safety', 'Mixins & Generics']
  },
  { 
    name: 'Riverpod, Provider & GetX', 
    category: 'State Management', 
    icon: Layout, 
    level: 92,
    proficiency: 'Expert',
    description: 'Predictable state management, compile-safe dependency injection, and reactive patterns for enterprise Flutter apps.',
    highlights: ['Riverpod Providers', 'Reactive State', 'Dependency Injection', 'Clean Architecture']
  },
  { 
    name: 'Firebase Services', 
    category: 'Backend & Database', 
    icon: Cloud, 
    level: 90,
    proficiency: 'Advanced',
    description: 'Comprehensive backend suite including Authentication, Cloud Storage, and Push Notifications.',
    highlights: ['Firebase Auth', 'FCM Push Alerts', 'Cloud Storage', 'Analytics']
  },
  { 
    name: 'Firestore & Realtime DB', 
    category: 'Backend & Database', 
    icon: Database, 
    level: 88,
    proficiency: 'Advanced',
    description: 'Flexible, scalable NoSQL cloud databases with real-time sync and offline persistence capabilities.',
    highlights: ['NoSQL Data Modeling', 'Real-time Listeners', 'Offline Support', 'Security Rules']
  },
  { 
    name: 'REST APIs & HTTP', 
    category: 'Backend & Database', 
    icon: Globe, 
    level: 85,
    proficiency: 'Advanced',
    description: 'Seamless integration of web services, JSON parsing, Dio HTTP client, and error handling.',
    highlights: ['Dio / Http Package', 'JSON Serialization', 'Token Headers', 'Error Handling']
  },
  { 
    name: 'Git & GitHub', 
    category: 'Tools & Deployment', 
    icon: GitBranch, 
    level: 90,
    proficiency: 'Advanced',
    description: 'Version control mastery with branching, pull requests, collaboration, and repository workflows.',
    highlights: ['Branching Strategies', 'PR Reviews', 'Conflict Resolution', 'Release Versioning']
  },
  { 
    name: 'IDE & Dev Tools', 
    category: 'Tools & Deployment', 
    icon: Terminal, 
    level: 90,
    proficiency: 'Advanced',
    description: 'Power usage of Android Studio, VS Code, Flutter DevTools, and performance profiling.',
    highlights: ['Flutter Inspector', 'App Profiling', 'Android Studio / VS Code', 'Emulators']
  },
  { 
    name: 'Firebase Hosting & Deployment', 
    category: 'Tools & Deployment', 
    icon: ShieldCheck, 
    level: 85,
    proficiency: 'Proficient',
    description: 'Deploying Flutter Web apps and landing pages to high-speed CDN hosting with custom domains.',
    highlights: ['Firebase Hosting', 'GitHub Pages', 'APK Build Release', 'Web Deployment']
  },
  { 
    name: 'Flame Engine & 3D Rive Animations', 
    category: 'Game Dev & 3D Graphics', 
    icon: Cpu, 
    level: 88,
    proficiency: 'Advanced',
    description: 'Interactive 2D/3D game development and rendering using Flame Engine, Rive 3D, and custom Flutter shaders.',
    highlights: ['Flame Engine', 'Rive 3D & 2D', 'Custom Shaders', 'Physics & Audio']
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'CineVault OS',
    description: 'Personal entertainment knowledge platform and media operating system with an offline-first Flutter mobile client.',
    longDescription: 'Architected and engineered an intelligent entertainment knowledge operating system featuring an offline-first Flutter 3.24+ mobile client, Next.js 15 web app, and FastAPI backend. Built with Drift (SQLite) local caching, Riverpod reactive state management, secure token storage, and high-performance background sync.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Riverpod', 'Drift SQLite', 'Dio', 'FastAPI', 'Offline-First'],
    category: 'Full Stack',
    demoUrl: '#',
    githubUrl: 'https://github.com/MannDangrechiya',
  },
  {
    id: '2',
    title: 'Pixovo Mobile',
    description: 'Production photo book and print product design application with interactive gesture canvas and in-app checkout.',
    longDescription: 'Developed a feature-rich commercial mobile application for designing and purchasing customized photobooks and print products. Engineered a multi-touch canvas utilizing matrix gesture detection, dynamic image cropping, native photo manager integration, Razorpay payment gateway, and GoRouter navigation.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Riverpod', 'Razorpay', 'GoRouter', 'Dio', 'Image Processing'],
    category: 'Mobile',
    demoUrl: '#',
    githubUrl: 'https://github.com/MannDangrechiya',
  },
  {
    id: '3',
    title: 'Revolt RV400 BLE Platform',
    description: 'Production-grade Flutter BLE SDK and companion app for real-time telemetry from Revolt RV400 electric motorcycles.',
    longDescription: 'Engineered a production-grade Flutter Bluetooth Low Energy (BLE) SDK and diagnostic platform to discover, authenticate, and stream real-time vehicle metrics (battery state of charge, RPM, temperature, telemetry packets) from Revolt RV400 electric motorcycles with offline SQLite logging.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Dart', 'BLE', 'Flutter Blue Plus', 'IoT', 'Clean Architecture'],
    category: 'Mobile',
    demoUrl: '#',
    githubUrl: 'https://github.com/MannDangrechiya/revolt_ble_sdk',
  },
  {
    id: '4',
    title: '3D Cyber Runner (Flutter Flame)',
    description: 'Interactive 3D endless runner game built entirely in Flutter with Flame Engine & Rive 3D.',
    longDescription: 'Created a cross-platform 3D runner game utilizing Flutter, Flame Engine, custom GLSL shaders, and real-time audio synthesis. Implemented smooth 60fps rendering, collision physics, and high-score leaderboards using Firebase.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Flame Engine', 'Rive 3D', 'Shaders'],
    category: 'Game Dev & 3D',
    demoUrl: '#',
    githubUrl: 'https://github.com/MannDangrechiya',
  },
  {
    id: '5',
    title: 'Salon Booking App',
    description: 'Mobile application for booking salon services with real-time slot availability.',
    longDescription: 'Developed a mobile application for booking salon services with real-time availability. Implemented user authentication, appointment scheduling, and booking management using Firebase. Designed responsive UI and optimized user experience for seamless navigation.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Firebase', 'REST APIs', 'GetX'],
    category: 'Mobile',
    demoUrl: '#',
    githubUrl: 'https://github.com/MannDangrechiya',
  },
  {
    id: '6',
    title: 'Fruit POS System',
    description: 'Point of Sale application for fruit vendors to manage sales, billing, and inventory efficiently.',
    longDescription: 'Built a Point of Sale (POS) application for fruit vendors to manage sales and billing efficiently. Integrated Firebase for real-time data storage and transaction management. Implemented features like product listing, price calculation, and order summary generation.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Firebase', 'State Management'],
    category: 'Mobile',
    demoUrl: '#',
    githubUrl: 'https://github.com/MannDangrechiya',
  },
  {
    id: '7',
    title: 'Universal Calculator',
    description: 'Multi-functional calculator application with arithmetic, scientific operations, and clean UI.',
    longDescription: 'Developed a multi-functional calculator application with a clean and responsive UI. Implemented various calculation features including basic arithmetic, scientific operations, and real-time result updates with efficient input handling.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1000',
    tags: ['Flutter', 'Dart', 'Mobile UI'],
    category: 'Mobile',
    demoUrl: '#',
    githubUrl: 'https://github.com/MannDangrechiya',
  }
];

export const EXPERIENCE: ExperienceRecord[] = [
  {
    id: '1',
    role: 'Flutter Developer',
    company: 'PrintDeed · Gandhinagar, Gujarat',
    period: 'Jul 2026 – Present',
    achievements: [
      'Developing and maintaining cross-platform mobile applications using Flutter.',
      'Building responsive and modern user interfaces from Figma designs.',
      'Integrating REST APIs and backend services.',
      'Debugging, testing, and optimizing application performance.',
      'Collaborating with designers and developers to deliver production-ready features.',
      'Maintaining clean, reusable, and scalable code following Flutter best practices.',
      'Using Git for version control and team collaboration.'
    ],
    technologies: ['Flutter', 'Dart', 'Figma', 'REST APIs', 'Git', 'Cross-Platform']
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
      'Optimized app performance and resolved bugs to improve user experience.',
      'Collaborated with the development team to design, test, and deploy application features.'
    ],
    technologies: ['Flutter', 'Dart', 'Provider', 'GetX', 'Firebase', 'REST APIs']
  }
];

export const EDUCATION: EducationRecord[] = [
  {
    id: '1',
    degree: 'Computer Engineering (B.E.)',
    institution: 'LDRP Institute of Technology and Research, KSV University',
    location: 'Gandhinagar, Gujarat',
    period: '2022 – 2026',
    details: 'CGPA 7.76 / 10'
  }
];

export const CERTIFICATIONS: Certification[] = [
  { id: '1', title: 'Flutter & Dart', issuer: 'Udemy' },
  { id: '2', title: 'Python for Data Science', issuer: 'NPTEL' },
  { id: '3', title: 'Enhancing Soft Skills & Personality', issuer: 'NPTEL' }
];
