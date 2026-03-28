import React from "react";

const Footer = () => {
  return (
    <footer className="py-6 px-6 md:px-12 border-t border-white/6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display font-black text-sm tracking-widest uppercase text-[#e8edf3]">
          Traore Allassane
        </span>
        <p className="text-[#8a97a8] text-[12px] text-center">
          © 2026 Traore Allassane — Tous les droits sont reservés
        </p>
      </div>
    </footer>
  );
};

export default Footer;
