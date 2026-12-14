const githubUsername = "kaleem362";
const github = `https://github.com/${githubUsername}`;

export const socialProfiles = [
  { label: "GitHub", href: github },
  { label: "Instagram", href: "https://www.instagram.com/kaleem.dev/" },
  { label: "Facebook", href: "https://www.facebook.com/Kaleem.dev" },
];

export const portfolioData = {
  name: "Kaleem Ullah",
  title: "MERN Stack Developer",
  qualification: "Bachelor of Science in Computer Science",
  tagline: "Bridging solid Computer Science principles with high-performance React frontends and scalable Node.js micro-architectures.",
  location: "Mingora, Swat, KPK, Pakistan",
  postalCode: "19130",
  email: "gulkhan97115@gmail.com",
  phone: "+923485427362",
  github,
  githubUsername,
  bio: "MERN Stack Engineer with a Computer Science degree background. Experienced in crafting production-ready web applications, modern responsive UI systems in React.js, and secure RESTful backends in Node.js, Express.js, and MongoDB. Grounded in data structures, API architecture, and state management.",
  stats: [
    { label: "Production Apps Built", value: "8+" },
    { label: "CS Fundamentals & DSA", value: "Strong" },
    { label: "Full-Stack Efficiency", value: "100%" },
    { label: "REST APIs Architected", value: "35+" }
  ],
  terminalCommands: [
    { command: "whoami", output: "Kaleem Ullah — Full Stack MERN Engineer (BS Computer Science)" },
    { command: "cat stack.json", output: '{\n  "frontend": ["React.js", "TypeScript", "Tailwind CSS", "Redux Toolkit"],\n  "backend": ["Node.js", "Express.js", "REST APIs", "JWT", "OAuth"],\n  "database": ["MongoDB", "Mongoose", "Aggregation Pipelines"],\n  "cs_core": ["Data Structures", "Algorithms", "OOP", "DBMS", "OS"]\n}' },
    { command: "git status", output: "On branch main. Ready to build high-scale, resilient full-stack applications." }
  ]
};
