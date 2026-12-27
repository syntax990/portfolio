import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  const [isCmdOpen, setIsCmdOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-ambient-mesh text-gray-800 dark:text-gray-100 transition-colors duration-300 relative flex flex-col overflow-x-hidden">
      {/* SUBTLE GLOWING WAVE ACCENT BEHIND HERO */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        className="pointer-events-none absolute top-24 left-0 w-full h-[380px] opacity-35 dark:opacity-60"
      >
        <defs>
          <linearGradient id="neonWave" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#d946ef" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M-40 240 C 260 110, 460 390, 760 260 C 1060 130, 1220 290, 1480 140"
          stroke="url(#neonWave)"
          strokeWidth="3"
          filter="url(#waveGlow)"
        />
        <path
          d="M-40 265 C 280 140, 480 410, 780 275 C 1080 145, 1240 305, 1480 165"
          stroke="url(#neonWave)"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <path
          d="M-40 290 C 300 170, 500 430, 800 290 C 1100 160, 1260 320, 1480 190"
          stroke="url(#neonWave)"
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />
      </svg>

      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenCmd={() => setIsCmdOpen(true)}
      />

      <main className="max-w-6xl mx-auto px-6 flex-grow w-full relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-4 right-4 w-11 h-11 rounded-full bg-teal-600 hover:bg-teal-700 text-white shadow-lg flex items-center justify-center transition cursor-pointer z-40"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}
