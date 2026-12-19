import React from "react";
import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-16">
      <div className="flex items-center gap-4 mb-12">
        <span className="bg-[#2c2c34] text-white text-sm font-semibold tracking-widest uppercase px-5 py-2.5 rounded-md">
          EXPERIENCE
        </span>
        <div className="h-[2px] bg-[#2c2c34] flex-grow"></div>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            style={{ top: `${96 + index * 48}px` }}
            className="sticky code-card rounded-xl shadow-xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-700 flex items-center gap-4">
              <div className="flex space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-400"></span>
              </div>
              <h3 className="text-white font-semibold text-lg">
                {exp.company}
              </h3>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed text-gray-200">
              <div>
                <span className="text-pink-400">const</span> job = {"{"}
              </div>
              <div className="pl-6">
                myRole: <span className="text-orange-400">{exp.role}</span>,
              </div>
              <div className="pl-6">
                duration:{" "}
                <span className="text-amber-300">({exp.duration})</span>,
              </div>
              <div className="pl-6">
                tools: [
                {exp.tools.map((tool, i) => (
                  <span key={tool}>
                    <span className="text-amber-300">'{tool}'</span>
                    {i < exp.tools.length - 1 ? ", " : ""}
                  </span>
                ))}
                ],
              </div>
              <div className="pl-6">
                Description:{" "}
                <span className="text-cyan-300">{exp.description}</span>
              </div>
              <div>{"};"}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
