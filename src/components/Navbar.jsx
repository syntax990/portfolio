import React from "react";
import { personalData } from "../data/portfolioData";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href="#"
          className="text-xl font-extrabold tracking-tight text-indigo-950"
        >
          {personalData.name}
        </a>
        <nav className="hidden md:flex space-x-8 text-sm font-bold text-indigo-950 tracking-wide">
          <a href="#about" className="hover:text-teal-600 transition">
            ABOUT
          </a>
          <a href="#experience" className="hover:text-teal-600 transition">
            EXPERIENCE
          </a>
          <a href="#skills" className="hover:text-teal-600 transition">
            SKILLS
          </a>
          <a href="#projects" className="hover:text-teal-600 transition">
            PROJECTS
          </a>
          <a href="#education" className="hover:text-teal-600 transition">
            EDUCATION
          </a>
          <a href="#contact" className="hover:text-teal-600 transition">
            CONTACT
          </a>
        </nav>
      </div>
    </header>
  );
}
