export type CaseStudyIcon = 'layout' | 'list' | 'message' | 'calendar' | 'phone' | 'tag';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl: string;
  screenshot?: { file: string; width: number; height: number };
  featured?: boolean;
  caseStudy?: {
    path: string;
    description: string;
    previews: { device: 'Desktop' | 'Mobile'; file: string; width: number; height: number }[];
    sections: { title: string; description: string; icon: CaseStudyIcon }[];
    contribution?: { role: string; features: string[] };
  };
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
  href: '#education' | '#experience';
}

export interface ExperienceItem {
  role: string;
  institution?: string;
  location: string;
  period: string;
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
