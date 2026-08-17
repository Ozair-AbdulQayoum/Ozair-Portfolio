import monksHub from "../assets/monksHub.png";
import upskill from "../assets/upskill.png";
import vitalflow from "../assets/vitalflow.png";
import findit from "../assets/findit.png";
import elearna from "../assets/elearna.png";
import essential from "../assets/essential.png";

export const projects = [
  {
    id: 1,
    title: "Vital+Flow",
    category: "Healthcare Platform",
    image: vitalflow,
    description:
      "A responsive healthcare platform built with reusable React components, structured service sections, and a clear user-focused interface.",
    tech: ["React", "Tailwind CSS", "JavaScript"],
    live: "https://vitalflow-beta.vercel.app/",
    github: "https://github.com/Ozair-AbdulQayoum/vitalflow",
    featured: true,
  },

  {
    id: 2,
    title: "FindIt",
    category: "Real Estate Platform",
    image: findit,
    description:
      "A property discovery platform that presents real-estate listings through a responsive interface with organized content and intuitive navigation.",
    tech: ["React", "Tailwind CSS", "API"],
    live: "https://findit-gold-iota.vercel.app/",
    github: "https://github.com/Ozair-AbdulQayoum/findit",
    featured: true,
  },

  {
    id: 3,
    title: "Elearna",
    category: "Learning Platform",
    image: elearna,
    description:
      "An interactive learning platform featuring reusable React components, responsive layouts, and smooth Framer Motion animations.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    live: "https://elearna-ochre.vercel.app/",
    github: "https://github.com/Ozair-AbdulQayoum/elearna",
    featured: true,
  },

  {
    id: 4,
    title: "Essential",
    category: "React Web Platform",
    image: essential,
    description:
      "A modern React website built with reusable components, responsive layouts, and consistent visual styling across different screen sizes.",
    tech: ["React", "Tailwind CSS", "JavaScript"],
    live: "https://essential-jade.vercel.app/",
    github: "https://github.com/Ozair-AbdulQayoum/Essential",
    featured: false,
  },

  {
    id: 5,
    title: "Upskill",
    category: "Education Landing Page",
    image: upskill,
    description:
      "A responsive education landing page with structured content sections, clear calls to action, and layouts optimized for mobile and desktop.",
    tech: ["HTML", "CSS", "Responsive Design"],
    live: "https://upskill-gray.vercel.app/",
    github: "https://github.com/Ozair-AbdulQayoum/Upskill",
    featured: false,
  },

  {
    id: 6,
    title: "Monks Hub",
    category: "Business Website",
    image: monksHub,
    description:
      "A multi-section business website created with semantic HTML and CSS, featuring responsive layouts and clear service-focused content.",
    tech: ["HTML", "CSS", "Responsive Design"],
    live: "https://monks-hub-zeta.vercel.app/",
    github: "https://github.com/Ozair-AbdulQayoum/Monks-Hub",
    featured: false,
  },
];
