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
    <SiReact />,
    <SiJavascript />,
    <SiTailwindcss />,
    <SiNodedotjs />,
    <SiMongodb />,
    <SiGit />,
    <SiGithub />,
    <SiFigma />,
  ];

  return (
    <section
      id="skills"
      className="
      bg-[#0F172A]
      py-24
      overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: -50,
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
          className="text-center mb-14"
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
            MY SKILLS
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
            Technologies I <span className="text-cyan-400">Work With</span>
          </h2>
        </motion.div>

        {/* Marquee */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          viewport={{
            once: true,
          }}
          className="
          relative
          overflow-hidden
          "
        >
          <motion.div
            className="
            flex
            gap-14
            items-center
            w-max
            "
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            whileHover={{
              x: "-45%",
            }}
          >
            {[...icons, ...icons].map((icon, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  scale: 0.5,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{
                  once: true,
                }}
                whileHover={{
                  scale: 1.35,
                  rotate: 10,
                }}
                className="
                text-6xl
                text-cyan-400
                hover:text-white
                transition
                cursor-pointer
                "
              >
                {icon}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
