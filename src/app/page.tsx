"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import "./home.css";

type Project = {
  name: string;
  company: string;
  text: string;
  result: string;
};

const projectImages = [
  {
    src: "/images/bjjchampHome.png",
    w: 2740,
    h: 1570,
  },
  {
    src: "/images/jackieHome.png",
    w: 1247,
    h: 849,
  },
  {
    src: "/images/souteDocesHome.png",
    w: 1780,
    h: 1174,
  },
];

// Fallbacks when a locale has no `testimonials.items` array.
const fallbackProjects: Project[] = [
  {
    name: "BJJ Championship",
    company: "World BJJ Championships",
    text: "The BJJChamp platform now handles 10K+ monthly users with real-time data and complex role-based permissions. Outstanding product engineering.",
    result: "10K+ Monthly Users",
  },
  {
    name: "Jackie Souto",
    company: "Jackie Souto Academy",
    text: "Ismael built a complete SaaS platform for my academy with payment integration, course management, and user authentication. The technical execution was flawless.",
    result: "300+ Active Students",
  },
  {
    name: "Soute Doces",
    company: "E-commerce Platform",
    text: "The performance optimization for our e-commerce platform was incredible. 90+ Lighthouse scores and sales increased by 180%.",
    result: "180% Sales Increase",
  },
];

