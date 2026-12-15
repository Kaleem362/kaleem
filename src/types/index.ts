export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl: string;
}

export type BrandName = 'github' | 'instagram' | 'facebook' | 'html5' | 'css' | 'javascript'
  | 'react' | 'bootstrap' | 'tailwindcss' | 'firebase' | 'php' | 'mysql'
  | 'git' | 'linux' | 'python' | 'express' | 'nodedotjs';

export interface SkillItem {
  name: string;
  description: string;
  brands?: BrandName[];
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface JourneyMilestone {
  period: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  institution?: string;
  location: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  period: string;
  description?: string;
  programUrl?: string;
}
