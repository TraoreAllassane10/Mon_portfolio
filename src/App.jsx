import { useState, useEffect } from "react";
import mon_profil from "./assets/mon_profil.jpg";
import { ArrowRightIcon, ExternalLinkIcon, Menu, X } from "lucide-react";

/* ─── DATA ─────────────────────────────────────────────────────── */
const NAV_LINKS = ["Accueil", "À Propos", "Compétences", "Projets", "Contact"];

const TOOLS = [
  {
    label: "Backend",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-4 h-4"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    tags: ["Laravel", "API REST", "Auth / Sanctum"],
  },
  {
    label: "Données",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-4 h-4"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
      </svg>
    ),
    tags: ["MySQL", "PostgreSQL", "Eloquent ORM"],
  },
  {
    label: "Outils",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-4 h-4"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    tags: ["Git", "Postman", "Docker"],
  },
  {
    label: "Front",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-4 h-4"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    tags: ["React Basics", "Tailwind CSS"],
  },
];

const PROJECTS = [
  {
    title:
      "Application de gestion des inscriptions d'un etablissement supérieur",
    color: "#0d1a2a",
    iconLabel: "CMD",
    accent: "#00e5c8",
    problem:
      "Gestion chaotique des stocks et des livraisons dans une entreprise logistique.",
    solution:
      "Une API Laravel robuste gérant le cycle de vie complet des commandes avec notifications temps réel.",
    tags: ["Laravel", "React", "MySQL"],
  },
  {
    title: "Application de gestion de finance personnelle",
    color: "#0f1a20",
    iconLabel: "ENTREPÔT",
    accent: "#00e5c8",
    problem:
      "Absence de traçabilité des entrées/sorties de matériel pour une PME.",
    solution:
      "Dashboard administratif gérant les droits Rôles & Permissions et exports Excel.",
    tags: ["Laravel", "React", "Mysql"],
  },
  {
    title: "API de gestion scolaire",
    color: "#121520",
    iconLabel: "Éducation",
    accent: "#00e5c8",
    problem:
      "Consolidation difficile des notes et absences pour un petit école.",
    solution:
      "API JSON permettant l'enregistrement des notes, le calcul automatique des moyennes et le suivi des absences.",
    tags: ["PHP", "PostgreSQL", "Swagger"],
  },
];

/* ─── SVG ICONS ─────────────────────────────────────────────────── */


const ExternalLink = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-3 h-3"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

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


