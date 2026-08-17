import {
  SiHtml5,
  SiJavascript,
  SiBootstrap,
  SiTailwindcss,
  SiReact,
  SiMysql,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
  SiNextdotjs,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";

import { FaCode, FaDatabase, FaProjectDiagram } from "react-icons/fa";

export const skillCategories = [
  // ================= FRONTEND =================

  {
    id: "frontend",
    number: "01",
    title: "Frontend",
    description:
      "Technologies I use to build responsive, modern, and user-friendly interfaces.",

    skills: [
      {
        name: "HTML5",
        icon: SiHtml5,
        color: "text-orange-500",
        hoverColor: "group-hover:text-orange-400",
      },
      {
        name: "CSS3",
        icon: FaCode,
        color: "text-blue-500",
        hoverColor: "group-hover:text-blue-400",
      },
      {
        name: "Bootstrap",
        icon: SiBootstrap,
        color: "text-purple-500",
        hoverColor: "group-hover:text-purple-400",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "text-yellow-400",
        hoverColor: "group-hover:text-yellow-300",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "text-cyan-400",
        hoverColor: "group-hover:text-cyan-300",
      },
      {
        name: "React",
        icon: SiReact,
        color: "text-sky-400",
        hoverColor: "group-hover:text-sky-300",
      },
    ],
  },

  // ================= BACKEND =================

  {
    id: "backend",
    number: "02",
    title: "Backend Learning",
    description:
      "Recently started learning backend development with Node.js, Express.js, databases, REST APIs, and core computer science concepts.",

    skills: [
      {
        name: "Database Design",
        icon: FaDatabase,
        color: "text-blue-400",
        hoverColor: "group-hover:text-blue-300",
      },
      {
        name: "MySQL",
        icon: SiMysql,
        color: "text-blue-500",
        hoverColor: "group-hover:text-blue-400",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "text-green-500",
        hoverColor: "group-hover:text-green-400",
      },
      {
        name: "Node.js",
        icon: SiNodedotjs,
        color: "text-green-400",
        hoverColor: "group-hover:text-green-300",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "text-slate-300",
        hoverColor: "group-hover:text-white",
      },
      {
        name: "REST APIs",
        icon: FaProjectDiagram,
        color: "text-pink-400",
        hoverColor: "group-hover:text-pink-300",
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
        color: "text-white",
        hoverColor: "group-hover:text-cyan-300",
      },
      {
        name: "Data Structures",
        icon: FaCode,
        color: "text-orange-400",
        hoverColor: "group-hover:text-orange-300",
      },
      {
        name: "Algorithms",
        icon: FaCode,
        color: "text-red-400",
        hoverColor: "group-hover:text-red-300",
      },
      {
        name: "Design Patterns",
        icon: FaProjectDiagram,
        color: "text-violet-400",
        hoverColor: "group-hover:text-violet-300",
      },
    ],
  },

  // ================= TOOLS =================

  {
    id: "tools",
    number: "03",
    title: "Tools",
    description:
      "Tools I use for design, version control, collaboration, and development.",

    skills: [
      {
        name: "Figma",
        icon: SiFigma,
        color: "text-pink-500",
        hoverColor: "group-hover:text-pink-400",
      },
      {
        name: "Git",
        icon: SiGit,
        color: "text-orange-500",
        hoverColor: "group-hover:text-orange-400",
      },
      {
        name: "GitHub",
        icon: SiGithub,
        color: "text-white",
        hoverColor: "group-hover:text-cyan-300",
      },
    ],
  },
];
