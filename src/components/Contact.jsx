import React, { useState } from "react";
import { Code2, Mail, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";
import { personalData } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "9f50c461-4511-4d76-a4e0-c7a404b411e3",
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: "Developer Portfolio",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "Submission failed. Please try again.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your internet connection.");
    }
  };

  return (
    <section id="contact" className="py-16 relative">
      <div className="hidden lg:flex flex-col items-center absolute -right-4 top-24">
        <span className="bg-[#2c2c34] text-white text-xs font-semibold tracking-widest uppercase px-3 py-4 rounded-md vertical-label">
          CONTACT
        </span>
        <span className="w-[2px] h-28 bg-[#2c2c34]"></span>
      </div>

      <h2 className="text-xl font-extrabold text-gray-900 uppercase mb-6">
        CONTACT ME
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pr-0 lg:pr-12">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-[#2c2c34] p-8 rounded-xl shadow-xl space-y-5 text-white"
        >
          <p className="text-sm text-gray-300 leading-relaxed">
            If you have any questions or concerns, please don't hesitate to
            contact me. I am open to any work opportunities that align with my
            skills and interests.
          </p>

          <div>
            <label className="block text-sm font-medium mb-1.5">Name: *</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full rounded-md bg-white text-gray-900 px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Email: *</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full rounded-md bg-white text-gray-900 px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Message: *
            </label>
            <textarea
              rows="4"
              name="message"
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full rounded-md bg-white text-gray-900 px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="px-7 py-3 rounded-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-bold tracking-wide transition flex items-center gap-2 cursor-pointer"
            >
              {status === "sending" ? "SENDING..." : "SEND MESSAGE"}{" "}
              <Send size={15} />
            </button>
          </div>

          {status === "success" && (
            <p className="text-center text-emerald-400 text-sm font-medium">
              Message sent! Thank you for reaching out.
            </p>
          )}

          {status === "error" && (
            <p className="text-center text-red-400 text-sm font-medium">
              {errorMessage}
            </p>
          )}
        </form>

        <div className="lg:col-span-6 space-y-8">
          <div className="flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-[#3f3f46] text-white flex items-center justify-center shrink-0">
              <Mail size={20} />
            </span>
            <span className="text-lg font-bold text-teal-600 break-all">
              {personalData.email}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
              <MapPin size={20} />
            </span>
            <span className="text-lg font-bold text-teal-600">
              {personalData.location}
            </span>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <a
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center hover:scale-110 transition"
            >
              <GithubIcon size={22} />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 transition"
            >
              <LinkedinIcon size={22} />
            </a>
            <a
              href={personalData.twitter}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-sky-500 text-white flex items-center justify-center hover:scale-110 transition"
            >
              <TwitterIcon size={20} />
            </a>
            <a
              href={personalData.leetcode}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center hover:scale-110 transition"
            >
              <Code2 size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
