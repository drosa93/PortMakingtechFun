import { Link } from "react-router";
import { MdWavingHand } from "react-icons/md";
import React from "react";

export default function AboutPreview() {
  return (
    <section className="mt-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-black">
      <img
        src="/images/profile.jpg"
        alt="profile"
        className="w-32 h-32 rounded-full object-cover border-4 border-[#d3a550] shadow-md"
      />
      <div>
        <h2 className="text-2xl font-bold text-[#ebe7d0] mb-2">👋  About Me </h2>
        <p className="text-[#d3a550] mb-4 max-w 4xl">
          Hey, I’m David I make web apps that actually don’t suck using
          React, Next.js, and Tailwind. Big on turning ideas into cool,
          interactive experiences, learning new tech, and keeping things fun
          along the way.
        </p>
        <Link to='/about' className="'inline-block text-[#d01110] hover:underline text-sm">
        Learn More About Me
        </Link>
      </div>
    </section>
  );
}
