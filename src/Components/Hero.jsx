import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiArrowRight, FiDownload } from "react-icons/fi";

import { roles, techs, heroData } from "./HeroData";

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
        px-5
        pb-16
        pt-28
        sm:px-6
        sm:pb-20
        lg:px-8
      "
    >
      {/* ================= BACKGROUND GLOW ================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-72
          w-72
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-3xl
          sm:h-96
          sm:w-96
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          h-64
          w-64
          rounded-full
          bg-cyan-500/5
          blur-3xl
        "
      />

      {/* ================= MAIN CONTAINER ================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          w-full
          max-w-7xl
          items-center
          gap-14
          lg:grid-cols-2
          lg:gap-12
        "
      >
        {/* =====================================================
            LEFT CONTENT
        ====================================================== */}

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
          {/* Availability Badge */}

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

            {heroData.badge}
          </div>

          {/* Greeting */}

          <p
            className="
              mb-3
              text-sm
              font-medium
              uppercase
              tracking-[0.2em]
              text-slate-400
              sm:text-base
            "
          >
            {heroData.greeting}
          </p>

          {/* Name */}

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
            {heroData.firstName}{" "}
            <span className="text-cyan-400">{heroData.lastName}</span>
          </h1>

          {/* Animated Role */}

          <AnimatedRole shouldReduceMotion={shouldReduceMotion} />

          {/* Description */}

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
            {heroData.description}
          </p>

          {/* Buttons */}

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
              <FiArrowRight aria-hidden="true" className="text-lg" />
            </button>

            <a
              href={heroData.cv}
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
              <FiDownload aria-hidden="true" className="text-lg" />
              Download CV
            </a>
          </div>
        </motion.div>

        {/* =====================================================
            RIGHT VISUAL
        ====================================================== */}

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
          {/* Orbit Container */}

          <div
            className="
              relative
              h-[280px]
              w-[280px]
              sm:h-[350px]
              sm:w-[350px]
              md:h-[400px]
              md:w-[400px]
              lg:h-[430px]
              lg:w-[430px]
            "
          >
            {/* Outer Glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-10
                rounded-full
                bg-cyan-400/10
                blur-3xl
              "
            />

            {/* =================================================
                ROTATING OUTER RING
            ================================================== */}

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
                pointer-events-none
                absolute
                inset-0
                rounded-full
                border
                border-dashed
                border-cyan-400/30
              "
            />

            {/* =================================================
                TECHNOLOGY WHEEL
            ================================================== */}

            <motion.div
              className="
                absolute
                inset-0
              "
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      rotate: 360,
                    }
              }
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {techs.map(({ name, icon: Icon, position }) => (
                <div
                  key={name}
                  className={`
                      absolute
                      z-20
                      ${position}
                    `}
                >
                  {/* Counter Rotation */}

                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? {}
                        : {
                            rotate: -360,
                          }
                    }
                    transition={{
                      duration: 18,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    title={name}
                    aria-label={name}
                  >
                    <div
                      className="
                          group
                          flex
                          h-11
                          w-11
                          cursor-default
                          items-center
                          justify-center
                          rounded-full
                          border
                          border-slate-700
                          bg-slate-950
                          text-xl
                          text-cyan-400
                          shadow-xl
                          shadow-black/30
                          transition-all
                          duration-300
                          hover:scale-125
                          hover:border-cyan-400
                          hover:bg-slate-900
                          hover:text-cyan-300
                          sm:h-14
                          sm:w-14
                          sm:text-2xl
                        "
                    >
                      <Icon
                        aria-hidden="true"
                        className="
                            transition-transform
                            duration-300
                            group-hover:scale-110
                          "
                      />
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>

            {/* =================================================
                INNER ORBIT
            ================================================== */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-10
                rounded-full
                border
                border-slate-700/70
              "
            />

            {/* =================================================
                PROFILE IMAGE
            ================================================== */}

            <div
              className="
                absolute
                inset-[20%]
                z-10
                overflow-hidden
                rounded-full
                border-2
                border-cyan-400/40
                bg-slate-950
                shadow-2xl
                shadow-cyan-500/20
              "
            >
              <img
                src={heroData.profileImage}
                alt="Ozair Wardak"
                loading="eager"
                draggable="false"
                className="
                  h-full
                  w-full
                  select-none
                  object-cover
                  object-center
                "
              />

              {/* Image Overlay */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-full
                  bg-cyan-400/5
                "
              />
            </div>

            {/* Center Glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                z-0
                h-40
                w-40
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-cyan-400/10
                blur-3xl
              "
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
