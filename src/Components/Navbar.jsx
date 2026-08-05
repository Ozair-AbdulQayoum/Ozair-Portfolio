import React, { useState } from "react";
import { TypeAnimation } from "react-type-animation";

const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#020617]/90 backdrop-blur-xl border-b border-slate-800">
      <nav className="max-w-7xl mx-auto h-14 px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center w-[180px] text-lg font-bold whitespace-nowrap"
        >
          <span className="text-cyan-400">&lt;</span>

          <TypeAnimation
            sequence={["Ozair Wardak", 3000, "", 800]}
            wrapper="span"
            speed={45}
            repeat={Infinity}
            className="text-white mx-1"
          />

          <span className="text-cyan-400">/&gt;</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="relative text-[15px] font-medium text-white transition-all duration-300 hover:text-cyan-400 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <a
          href="#contact"
          className="hidden md:flex items-center justify-center px-5 py-2 rounded-lg bg-cyan-500 text-sm font-semibold text-white transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-0.5"
        >
          Hire Me
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 py-5" : "max-h-0"
        } bg-[#020617]`}
      >
        <ul className="flex flex-col items-center gap-5">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                onClick={() => setIsOpen(false)}
                href={`#${link.toLowerCase()}`}
                className="text-white text-[15px] font-medium hover:text-cyan-400 transition"
              >
                {link}
              </a>
            </li>
          ))}

          <li>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="px-5 py-2 rounded-lg bg-cyan-500 text-sm font-semibold text-white"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
