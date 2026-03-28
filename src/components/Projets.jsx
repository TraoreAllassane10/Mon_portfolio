import { ExternalLink, ExternalLinkIcon } from "lucide-react";

const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-3 h-3"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Projets = ({ PROJECTS }) => {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-[#111820]">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#00e5c8] text-[11px] font-semibold tracking-[.15em] uppercase mb-2">
          Projets
        </p>
        <h2 className="font-display font-black text-[clamp(28px,4vw,44px)] mb-12">
          Projets <span className="text-[#00e5c8]">Sélectionnés</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="card-hover bg-[#141c26] border border-white/[0.07] rounded-[10px] overflow-hidden flex flex-col"
            >
              {/* Thumb */}
              <div
                className="h-40 flex items-center justify-center relative overflow-hidden"
                style={{ background: p.color }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-[#0a1525] to-[#112030]" />
                <span className="relative z-10 font-display font-bold text-[13px] tracking-widest text-white/40 border border-white/8 rounded-lg px-4 py-2">
                  {p.iconLabel}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-bold text-[16px] leading-snug">
                    {p.title}
                  </h3>
                  <span className="text-[#00e5c8] ml-2 mt-0.5 shrink-0">
                    <ExternalLink />
                  </span>
                </div>

                <div className="mb-2">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8] mb-1">
                    Description
                  </p>
                  <p className="text-[13px] text-[#8a97a8] leading-relaxed">
                    {p.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[10px] font-medium tracking-wide uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-5 mt-auto">
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#00e5c8] hover:opacity-60 transition-opacity"
                  >
                    <GithubIcon /> Voir le code
                  </a>
                  {/* <a
                    href="#"
                    className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#00e5c8] hover:opacity-60 transition-opacity"
                  >
                    <ExternalLinkIcon /> Voir le projet
                  </a> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projets;
