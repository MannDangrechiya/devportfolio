import { Code2, Database, Layout, Smartphone, Server, Cloud, Figma, GitBranch, Cpu, Globe } from 'lucide-react';
import { Project, Skill, ExperienceRecord } from './types';

export const SKILLS: Skill[] = [
  { name: 'React', category: 'Frontend', icon: Layout, level: 95 },
  { name: 'TypeScript', category: 'Frontend', icon: Code2, level: 90 },
  { name: 'Tailwind CSS', category: 'Frontend', icon: Figma, level: 95 },
  { name: 'Next.js', category: 'Frontend', icon: Globe, level: 85 },
  { name: 'Node.js', category: 'Backend', icon: Server, level: 85 },
  { name: 'PostgreSQL', category: 'Backend', icon: Database, level: 80 },
  { name: 'React Native', category: 'Mobile', icon: Smartphone, level: 75 },
  { name: 'Docker', category: 'Tools/DevOps', icon: Cloud, level: 70 },
  { name: 'Git', category: 'Tools/DevOps', icon: GitBranch, level: 90 },
  { name: 'System Design', category: 'Backend', icon: Cpu, level: 80 },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nexus SaaS Dashboard',
    description: 'A comprehensive analytics dashboard with real-time data visualization.',
    longDescription: 'Nexus is a B2B SaaS platform that helps companies track key performance metrics. Features include customizable widgets, real-time WebSocket updates, and exportable reports.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    tags: ['React', 'TypeScript', 'Tailwind', 'Recharts'],
    category: 'Full Stack',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    id: '2',
    title: 'Aura Fitness App',
    description: 'Mobile workout tracker with AI-powered routine recommendations.',
    longDescription: 'Aura leverages machine learning to suggest personalized workout routines based on user goals and past performance. Includes video demonstrations and progress tracking.',
    image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=1000',
    tags: ['React Native', 'Node.js', 'PostgreSQL'],
    category: 'Mobile',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    id: '3',
    title: 'Lumina Web3 Marketplace',
    description: 'Decentralized platform for digital art and assets.',
    longDescription: 'A fully functional NFT marketplace built on Ethereum. Users can mint, buy, and sell digital assets with low gas fees using Layer 2 solutions.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1000',
    tags: ['Next.js', 'Solidity', 'Web3.js', 'Tailwind'],
    category: 'AI/Web3',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    id: '4',
    title: 'Quantum CRM',
    description: 'Customer relationship management tool for small businesses.',
    longDescription: 'A lightweight, lightning-fast CRM designed to help small agencies manage leads, clients, and invoices in one centralized dashboard.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
    tags: ['Vue', 'Express', 'MongoDB'],
    category: 'Full Stack',
    demoUrl: '#',
    githubUrl: '#',
  }
];

export const EXPERIENCE: ExperienceRecord[] = [
  {
    id: '1',
    role: 'Senior Full-Stack Engineer',
    company: 'TechNova Inc.',
    period: '2023 - Present',
    achievements: [
      'Spearheaded the migration of a legacy monolithic application to a microservices architecture, reducing deployment time by 40%.',
      'Mentored a team of 5 junior developers, establishing code review guidelines and best practices.',
      'Optimized database queries, resulting in a 30% increase in overall application performance.'
    ],
    technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL']
  },
  {
    id: '2',
    role: 'Frontend Developer',
    company: 'Creative Digital Agency',
    period: '2020 - 2023',
    achievements: [
      'Developed pixel-perfect, responsive web applications for high-profile clients.',
      'Implemented complex animations and micro-interactions using Framer Motion and GSAP.',
      'Collaborated closely with designers to ensure design fidelity and usability.'
    ],
    technologies: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Figma']
  }
];
