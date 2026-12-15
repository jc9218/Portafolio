import { SITE_URL } from "@/config/site";
import {
  PersonalInfo,
  MetricItem,
  EducationInfo,
  LanguageProficiency,
} from "./types";

export const PERSONAL_INFO: PersonalInfo = {
  name: "Juan Camilo López Espitia",
  title: {
    es: "Desarrollador Full Stack & Líder Técnico",
    en: "Fullstack Developer & Technical Lead",
  },
  location: "Cali, Colombia",
  email: "juancamilolopez10a@gmail.com",
  linkedin: "https://linkedin.com/in/juan-camilo-lopez-espitia",
  github: "https://github.com/jc9218",
  website: SITE_URL,
  summary: {
    es: "Ingeniero de Sistemas con más de 10 años de experiencia en ingeniería de software, arquitectura web empresarial y liderazgo técnico en iniciativas de transformación digital. Especializado en el diseño y construcción de complejos ecosistemas modernos de comercio headless, plataformas CMS empresariales y arquitecturas desacopladas con Next.js, Ibexa DXP y Commerce Layer. Capacidad probada para liderar equipos multifuncionales (2-4 ingenieros), mitigar deuda técnica, alinear objetivos de negocio con software de alto rendimiento y desplegar canales transaccionales de pago de misión crítica para sistemas de alta disponibilidad y tráfico masivo.",
    en: "Systems Engineer with over 10 years of experience in software engineering, enterprise web architecture, and technical leadership for digital transformation initiatives. Specialized in the design and construction of complex modern headless commerce ecosystems, enterprise-grade CMS platforms, and decoupled architectures using Next.js, Ibexa DXP, and Commerce Layer. Proven ability to lead cross-functional engineering teams (2-4 developers), mitigate technical debt, align complex business goals with high-performing software design, and deploy mission-critical transactional checkout and payment pipelines for highly available, high-traffic systems.",
  },
};

export const METRICS_DATA: MetricItem[] = [
  {
    value: "10+",
    label: {
      es: "Años de Experiencia",
      en: "Years of Experience",
    },
    detail: {
      es: "Arquitectura web empresarial y desarrollo full-stack",
      en: "Enterprise web architecture & full-stack engineering",
    },
  },
  {
    value: "2 - 4",
    label: {
      es: "Ingenieros Liderados",
      en: "Engineers Mentored / Led",
    },
    detail: {
      es: "Liderazgo técnico ágil y revisión rigurosa de código",
      en: "Agile tech lead, mentoring & rigorous code reviews",
    },
  },
  {
    value: "99.9%",
    label: {
      es: "Disponibilidad y Resiliencia",
      en: "Uptime & High Availability",
    },
    detail: {
      es: "Sistemas tolerantes a fallos bajo picos intensos de tráfico",
      en: "Fault-tolerant architectures under intense traffic peaks",
    },
  },
  {
    value: {
      es: "Miles",
      en: "Thousands",
    },
    label: {
      es: "Transacciones Concurrentes",
      en: "Concurrent Purchases Handled",
    },
    detail: {
      es: "Pipelines de checkout y pago masivo de ticketing",
      en: "Mission-critical checkout & ticketing payment pipelines",
    },
  },
];

export const EDUCATION_DATA: EducationInfo = {
  degree: {
    es: "Ingeniero de Sistemas",
    en: "B.S. in Systems Engineering",
  },
  institution: "Universidad del Valle",
  year: "2017",
  location: "Cali, Colombia",
};

export const LANGUAGES_DATA: LanguageProficiency[] = [
  {
    name: {
      es: "Español",
      en: "Spanish",
    },
    level: {
      es: "Nativo",
      en: "Native",
    },
    detail: {
      es: "Lengua materna",
      en: "Native tongue",
    },
    proficiencyPercent: 100,
  },
  {
    name: {
      es: "Inglés",
      en: "English",
    },
    level: {
      es: "B2 Intermedio Alto",
      en: "B2 Upper-Intermediate",
    },
    detail: {
      es: "Comprensión fluida de documentación técnica, comunicación escrita asíncrona en equipos globales y participación en reuniones de seguimiento.",
      en: "Solid reading comprehension of technical documentation, async written collaboration in global teams, and participation in technical syncs.",
    },
    proficiencyPercent: 70,
  },
];
