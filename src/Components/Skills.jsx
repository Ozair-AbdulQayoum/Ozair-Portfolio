import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { skillCategories } from "./SkillsData";

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="
        scroll-mt-20
        overflow-hidden
        bg-[#0f172a]
        py-24
        sm:py-28
      "
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* ================= HEADER ================= */}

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
            duration: 0.7,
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
              tracking-tight
              text-white
              sm:text-5xl
            "
          >
            Technologies I <span className="text-cyan-400">Work With</span>
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-base
              leading-8
              text-slate-300
              sm:text-lg
            "
          >
            A collection of technologies, programming concepts, and tools I use
            to build modern web applications and digital experiences.
          </p>
        </motion.div>

        {/* ================= THREE COLUMNS ================= */}

        <div
          className="
            grid
            grid-cols-1
            gap-6
            lg:grid-cols-3
          "
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.article
              key={category.id}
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
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : categoryIndex * 0.15,
              }}
              className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-800
                bg-slate-950
                p-6
                shadow-xl
                shadow-black/10
                transition
                duration-300
                hover:-translate-y-1
                hover:border-cyan-400/40
                sm:p-7
              "
            >
              {/* ================= CATEGORY HEADER ================= */}

              <div
                className="
                  mb-6
                  border-b
                  border-slate-800
                  pb-5
                "
              >
                <div className="flex items-center gap-4">
                  <span
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-cyan-400/10
                      text-sm
                      font-bold
                      text-cyan-400
                    "
                  >
                    {category.number}
                  </span>

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    {category.title}
                  </h3>
                </div>

                <p
                  className="
                    mt-4
                    text-sm
                    leading-6
                    text-slate-400
                  "
                >
                  {category.description}
                </p>
              </div>

              {/* ================= MARQUEE ================= */}

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-2xl
                  border
                  border-slate-800
                  bg-slate-900/40
                  py-3
                "
              >
                {/* Left Fade */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-y-0
                    left-0
                    z-10
                    w-10
                    bg-gradient-to-r
                    from-slate-900
                    to-transparent
                  "
                />

                {/* Right Fade */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-y-0
                    right-0
                    z-10
                    w-10
                    bg-gradient-to-l
                    from-slate-900
                    to-transparent
                  "
                />

                <motion.div
                  className="flex w-max gap-3"
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          x: ["0%", "-50%"],
                        }
                  }
                  transition={{
                    duration: category.skills.length > 6 ? 18 : 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {/* Duplicate list for seamless marquee */}

                  {[...category.skills, ...category.skills].map(
                    (skill, index) => {
                      const Icon = skill.icon;

                      return (
                        <motion.div
                          key={`${skill.name}-${index}`}
                          whileHover={
                            shouldReduceMotion
                              ? {}
                              : {
                                  scale: 1.08,
                                  y: -4,
                                }
                          }
                          className="
                          group
                          flex
                          h-24
                          w-24
                          shrink-0
                          flex-col
                          items-center
                          justify-center
                          rounded-2xl
                          border
                          border-slate-800
                          bg-slate-950
                          transition-all
                          duration-300
                          hover:border-cyan-400/40
                        "
                        >
                          {/* ICON */}

                          <div
                            className={`
                            text-3xl
                            transition-all
                            duration-300
                            group-hover:scale-110
                            ${skill.color}
                            ${skill.hoverColor}
                          `}
                          >
                            <Icon aria-hidden="true" />
                          </div>

                          {/* NAME */}

                          <span
                            className="
                            mt-2
                            whitespace-nowrap
                            text-[11px]
                            font-medium
                            text-slate-400
                            transition-colors
                            duration-300
                            group-hover:text-white
                          "
                          >
                            {skill.name}
                          </span>
                        </motion.div>
                      );
                    },
                  )}
                </motion.div>
              </div>

              {/* ================= SKILL COUNT ================= */}

              <div
                className="
                  mt-5
                  flex
                  items-center
                  justify-between
                  text-xs
                  text-slate-500
                "
              >
                <span>
                  {category.skills.length}{" "}
                  {category.skills.length === 1 ? "skill" : "skills"}
                </span>

                <span className="text-cyan-400">Learning & Building</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
