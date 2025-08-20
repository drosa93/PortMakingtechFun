import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

export default function Hero() {
  return (
    <motion.header
      className="text-center py-20 px-4 bg-black text-white"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <header className="text-center py-20 px-4 bg-black text-[#ebe7d0] transition-colors duration-300">
        {/* Hero Heading */}
        <h2 className="text-4xl font-bold mb-4 text-[#ebe7d0]">
          Hey, I'm David
        </h2>

        {/* Hero Subtext */}
        <p className="text-lg text-[#d3a550] max-w-2xl mx-auto mb-6">
          Crafting digital experiences that feel alive, intuitive, and totally
          engaging.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/projects"
              className="bg-[#d3a550] text-black px-6 py-2 rounded-lg shadow-lg hover:bg-[#d01110] hover:text-white hover:scale-105 transition transform duration-300"
            >
              View Projects
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/contact"
              className="border border-[#d3a550] text-[#d3a550] px-6 py-2 rounded-lg hover:bg-[#ebe7d0] hover:text-black hover:scale-105 transition transform duration-300"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>
      </header>
    </motion.header>
  );
}
