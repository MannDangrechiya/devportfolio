export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface DartPackage {
  id: string;
  name: string;
  version: string;
  description: string;
  pubUrl: string;
  repoUrl: string;
  category: 'Core & Architecture' | 'Networking' | 'Testing & Quality' | 'UI & Widgets';
  pubPoints: number;
  testsCount: number;
  highlights: string[];
  status: 'Stable' | 'Published';
}

export interface Skill {
  name: string;
  category: string;
  icon: any;
  level: number;
  proficiency?: 'Expert' | 'Advanced' | 'Proficient';
  description?: string;
  highlights?: string[];
}

export interface ExperienceRecord {
  id: string;
  role: string;
  company: string;
  period: string;
  achievements: string[];
  technologies: string[];
}

export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
}
