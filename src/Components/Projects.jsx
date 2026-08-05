import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaChevronDown,
  FaExternalLinkAlt,
  FaGithub,
} from "react-icons/fa";

// Project images
import monksHub from "../assets/monksHub.png";
import upskill from "../assets/upskill.png";
import vitalflow from "../assets/vitalflow.png";
import findit from "../assets/findit.png";
import elearna from "../assets/elearna.png";
import essential from "../assets/essential.png";

const projects = [
  {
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

function ProjectCard({ project, index, shouldReduceMotion }) {
  return (
    <motion.article
      layout
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 40,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      whileHover={shouldReduceMotion ? {} : { y: -8 }}
      className="
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-950
        shadow-xl
        shadow-black/10
        transition-colors
        duration-300
        hover:border-cyan-400/60
      "
    >
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View the live ${project.title} project`}
        className="
          relative
          block
          aspect-[16/10]
          overflow-hidden
          bg-slate-900
          focus:outline-none
          focus-visible:ring-2
          focus-visible:ring-inset
          focus-visible:ring-cyan-400
        "
      >
        <motion.img
          src={project.image}
          alt={`${project.title} website interface`}
          loading="lazy"
          whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
          transition={{ duration: 0.45 }}
          className="h-full w-full object-cover object-top"
        />

        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            bg-slate-950/70
            opacity-0
            transition-opacity
            duration-300
            group-hover:opacity-100
          "
        >
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-cyan-400
              px-4
              py-2
              text-sm
              font-semibold
              text-slate-950
            "
          >
            View Project
            <FaArrowRight aria-hidden="true" />
          </span>
        </div>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-cyan-400
              "
            >
              {project.category}
            </span>

            <h3 className="mt-2 text-2xl font-bold text-white">
              {project.title}
            </h3>
          </div>

          {project.featured && (
            <span
              className="
                shrink-0
                rounded-full
                border
                border-cyan-400/20
                bg-cyan-400/10
                px-3
                py-1
                text-xs
                font-medium
                text-cyan-300
              "
            >
              Featured
            </span>
          )}
        </div>

        <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
          {project.description}
        </p>

        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {project.tech.map((technology) => (
            <li
              key={technology}
              className="
                rounded-full
                border
                border-slate-700
                bg-slate-900
                px-3
                py-1
                text-xs
                font-medium
                text-slate-300
              "
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-cyan-500
              px-4
              py-2.5
              text-sm
              font-semibold
              text-slate-950
              transition
              hover:bg-cyan-400
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-400
              focus-visible:ring-offset-2
              focus-visible:ring-offset-slate-950
            "
          >
            Live Demo
            <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-700
              px-4
              py-2.5
              text-sm
              font-semibold
              text-white
              transition
              hover:border-cyan-400
              hover:text-cyan-300
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-400
              focus-visible:ring-offset-2
              focus-visible:ring-offset-slate-950
            "
          >
            <FaGithub aria-hidden="true" />
            Source
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = projects.filter((project) => project.featured);
  const additionalProjects = projects.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#0f172a] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="
          absolute
          right-0
          top-1/3
          h-96
          w-96
          translate-x-1/2
          rounded-full
          bg-cyan-500/5
          blur-3xl
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span
            className="
              inline-flex
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/10
              px-4
              py-2
              text-sm
              font-medium
              text-cyan-300
            "
          >
            Selected work
          </span>

          <h2
            id="projects-heading"
            className="
              mt-5
              text-4xl
              font-bold
              tracking-tight
              text-white
              sm:text-5xl
            "
          >
            Projects that demonstrate
            <span className="text-cyan-400"> my skills</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
            A selection of responsive web applications I designed, developed,
            and deployed using React, JavaScript, Tailwind CSS, and modern
            frontend practices.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              id="additional-projects"
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      height: 0,
                    }
              }
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.45,
                ease: "easeInOut",
              }}
              className="overflow-hidden"
            >
              <div className="grid items-stretch gap-8 pt-8 md:grid-cols-2 lg:grid-cols-3">
                {additionalProjects.map((project, index) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={index}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          <motion.button
            type="button"
            onClick={() => setShowAll((previousValue) => !previousValue)}
            aria-expanded={showAll}
            aria-controls="additional-projects"
            whileHover={shouldReduceMotion ? {} : { y: -2 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            className="
              inline-flex
              items-center
              gap-3
              rounded-xl
              border
              border-slate-700
              bg-slate-950
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:border-cyan-400
              hover:text-cyan-300
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-400
              focus-visible:ring-offset-2
              focus-visible:ring-offset-slate-900
            "
          >
            {showAll ? "Show Fewer Projects" : "View More Projects"}

            <FaChevronDown
              aria-hidden="true"
              className={`transition-transform duration-300 ${
                showAll ? "rotate-180" : ""
              }`}
            />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
