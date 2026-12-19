import React from "react";
import { Star, GitFork } from "lucide-react";
import { personalData } from "../data/portfolioData";

export default function Footer() {
  const repoUrl = `${personalData.github}/developer-portfolio`;

  return (
    <footer className="relative bg-[#2c2c34] text-white border-t border-gray-800 mt-12">
      {/* Subtle center gradient highlight along top border */}
      <div className="flex justify-center -mt-[1px]">
        <div className="h-[1px] w-1/2 bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p className="text-gray-200">
          © Developer Portfolio by{" "}
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 hover:underline font-medium"
          >
            {personalData.name}
          </a>
        </p>

        <div className="flex items-center gap-6 pr-0 sm:pr-12">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 uppercase tracking-wider text-xs font-semibold text-gray-200 hover:text-emerald-400 transition"
          >
            <Star size={15} className="fill-current" />
            <span>STAR</span>
          </a>

          <a
            href={`${repoUrl}/fork`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 uppercase tracking-wider text-xs font-semibold text-gray-200 hover:text-emerald-400 transition"
          >
            <GitFork size={15} />
            <span>FORK</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
