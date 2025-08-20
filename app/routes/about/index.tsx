import React from "react";
import { BiLaptop } from "react-icons/bi";
import { techStack } from "data/techStack";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-[#121110] text-[#ebe7d0]">
      {/* intro */}
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <img
          src="/images/profile.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-[#d3a550] shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold text-[#d3a550] mb-2">
            Hey, I’m David 👋
          </h1>
          <p className="text-[#ebe7d0] text-lg">
            I make web apps that actually don’t suck using React, Next.js, and
            Tailwind. Big on turning ideas into cool, interactive experiences,
            learning new tech, and keeping things fun along the way.
          </p>
        </div>
      </div>

      {/*Bio Sectioon*/}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-[#d3a550] mb-4">
          My Mission
        </h2>
        <p className="text-[#ebe7d0] leading-relaxed">
          I believe the best software is a mix of creativity, design, and
          functionality that actually makes a difference. My mission is to build
          digital experiences that improve lives, connect people, and push the
          web in exciting new directions. Beyond coding, I’m passionate about
          giving underserved kids a shot at tech careers and cheering them on as
          they chase big goals. in tech, in sports, and in life.
        </p>
      </div>
      {/* tech Stack*/}
      <h2 className="text-2xl font-semibold text-[#ebe7d0] mb-4">
        <BiLaptop />
        Tech I Use
      </h2>
      <ul className="flex flex-wrap gap-4 text-sm text-black font-bold">
        {techStack.map((tech, idx) => (
          <li key={idx} className="bg-[#ebe7d0] px-3 py-1 rounded-md">
            <img src={tech.logo} className="h-20 w-20 mb-1"></img>
            {tech.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