const stack = [
  ["Next.js", "Production-grade React framework for modern web apps"],
  ["TypeScript", "Type-safe code for enterprise reliability"],
  ["PostgreSQL", "Enterprise database for scalable data architecture"],
  ["Node.js", "High-performance server-side JavaScript runtime"],
  ["Tailwind CSS", "Utility-first CSS for rapid UI development"],
  ["Prisma + Neon", "Type-safe ORM with serverless Postgres"],
  ["AI Integration", "OpenAI & Anthropic APIs for intelligent features"],
  ["Vercel", "Edge deployment for optimal performance"],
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

/** Heading with the last word of the first part, or a second part, in italic accent. */
function Heading({ lead, accent }: { lead: string; accent?: string }) {
  return (
    <>
      {lead} {accent ? <em>{accent}</em> : null}
    </>
  );
}

/**
 * The page's one dealt moment: the founder statement takes ink word by word
 * as its section scrolls through the viewport. Everything reads fully inked
 * until JS runs, and under reduced motion.
 */
function InkStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = Array.from(el.querySelectorAll<HTMLElement>(".w"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the paragraph's top enters at 85% of the viewport, 1 when
      // its bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45 - rect.height;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <p ref={ref} className="bl-ink">
      {text.split(" ").map((word, i) => (
        <React.Fragment key={i}>
          <span className="w on">{word}</span>{" "}
        </React.Fragment>
      ))}
    </p>
  );
}

export default function Home() {
  const { t } = useLanguage();

  const translated = t("testimonials.items");
  const projects: Project[] = Array.isArray(translated)
    ? (translated as Project[])
    : fallbackProjects;
  // Order for the layout: the BJJChamp platform leads, so pick it by name.
  const ordered = [
    projects.find((p) => /bjj/i.test(p.name)),
    projects.find((p) => /jackie/i.test(p.name)),
    projects.find((p) => /soute doces|doces/i.test(p.name)),
  ].map((p, i) => p ?? projects[i] ?? fallbackProjects[i]);

  const altList = t("home.projectAlts");
  const alts: string[] = Array.isArray(altList)
    ? altList
    : [
        "BJJChamp platform home page",
        "Jackie Souto Academy website",
        "Soute Doces e-commerce home page",
      ];
  // projectAlts is written in the same order as the locale's testimonials
  // (Jackie, BJJChamp, Soute Doces); remap to the layout order.
  const altFor = [alts[1], alts[0], alts[2]];

  const heroWords = String(t("hero.title")).split(" ");
  const heroLead = heroWords.slice(0, -1).join(" ");
  const heroAccent = heroWords.slice(-1)[0];

  const guarantees = t("cta.guarantees");
  const guaranteeList: string[] = Array.isArray(guarantees)
    ? guarantees
    : ["Based in Auckland, NZ", "US clients welcome", "Free strategy call"];

  const [feature, ...pair] = ordered;

  return (
    <div className="bl" suppressHydrationWarning>
      <main>
        {/* Hero: alone on the first screen */}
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
                <p className="bl-enter" style={{ ["--i" as string]: 1 }}>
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
                <ul
                  className="bl-facts bl-enter"
                  style={{ ["--i" as string]: 3 }}
                >
                  <li>{t("hero.socialProof.leadership")}</li>
                  <li>{t("hero.socialProof.champion")}</li>
                  <li>{t("hero.socialProof.global")}</li>
                </ul>
              </div>
              <div
                className="bl-media bl-hero-shot bl-enter"
                style={{ ["--i" as string]: 2 }}
              >
                <Image
                  src="/images/blazeFitnessHome.png"
                  alt={t("home.heroAlt")}
                  width={2176}
                  height={1266}
                  sizes="(max-width: 1023px) 92vw, 720px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Work: three real platforms, three compositions */}
        <section className="bl-sec" id="work">
          <div className="bl-wrap">
            <div className="bl-head">
              <h2 className="bl-display bl-h2">
                <Heading
                  lead={t("home.work.title")}
                  accent={t("home.work.titleHighlight")}
                />
              </h2>
              <Link
                href="/portfolio"
                className="bl-link bl-link--drawn"
                style={{ fontWeight: 550 }}
              >
                {t("home.work.viewAll")} →
              </Link>
            </div>

            <Link href="/portfolio" className="bl-feature bl-card-link">
              <div className="bl-media">
                <Image
                  src={projectImages[0].src}
                  alt={altFor[0]}
                  width={projectImages[0].w}
                  height={projectImages[0].h}
                  sizes="(max-width: 1023px) 92vw, 720px"
                />
              </div>
              <div className="bl-case">
                <blockquote className="bl-quote">“{feature.text}”</blockquote>
                <div className="bl-who">
                  <strong>{feature.name}</strong>
                  <span>{feature.company}</span>
                </div>
                <span className="bl-result bl-mono">{feature.result}</span>
              </div>
            </Link>

            <div className="bl-pair">
              {pair.map((project, i) => (
                <Link href="/portfolio" className="bl-card" key={project.name}>
                  <div className="bl-media">
                    <Image
                      src={projectImages[i + 1].src}
                      alt={altFor[i + 1]}
                      width={projectImages[i + 1].w}
                      height={projectImages[i + 1].h}
                      sizes="(max-width: 767px) 92vw, 576px"
                    />
                  </div>
                  <div>
                    <blockquote className="bl-quote">
                      “{project.text}”
                    </blockquote>
                    <div className="bl-who">
                      <strong>{project.name}</strong>
                      <span>{project.company}</span>
                    </div>
                    <span className="bl-result bl-mono">{project.result}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Services: a ruled list, not a card grid */}
        <section className="bl-sec" id="services">
          <div className="bl-wrap">
            <div className="bl-head">
              <h2 className="bl-display bl-h2">
                <Heading
                  lead={t("services.title")}
                  accent={t("services.titleHighlight")}
                />
              </h2>
              <p className="bl-lede" style={{ margin: 0 }}>
                {t("services.description")}
              </p>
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

        {/* Founder: the dealt moment lives here */}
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
                <h2 className="bl-display bl-h2" style={{ maxWidth: "16ch" }}>
                  <Heading
                    lead={t("home.about.title")}
                    accent={t("home.about.titleHighlight")}
                  />
                </h2>
                <InkStatement text={t("services.conversion.description")} />
                <Link
                  href="/about"
                  className="bl-link bl-link--drawn"
                  style={{ fontWeight: 550 }}
                >
                  {t("home.about.cta")} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stack: a spec sheet in plain type */}
        <section className="bl-sec" id="stack">
          <div className="bl-wrap">
            <div className="bl-stack">
              <div className="bl-stack-intro">
                <h2 className="bl-display bl-h2">
                  <Heading
                    lead={t("home.stack.title")}
                    accent={t("home.stack.titleHighlight")}
                  />
                </h2>
                <p className="bl-lede" style={{ margin: 0 }}>
                  {t("technologies.description")}
                </p>
              </div>
              <dl className="bl-specs">
                {stack.map(([name, description]) => (
                  <div className="bl-spec" key={name}>
                    <dt className="bl-mono">{name}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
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
                <ArrowRight size={18} aria-hidden="true" />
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
