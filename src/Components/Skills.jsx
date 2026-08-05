import React from "react";
import { motion } from "framer-motion";

import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";

export default function Skills() {
  const icons = [
    {
      name: "React",
      icon: <SiReact />,
    },
    {
      name: "JavaScript",
      icon: <SiJavascript />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />,
    },
    {
      name: "Node.js",
      icon: <SiNodedotjs />,
    },
    {
      name: "MongoDB",
      icon: <SiMongodb />,
    },
    {
      name: "Git",
      icon: <SiGit />,
    },
    {
      name: "GitHub",
      icon: <SiGithub />,
    },
    {
      name: "Figma",
      icon: <SiFigma />,
    },
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="
        scroll-mt-20
        overflow-hidden
        bg-[#0f172a]
        py-24
      "
    >
      <div className="mx-auto max-w-7xl px-6">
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
          className="mb-14 text-center"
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
              text-cyan-400
            "
          >
            MY SKILLS
          </span>

          <h2
            id="skills-heading"
            className="
              mt-5
              text-4xl
              font-bold
              text-white
              md:text-5xl
            "
          >
            Technologies I<span className="text-cyan-400"> Work With</span>
          </h2>

          <p
            className="
              mx-auto
              mt-4
              max-w-2xl
              text-base
              leading-8
              text-slate-300
              sm:text-lg
            "
          >
            A collection of technologies and tools I use for development,
            design, version control, and building modern web applications.
          </p>
        </motion.div>

        {/* Moving skill icons */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-slate-800
            bg-slate-950
            py-10
          "
        >
          {/* Left fade */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-y-0
              left-0
              z-10
              w-20
              bg-gradient-to-r
              from-slate-950
              to-transparent
            "
          />

          {/* Right fade */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-y-0
              right-0
              z-10
              w-20
              bg-gradient-to-l
              from-slate-950
              to-transparent
            "
          />

          <motion.div
            className="
              flex
              w-max
              items-center
              gap-10
              px-6
              sm:gap-14
            "
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...icons, ...icons].map((skill, index) => (
              <motion.div
                key={`${skill.name}-${index}`}
                whileHover={{
                  scale: 1.15,
                  y: -5,
                }}
                className="
                  group
                  flex
                  min-w-28
                  flex-col
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  border
                  border-slate-800
                  bg-slate-900/60
                  px-5
                  py-6
                  transition
                  duration-300
                  hover:border-cyan-400/60
                  hover:bg-slate-900
                "
              >
                <div
                  className="
                    text-5xl
                    text-cyan-400
                    transition
                    duration-300
                    group-hover:text-white
                    sm:text-6xl
                  "
                >
                  {skill.icon}
                </div>

                <span
                  className="
                    whitespace-nowrap
                    text-sm
                    font-medium
                    text-slate-300
                    transition
                    group-hover:text-cyan-400
                  "
                >
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
