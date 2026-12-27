import React, { useState } from "react";
import { Menu, X, Sun, Moon, Search } from "lucide-react";
import { personalData } from "../data/portfolioData";

const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EDUCATION", href: "#education" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar({ darkMode, toggleDarkMode, onOpenCmd }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#090d1e]/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href="#"
          onClick={() => setIsOpen(false)}
          className="text-xl font-extrabold tracking-tight text-indigo-950 dark:text-teal-400"
        >
          {personalData.name}
        </a>

        {/* DESKTOP MENU + CMD BUTTON + THEME TOGGLE */}
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex space-x-6 text-sm font-bold text-indigo-950 dark:text-gray-200 tracking-wide">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-teal-600 dark:hover:text-teal-400 transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenCmd}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-xs font-medium text-gray-600 dark:text-gray-300 hover:border-teal-500 transition cursor-pointer"
          >
            <Search size={13} />
            <span>Quick Menu</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-gray-900 rounded border border-gray-300 dark:border-gray-600">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-indigo-950 dark:text-amber-300 hover:scale-110 transition cursor-pointer"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* MOBILE CMD + THEME TOGGLE + HAMBURGER BUTTON */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenCmd}
            aria-label="Open quick menu"
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-indigo-950 dark:text-gray-200 transition cursor-pointer"
          >
            <Search size={18} />
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-indigo-950 dark:text-amber-300 transition cursor-pointer"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="p-2 rounded-lg text-indigo-950 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isOpen && (
        <nav className="md:hidden bg-white dark:bg-[#090d1e] border-t border-gray-100 dark:border-gray-800 px-6 py-4 flex flex-col space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-2 text-sm font-bold text-indigo-950 dark:text-gray-200 tracking-wide hover:text-teal-600 dark:hover:text-teal-400 transition border-b border-gray-50 dark:border-gray-800 last:border-none"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
