import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

// Project Images
import monksHub from "../assets/monksHub.png";
import upskill from "../assets/upskill.png";
import vitalflow from "../assets/vitalflow.png";
import findit from "../assets/findit.png";
import elearna from "../assets/elearna.png";
import essential from "../assets/essential.png";

export default function Projects() {
  const [showMore, setShowMore] = useState(false);

  const projects = [
    {
      title: "Monks Hub",
      category: "Business Website",
      image: monksHub,
      description:
        "My first website project built with HTML and CSS, focusing on clean layouts, responsive design, and a modern business website experience.",
      tech: ["HTML", "CSS", "Responsive Design"],
      live: "https://monks-hub-zeta.vercel.app/",
      github: "https://github.com/Ozair-AbdulQayoum/Monks-Hub",
    },
    {
      title: "Upskill",
      category: "Education Landing Page",
      image: upskill,
      description:
        "A modern education landing page built with HTML and CSS, designed with attractive UI sections and responsive layouts.",
      tech: ["HTML", "CSS", "Responsive Design"],
      live: "https://upskill-gray.vercel.app/",
      github: "https://github.com/Ozair-AbdulQayoum/Upskill",
    },
    {
      title: "Vital+Flow",
      category: "Healthcare Platform",
      image: vitalflow,
      description:
        "A modern healthcare platform built with React, focusing on clean UI, responsive components, and better digital health experiences.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      live: "https://vitalflow-beta.vercel.app/",
      github: "https://github.com/Ozair-AbdulQayoum/vitalflow",
    },
    {
      title: "FindIt",
      category: "Real Estate Platform",
      image: findit,
      description:
        "A real estate platform that helps users explore properties with a modern interface and smooth user experience.",
      tech: ["React", "Tailwind CSS", "API"],
      live: "https://findit-gold-iota.vercel.app/",
      github: "https://github.com/Ozair-AbdulQayoum/findit",
    },
    {
      title: "Elearna",
      category: "Learning Platform",
      image: elearna,
      description:
        "An online learning platform created with React, featuring modern UI components and an interactive user experience.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      live: "https://elearna-ochre.vercel.app/",
      github: "https://github.com/Ozair-AbdulQayoum/elearna",
    },
    {
      title: "Essential",
      category: "Modern Web Platform",
      image: essential,
      description:
        "A modern React-based website focused on clean design, responsive layouts, and smooth user interaction.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      live: "https://essential-jade.vercel.app/",
      github: "https://github.com/Ozair-AbdulQayoum/Essential",
    },
  ];

  const upcomingProjects = [
    {
      category: "Smart System",
      description:
        "A future software solution focused on automation, smart management, and solving real-world problems.",
      tech: ["MERN", "Dashboard", "Database"],
      status: "Future Project",
    },
    {
      category: "Web Platform",
      description:
        "A modern digital platform idea focused on creating useful online experiences.",
      tech: ["React", "Node.js", "MongoDB"],
      status: "Planned",
    },
    {
      category: "AI Solution",
      description:
        "An intelligent software idea exploring AI integration and modern development technologies.",
      tech: ["AI", "API", "Full Stack"],
      status: "Future Idea",
    },
  ];

  const visibleProjects = showMore ? projects : projects.slice(0, 3);

  return (
    <section
      id="projects"
      className="min-h-screen overflow-hidden bg-[#0F172A] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-400">
            MY PROJECTS
          </span>

          <h2 className="mt-5 text-4xl font-bold text-white md:text-5xl">
            Featured
            <span className="text-cyan-400"> Projects</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            A collection of projects built with modern technologies, clean
            design, and great user experiences.
          </p>
        </motion.div>

        {/* Project Cards */}
        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              className="overflow-hidden rounded-3xl border border-slate-700 bg-[#020617] transition hover:border-cyan-400"
            >
              {/* Project Image */}
              <div className="h-52 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <span className="text-sm text-cyan-400">
                  {project.category}
                </span>

                <h3 className="mt-2 text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live website in a new tab`}
                    className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm text-white transition hover:bg-cyan-400"
                  >
                    Live
                    <FaExternalLinkAlt aria-hidden="true" />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} GitHub repository in a new tab`}
                    className="flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-sm text-white transition hover:border-cyan-400"
                  >
                    GitHub
                    <FaGithub aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Show More Button */}
        <div className="mt-14 flex justify-center">
          <motion.button
            type="button"
            onClick={() => setShowMore((previousValue) => !previousValue)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-expanded={showMore}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-semibold text-white transition hover:bg-cyan-400"
          >
            {showMore ? "Show Less" : "See More Projects"}
          </motion.button>
        </div>

        {/* Upcoming Projects */}
        <div className="mt-28">
          <div className="mb-14 text-center">
            <span className="rounded-full border border-purple-400/20 bg-purple-400/10 px-4 py-2 text-sm text-purple-400">
              UPCOMING PROJECTS
            </span>

            <h2 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              More
              <span className="text-purple-400"> Ideas</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {upcomingProjects.map((project, index) => (
              <motion.article
                key={`${project.category}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="rounded-3xl border border-dashed border-purple-400/40 bg-[#020617] p-6"
              >
                <span className="text-sm text-purple-400">
                  {project.category}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-purple-400/10 px-3 py-1 text-xs text-purple-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 text-sm text-yellow-400">
                  🚀 {project.status}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
