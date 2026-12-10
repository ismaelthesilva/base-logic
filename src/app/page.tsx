"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import "./home.css";

type WorkProject = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  cta: string;
};

type StackItem = { name: string; description: string };

// Assets and routing live here; the copy lives in the locale files.
const workMeta = [
  { slug: "bjj-champ", image: "/bjjchamp/bjjchamp-social.webp" },
  { slug: "jfit", image: "/jfit/jfit-social.webp" },
  { slug: "fructus", image: "/fructus/fructus-social.webp" },
  { slug: "veni", image: "/veni/veni-social.webp" },
] as const;

// `color` undefined = monochrome mark that follows the theme ink.
const stackLogos: Record<string, { file: string; color?: string }> = {
  "Next.js": { file: "nextdotjs" },
  TypeScript: { file: "typescript", color: "#3178c6" },
  "Node.js": { file: "nodedotjs", color: "#5fa04e" },
  PostgreSQL: { file: "postgresql", color: "#4169e1" },
  Prisma: { file: "prisma" },
  Neon: { file: "neon", color: "#2fbf85" },
  "Tailwind CSS": { file: "tailwindcss", color: "#06b6d4" },
  Stripe: { file: "stripe", color: "#635bff" },
  Supabase: { file: "supabase", color: "#3fcf8e" },
  Vercel: { file: "vercel" },
  Anthropic: { file: "anthropic" },
  GitHub: { file: "github" },
};

const fallbackWork: WorkProject[] = [
  {
    name: "BJJ Champ",
    tagline: "Train smarter. Compete longer.",
    description:
      "Strength, recovery and game plans for BJJ athletes, built around the method of 2× BJJ World Champion Ismael Silva.",
    tags: ["Vertical SaaS", "iOS · Android"],
    cta: "Visit bjjchamp.net",
  },
  {
    name: "JFit",
    tagline: "Your workouts. Your weights. Your data.",
    description: "The training app for lifters and their trainers.",
    tags: ["Fitness SaaS", "iOS · Android"],
    cta: "Visit jackiesouto.com",
  },
  {
    name: "Fructus",
    tagline: "Beautiful, simple and private.",
    description: "A multi-currency investment tracker.",
    tags: ["Fintech", "Web · iOS · Android"],
    cta: "Explore Fructus",
  },
  {
    name: "Veni Bible Study",
    tagline: "Scripture, study and resources in one place.",
    description: "A Bible study app for modern disciples.",
    tags: ["Faith + study", "iOS · Android"],
    cta: "",
  },
];

const fallbackStack: StackItem[] = [
  { name: "Next.js", description: "Production-grade React framework" },
  { name: "TypeScript", description: "Type-safe code for reliability" },
  { name: "Node.js", description: "Server-side JavaScript runtime" },
  { name: "PostgreSQL", description: "Enterprise database" },
  { name: "Prisma", description: "Type-safe ORM" },
  { name: "Neon", description: "Serverless Postgres" },
  { name: "Tailwind CSS", description: "Utility-first CSS" },
  { name: "Stripe", description: "Payment infrastructure" },
  { name: "Supabase", description: "Auth, storage and real-time" },
  { name: "Vercel", description: "Edge deployment" },
  { name: "Anthropic", description: "Claude API for AI features" },
  { name: "GitHub", description: "Source control and CI" },
];

const serviceKeys = ["fullStack", "conversion", "speed"] as const;

const fallbackFeatures: Record<(typeof serviceKeys)[number], string[]> = {
  fullStack: [
    "Next.js & React",
    "Node.js Backend",
    "PostgreSQL Database",
    "API Design",
  ],
  conversion: [
    "Psychology-Driven UX",
    "User Retention Strategies",
    "Conversion Optimization",
    "A/B Testing Framework",
  ],
  speed: [
    "Rapid MVP Development",
    "AI-Enhanced Workflows",
    "Agile Methodology",
    "Continuous Deployment",
  ],
};

/** Heading with an optional second part in the accent colour. */
function Heading({ lead, accent }: { lead: string; accent?: string }) {
  return (
    <>
      {lead} {accent ? <em>{accent}</em> : null}
    </>
  );
}

