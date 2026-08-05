import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiFigma,
} from "react-icons/si";
import { FiArrowRight, FiDownload } from "react-icons/fi";

const roles = [
  "Frontend Developer",
  2000,
  "UI/UX Designer",
  2000,
  "Backend Learner",
  2000,
];

const techs = [
  {
    name: "React",
    icon: SiReact,
    position: "top-0 left-1/2 -translate-x-1/2",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    position: "top-[22%] right-0",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    position: "bottom-[22%] right-0",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    position: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    position: "bottom-[22%] left-0",
  },
  {
    name: "Figma",
    icon: SiFigma,
    position: "top-[22%] left-0",
  },
];

function AnimatedRole({ shouldReduceMotion }) {
  return (
    <p
      className="
        mt-4
        min-h-8
        text-xl
        font-semibold
        text-cyan-400
        sm:text-2xl
      "
    >
      {shouldReduceMotion ? (
        <span>Frontend Developer</span>
      ) : (
        <TypeAnimation
          sequence={roles}
          speed={50}
          deletionSpeed={55}
          repeat={Infinity}
          wrapper="span"
          cursor
        />
      )}
    </p>
  );
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="
        relative
        flex
        min-h-screen
        scroll-mt-20
        items-center
        overflow-hidden
        bg-[#0f172a]
        px-6
        pb-16
        pt-28
        sm:pb-20
        lg:px-8
      "
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="
          absolute
          left-1/2
          top-0
          h-96
          w-96
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          w-full
          max-w-7xl
          items-center
          gap-16
          lg:grid-cols-2
          lg:gap-12
        "
      >
        {/* Left content */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  x: -40,
                }
          }
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="text-center lg:text-left"
        >
          <div
            className="
              mb-6
              inline-flex
              items-center
              gap-2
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
            <span
              aria-hidden="true"
              className="
                h-2
                w-2
                rounded-full
                bg-cyan-400
                motion-safe:animate-pulse
              "
            />
            Available for opportunities
          </div>

          <p
            className="
              mb-3
              text-base
              font-medium
              uppercase
              tracking-[0.2em]
              text-slate-400
            "
          >
            Hello, I’m
          </p>

          <h1
            id="hero-heading"
            className="
              text-4xl
              font-bold
              leading-tight
              tracking-tight
              text-white
              sm:text-5xl
              md:text-6xl
              xl:text-7xl
            "
          >
            Ozair <span className="text-cyan-400">Wardak</span>
          </h1>

          <AnimatedRole shouldReduceMotion={shouldReduceMotion} />

          <p
            className="
              mx-auto
              mt-6
              max-w-xl
              text-base
              leading-8
              text-slate-300
              sm:text-lg
              lg:mx-0
            "
          >
            I build responsive, accessible, and user-friendly web applications
            using React, JavaScript, and Tailwind CSS. I am also expanding my
            backend knowledge to create complete MERN-stack applications.
          </p>

          <div
            className="
              mt-8
              flex
              flex-col
              items-center
              justify-center
              gap-4
              sm:flex-row
              lg:justify-start
            "
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="
                inline-flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-cyan-500
                px-6
                py-3
                font-semibold
                text-slate-950
                shadow-lg
                shadow-cyan-500/20
                transition
                duration-300
                hover:-translate-y-0.5
                hover:bg-cyan-400
                focus:outline-none
                focus:ring-2
                focus:ring-cyan-400
                focus:ring-offset-2
                focus:ring-offset-slate-900
                sm:w-auto
              "
            >
              View Projects
              <FiArrowRight aria-hidden="true" />
            </button>

            <a
              href="/Ozair-Wardak-CV.pdf"
              download
              className="
                inline-flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-slate-600
                px-6
                py-3
                font-semibold
                text-white
                transition
                duration-300
                hover:-translate-y-0.5
                hover:border-cyan-400
                hover:text-cyan-300
                focus:outline-none
                focus:ring-2
                focus:ring-cyan-400
                focus:ring-offset-2
                focus:ring-offset-slate-900
                sm:w-auto
              "
            >
              <FiDownload aria-hidden="true" />
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.9,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="flex items-center justify-center"
        >
          <div
            className="
              relative
              h-[290px]
              w-[290px]
              sm:h-[350px]
              sm:w-[350px]
              md:h-[400px]
              md:w-[400px]
            "
          >
            {/* Outer glow */}
            <div
              aria-hidden="true"
              className="
                absolute
                inset-8
                rounded-full
                bg-cyan-400/10
                blur-3xl
              "
            />

            {/* Outer orbit */}
            <motion.div
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      rotate: 360,
                    }
              }
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                inset-0
                rounded-full
                border
                border-dashed
                border-cyan-400/30
              "
            />

            {/* Inner orbit */}
            <div
              aria-hidden="true"
              className="
                absolute
                inset-10
                rounded-full
                border
                border-slate-700/70
              "
            />

            {/* Center content */}
            <div
              className="
                absolute
                inset-[27%]
                flex
                flex-col
                items-center
                justify-center
                rounded-full
                border
                border-cyan-400/30
                bg-slate-950/90
                text-center
                shadow-2xl
                shadow-cyan-500/10
                backdrop-blur
              "
            >
              <span
                className="
                  text-xs
                  font-medium
                  uppercase
                  tracking-[0.2em]
                  text-slate-400
                  sm:text-sm
                "
              >
                Building with
              </span>

              <strong
                className="
                  mt-2
                  text-xl
                  font-bold
                  text-white
                  sm:text-2xl
                  md:text-3xl
                "
              >
                MERN Stack
              </strong>
            </div>

            {/* Technology icons */}
            {techs.map(({ name, icon: Icon, position }, index) => (
              <motion.div
                key={name}
                title={name}
                aria-label={name}
                className={`absolute ${position}`}
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: [0, -8, 0],
                      }
                }
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: index * 0.15,
                  ease: "easeInOut",
                }}
              >
                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-slate-700
                    bg-slate-950
                    text-xl
                    text-cyan-400
                    shadow-xl
                    transition
                    duration-300
                    hover:scale-110
                    hover:border-cyan-400
                    sm:h-14
                    sm:w-14
                    sm:text-2xl
                  "
                >
                  <Icon aria-hidden="true" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
