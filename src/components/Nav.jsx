import { Menu, X } from "lucide-react";
import React, { useState } from "react";

const Nav = ({ NAV_LINKS, scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-15.5 transition-all duration-300 ${
          scrolled
            ? "bg-[#0b0f14]/90 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <a
          href="#"
          className="font-display font-black text-sm tracking-widest text-[#e8edf3] uppercase"
        >
          Traore Allassane
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.link}
                className="text-[11px] font-medium tracking-widest uppercase text-[#8a97a8] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-[#00e5c8] text-[#0b0f14] font-display font-bold text-[11px] tracking-widest uppercase rounded-md hover:bg-[#00ffdf] transition-all hover:-translate-y-0.5"
        >
          Mon CV
        </a>

        {/* Mobile burger */}
        <button
          className="md:hidden text-[#e8edf3]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0b0f14]/98 flex flex-col items-center justify-center gap-8 md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.link}
              onClick={() => setMenuOpen(false)}
              className="font-display font-bold text-2xl text-[#e8edf3] hover:text-[#00e5c8] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-6 py-3 bg-[#00e5c8] text-[#0b0f14] font-display font-bold text-sm tracking-widest uppercase rounded-md"
          >
            Mon CV
          </a>
        </div>
      )}
    </>
  );
};

export default Nav;
