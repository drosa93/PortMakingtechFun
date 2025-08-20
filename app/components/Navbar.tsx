import { NavLink } from "react-router";
import { FaLaptop } from "react-icons/fa6";
import { FaTimes, FaBars } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Base link styles
  const base = "transition hover:text-[#d3a550]";
  const active = "text-[#d3a550] font-semibold";

  return (
    <nav className="bg-black border-b border-[#121110] shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-[#ebe7d0] hover:text-[#d3a550] transition"
        >
          <FaLaptop className="text-[#d3a550] text-xl" />
          <span>David De La Rosa | Making Tech Fun</span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-[#ebe7d0]">
            <NavLink className={({ isActive }) => (isActive ? active : base)} to="/">
              Home
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? active : base)} to="/projects">
              Projects
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? active : base)} to="/blog">
              Blog
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? active : base)} to="/about">
              About
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? active : base)} to="/contact">
              Contact
            </NavLink>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#ebe7d0] hover:text-[#d3a550] transition text-xl cursor-pointer"
            title="Menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-[#121110] px-6 py-4 space-y-3 text-center shadow">
          <NavLink className={({ isActive }) => (isActive ? active : base)} to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? active : base)} to="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? active : base)} to="/blog" onClick={() => setMenuOpen(false)}>
            Blog
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? active : base)} to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? active : base)} to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
}
