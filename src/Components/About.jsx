import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaCode,
  FaDatabase,
  FaGraduationCap,
  FaPalette,
} from "react-icons/fa";

const focusAreas = [
  {
    icon: FaCode,
    title: "Frontend Development",
    description:
      "Building responsive and accessible interfaces with React, JavaScript, and Tailwind CSS.",
  },
  {
    icon: FaPalette,
    title: "UI Implementation",
    description:
      "Translating layouts and design ideas into clean, consistent, and user-friendly web experiences.",
  },
  {
    icon: FaDatabase,
    title: "Full-Stack Learning",
    description:
      "Expanding my knowledge of Node.js, Express, MongoDB, APIs, and backend application development.",
  },
];

const highlights = [
  {
    value: "6+",
    label: "Completed projects",
  },
  {
    value: "React",
    label: "Primary framework",
  },
  {
    value: "MERN",
    label: "Current learning path",
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#0f172a] py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="
          absolute
          -left-40
          top-1/3
          h-96
          w-96
          rounded-full
          bg-cyan-500/5
          blur-3xl
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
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
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="mx-auto mb-16 max-w-3xl text-center"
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
            About me
          </span>

          <h2
            id="about-heading"
            className="
              mt-5
              text-4xl
              font-bold
              tracking-tight
              text-white
              sm:text-5xl
            "
          >
            Building skills through
            <span className="text-cyan-400"> real projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I enjoy turning ideas into responsive web experiences while
            continuously improving my technical and design skills.
          </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Developer profile */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: -40,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mx-auto w-full max-w-md lg:mx-0"
          >
            <div
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-slate-800
                bg-slate-950
                p-7
                shadow-2xl
                shadow-black/20
                sm:p-8
              "
            >
              <div
                aria-hidden="true"
                className="
                  absolute
                  right-0
                  top-0
                  h-40
                  w-40
                  translate-x-1/3
                  -translate-y-1/3
                  rounded-full
                  bg-cyan-500/10
                  blur-2xl
                "
              />

              <div className="relative">
                <div
                  className="
                    flex
                    h-28
                    w-28
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-cyan-400/30
                    bg-cyan-400/10
                    text-4xl
                    font-bold
                    text-cyan-400
                    shadow-lg
                    shadow-cyan-500/10
                  "
                >
                  OW
                </div>

                <div
                  className="
                    mt-7
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-emerald-400/20
                    bg-emerald-400/10
                    px-3
                    py-1.5
                    text-sm
                    font-medium
                    text-emerald-300
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      h-2
                      w-2
                      rounded-full
                      bg-emerald-400
                      motion-safe:animate-pulse
                    "
                  />
                  Open to opportunities
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  Ozair Wardak
                </h3>

                <p className="mt-2 text-lg font-medium text-cyan-400">
                  Frontend Developer
                </p>

                <div className="mt-6 flex items-start gap-3 text-slate-400">
                  <FaGraduationCap
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-cyan-400"
                  />

                  <p className="leading-7">
                    Computer Science student learning modern frontend and
                    full-stack web development.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {highlights.map((item) => (
                    <div
                      key={item.label}
                      className="
                        rounded-2xl
                        border
                        border-slate-800
                        bg-slate-900/70
                        px-3
                        py-4
                        text-center
                      "
                    >
                      <strong className="block text-lg text-cyan-400 sm:text-xl">
                        {item.value}
                      </strong>

                      <span className="mt-1 block text-xs leading-5 text-slate-400">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* About content */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: 40,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >
            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.2em]
                text-cyan-400
              "
            >
              My journey
            </p>

            <h3
              className="
                mt-3
                text-3xl
                font-bold
                leading-tight
                text-white
                sm:text-4xl
              "
            >
              I create thoughtful interfaces and learn by building.
            </h3>

            <div className="mt-6 space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
              <p>
                I am a Computer Science student and frontend developer focused
                on creating responsive, accessible, and user-friendly web
                applications. I primarily work with React, JavaScript, and
                Tailwind CSS.
              </p>

              <p>
                My projects have helped me strengthen my understanding of
                reusable components, responsive layouts, API integration,
                animations, Git workflows, and application deployment.
              </p>

              <p>
                I am currently expanding into backend development with Node.js,
                Express, and MongoDB so I can build more complete full-stack
                applications.
              </p>
            </div>

            {/* Focus cards */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {focusAreas.map(({ icon: Icon, title, description }, index) => (
                <motion.article
                  key={title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 25,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className={`
                      rounded-2xl
                      border
                      border-slate-800
                      bg-slate-950
                      p-5
                      transition
                      duration-300
                      hover:border-cyan-400/60
                      ${index === focusAreas.length - 1 ? "sm:col-span-2" : ""}
                    `}
                >
                  <div
                    className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        bg-cyan-400/10
                        text-xl
                        text-cyan-400
                      "
                  >
                    <Icon aria-hidden="true" />
                  </div>

                  <h4 className="mt-4 text-lg font-semibold text-white">
                    {title}
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {description}
                  </p>
                </motion.article>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToProjects}
              className="
                mt-9
                inline-flex
                items-center
                gap-2
                rounded-xl
                border
                border-slate-700
                px-5
                py-3
                font-semibold
                text-white
                transition
                duration-300
                hover:border-cyan-400
                hover:text-cyan-300
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-cyan-400
                focus-visible:ring-offset-2
                focus-visible:ring-offset-slate-900
              "
            >
              Explore my projects
              <FaArrowRight aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
