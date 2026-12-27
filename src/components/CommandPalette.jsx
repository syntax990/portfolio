import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  User,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Mail,
  Download,
  Copy,
  Check,
  Sun,
  Moon,
  X,
  ExternalLink
} from "lucide-react";
import { personalData } from "../data/portfolioData";

export default function CommandPalette({ isOpen, onClose, darkMode, toggleDarkMode }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const commands = [
    {
      id: "about",
      label: "Go to About Me",
      group: "Navigation",
      icon: User,
      action: () => {
        window.location.hash = "#about";
        onClose();
      },
    },
    {
      id: "experience",
      label: "Go to Experience",
      group: "Navigation",
      icon: Briefcase,
      action: () => {
        window.location.hash = "#experience";
        onClose();
      },
    },
    {
      id: "skills",
      label: "Go to Skills",
      group: "Navigation",
      icon: Code2,
      action: () => {
        window.location.hash = "#skills";
        onClose();
      },
    },
    {
      id: "projects",
      label: "Go to Projects",
      group: "Navigation",
      icon: FolderGit2,
      action: () => {
        window.location.hash = "#projects";
        onClose();
      },
    },
    {
      id: "education",
      label: "Go to Education",
      group: "Navigation",
      icon: GraduationCap,
      action: () => {
        window.location.hash = "#education";
        onClose();
      },
    },
    {
      id: "contact",
      label: "Go to Contact Form",
      group: "Navigation",
      icon: Mail,
      action: () => {
        window.location.hash = "#contact";
        onClose();
      },
    },
    {
      id: "copy-email",
      label: copied ? `Copied: ${personalData.email}` : `Copy Email (${personalData.email})`,
      group: "Quick Actions",
      icon: copied ? Check : Copy,
      action: () => {
        navigator.clipboard.writeText(personalData.email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          onClose();
        }, 1000);
      },
    },
    {
      id: "resume",
      label: "Download Resume (PDF)",
      group: "Quick Actions",
      icon: Download,
      action: () => {
        window.open(personalData.resumeLink, "_blank");
        onClose();
      },
    },
    {
      id: "theme",
      label: darkMode ? "Switch to Light Mode" : "Switch to Dark Mode",
      group: "Quick Actions",
      icon: darkMode ? Sun : Moon,
      action: () => {
        toggleDarkMode();
        onClose();
      },
    },
    {
      id: "github",
      label: "Open GitHub Profile",
      group: "Social Links",
      icon: ExternalLink,
      action: () => {
        window.open(personalData.github, "_blank");
        onClose();
      },
    },
    {
      id: "linkedin",
      label: "Open LinkedIn Profile",
      group: "Social Links",
      icon: ExternalLink,
      action: () => {
        window.open(personalData.linkedin, "_blank");
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.group.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredCommands.length > 0 ? (prev + 1) % filteredCommands.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredCommands.length > 0
            ? (prev - 1 + filteredCommands.length) % filteredCommands.length
            : 0
        );
      } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-[#1e1e26] border border-gray-700 shadow-2xl overflow-hidden text-gray-100"
      >
        {/* SEARCH INPUT BAR */}
        <div className="flex items-center px-4 py-3.5 border-b border-gray-700 gap-3">
          <Search size={18} className="text-teal-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g., projects, email, dark)..."
            className="w-full bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* COMMAND LIST */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-8">
              No matching commands found.
            </p>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={cmd.action}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm transition cursor-pointer ${
                    isSelected
                      ? "bg-teal-600/25 text-teal-300 border border-teal-500/40"
                      : "text-gray-200 hover:bg-gray-800/70 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className={isSelected ? "text-teal-400" : "text-gray-400"} />
                    <span className="font-medium">{cmd.label}</span>
                  </div>
                  <span className="text-[11px] uppercase tracking-wider text-gray-400">
                    {cmd.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* FOOTER HINT */}
        <div className="px-4 py-2.5 bg-[#16161d] border-t border-gray-800 flex items-center justify-between text-[11px] text-gray-400">
          <span>↑↓ to navigate • Enter to select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