/* ─── COMPONENT ─────────────────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f14] text-[#e8edf3] font-sans antialiased overflow-x-hidden">
      {/* ── NAV ── */}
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
            <li key={link}>
              <a
                href="#"
                className="text-[11px] font-medium tracking-widest uppercase text-[#8a97a8] hover:text-white transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-[#00e5c8] text-[#0b0f14] font-display font-bold text-[11px] tracking-widest uppercase rounded-[6px] hover:bg-[#00ffdf] transition-all hover:-translate-y-0.5"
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
              key={l}
              href="#"
              onClick={() => setMenuOpen(false)}
              className="font-display font-bold text-2xl text-[#e8edf3] hover:text-[#00e5c8] transition-colors"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-6 py-3 bg-[#00e5c8] text-[#0b0f14] font-display font-bold text-sm tracking-widest uppercase rounded-[6px]"
          >
            Mon CV
          </a>
        </div>
      )}

      {/* ── HERO ── */}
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
              recherche d’une opportunité pour contribuer à des projets
              concrets, apprendre rapidement et évoluer vers un niveau senior.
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

      {/* ── À PROPOS ── */}
      <section id="about" className="py-24 px-6 md:px-12 bg-[#111820]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#00e5c8] text-[11px] font-semibold tracking-[.15em] uppercase mb-2">
            01 //
          </p>
          <h2 className="font-display font-black text-[clamp(28px,4vw,44px)] mb-12">
            À propos
          </h2>

          <div className="grid md:grid-cols-2 gap-14 items-start">
            {/* Text */}
            <div className="space-y-4 text-[#8a97a8] text-[15px] leading-relaxed">
              <p>
                Développeur web junior passionné, je me spécialise dans le
                développement backend où je mets en œuvre la logique métier, la
                gestion des données et la conception d’architectures fiables.
                Rigoureux et en apprentissage continu, j’aborde chaque défi
                technique comme une opportunité de progresser et de renforcer
                mes compétences. Mon objectif est d’intégrer une équipe
                dynamique afin de contribuer à des projets concrets et évoluer
                vers un poste de{" "}
                <strong className="text-[#e8edf3] font-medium">
                  développeur backend senior
                </strong>
                .
              </p>
            </div>

            {/* Card */}
            <div className="bg-[#141c26] border border-white/7 rounded-[10px] p-8">
              <div className="w-11 h-11 bg-[#00e5c8]/10 border border-[#00e5c8]/30 rounded-[10px] flex items-center justify-center text-[#00e5c8] mb-5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  className="w-5 h-5"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-[18px] mb-3">
                Motivation & Rigueur
              </h3>
              <p className="text-[#8a97a8] text-[14px] leading-relaxed">
                L'architecture logicielle n'est pas qu'une question de code,
                c'est une question d'organisation et d'optimisation constante.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MA BOÎTE À OUTILS ── */}
      <section id="skills" className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-black text-[clamp(28px,4vw,44px)]">
              Ma Boîte à <span className="text-[#00e5c8]">Outils</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOOLS.map((tool) => (
              <div
                key={tool.label}
                className="card-hover bg-[#111820] border border-white/[0.07] rounded-[10px] p-7"
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <span className="text-[#00e5c8]">{tool.icon}</span>
                  <span className="font-display text-[11px] font-bold tracking-[.12em] uppercase text-[#8a97a8]">
                    {tool.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[11px] font-medium tracking-wide uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJETS ── */}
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
                      Problème
                    </p>
                    <p className="text-[13px] text-[#8a97a8] leading-relaxed">
                      {p.problem}
                    </p>
                  </div>

                  <div className="mb-4">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8] mb-1">
                      Solution
                    </p>
                    <p className="text-[13px] text-[#8a97a8] leading-relaxed">
                      {p.solution}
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
                    <a
                      href="#"
                      className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#00e5c8] hover:opacity-60 transition-opacity"
                    >
                      <ExternalLinkIcon /> Voir le projet
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARCOURS & FORMATION ── */}
      <section id="formation" className="py-24 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-[clamp(28px,4vw,44px)]">
              Parcours & <span className="text-[#00e5c8]">Formation</span>
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative pl-12">
            {/* vertical line */}
            <div className="absolute left-4 top-2 bottom-2 w-px bg-white/[0.07]" />

            {/* Item 1 */}
            <div className="relative mb-12">
              <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-[#00e5c8]/10 border-2 border-[#00e5c8] flex items-center justify-center text-[#00e5c8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-3.5 h-3.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <p className="text-[#00e5c8] text-[11px] font-bold tracking-widest uppercase mb-1.5">
                2023 - 2024
              </p>
              <h3 className="font-display font-bold text-[19px] mb-2">
                Licence profession en developpement web et mobile
              </h3>
              <p className="text-[#8a97a8] text-[14px] leading-relaxed mb-4">
                Focus intensif sur les environnements Backend. Apprentissage de
                l'architecture MVC, du déploiement continu et des bonnes
                pratiques de sécurité.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Laravel Mastery", "SQL Détox"].map((b) => (
                  <span
                    key={b}
                    className="px-3 py-1 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[11px] tracking-wide uppercase font-medium"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

             <div className="relative mb-12">
              <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-[#00e5c8]/10 border-2 border-[#00e5c8] flex items-center justify-center text-[#00e5c8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-3.5 h-3.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <p className="text-[#00e5c8] text-[11px] font-bold tracking-widest uppercase mb-1.5">
                2023 - Présent
              </p>
              <h3 className="font-display font-bold text-[19px] mb-2">
                Étudiant en Développement Web
              </h3>
              <p className="text-[#8a97a8] text-[14px] leading-relaxed mb-4">
                Focus intensif sur les environnements Backend. Apprentissage de
                l'architecture MVC, du déploiement continu et des bonnes
                pratiques de sécurité.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Laravel Mastery", "SQL Détox"].map((b) => (
                  <span
                    key={b}
                    className="px-3 py-1 bg-[#00e5c8]/10 border border-[#00e5c8]/25 rounded-full text-[#00e5c8] text-[11px] tracking-wide uppercase font-medium"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Item 2 */}
            <div className="relative">
              <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-white/3 border-2 border-white/10 flex items-center justify-center text-[#8a97a8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-3.5 h-3.5"
                >
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <p className="text-[#8a97a8] text-[11px] font-bold tracking-widest uppercase mb-1.5">
                Compétences Acquises
              </p>
              <h3 className="font-display font-bold text-[19px] mb-2">
                Autodidacte & Discipline
              </h3>
              <p className="text-[#8a97a8] text-[14px] leading-relaxed">
                Plus de 500 heures de pratique sur des projets personnels,
                spécialisation dans la création d'APIs sécurisées et documentées
                avec Swagger/OpenAPI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-24 px-6 md:px-12 bg-[#111820] relative overflow-hidden"
      >
        <div className="absolute -bottom-40 -right-40 w-125 h-125 rounded-full bg-[#00e5c8]/4 blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start relative z-10">
          {/* Left */}
          <div>
            <h2 className="font-display font-black text-[clamp(32px,5vw,56px)] leading-[1.1] mb-6">
              Construisons <span className="text-[#00e5c8]">l'avenir</span> du
              Web <br className="hidden sm:block" />
              ensemble.
            </h2>
            <p className="text-[#8a97a8] text-[15px] leading-relaxed mb-10 max-w-sm">
              Je suis actuellement à la recherche d'une première opportunité
              professionnelle ou d'un stage pour mettre mes compétences Laravel
              à profit.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="w-4 h-4"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  label: "Email",
                  value: "traoreallassane2255@gmail.com",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="w-4 h-4"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  ),
                  label: "Github",
                  value: "https://github.com/TraoreAllassane10",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="w-4 h-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                  label: "LinkedIn",
                  value: "linkedin.com/in/junior-backend",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#00e5c8]/10 border border-[#00e5c8]/20 flex items-center justify-center text-[#00e5c8]">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8]">
                      {item.label}
                    </p>
                    <p className="text-[14px] text-[#e8edf3]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {[
              { label: "Nom complet", placeholder: "Votre Nom", type: "text" },
              {
                label: "Email",
                placeholder: "info@company.com",
                type: "email",
              },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8] mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  className="w-full bg-[#141c26] border border-white/[0.07] rounded-[7px] px-4 py-3 text-[14px] text-[#e8edf3] transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-widest text-[#8a97a8] mb-2">
                Message
              </label>
              <textarea
                placeholder="Parlons de votre projet..."
                rows={5}
                className="w-full bg-[#141c26] border border-white/[0.07] rounded-[7px] px-4 py-3 text-[14px] text-[#e8edf3] resize-none transition-colors"
              />
            </div>
            <button className="w-full py-3.5 bg-[#00e5c8] text-[#0b0f14] font-display font-bold text-[12px] tracking-widest uppercase rounded-[7px] hover:bg-[#00ffdf] hover:shadow-[0_0_28px_rgba(0,229,200,0.3)] transition-all">
              Envoyer le message
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-6 px-6 md:px-12 border-t border-white/6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display font-black text-sm tracking-widest uppercase text-[#e8edf3]">
            Architecte.be
          </span>
          <p className="text-[#8a97a8] text-[12px] text-center">
            © 2024 Architecte Backend — Forgé avec Précision
          </p>
          <div className="flex gap-5">
            {["Github", "LinkedIn", "Twitter", "Email"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[11px] font-medium tracking-widest uppercase text-[#8a97a8] hover:text-[#00e5c8] transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
