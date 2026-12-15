import type { BrandName } from '../types/index.js';

const githubUsername = "kaleem362";
const github = `https://github.com/${githubUsername}`;

export const socialProfiles: { label: string; href: string; brand: BrandName }[] = [
  { label: "GitHub", href: github, brand: "github" },
  { label: "Instagram", href: "https://www.instagram.com/kaleem.dev/", brand: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/Kaleem.dev", brand: "facebook" },
];

export const portfolioData = {
  name: "Kaleem Ullah",
  title: "MERN Stack Developer",
  bio: "Computer Science graduate with experience building React websites, integrating Firebase, and teaching Intermediate Computer Science.",
  location: "Mingora, Swat, KPK, Pakistan",
  postalCode: "19130",
  email: "gulkhan97115@gmail.com",
  phone: "+923485427362",
  github,
  githubUsername,
  terminalCommands: [
    { command: "whoami", output: "Kaleem Ullah — MERN Stack Developer (BS Computer Science)" },
    { command: "cat stack.json", output: JSON.stringify({ web: ["HTML", "CSS", "JavaScript", "React", "Firebase", "PHP", "MySQL"], tools: ["Git", "GitHub", "Linux", "Python"] }, null, 2) },
    { command: "git status", output: "On branch main. Explore my web projects and teaching experience." }
  ]
};
