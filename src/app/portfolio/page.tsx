"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import "../home.css";

type WorkProject = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  cta: string;
};

type Detail = { highlights: string[]; stack: string[] };

type More = {
  name: string;
  category: string;
  description: string;
  result: string;
  url: string;
  cta: string;
};

const projects = [
  {
    slug: "bjj-champ",
    image: "/bjjchamp/bjjchamp-social.webp",
    href: "https://bjjchamp.net",
  },
  {
    slug: "jfit",
    image: "/jfit/jfit-social.webp",
    href: "https://jackiesouto.com",
  },
  {
    slug: "fructus",
    image: "/fructus/fructus-social.webp",
    href: "/fructus",
  },
  { slug: "veni", image: "/veni/veni-social.webp", href: null },
] as const;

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

        {projects.map((meta, i) => {
          const project = work[i];
          if (!project) return null;
          const detail = details[i];
          const external = meta.href?.startsWith("http");
          const image = (
            <Image
              src={meta.image}
              alt={`${project.name}: ${project.tagline}`}
              width={2688}
              height={1512}
              sizes="(max-width: 1240px) 92vw, 1200px"
              priority={i === 0}
            />
          );

          return (
            <section className="bl-pj" id={meta.slug} key={meta.slug}>
              <div className="bl-wrap">
                {meta.href ? (
                  external ? (
                    <a
                      className="bl-media"
                      href={meta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={project.cta || project.name}
                    >
                      {image}
                    </a>
                  ) : (
                    <Link
                      className="bl-media"
                      href={meta.href}
                      aria-label={project.cta || project.name}
                    >
                      {image}
                    </Link>
                  )
                ) : (
                  <div className="bl-media">{image}</div>
                )}

                <div className="bl-pj-body">
                  <div className="bl-pj-main">
                    <h2 className="bl-display">{project.name}</h2>
                    <p className="bl-pj-tag">{project.tagline}</p>
                    <p className="bl-pj-desc">{project.description}</p>
                    {meta.href && project.cta ? (
                      external ? (
                        <a
                          className="bl-link bl-link--drawn bl-pj-link"
                          href={meta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.cta}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          className="bl-link bl-link--drawn bl-pj-link"
                          href={meta.href}
                        >
                          {project.cta}
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      )
                    ) : null}
                  </div>

                  <div className="bl-pj-side">
                    {detail ? (
                      <>
                        <h3>{t("portfolio.does")}</h3>
                        <ul className="bl-checks">
                          {detail.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                    <ul className="bl-tags" aria-label={project.name}>
                      {[...project.tags, ...(detail?.stack ?? [])].map(
                        (tag) => (
                          <li key={tag}>{tag}</li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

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
