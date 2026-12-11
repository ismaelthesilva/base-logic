"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Filter,
  Megaphone,
  PenTool,
  Search,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import ProjectPanel, { TechLogo } from "@/components/ProjectPanel";
import { projects } from "@/lib/projects";
import "./home.css";

type WorkProject = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  cta: string;
};

type StackItem = { id: string; name: string; description: string };

// Brand marks for the Build group. `color` undefined = monochrome mark that
// follows the text colour.
const buildLogos: Record<string, { file: string; color?: string }> = {
  nextjs: { file: "nextdotjs" },
  typescript: { file: "typescript", color: "#3178c6" },
  rust: { file: "rust" },
  node: { file: "nodedotjs", color: "#5fa04e" },
  postgresql: { file: "postgresql", color: "#5b8def" },
  prisma: { file: "prisma" },
  neon: { file: "neon", color: "#34d59a" },
  tailwind: { file: "tailwindcss", color: "#06b6d4" },
  expo: { file: "expo" },
  ios: { file: "ios" },
  android: { file: "android", color: "#3ddc84" },
  stripe: { file: "stripe", color: "#8b84ff" },
  vercel: { file: "vercel" },
  cloudflare: { file: "cloudflare", color: "#f38020" },
  github: { file: "github" },
  anthropic: { file: "anthropic" },
};

// Growth tools: brand mark where one exists, otherwise a plain icon.
const growMarks: Record<
  string,
  { logo?: { file: string; color?: string }; icon?: LucideIcon }
> = {
  marketing: { icon: Megaphone },
  copy: { icon: PenTool },
  funnels: { icon: Filter },
  vsl: { icon: Clapperboard },
  meta: { logo: { file: "meta", color: "#3b8cff" } },
  seo: { icon: Search },
  hotmart: { icon: ShoppingCart },
  resend: { logo: { file: "resend" } },
};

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

function asArray<T>(value: unknown, fallback: T[] = []): T[] {
  return Array.isArray(value) ? (value as T[]) : fallback;
}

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

  const work = asArray<WorkProject>(t("home.work.projects"));
  const build = asArray<StackItem>(t("home.stack.build"));
  const grow = asArray<StackItem>(t("home.stack.grow"));
  const tape = asArray<string>(t("home.tape"), [
    "Rust",
    "iOS and Android",
    "Stripe",
    "Next.js",
    "Copywriting",
    "Digital Marketing",
  ]);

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
        {/* Hero: the title leads, the products move underneath */}
        <section className="bl-hero">
          <div className="bl-wrap">
            <h1 className="bl-display">
              <span
                className="bl-line bl-enter"
                style={{ ["--i" as string]: 0 }}
              >
                {heroLead}
              </span>
              <span
                className="bl-line bl-line--accent bl-enter"
                style={{ ["--i" as string]: 1 }}
              >
                {heroAccent}
              </span>
            </h1>

            <div className="bl-hero-row">
              <p className="bl-lede bl-enter" style={{ ["--i" as string]: 2 }}>
                {t("hero.description")}
              </p>
              <div
                className="bl-actions bl-enter"
                style={{ ["--i" as string]: 3 }}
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
          </div>

          <div
            className="bl-reel bl-enter"
            style={{ ["--i" as string]: 4 }}
            aria-label={String(t("home.work.title"))}
          >
            <div className="bl-reel-track">
              {[0, 1].map((copy) =>
                projects.map((meta, i) => {
                  const project = work[i];
                  const label = project
                    ? `${project.name}: ${project.tagline}`
                    : meta.slug;
                  return (
                    <Link
                      key={`${copy}-${meta.slug}`}
                      href={`#${meta.slug}`}
                      className="bl-media bl-reel-item"
                      aria-label={label}
                      aria-hidden={copy === 1 ? true : undefined}
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      <Image
                        src={meta.image}
                        alt={copy === 0 ? label : ""}
                        width={2688}
                        height={1512}
                        sizes="(max-width: 767px) 300px, 600px"
                        priority={copy === 0 && i < 2}
                      />
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Tape: what the studio does, always moving */}
        <div className="bl-tape" aria-hidden="true">
          <div className="bl-tape-track">
            {[0, 1, 2, 3].map((copy) => (
              <div className="bl-tape-group" key={copy}>
                {tape.map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Work: each product in its own colours */}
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

            <div className="bl-panels">
              {projects.map((meta, i) => {
                const project = work[i];
                if (!project) return null;
                return (
                  <ProjectPanel
                    key={meta.slug}
                    meta={meta}
                    name={project.name}
                    tagline={project.tagline}
                    description={project.description}
                    builtWith={String(t("home.work.builtWith"))}
                    visitLabel={String(t("home.work.visit"))}
                    caseHref={`/portfolio#${meta.slug}`}
                    caseLabel={String(t("home.work.caseStudy"))}
                  />
                );
              })}
            </div>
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
              {serviceKeys.map((key) => (
                <li className="bl-service" key={key}>
                  <h3 className="bl-display">{t(`services.${key}.title`)}</h3>
                  <p>{t(`services.${key}.description`)}</p>
                  <ul>
                    {asArray<string>(
                      t(`services.${key}.features`),
                      fallbackFeatures[key]
                    ).map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </li>
              ))}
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
                  sizes="(max-width: 767px) 70vw, 460px"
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

        {/* Stack: what we build with, and what we grow with */}
        <section className="bl-sec" id="stack">
          <div className="bl-wrap">
            <div className="bl-head">
              <h2 className="bl-display bl-h2">
                <Heading
                  lead={t("home.stack.title")}
                  accent={t("home.stack.titleHighlight")}
                />
              </h2>
              <p className="bl-lede">{t("home.stack.description")}</p>
            </div>

            <div className="bl-stack-group">
              <h3 className="bl-display">{t("home.stack.groupBuild")}</h3>
              <ul className="bl-stack-grid">
                {build.map((tech) => {
                  const logo = buildLogos[tech.id];
                  return (
                    <li className="bl-tech" key={tech.id}>
                      {logo ? (
                        <TechLogo
                          file={logo.file}
                          color={logo.color}
                          size={40}
                        />
                      ) : null}
                      <strong>{tech.name}</strong>
                      <p>{tech.description}</p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="bl-stack-group">
              <h3 className="bl-display">{t("home.stack.groupGrow")}</h3>
              <ul className="bl-stack-grid">
                {grow.map((tool) => {
                  const mark = growMarks[tool.id];
                  const Icon = mark?.icon;
                  return (
                    <li className="bl-tech" key={tool.id}>
                      {mark?.logo ? (
                        <TechLogo
                          file={mark.logo.file}
                          color={mark.logo.color}
                          size={40}
                        />
                      ) : Icon ? (
                        <span className="bl-tech-icon">
                          <Icon
                            size={40}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                      ) : null}
                      <strong>{tool.name}</strong>
                      <p>{tool.description}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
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
