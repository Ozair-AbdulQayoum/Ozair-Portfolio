import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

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
        "An online learning platform created with React, featuring modern UI components and interactive user experience.",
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
      className="min-h-screen bg-[#0F172A] py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: -40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{
            once: true,
          }}
          className="text-center mb-16"
        >
          <span
            className="
            px-4 py-2
            rounded-full
            bg-cyan-400/10
            border border-cyan-400/20
            text-cyan-400
            text-sm
            "
          >
            MY PROJECTS
          </span>

          <h2
            className="
            mt-5
            text-4xl
            md:text-5xl
            font-bold
            text-white
            "
          >
            Featured
            <span className="text-cyan-400"> Projects</span>
          </h2>

          <p
            className="
            mt-4
            text-slate-300
            max-w-2xl
            mx-auto
            "
          >
            A collection of projects built with modern technologies, clean
            design, and great user experiences.
          </p>
        </motion.div>

        {/* Project Cards */}

        <motion.div
          layout
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
          "
        >
          {visibleProjects.map((project, index) => (
            <motion.div
              key={index}
              layout
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                y: -12,
              }}
              className="
            bg-[#020617]
            border
            border-slate-700
            rounded-3xl
            overflow-hidden
            hover:border-cyan-400
            transition
            "
            >
              {/* Image */}

              <div className="h-52 overflow-hidden">
                {project.image ? (
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    whileHover={{
                      scale: 1.1,
                    }}
                    transition={{
                      duration: 0.5,
                    }}
                    className="
              w-full
              h-full
              object-cover
              "
                  />
                ) : (
                  <div
                    className="
              h-full
              flex
              items-center
              justify-center
              bg-gradient-to-br
              from-cyan-400/20
              to-[#020617]
              "
                  >
                    <h3 className="text-white text-xl font-bold">
                      {project.title}
                    </h3>
                  </div>
                )}
              </div>

              {/* Content */}

              <div className="p-6">
                <span className="text-cyan-400 text-sm">
                  {project.category}
                </span>

                <h3
                  className="
            mt-2
            text-2xl
            font-bold
            text-white
            "
                >
                  {project.title}
                </h3>

                <p
                  className="
            mt-3
            text-slate-400
            text-sm
            leading-relaxed
            "
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="
              px-3
              py-1
              rounded-full
              bg-cyan-400/10
              border border-cyan-400/20
              text-cyan-400
              text-xs
              "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-6">
                  <a
                    href={project.live}
                    className="
            flex
            items-center
            gap-2
            px-4
            py-2
            rounded-lg
            bg-cyan-500
            text-white
            text-sm
            hover:bg-cyan-400
            transition
            "
                  >
                    Live
                    <FaExternalLinkAlt />
                  </a>

                  <a
                    href={project.github}
                    className="
            flex
            items-center
            gap-2
            px-4
            py-2
            rounded-lg
            border
            border-slate-600
            text-white
            text-sm
            hover:border-cyan-400
            transition
            "
                  >
                    GitHub
                    <FaGithub />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* See More */}

        <div className="flex justify-center mt-14">
          <motion.button
            onClick={() => {
              setShowMore(!showMore);
            }}
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="
          px-8
          py-3
          rounded-xl
          bg-cyan-500
          text-white
          font-semibold
          hover:bg-cyan-400
          transition
          "
          >
            {showMore ? "Show Less" : "See More Projects"}
          </motion.button>
        </div>

        {/* Upcoming Projects */}

        <div className="mt-28">
          <div className="text-center mb-14">
            <span
              className="
          px-4 py-2
          rounded-full
          bg-purple-400/10
          border border-purple-400/20
          text-purple-400
          text-sm
          "
            >
              UPCOMING PROJECTS
            </span>

            <h2
              className="
          mt-5
          text-4xl
          md:text-5xl
          font-bold
          text-white
          "
            >
              More
              <span className="text-purple-400"> Ideas</span>
            </h2>
          </div>

          <div
            className="
          grid
          md:grid-cols-3
          gap-8
          "
          >
            {upcomingProjects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                }}
                className="
          bg-[#020617]
          border
          border-dashed
          border-purple-400/40
          rounded-3xl
          p-6
          "
              >
                <span className="text-purple-400 text-sm">
                  {project.category}
                </span>

                <p className="mt-4 text-slate-400 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="
              px-3 py-1
              rounded-full
              bg-purple-400/10
              text-purple-400
              text-xs
              "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div
                  className="
          mt-6
          text-yellow-400
          text-sm
          "
                >
                  🚀 {project.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