export default function Home() {
  const { t } = useLanguage();

  const translatedWork = t("home.work.projects");
  const work: WorkProject[] = Array.isArray(translatedWork)
    ? (translatedWork as WorkProject[])
    : fallbackWork;

  const translatedStack = t("home.stack.items");
  const stack: StackItem[] = Array.isArray(translatedStack)
    ? (translatedStack as StackItem[])
    : fallbackStack;

  const heroWords = String(t("hero.title")).split(" ");
  const heroLead = heroWords.slice(0, -1).join(" ");
  const heroAccent = heroWords.slice(-1)[0];

  const guarantees = t("cta.guarantees");
  const guaranteeList: string[] = Array.isArray(guarantees)
    ? guarantees
    : ["Based in Auckland, NZ", "US clients welcome", "Free strategy call"];

  return (
    <div className="bl" suppressHydrationWarning>
      <main>
        {/* Hero: the title leads, the shipped products sit beside the pitch */}
        <section className="bl-hero">
          <div className="bl-wrap">
            <h1
              className="bl-display bl-enter"
              style={{ ["--i" as string]: 0 }}
            >
              {heroLead} <em>{heroAccent}</em>
            </h1>

            <div className="bl-hero-grid">
              <div className="bl-hero-copy">
                <p
                  className="bl-lede bl-enter"
                  style={{ ["--i" as string]: 1 }}
                >
                  {t("hero.description")}
                </p>
                <div
                  className="bl-actions bl-enter"
                  style={{ ["--i" as string]: 2 }}
                >
                  <Link href="/portfolio" className="bl-btn bl-btn--solid">
                    {t("hero.ctaPrimary")}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="bl-btn bl-btn--ghost">
                    {t("hero.ctaSecondary")}
                  </Link>
                </div>
              </div>

              <ul
                className="bl-index bl-enter"
                style={{ ["--i" as string]: 3 }}
              >
                {workMeta.map((meta, i) => {
                  const project = work[i] ?? fallbackWork[i];
                  return (
                    <li key={meta.slug}>
                      <Link href={`/portfolio#${meta.slug}`}>
                        <strong>{project.name}</strong>
                        <span>{project.tags[0]}</span>
                        <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <ul className="bl-facts">
              <li>{t("hero.socialProof.leadership")}</li>
              <li>{t("hero.socialProof.champion")}</li>
              <li>{t("hero.socialProof.global")}</li>
            </ul>
          </div>
        </section>

        {/* Work: one image per product */}
        <section className="bl-sec" id="work">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  <Heading
                    lead={t("home.work.title")}
                    accent={t("home.work.titleHighlight")}
                  />
                </h2>
                <p className="bl-lede">{t("home.work.intro")}</p>
              </div>
              <Link
                href="/portfolio"
                className="bl-link bl-link--drawn"
                style={{ fontWeight: 600 }}
              >
                {t("home.work.viewAll")} →
              </Link>
            </div>

            <ul className="bl-work-grid">
              {workMeta.map((meta, i) => {
                const project = work[i] ?? fallbackWork[i];
                return (
                  <li className="bl-work-item" key={meta.slug}>
                    <Link
                      href={`/portfolio#${meta.slug}`}
                      className="bl-media"
                      aria-label={`${project.name}: ${project.tagline}`}
                    >
                      <Image
                        src={meta.image}
                        alt={`${project.name}: ${project.tagline}`}
                        width={2688}
                        height={1512}
                        sizes="(max-width: 767px) 92vw, 580px"
                      />
                    </Link>
                    <div>
                      <h3 className="bl-display">{project.name}</h3>
                      <p>{project.tagline}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Services: a ruled list */}
        <section className="bl-sec" id="services">
          <div className="bl-wrap">
            <div className="bl-head">
              <h2 className="bl-display bl-h2">
                <Heading
                  lead={t("services.title")}
                  accent={t("services.titleHighlight")}
                />
              </h2>
              <p className="bl-lede">{t("services.description")}</p>
            </div>
            <ul className="bl-services">
              {serviceKeys.map((key) => {
                const features = t(`services.${key}.features`);
                return (
                  <li className="bl-service" key={key}>
                    <h3 className="bl-display">{t(`services.${key}.title`)}</h3>
                    <p>{t(`services.${key}.description`)}</p>
                    <ul>
                      {(Array.isArray(features)
                        ? (features as string[])
                        : fallbackFeatures[key]
                      ).map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Founder */}
        <section className="bl-sec" id="about">
          <div className="bl-wrap">
            <div className="bl-about">
              <div className="bl-media bl-portrait">
                <Image
                  src="/images/isma-profile21.jpg"
                  alt={t("home.about.alt")}
                  width={1000}
                  height={1000}
                  sizes="(max-width: 767px) 70vw, 380px"
                />
              </div>
              <div className="bl-about-copy">
                <h2 className="bl-display bl-h2">
                  <Heading
                    lead={t("home.about.title")}
                    accent={t("home.about.titleHighlight")}
                  />
                </h2>
                <p className="bl-statement">
                  {t("services.conversion.description")}
                </p>
                <Link
                  href="/about"
                  className="bl-link bl-link--drawn"
                  style={{ fontWeight: 600 }}
                >
                  {t("home.about.cta")} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stack: official marks, one cell each */}
        <section className="bl-sec" id="stack">
          <div className="bl-wrap">
            <div className="bl-head">
              <h2 className="bl-display bl-h2">
                <Heading
                  lead={t("home.stack.title")}
                  accent={t("home.stack.titleHighlight")}
                />
              </h2>
              <p className="bl-lede">{t("technologies.description")}</p>
            </div>
            <ul className="bl-stack-grid">
              {stack.map((tech) => {
                const logo = stackLogos[tech.name];
                return (
                  <li className="bl-tech" key={tech.name}>
                    {logo ? (
                      <span
                        className="bl-logo"
                        role="img"
                        aria-label={`${tech.name} logo`}
                        style={
                          {
                            "--src": `url(/logos/${logo.file}.svg)`,
                            ...(logo.color ? { "--c": logo.color } : {}),
                          } as React.CSSProperties
                        }
                      />
                    ) : null}
                    <strong>{tech.name}</strong>
                    <p>{tech.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Close */}
        <section className="bl-sec bl-close" id="contact">
          <div className="bl-wrap">
            <h2 className="bl-display">
              <Heading lead={t("cta.title")} accent={t("cta.titleHighlight")} />
            </h2>
            <p className="bl-lede">{t("cta.description")}</p>
            <div className="bl-close-row">
              <Link href="/contact" className="bl-btn bl-btn--solid">
                {t("cta.button")}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <span className="bl-note">{t("cta.urgency")}</span>
            </div>
            <ul className="bl-meta">
              {guaranteeList.map((guarantee) => (
                <li key={guarantee}>{guarantee}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
      <DeveloperFooter />
    </div>
  );
}
