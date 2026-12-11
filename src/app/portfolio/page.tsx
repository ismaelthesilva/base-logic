"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import ProjectPanel from "@/components/ProjectPanel";
import { projects } from "@/lib/projects";
import "../home.css";

type WorkProject = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  cta: string;
};

type Detail = { highlights: string[] };

type More = {
  name: string;
  category: string;
  description: string;
  result: string;
  url: string;
  cta: string;
};

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

export default function Portfolio() {
  const { t } = useLanguage();

  const work = asArray<WorkProject>(t("home.work.projects"));
  const details = asArray<Detail>(t("portfolio.details"));
  const more = asArray<More>(t("portfolio.more"));

  const guarantees = t("cta.guarantees");
  const guaranteeList: string[] = Array.isArray(guarantees)
    ? guarantees
    : ["Based in Auckland, NZ", "US clients welcome", "Free strategy call"];

  return (
    <div className="bl" suppressHydrationWarning>
      <main>
        <section className="bl-pf-head">
          <div className="bl-wrap">
            <h1 className="bl-display bl-enter">{t("portfolio.title")}</h1>
            <p className="bl-lede bl-enter" style={{ ["--i" as string]: 1 }}>
              {t("portfolio.intro")}
            </p>
          </div>
        </section>

        <section className="bl-pf-panels">
          <div className="bl-wrap bl-panels">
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
                  highlights={details[i]?.highlights}
                  highlightsLabel={String(t("portfolio.does"))}
                  priority={i === 0}
                />
              );
            })}
          </div>
        </section>

        <section className="bl-sec" id="more">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">{t("portfolio.moreTitle")}</h2>
                <p className="bl-lede">{t("portfolio.moreIntro")}</p>
              </div>
            </div>
            <ul className="bl-other">
              {more.map((item) => (
                <li key={item.name}>
                  <h3 className="bl-display">
                    {item.name}
                    <small>{item.category}</small>
                  </h3>
                  <p>{item.description}</p>
                  <div className="bl-other-meta">
                    <span>{item.result}</span>
                    <a
                      className="bl-link bl-link--drawn"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ alignSelf: "flex-start" }}
                    >
                      {item.cta} →
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bl-sec bl-close" id="contact">
          <div className="bl-wrap">
            <h2 className="bl-display">
              {t("cta.title")} <em>{t("cta.titleHighlight")}</em>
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
