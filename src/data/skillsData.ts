import type { SkillCategory } from '../types/index.js';

export const skillsCategories: SkillCategory[] = [
  {
    title: "Web development",
    skills: [
      { name: "HTML, CSS & JavaScript", description: "Core technologies for building web interfaces.", brands: ["html5", "css", "javascript"] },
      { name: "React", description: "Single-page applications and reusable user interfaces.", brands: ["react"] },
      { name: "Bootstrap & Tailwind CSS", description: "Responsive layouts and styling.", brands: ["bootstrap", "tailwindcss"] },
    ],
  },
  {
    title: "Data & development tools",
    skills: [
      { name: "Firebase", description: "Integration with React applications.", brands: ["firebase"] },
      { name: "PHP & MySQL", description: "Server-side programming and relational databases.", brands: ["php", "mysql"] },
      { name: "Git & GitHub", description: "Version control and repository hosting.", brands: ["git", "github"] },
    ],
  },
  {
    title: "Systems fundamentals",
    skills: [
      { name: "Linux", description: "System administration fundamentals.", brands: ["linux"] },
      { name: "Python", description: "Programming fundamentals.", brands: ["python"] },
      { name: "Cybersecurity awareness", description: "Foundational training in cybersecurity awareness." },
    ],
  },
  {
    title: "Teaching & design tools",
    skills: [
      { name: "Computer Science instruction", description: "Intermediate-level lectures, labs, and assessments." },
      { name: "Microsoft Office", description: "Student records, reports, and teaching materials." },
      { name: "Adobe Illustrator & Photoshop", description: "Graphic design and image editing tools." },
    ],
  },
];
