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

export interface Skill {
  name: string;
  category: string;
  icon: any;
  level: number;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  company: string;
  period: string;
  achievements: string[];
  technologies: string[];
}
