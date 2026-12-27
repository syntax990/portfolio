import React from "react";
import { Code2, Download, UserCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";
import { personalData } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-6 space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900 dark:text-white transition-colors">
          Hey there,
          <br />I am{" "}
          <span className="text-indigo-950 dark:text-pink-400">
            {personalData.name}.
          </span>
          <br />I{" "}
          <span className="text-teal-600 dark:text-teal-400">
            {personalData.roleTitle}
          </span>
        </h1>

        <div className="flex items-center space-x-5">
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:scale-110 transition"
          >
            <LinkedinIcon size={26} />
          </a>
          <a
            href={personalData.github}
            target="_blank"
            rel="noreferrer"
            className="text-gray-900 dark:text-white hover:scale-110 transition"
          >
            <GithubIcon size={26} />
          </a>
          <a
            href={personalData.leetcode}
            target="_blank"
            rel="noreferrer"
            className="text-amber-500 hover:scale-110 transition"
          >
            <Code2 size={26} />
          </a>
          <a
            href={personalData.twitter}
            target="_blank"
            rel="noreferrer"
            className="text-gray-800 dark:text-gray-200 hover:scale-110 transition"
          >
            <TwitterIcon size={24} />
          </a>
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#contact"
            className="px-6 py-3 rounded-full bg-indigo-950 hover:bg-indigo-900 dark:bg-pink-600 dark:hover:bg-pink-700 text-white text-sm font-semibold tracking-wide transition flex items-center gap-2"
          >
            CONTACT ME <UserCheck size={16} />
          </a>
          <a
            href={personalData.resumeLink}
            className="px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold tracking-wide transition flex items-center gap-2"
          >
            GET RESUME <Download size={16} />
          </a>
        </div>
      </div>

      {/* VS CODE STYLE OBJECT CARD */}
      <div className="lg:col-span-6">
        <div className="code-card rounded-xl shadow-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-gray-700 flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
          </div>
          <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto text-gray-200">
            <div>
              <span className="text-pink-400">const</span>{" "}
              <span className="text-white">coder</span>{" "}
              <span className="text-pink-400">=</span> {"{"}
            </div>
            <div className="pl-6">
              name:{" "}
              <span className="text-amber-300">'{personalData.name}'</span>,
            </div>
            <div className="pl-6">
              skills: [
              {personalData.coderSkills.map((skill, idx) => (
                <span key={skill}>
                  <span className="text-amber-300">'{skill}'</span>
                  {idx < personalData.coderSkills.length - 1 ? ", " : ""}
                </span>
              ))}
              ],
            </div>
            <div className="pl-6">
              hardWorker: <span className="text-orange-400">true</span>,
            </div>
            <div className="pl-6">
              quickLearner: <span className="text-orange-400">true</span>,
            </div>
            <div className="pl-6">
              problemSolver: <span className="text-orange-400">true</span>,
            </div>
            <div className="pl-6">
              <span className="text-emerald-400">hireable</span>:{" "}
              <span className="text-orange-400">function</span>() {"{"}
            </div>
            <div className="pl-12">
              <span className="text-orange-400">return</span> (
            </div>
            <div className="pl-16">
              <span className="text-cyan-300">this</span>.hardWorker &amp;&amp;
            </div>
            <div className="pl-16">
              <span className="text-cyan-300">this</span>.problemSolver
              &amp;&amp;
            </div>
            <div className="pl-16">
              <span className="text-cyan-300">this</span>.skills.length &gt;={" "}
              <span className="text-orange-400">5</span>
            </div>
            <div className="pl-12">);</div>
            <div className="pl-6">{"}"}</div>
            <div>{"};"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
