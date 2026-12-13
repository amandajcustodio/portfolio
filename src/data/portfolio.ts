import type { IconType } from "react-icons";
import type { Locale } from "@/i18n/dictionaries";
import {
  SiAngular,
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiSass,
  SiTypescript,
} from "react-icons/si";

export const profile = {
  name: "Amanda Custodio",
  firstName: "Amanda",
  email: "amanda.custodio05@hotmail.com",
  phone: "+55 11 96267-1293",
  phoneHref: "tel:+5511962671293",
  whatsapp: "5511962671293", // country code + area code + number, digits only
  github: "https://github.com/amandajcustodio",
  linkedin: "https://www.linkedin.com/in/amandajcustodio/",
  cv: {
    en: "/cv/amanda-custodio-cv-en.pdf",
    pt: "/cv/amanda-custodio-cv-pt.pdf",
    es: "/cv/amanda-custodio-cv-es.pdf",
    fr: "/cv/amanda-custodio-cv-fr.pdf",
  } satisfies Record<Locale, string>,
};

export const cvFileName = (locale: Locale) => `Amanda-Custodio-CV-${locale.toUpperCase()}.pdf`;

export type Skill = {
  name: string;
  level: number;
  icon: IconType;
  color: string; // brand color; "currentColor" follows the theme
};

export const skills: Skill[] = [
  { name: "TypeScript", level: 5, icon: SiTypescript, color: "#3178C6" },
  { name: "Angular", level: 5, icon: SiAngular, color: "#DD0031" },
  { name: "HTML5", level: 5, icon: SiHtml5, color: "#E34F26" },
  { name: "JavaScript", level: 5, icon: SiJavascript, color: "#F7DF1E" },
  { name: "CSS", level: 5, icon: SiCss, color: "#1572B6" },
  { name: "Sass/Scss", level: 5, icon: SiSass, color: "#CC6699" },
  { name: "NestJS", level: 4, icon: SiNestjs, color: "#E0234E" },
  { name: "Git", level: 4, icon: SiGit, color: "#F05032" },
  { name: "Bootstrap", level: 4, icon: SiBootstrap, color: "#7952B3" },
  { name: "NodeJS", level: 3, icon: SiNodedotjs, color: "#5FA04E" },
  { name: "ExpressJS", level: 3, icon: SiExpress, color: "currentColor" },
  { name: "PostgreSQL", level: 3, icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", level: 2, icon: SiMongodb, color: "#47A248" },
  { name: "Firebase", level: 3, icon: SiFirebase, color: "#FFCA28" },
];

export type Localized = Record<Locale, string>;

export type Project = {
  id: string;
  name: string;
  featured?: boolean;
  images: string[];
  technologies: string[];
  role: Localized;
  description: Localized;
  repoUrl?: string;
  siteUrl?: string;
};

const FRONT_END: Localized = {
  en: "Front-end Developer",
  pt: "Desenvolvedora Front-end",
  es: "Desarrolladora Front-end",
  fr: "Développeuse Front-end",
};

// Projects show in list order. `featured` ones (up to 4) also appear in the highlights.
// The first image is the cover; images live in public/images/projects/.
// TODO: real descriptions and technologies for each project
export const projects: Project[] = [
  {
    id: "b2bbee",
    name: "B2Bbee",
    featured: true,
    images: ["/images/projects/b2bbee.png"],
    technologies: [
      "Angular",
      "Nest.js",
      "Typescript",
      "PostgreSQL",
      "Figma",
      "Git",
    ],
    role: FRONT_END,
    description: {
      en: "B2Bbee is a platform that connects suppliers and businesses in one place: companies can search for products and services, find suppliers in their region and advertise their own business.",
      pt: "A B2Bbee é uma plataforma que conecta fornecedores e empresas em um só lugar: as empresas podem buscar produtos e serviços, encontrar fornecedores da sua região e anunciar o seu próprio negócio.",
      es: "B2Bbee es una plataforma que conecta proveedores y empresas en un solo lugar: las empresas pueden buscar productos y servicios, encontrar proveedores de su región y anunciar su propio negocio.",
      fr: "B2Bbee est une plateforme qui met en relation fournisseurs et entreprises en un seul endroit : les entreprises peuvent rechercher des produits et services, trouver des fournisseurs dans leur région et promouvoir leur propre activité.",
    },
  },
  {
    id: "tintim",
    name: "Tintim",
    featured: true,
    images: ["/images/projects/tintim.png"],
    technologies: ["Angular", "Typescript", "Git"],
    role: FRONT_END,
    description: {
      en: "Tintim is a mobile-first app that rewards users with points for their actions, with a simple and engaging experience.",
      pt: "O Tintim é um app pensado para o celular que recompensa os usuários com pontos pelas suas ações, com uma experiência simples e envolvente.",
      es: "Tintim es una app pensada para el móvil que recompensa a los usuarios con puntos por sus acciones, con una experiencia simple y atractiva.",
      fr: "Tintim est une application pensée pour le mobile qui récompense les utilisateurs avec des points pour leurs actions, avec une expérience simple et engageante.",
    },
  },
  {
    id: "papo",
    name: "PAPO",
    featured: true,
    images: ["/images/projects/papo.png"],
    technologies: ["Angular", "Typescript", "Git"],
    role: FRONT_END,
    description: {
      en: "PAPO offers assistance through voice commands and artificial intelligence, with an accessible interface designed for any user.",
      pt: "O PAPO oferece assistência por comando de voz e inteligência artificial, com uma interface acessível pensada para qualquer pessoa.",
      es: "PAPO ofrece asistencia mediante comandos de voz e inteligencia artificial, con una interfaz accesible pensada para cualquier persona.",
      fr: "PAPO propose une assistance par commande vocale et intelligence artificielle, avec une interface accessible pensée pour tous.",
    },
  },
  {
    id: "institute-qr",
    name: "Institute QR",
    featured: true,
    images: ["/images/projects/institute-qr.png"],
    technologies: ["Angular", "Typescript", "Git"],
    role: FRONT_END,
    description: {
      en: "Institute QR (Universidade QR) is a corporate university platform focused on authority, innovation, emotion and connection in online learning.",
      pt: "O Instituto QR (Universidade QR) é uma plataforma de universidade corporativa com foco em autoridade, inovação, emoção e conexão no ensino online.",
      es: "Institute QR (Universidade QR) es una plataforma de universidad corporativa centrada en autoridad, innovación, emoción y conexión en la enseñanza en línea.",
      fr: "Institute QR (Universidade QR) est une plateforme d'université d'entreprise axée sur l'autorité, l'innovation, l'émotion et la connexion dans l'apprentissage en ligne.",
    },
  },
];

export const featuredProjects = (
  projects.some((p) => p.featured)
    ? projects.filter((p) => p.featured)
    : projects
).slice(0, 4);
