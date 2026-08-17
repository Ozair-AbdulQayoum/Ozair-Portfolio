import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaBars, FaDownload, FaTimes } from "react-icons/fa";

import { navLinks, navbarData } from "./NavbarData";

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  /* =====================================================
     SCROLL STATE
  ===================================================== */

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =====================================================
     ACTIVE NAVIGATION
  ===================================================== */

  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 140;

      let currentSection = "home";

      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  /* =====================================================
     ESCAPE KEY
  ===================================================== */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* =====================================================
     PREVENT BODY SCROLL WHEN MOBILE MENU IS OPEN
  ===================================================== */

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* =====================================================
     SCROLL TO SECTION
  ===================================================== */

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();

    const section = document.getElementById(sectionId);

    if (!section) return;

    setActiveSection(sectionId);
    setIsOpen(false);

    section.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  /* =====================================================
     DESKTOP LINK STYLE
  ===================================================== */

  const getDesktopLinkClasses = (sectionId) => {
    const isActive = activeSection === sectionId;

    return `
      relative
      py-2
      text-sm
      font-medium
      transition-colors
      duration-300

      ${isActive ? "text-cyan-400" : "text-slate-300 hover:text-white"}

      after:absolute
      after:bottom-0
      after:left-0
      after:h-0.5
      after:bg-cyan-400
      after:transition-all
      after:duration-300

      ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}
    `;
  };

  return (
    <header
      className={`
        fixed
        left-0
        top-0
        z-50
        w-full
        border-b
        transition-all
        duration-300

        ${
          isScrolled || isOpen
            ? `
              border-slate-800
              bg-slate-950/95
              shadow-lg
              shadow-black/10
              backdrop-blur-xl
            `
            : `
              border-transparent
              bg-slate-950/70
              backdrop-blur-md
            `
        }
      `}
    >
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav
        aria-label="Primary navigation"
        className="
          relative
          mx-auto
          flex
          h-20
          max-w-7xl
          items-center
          justify-between
          px-6
          lg:px-8
        "
      >
        {/* =================================================
            LOGO
        ================================================= */}

        <motion.a
          href="#home"
          onClick={(event) => scrollToSection(event, "home")}
          aria-label={`${navbarData.logoName} — return to homepage`}
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  x: -20,
                }
          }
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          whileHover={
            shouldReduceMotion
              ? {}
              : {
                  scale: 1.04,
                }
          }
          whileTap={
            shouldReduceMotion
              ? {}
              : {
                  scale: 0.97,
                }
          }
          className="
            group
            z-10
            inline-flex
            min-w-[190px]
            items-center
            rounded-lg
            text-xl
            font-bold
            tracking-tight
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-cyan-400
            focus-visible:ring-offset-4
            focus-visible:ring-offset-slate-950
          "
        >
          <span
            aria-hidden="true"
            className="
              text-cyan-400
              transition-transform
              duration-300
              group-hover:-translate-x-1
            "
          >
            &lt;
          </span>

          {shouldReduceMotion ? (
            <span className="mx-1 whitespace-nowrap text-white">
              Ozair <span className="text-cyan-400">Wardak</span>
            </span>
          ) : (
            <TypeAnimation
              sequence={[navbarData.logoName, 3000, "", 700]}
              wrapper="span"
              speed={45}
              deletionSpeed={55}
              repeat={Infinity}
              cursor
              className="
                mx-1
                whitespace-nowrap
                text-white
              "
            />
          )}

          <span
            aria-hidden="true"
            className="
              text-cyan-400
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          >
            /&gt;
          </span>
        </motion.a>

        {/* =================================================
            DESKTOP NAVIGATION
        ================================================= */}

        <ul
          className="
            absolute
            left-1/2
            hidden
            -translate-x-1/2
            items-center
            gap-7
            lg:flex
          "
        >
          {navLinks.map(({ name, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => scrollToSection(event, id)}
                aria-current={activeSection === id ? "page" : undefined}
                className={getDesktopLinkClasses(id)}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>

        {/* =================================================
            DESKTOP CV
        ================================================= */}

        <a
          href={navbarData.cv}
          download
          className="
            z-10
            hidden
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-cyan-500
            px-5
            py-2.5
            text-sm
            font-semibold
            text-slate-950
            shadow-lg
            shadow-cyan-500/20
            transition
            duration-300
            hover:-translate-y-0.5
            hover:bg-cyan-400
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-cyan-400
            focus-visible:ring-offset-2
            focus-visible:ring-offset-slate-950
            lg:inline-flex
          "
        >
          <FaDownload aria-hidden="true" />
          Download CV
        </a>

        {/* =================================================
            MOBILE MENU BUTTON
        ================================================= */}

        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="
            inline-flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            border
            border-slate-700
            bg-slate-900
            text-xl
            text-white
            transition
            hover:border-cyan-400
            hover:text-cyan-400
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-cyan-400
            lg:hidden
          "
        >
          {isOpen ? (
            <FaTimes aria-hidden="true" />
          ) : (
            <FaBars aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* =====================================================
          MOBILE NAVIGATION
      ===================================================== */}

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    height: 0,
                  }
            }
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="
              overflow-hidden
              border-t
              border-slate-800
              bg-slate-950
              lg:hidden
            "
          >
            <div
              className="
                mx-auto
                max-w-7xl
                px-6
                py-6
              "
            >
              <ul className="flex flex-col gap-2">
                {navLinks.map(({ name, id }, index) => (
                  <motion.li
                    key={id}
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                            opacity: 0,
                            x: -15,
                          }
                    }
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.25,
                      delay: index * 0.04,
                    }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={(event) => scrollToSection(event, id)}
                      aria-current={activeSection === id ? "page" : undefined}
                      className={`
                          flex
                          w-full
                          items-center
                          justify-between
                          rounded-xl
                          px-4
                          py-3
                          font-medium
                          transition

                          ${
                            activeSection === id
                              ? `
                                bg-cyan-400/10
                                text-cyan-400
                              `
                              : `
                                text-slate-300
                                hover:bg-slate-900
                                hover:text-white
                              `
                          }
                        `}
                    >
                      {name}

                      {activeSection === id && (
                        <span
                          aria-hidden="true"
                          className="
                              h-2
                              w-2
                              rounded-full
                              bg-cyan-400
                            "
                        />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile CV */}

              <a
                href={navbarData.cv}
                download
                onClick={() => setIsOpen(false)}
                className="
                  mt-5
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-cyan-500
                  px-5
                  py-3
                  font-semibold
                  text-slate-950
                  transition
                  hover:bg-cyan-400
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-cyan-400
                "
              >
                <FaDownload aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
