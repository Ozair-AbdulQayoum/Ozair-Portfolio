import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaBars, FaDownload, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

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

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (firstEntry, secondEntry) =>
              secondEntry.intersectionRatio - firstEntry.intersectionRatio,
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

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

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();

    const section = document.getElementById(sectionId);

    if (!section) {
      return;
    }

    setActiveSection(sectionId);
    setIsOpen(false);

    section.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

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
            ? "border-slate-800 bg-slate-950/95 shadow-lg shadow-black/10 backdrop-blur-xl"
            : "border-transparent bg-slate-950/70 backdrop-blur-md"
        }
      `}
    >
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
        {/* Typing animated logo */}
        <motion.a
          href="#home"
          onClick={(event) => scrollToSection(event, "home")}
          aria-label="Ozair Wardak — return to homepage"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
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
              sequence={["Ozair Wardak", 3000, "", 700]}
              wrapper="span"
              speed={45}
              deletionSpeed={55}
              repeat={Infinity}
              cursor
              className="mx-1 whitespace-nowrap text-white"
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

        {/* Centered desktop navigation */}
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
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(event) => scrollToSection(event, link.id)}
                aria-current={activeSection === link.id ? "page" : undefined}
                className={getDesktopLinkClasses(link.id)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CV button */}
        <a
          href="/Ozair-Wardak-CV.pdf"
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

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((previousValue) => !previousValue)}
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

      {/* Mobile navigation */}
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
            <div className="mx-auto max-w-7xl px-6 py-6">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.id}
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
                      href={`#${link.id}`}
                      onClick={(event) => scrollToSection(event, link.id)}
                      aria-current={
                        activeSection === link.id ? "page" : undefined
                      }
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
                          activeSection === link.id
                            ? "bg-cyan-400/10 text-cyan-400"
                            : "text-slate-300 hover:bg-slate-900 hover:text-white"
                        }
                      `}
                    >
                      {link.name}

                      {activeSection === link.id && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-cyan-400"
                        />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <a
                href="/Ozair-Wardak-CV.pdf"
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
