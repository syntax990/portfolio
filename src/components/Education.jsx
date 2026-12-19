import React from "react";
import { GraduationCap } from "lucide-react";
import { educations } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-16">
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="h-[2px] bg-[#2c2c34] w-24"></div>
        <span className="bg-[#2c2c34] text-white text-sm font-semibold tracking-widest uppercase px-6 py-2.5 rounded-md">
          Education
        </span>
        <div className="h-[2px] bg-[#2c2c34] w-24"></div>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {educations.map((edu) => (
          <div
            key={edu.id}
            className="code-card rounded-xl p-6 shadow-lg text-white flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-start gap-5">
              <div className="p-3 rounded-lg bg-amber-400/10 text-amber-400 mt-1">
                <GraduationCap size={28} />
              </div>
              <div>
                <p className="text-center md:text-left text-sm font-bold text-gray-300 mb-1">
                  {edu.duration}
                </p>
                <h3 className="text-lg font-bold text-emerald-400">
                  {edu.degree}
                </h3>
                <p className="text-gray-200 font-medium">{edu.institution}</p>
                <p className="text-amber-400 text-sm font-semibold mt-1">
                  {edu.score}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
