import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiFigma,
} from "react-icons/si";

function AnimatedRole() {
  return (
    <h2
      className="
      mt-4
      text-xl
      md:text-2xl
      font-semibold
      text-cyan-400
      "
    >
      <TypeAnimation
        sequence={[
          "Frontend Developer",
          2000,
          "Backend Learner",
          2000,
          "UI/UX Designer",
          2000,
        ]}
        speed={50}
        repeat={Infinity}
        wrapper="span"
      />
    </h2>
  );
}

export default function Hero() {
  const techs = [
    {
      icon: <SiReact />,
      position: "top-0 left-1/2 -translate-x-1/2",
    },
    {
      icon: <SiJavascript />,
      position: "top-1/4 right-0",
    },
    {
      icon: <SiTailwindcss />,
      position: "bottom-1/4 right-0",
    },
    {
      icon: <SiNodedotjs />,
      position: "bottom-0 left-1/2 -translate-x-1/2",
    },
    {
      icon: <SiMongodb />,
      position: "bottom-1/4 left-0",
    },
    {
      icon: <SiFigma />,
      position: "top-1/4 left-0",
    },
  ];

  return (
    <section
      id="home"
      className="
      min-h-screen
      bg-[#0F172A]
      flex
      items-center
      pt-20
      overflow-hidden
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        grid
        md:grid-cols-2
        gap-10
        items-center
        "
      >
        {/* LEFT CONTENT */}

        <motion.div
          initial={{
            opacity: 0,
            x: -50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          {/* Badge */}

          <div
            className="
            inline-flex
            items-center
            gap-2
            px-4
            py-2
            rounded-full
            bg-cyan-400/10
            border
            border-cyan-400/20
            text-cyan-400
            text-sm
            font-medium
            mb-6
            "
          >
            <span
              className="
              w-2
              h-2
              rounded-full
              bg-cyan-400
              animate-pulse
              "
            />
            Hey, I am 👋
          </div>

          {/* Name */}

          <h1
            className="
            text-4xl
            md:text-6xl
            font-bold
            text-white
            leading-tight
            "
          >
            Ozair <span className="text-cyan-400">Wardak</span>
          </h1>

          {/* Roles */}

          <AnimatedRole />

          {/* Description */}

          <p
            className="
            mt-6
            text-slate-300
            text-lg
            max-w-lg
            leading-relaxed
            "
          >
            I create modern and responsive web applications using React,
            JavaScript, and Tailwind CSS. Currently expanding my skills into
            backend development and MERN stack to build complete full-stack
            solutions.
          </p>

          {/* Buttons */}

          <div className="flex gap-4 mt-8">
            <button
              className="
              px-6
              py-3
              rounded-xl
              bg-cyan-500
              text-white
              font-semibold
              hover:bg-cyan-400
              transition
              "
            >
              View Projects
            </button>

            <button
              className="
              px-6
              py-3
              rounded-xl
              border
              border-slate-600
              text-white
              hover:border-cyan-400
              transition
              "
            >
              Download CV
            </button>
          </div>
        </motion.div>

        {/* RIGHT TECH CIRCLE */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
          }}
          className="
          relative
          flex
          justify-center
          items-center
          "
        >
          <div
            className="
            relative
            w-[320px]
            h-[320px]
            md:w-[400px]
            md:h-[400px]
            "
          >
            {/* Rotating Circle */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
              absolute
              inset-0
              rounded-full
              border
              border-cyan-400/30
              "
            />

            {/* Center */}

            <div
              className="
              absolute
              inset-20
              rounded-full
              bg-[#020617]
              border
              border-cyan-400/30
              flex
              items-center
              justify-center
              "
            >
              <h2
                className="
                text-white
                text-3xl
                font-bold
                text-center
                "
              >
                MERN
                <br />
                Developer
              </h2>
            </div>

            {/* Tech Icons */}

            {techs.map((tech, index) => (
              <motion.div
                key={index}
                className={`absolute ${tech.position}`}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                <div
                  className="
                  w-14
                  h-14
                  rounded-full
                  bg-[#020617]
                  border
                  border-slate-700
                  flex
                  items-center
                  justify-center
                  text-2xl
                  text-cyan-400
                  shadow-lg
                  "
                >
                  {tech.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
