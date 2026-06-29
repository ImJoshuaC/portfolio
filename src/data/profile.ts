export interface Experience {
  kind?: "work" | "education";
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  school: string;
  course: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

export interface TechItem {
  name: string;
  icon: string;
}

export interface TechCategory {
  label: string;
  items: TechItem[];
}

export interface AboutFact {
  label: string;
  icon?: "education" | "location" | "work";
}

export interface ContactLink {
  label: string;
  href: string;
  handle: string;
  icon: "email" | "linkedin" | "github";
}

export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  about: string[];
  aboutFacts: AboutFact[];
  experience: Experience[];
  stack: TechCategory[];
  projects: Project[];
  contacts: ContactLink[];
}

export const profile: Profile = {
  name: "Joshua Carreon",
  title: "Software Developer | Front End Web Developer | Freelancer",
  subtitle: "A passionate developer that designs for the future of technology.",
  location: "Pasig City, Philippines",
  about: [
    "I'm Joshua Carreon, a full-stack developer from Pasig City with a " +
    "Computer Science degree from the University of the Philippines Visayas. " +
    "I build web applications that solve real problems, and I care just as " +
    "much about how they're built as what they do.",
    "I've shipped a 3D product configurator with Three.js, a medical " +
    "assessment platform with custom ML integration, and a mobile marketplace " +
    "used by university students. Each one reinforced something I believe " +
    "deeply: great software comes from sweating the details. Clean " +
    "architecture, responsive interfaces that hold up on every screen, and " +
    "code that the next developer can read without guessing.",
    "I hold myself to a simple standard. Every output doesn't just match what " +
    "was asked for, it goes beyond it, and it's done before the deadline. " +
    "Not because I rush, but because " +
    "I plan well and stay locked in until the work is right. The people I " +
    "work with don't need to follow up or worry about loose ends."
  ],
  aboutFacts: [
    { icon: "location", label: "Pasig City, Philippines" },
    { icon: "work", label: "Open to opportunities" },
  ],
  experience: [
    {
      role: "Freelance Full Stack Web Developer",
      company: "Freelancer",
      startDate: "FEB 2026",
      endDate: "Present",
      description:
        "Building a full-stack web app for an automotive company: quote management, 3D product configurator with Three.js, dynamic PDF generation, and admin tooling. Working across Next.js, React, TypeScript, and Express.js in Agile sprints.",
    },
    {
      kind: "education",
      role: "Bachelor of Science in Computer Science",
      company: "University of the Philippines Visayas",
      startDate: "SEPT 2021",
      endDate: "JULY 2025",
      description:
        "Graduated with a degree in Computer Science.",
    },
    {
      role: "Front End Web Developer Intern",
      company: "BlastAsia Inc.",
      startDate: "JUNE 2024",
      endDate: "JULY 2024",
      description:
        "Translated Figma designs into responsive web interfaces. Fixed visual regressions and bugs across client apps. Authored technical docs adopted as an onboarding reference for new developers.",
    },
  ],
  stack: [
    {
      label: "Languages",
      items: [
        { name: "TypeScript", icon: "devicon-typescript-plain" },
        { name: "JavaScript", icon: "devicon-javascript-plain" },
        { name: "Python", icon: "devicon-python-plain" },
        { name: "Java", icon: "devicon-java-plain" },
        { name: "C", icon: "devicon-c-plain" },
        { name: "C++", icon: "devicon-cplusplus-plain" },
        { name: "PHP", icon: "devicon-php-plain" },
        { name: "Dart", icon: "devicon-dart-plain" },
      ],
    },
    {
      label: "Frontend",
      items: [
        { name: "Next.js", icon: "devicon-nextjs-plain" },
        { name: "React", icon: "devicon-react-original" },
        { name: "React Native", icon: "devicon-reactnative-original" },
        { name: "Tailwind CSS", icon: "devicon-tailwindcss-original" },
        { name: "Three.js", icon: "devicon-threejs-original" },
        { name: "Expo", icon: "devicon-expo-original" },
        { name: "HTML", icon: "devicon-html5-plain" },
        { name: "CSS", icon: "devicon-css3-plain" },
      ],
    },
    {
      label: "Backend & Database",
      items: [
        { name: "Node.js", icon: "devicon-nodejs-plain" },
        { name: "Express.js", icon: "devicon-express-original" },
        { name: "Flask", icon: "devicon-flask-original" },
        { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
        { name: "MySQL", icon: "devicon-mysql-plain" },
        { name: "Firebase", icon: "devicon-firebase-plain" },
      ],
    },
    {
      label: "Tools",
      items: [
        { name: "Git", icon: "devicon-git-plain" },
        { name: "GitHub", icon: "devicon-github-original" },
        { name: "Docker", icon: "devicon-docker-plain" },
        { name: "Figma", icon: "devicon-figma-plain" },
        { name: "Jira", icon: "devicon-jira-plain" },
        { name: "VS Code", icon: "devicon-vscode-plain" },
        { name: "Claude Code", icon: "/logos/claudecode.svg" },
      ],
    },
  ],
  projects: [
    {
      title: "Skin It To Win It",
      description:
        "A dermatological assessment platform where patients submit photos for eczema classification via a custom ML model, with PDF report generation.",
      image: "/projects/sitwi.png",
      tags: ["Next.js", "Express.js", "Tailwind CSS", "PostgreSQL", "Docker"],
    },
    {
      title: "IsKlutter",
      description:
        "A mobile marketplace for university students to buy and sell pre-loved items, with real-time listing updates.",
      image: "/projects/isKlutter.jpg",
      tags: ["React Native", "Expo", "Firebase"],
    },
    {
      title: "MoviesForGeeks",
      description:
        "Full-stack movie and TV discovery platform with SSR, watchlists, reviews, and community ratings alongside TMDB data.",
      image: "/projects/moviesforgeeks.png",
      tags: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
      link: "https://moviesforgeeksv2.vercel.app/",
    },
  ],
  contacts: [
    {
      label: "Email",
      href: "mailto:gabrieljoshuacarreon@gmail.com",
      handle: "gabrieljoshuacarreon@gmail.com",
      icon: "email",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/gabriel-joshua-carreon",
      handle: "gabriel-joshua-carreon",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/ImJoshuaC",
      handle: "ImJoshuaC",
      icon: "github",
    },
  ],
};

export default profile;
