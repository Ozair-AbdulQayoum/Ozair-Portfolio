import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaCode, FaPalette, FaDatabase } from "react-icons/fa";

function Counter({ number, title }) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;

      const timer = setInterval(() => {
        start++;

        setCount(start);

        if (start === number) {
          clearInterval(timer);
        }
      }, 150);

      return () => clearInterval(timer);
    }
  }, [isInView, number]);

  return (
    <div
      ref={ref}
      className="
      bg-[#020617]
      border
      border-slate-700
      rounded-xl
      p-4
      text-center
      "
    >
      <h4
        className="
        text-2xl
        font-bold
        text-cyan-400
        "
      >
        {count}+
      </h4>

      <p
        className="
        text-xs
        text-slate-400
        mt-1
        "
      >
        {title}
      </p>
    </div>
  );
}

export default function About() {
  const focus = [
    {
      icon: <FaCode />,
      title: "Frontend Development",
      text: "Building responsive and interactive user interfaces with modern technologies.",
    },
    {
      icon: <FaDatabase />,
      title: "Full Stack Learning",
      text: "Developing backend knowledge to create complete web applications.",
    },
    {
      icon: <FaPalette />,
      title: "UI/UX Design",
      text: "Designing clean, user-friendly experiences with modern layouts.",
    },
  ];

  const stats = [
    {
      number: 6,
      title: "Projects Built",
    },
    {
      number: 9,
      title: "Technologies Used",
    },
    {
      number: 6,
      title: "Months Experience",
    },
  ];

  return (
    <section
      id="about"
      className="
      min-h-screen
      bg-[#0F172A]
      py-24
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        "
      >
        {/* HEADER */}

        <motion.div
          initial={{
            opacity: 0,
            y: -30,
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
          className="
          text-center
          mb-16
          "
        >
          <span
            className="
            px-4
            py-2
            rounded-full
            bg-cyan-400/10
            border
            border-cyan-400/20
            text-cyan-400
            text-sm
            font-medium
            "
          >
            ABOUT ME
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
            Know More About <span className="text-cyan-400">Me</span>
          </h2>

          <p
            className="
            mt-4
            text-slate-300
            text-lg
            max-w-2xl
            mx-auto
            "
          >
            Passionate developer focused on creating modern, scalable and
            user-friendly digital experiences.
          </p>
        </motion.div>

        <div
          className="
          grid
          md:grid-cols-2
          gap-12
          items-center
          "
        >
          {/* PROFILE */}

          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
            className="
            flex
            justify-center
            "
          >
            <div
              className="
              bg-[#020617]
              border
              border-slate-700
              rounded-3xl
              p-8
              text-center
              w-full
              max-w-sm
              "
            >
              <div
                className="
                w-40
                h-40
                mx-auto
                rounded-full
                bg-slate-800
                border
                border-cyan-400/30
                flex
                items-center
                justify-center
                text-5xl
                font-bold
                text-cyan-400
                "
              >
                OW
              </div>

              <div
                className="
                mt-6
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-green-400/10
                border
                border-green-400/20
                text-green-400
                text-sm
                "
              >
                <span
                  className="
                  w-2
                  h-2
                  bg-green-400
                  rounded-full
                  animate-pulse
                  "
                />
                Available For Projects
              </div>

              <h3
                className="
                mt-6
                text-2xl
                font-bold
                text-white
                "
              >
                MERN Developer
              </h3>

              <p
                className="
                mt-2
                text-slate-400
                "
              >
                Frontend Developer
                <br />
                Backend Learner
              </p>
            </div>
          </motion.div>

          {/* CONTENT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
          >
            <h3
              className="
              text-3xl
              font-bold
              text-white
              "
            >
              Hello, I'm <span className="text-cyan-400">Ozair Wardak</span>
              👋
            </h3>

            <p
              className="
              mt-5
              text-slate-300
              text-lg
              leading-relaxed
              "
            >
              I am a Computer Science student and Full Stack Developer
              passionate about building modern web applications with clean
              design and excellent user experience.
              <br />
              <br />
              Currently, I am improving my MERN Stack skills and creating
              scalable software solutions.
            </p>

            {/* WHAT I DO */}

            <div
              className="
              grid
              sm:grid-cols-3
              gap-4
              mt-8
              "
            >
              {focus.map((item, index) => (
                <div
                  key={index}
                  className="
                  bg-[#020617]
                  border
                  border-slate-700
                  rounded-xl
                  p-4
                  hover:border-cyan-400
                  transition
                  "
                >
                  <div
                    className="
                  text-cyan-400
                  text-2xl
                  mb-3
                  "
                  >
                    {item.icon}
                  </div>

                  <h4
                    className="
                  text-white
                  font-semibold
                  "
                  >
                    {item.title}
                  </h4>

                  <p
                    className="
                  text-sm
                  text-slate-400
                  mt-2
                  "
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* ANIMATED STATS */}

            <div
              className="
              grid
              grid-cols-3
              gap-4
              mt-10
              "
            >
              {stats.map((stat, index) => (
                <Counter key={index} number={stat.number} title={stat.title} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
