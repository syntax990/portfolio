import React from "react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="py-16">
      <div className="flex items-center gap-4 mb-12">
        <span className="bg-[#2c2c34] text-white text-sm font-semibold tracking-widest uppercase px-5 py-2.5 rounded-md">
          PROJECTS
        </span>
        <div className="h-[2px] bg-[#2c2c34] flex-grow"></div>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {projects.map((proj, index) => (
          <div
            key={proj.id}
            style={{ top: `${96 + index * 48}px` }}
            className="sticky code-card rounded-xl shadow-xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <div className="flex space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-400"></span>
              </div>
              <h3 className="text-white font-semibold text-lg mx-auto pr-10">
                {proj.name}
              </h3>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed text-gray-200">
              <div>
                <span className="text-pink-400">const</span> project = {"{"}
              </div>
              <div className="pl-6">
                name: <span className="text-amber-300">'{proj.name}'</span>,
              </div>
              <div className="pl-6">
                tools: [
                {proj.tools.map((tool, i) => (
                  <span key={tool}>
                    <span className="text-amber-300">'{tool}'</span>
                    {i < proj.tools.length - 1 ? ", " : ""}
                  </span>
                ))}
                ],
              </div>
              <div className="pl-6">
                Description:{" "}
                <span className="text-cyan-300">{proj.description}</span>
              </div>
              <div>{"};"}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
