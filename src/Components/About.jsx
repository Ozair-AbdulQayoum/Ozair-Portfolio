import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { aboutData, statistics } from "./AboutData";

/* =========================================================
   Animated Counter
========================================================= */

function AnimatedCounter({
  value,
  suffix = "",
  startAnimation,
  shouldReduceMotion,
}) {
  const [count, setCount] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (!startAnimation) return;

    if (shouldReduceMotion) {
      setCount(value);
      return;
    }

    let startTime = null;
    let animationFrame;

    const duration = 1800;

    const animate = (currentTime) => {
      if (!startTime) {
        startTime = currentTime;
      }

      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Smooth ease-out
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [startAnimation, value, shouldReduceMotion]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

/* =========================================================
   About Section
========================================================= */

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  /* Reference only for Experience & Learning */
  const experienceRef = useRef(null);

  const [counterStarted, setCounterStarted] = useState(false);

  /* =======================================================
     Start Counter When Experience Section Reaches Viewport
  ======================================================= */

  useEffect(() => {
    if (!experienceRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCounterStarted(true);

          // Run only once
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(experienceRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="
        relative
        overflow-hidden
        bg-[#0f172a]
        py-24
        sm:py-28
      "
    >
      {/* ===================================================
          Background Glow
      =================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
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

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          h-80
          w-80
          rounded-full
          bg-cyan-500/5
          blur-3xl
        "
      />

      {/* ===================================================
          Main Container
      =================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-6xl
          px-6
          lg:px-8
        "
      >
        {/* =================================================
            Section Header
        ================================================= */}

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
          className="mx-auto max-w-3xl text-center"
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
            {aboutData.badge}
          </span>

          <h2
            id="about-heading"
            className="
              mt-5
              text-4xl
              font-bold
              leading-tight
              tracking-tight
              text-white
              sm:text-5xl
            "
          >
            {aboutData.heading}{" "}
            <span className="text-cyan-400">{aboutData.headingHighlight}</span>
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
            {aboutData.intro}
          </p>
        </motion.div>

        {/* =================================================
            My Journey
        ================================================= */}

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
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="mx-auto mt-14 max-w-4xl"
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
            {aboutData.journeyLabel}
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
            {aboutData.journeyTitle}
          </h3>

          {/* Paragraphs */}

          <div
            className="
              mt-7
              space-y-6
              text-base
              leading-8
              text-slate-300
              sm:text-lg
            "
          >
            {aboutData.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 15,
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
                  delay: index * 0.06,
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* =================================================
            Experience & Learning
        ================================================= */}

        <motion.div
          ref={experienceRef}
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
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="mx-auto mt-16 max-w-4xl"
        >
          {/* Heading */}

          <div className="text-center">
            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.2em]
                text-cyan-400
              "
            >
              Experience & Learning
            </p>

            <h3
              className="
                mt-3
                text-3xl
                font-bold
                text-white
                sm:text-4xl
              "
            >
              What I have been working on
            </h3>
          </div>

          {/* =================================================
              Counter Cards
          ================================================= */}

          <div
            className="
              mt-10
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-3
            "
          >
            {statistics.map(({ value, suffix, label, description }, index) => (
              <motion.div
                key={label}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 35,
                        scale: 0.9,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.4,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                className="
                    group
                    rounded-2xl
                    border
                    border-slate-800
                    bg-slate-950
                    px-6
                    py-8
                    text-center
                    shadow-xl
                    shadow-black/10
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:border-cyan-400/40
                    hover:bg-slate-900
                  "
              >
                {/* Animated Number */}

                <div
                  className="
                      text-5xl
                      font-black
                      tracking-tight
                      text-cyan-400
                    "
                >
                  <AnimatedCounter
                    value={value}
                    suffix={suffix}
                    startAnimation={counterStarted}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>

                {/* Label */}

                <h4
                  className="
                      mt-4
                      text-lg
                      font-semibold
                      text-white
                    "
                >
                  {label}
                </h4>

                {/* Description */}

                <p
                  className="
                      mx-auto
                      mt-2
                      max-w-xs
                      text-sm
                      leading-6
                      text-slate-500
                    "
                >
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
