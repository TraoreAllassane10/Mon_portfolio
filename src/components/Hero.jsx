import { ArrowRightIcon } from "lucide-react";
import mon_profil from "../assets/mon_profil.jpg";

const Hero = () => {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center px-6 md:px-12 pt-28 pb-20 overflow-hidden"
    >
      {/* Glow blob */}
      <div className="absolute -top-32 -left-32 w-150 h-150 rounded-full bg-[#00e5c8]/6 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-100 h-100 rounded-full bg-[#00e5c8]/3 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* LEFT CONTENT */}
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#00e5c8]/10 border border-[#00e5c8]/30 rounded-full text-[#00e5c8] text-[11px] font-semibold tracking-widest uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-[#00e5c8] animate-pulse-dot" />
            Ouvert aux opportunités · Développeur web
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-100 font-display font-black text-[clamp(40px,6.5vw,76px)] leading-[1.07] tracking-tight mb-6">
            Traoré Allassane
            <br />
            <span className="text-[#00e5c8]">Développeur web junior</span>
            <span className="text-[#00e5c8]"> .</span>
          </h1>

          {/* Description */}
          <p className="animate-fade-up delay-200 text-[#8a97a8] text-[15px] leading-relaxed max-w-md mb-10">
            Je conçois des applications performantes et des systèmes backend
            fiables pour des applications web modernes. Actuellement à la
            recherche d’une opportunité pour contribuer à des projets concrets,
            apprendre rapidement et évoluer vers un niveau senior.
          </p>

          {/* CTA */}
          <div className="animate-fade-up delay-300 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#00e5c8] text-[#0b0f14] font-display font-bold text-[11px] tracking-widest uppercase rounded-[7px] hover:bg-[#00ffdf] hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(0,229,200,0.35)] transition-all"
            >
              Voir mes projets <ArrowRightIcon />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent text-[#e8edf3] font-display font-bold text-[11px] tracking-widest uppercase border border-white/10 rounded-[7px] hover:border-[#00e5c8]/50 hover:text-[#00e5c8] transition-all"
            >
              Me contacter
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full max-w-sm md:max-w-md">
          {/* Glow derrière image */}
          <div className="absolute inset-0 bg-[#00e5c8]/10 blur-3xl rounded-full" />

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10">
            <img
              src={mon_profil}
              alt="profile"
              className="w-full h-full object-cover"
             
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
