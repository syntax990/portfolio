import React from "react";
import { skillsList } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-16 overflow-hidden">
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="h-[2px] bg-[#2c2c34] w-24"></div>
        <span className="bg-[#2c2c34] text-white text-sm font-semibold tracking-widest uppercase px-6 py-2.5 rounded-md">
          Skills
        </span>
        <div className="h-[2px] bg-[#2c2c34] w-24"></div>
      </div>

      <div className="relative w-full overflow-hidden py-4">
        <div className="animate-marquee gap-6">
          {[...skillsList, ...skillsList].map((skill, idx) => (
            <div
              key={idx}
              className="w-36 h-36 bg-[#2c2c34] rounded-xl shadow-md flex flex-col items-center justify-center gap-3 hover:scale-105 hover:border hover:border-teal-500 transition cursor-pointer shrink-0"
            >
              <span className={`text-3xl font-extrabold ${skill.color}`}>
                {skill.badge}
              </span>
              <span className="text-white font-medium text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
