import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Competences from "./components/Competences";
import Projets from "./components/Projets";
import Formation from "./components/Formation";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const NAV_LINKS = [
  {
    label: "Accueil",
    link: "#accueil",
  },
  {
    label: "Compétences",
    link: "#skills",
  },
  {
    label: "Projets",
    link: "#projects",
  },
  {
    label: "Contact",
    link: "#contact",
  },
];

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
    tags: ["Php", "Laravel", "API REST", "Auth / Sanctum"],
  },
  {
    label: "Frontend",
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
    tags: ["Html", "Css", "Javascript", "React Js", "Tailwind CSS"],
  },
  {
    label: "Base de Données",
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
];

const PROJECTS = [
  {
    title:
      "Application de gestion des inscriptions d'un etablissement supérieur",
    color: "#0d1a2a",
    iconLabel: "CMD",
    accent: "#00e5c8",
    description:
      "Une Application permettant de gerer les etudiants, les inscriptions et les paiements de scolarité d'un etablissement supérieur.",

    tags: ["Laravel", "React", "MySQL"],
  },
  {
    title: "API complète de gestion d'une boutique cosmétique",
    color: "#0d1a2a",
    iconLabel: "CMD",
    accent: "#00e5c8",
    description:
      "Une Api complète de gestion de boutique cosmétique avec des fonctionnaliés comme la gestion des produits, commandes, panier.",

    tags: ["Laravel", "Sanctum", "MySQL"],
  },
  {
    title: "Application de gestion de finance personnelle",
    color: "#0f1a20",
    iconLabel: "ENTREPÔT",
    accent: "#00e5c8",
    description:
      "Une application permettant à une personne de gerer ses revenus, ses depenses et ses budgets.",
    tags: ["Laravel", "React", "Mysql"],
  },
  {
    title: "Orient-BEPC",
    color: "#121520",
    iconLabel: "Éducation",
    accent: "#00e5c8",
    description:
      "Le clone d'une application existante qui permet à un élève de calculer sa moyenne d'orientation à le BEPC.",
    tags: ["React", "Tailwindcss"],
  },
];

/* ─── COMPONENT ─────────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f14] text-[#e8edf3] font-sans antialiased overflow-x-hidden">
      {/* ── NAV ── */}
      <Nav NAV_LINKS={NAV_LINKS} scrolled={scrolled} />

      <Hero />

      <Competences TOOLS={TOOLS} />

      <Projets PROJECTS={PROJECTS} />

      <Formation />

      <Contact />

      <Footer />
    </div>
  );
}
