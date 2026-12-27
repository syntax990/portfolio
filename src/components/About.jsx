import React from "react";
import { personalData } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-16 relative">
      <div className="hidden lg:flex flex-col items-center absolute -right-4 top-16">
        <span className="bg-[#2c2c34] text-white text-xs font-semibold tracking-widest uppercase px-3 py-4 rounded-md vertical-label">
          ABOUT ME
        </span>
        <span className="w-[2px] h-28 bg-[#2c2c34] dark:bg-gray-600"></span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pr-0 lg:pr-12">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-teal-600 dark:text-teal-400 font-bold tracking-wider uppercase text-lg">
            WHO AM I?
          </h2>
          {personalData.aboutParagraphs.map((para, index) => (
            <p
              key={index}
              className="text-gray-700 dark:text-gray-300 leading-relaxed text-base transition-colors"
            >
              {para}
            </p>
          ))}
        </div>
        <div className="lg:col-span-5 flex justify-center">
          <img
            src={personalData.profileImage}
            alt={personalData.name}
            className="rounded-xl shadow-lg w-72 h-80 object-cover hover:scale-105 transition duration-300"
          />
        </div>
      </div>
    </section>
  );
}
