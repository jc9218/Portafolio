import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { SITE_URL } from "@/config/site";
import JsonLd from "@/components/JsonLd";
import { SeasonalTheme } from "@/components/SeasonalTheme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Juan Camilo López Espitia | Desarrollador Full Stack & Tech Lead",
    template: "%s | Juan Camilo López Espitia",
  },
  description:
    "Desarrollador Full Stack & Líder Técnico (+10 años) en Next.js, React, comercio headless (Ibexa DXP, Commerce Layer), IA y AWS. Colombia / Remoto.",
  applicationName: "Juan Camilo López Espitia Portfolio",
  authors: [{ name: "Juan Camilo López Espitia", url: SITE_URL }],
  generator: "Next.js",
  keywords: [
    "Juan Camilo López Espitia",
    "Desarrollador Full Stack",
    "Fullstack Developer",
    "Líder Técnico",
    "Technical Lead",
    "Ingeniero de Sistemas",
    "Software Architect",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Headless Commerce",
    "Comercio Headless",
    "Ibexa DXP",
    "Commerce Layer",
    "Contentful",
    "Arquitecturas Desacopladas",
    "PHP Symfony Laravel",
    "Python FastAPI",
    "Multimodal RAG",
    "Agentic Engineering",
    "AWS",
    "Vercel",
    "PostgreSQL",
    "Desarrollador Colombia",
    "Remote Senior Developer",
    "KOM Trainer",
    "Polyva",
  ],
  creator: "Juan Camilo López Espitia",
  publisher: "Juan Camilo López Espitia",
  category: "technology",
  classification: "Software Engineering & Full Stack Web Development Portfolio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Juan Camilo López Espitia | Desarrollador Full Stack & Tech Lead",
    description:
      "Desarrollador Full Stack & Líder Técnico (+10 años) en Next.js, React, comercio headless (Ibexa DXP, Commerce Layer), IA y cloud en AWS y Vercel.",
    url: SITE_URL,
    siteName: "Juan Camilo López Espitia | Portafolio Profesional",
    type: "profile",
    firstName: "Juan Camilo",
    lastName: "López Espitia",
    username: "jc9218",
    gender: "male",
    locale: "es_CO",
    alternateLocale: ["en_US", "es_ES"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Juan Camilo López Espitia | Desarrollador Full Stack & Tech Lead",
    description:
      "Desarrollador Full Stack & Líder Técnico (+10 años) en Next.js, Headless Commerce, Ibexa DXP, Commerce Layer, IA y arquitecturas cloud.",
    creator: "@jc9218",
  },
  other: {
    "geo.region": "CO",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem("portfolio_theme");var m=window.matchMedia("(prefers-color-scheme: dark)").matches;var r=(p==="light"||p==="dark")?p:(m?"dark":"light");var d=document.documentElement;d.dataset.theme=r;d.classList.toggle("dark",r==="dark");var valid={christmas:1,"new-year":1,halloween:1,valentine:1,"default":1};var q=new URLSearchParams(window.location.search).get("season");var s=(q&&Object.prototype.hasOwnProperty.call(valid,q))?q:"";if(!s){var parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Bogota",month:"numeric",day:"numeric"}).formatToParts(new Date());var mo=Number((parts.find(function(x){return x.type==="month";})||{}).value);var da=Number((parts.find(function(x){return x.type==="day";})||{}).value);if(mo===2&&da>=10&&da<=16)s="valentine";else if((mo===10&&da>=20)||(mo===11&&da<=2))s="halloween";else if(mo===12&&da>=1&&da<=26)s="christmas";else if((mo===12&&da>=27)||(mo===1&&da<=6))s="new-year";else s="default";}if(s&&s!=="default")d.dataset.season=s;else delete d.dataset.season;}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--md-surface)] text-[var(--md-on-surface)] antialiased selection:bg-[var(--md-primary-container)] selection:text-[var(--md-on-primary-container)] font-sans">
        <SeasonalTheme />
        <JsonLd />
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
