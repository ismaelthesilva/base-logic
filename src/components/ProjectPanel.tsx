import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { techs, type ProjectMeta } from "@/lib/projects";

type Props = {
  meta: ProjectMeta;
  name: string;
  tagline: string;
  description: string;
  builtWith: string;
  visitLabel: string;
  highlights?: string[];
  highlightsLabel?: string;
  caseHref?: string;
  caseLabel?: string;
  priority?: boolean;
};

export function TechLogo({
  file,
  color,
  size = 16,
}: {
  file: string;
  color?: string;
  size?: number;
}) {
  return (
    <span
      className="bl-logo"
      aria-hidden="true"
      style={
        {
          width: size,
          height: size,
          "--src": `url(/logos/${file}.svg)`,
          ...(color ? { "--c": color } : {}),
        } as React.CSSProperties
      }
    />
  );
}

/** One product, painted in its own brand colours. Used on the home page and /portfolio. */
export default function ProjectPanel({
  meta,
  name,
  tagline,
  description,
  builtWith,
  visitLabel,
  highlights,
  highlightsLabel,
  caseHref,
  caseLabel,
  priority,
}: Props) {
  const style = {
    "--p-bg": meta.theme.bg,
    "--p-ink": meta.theme.ink,
    "--p-accent": meta.theme.accent,
  } as React.CSSProperties;

  return (
    <article className="bl-panel" id={meta.slug} style={style}>
      <a
        className="bl-panel-img"
        href={meta.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name}: ${meta.display}`}
      >
        <Image
          src={meta.image}
          alt={`${name}: ${tagline}`}
          width={2688}
          height={1512}
          sizes="(max-width: 1240px) 92vw, 1150px"
          priority={priority}
        />
      </a>

      <div className="bl-panel-body">
        <div className="bl-panel-main">
          <h3 className="bl-display">{name}</h3>
          <p className="bl-panel-tag">{tagline}</p>
          <p className="bl-panel-desc">{description}</p>
        </div>

        <div className="bl-panel-stack">
          <h4>{builtWith}</h4>
          <ul>
            {meta.stack.map((id) => {
              const tech = techs[id];
              return (
                <li key={id}>
                  <TechLogo file={tech.file} color={tech.color} />
                  {tech.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="bl-panel-cta">
          <a
            className="bl-panel-btn"
            href={meta.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              <small>{visitLabel}</small>
              {meta.display.split("/")[0]}
              <wbr />/{meta.display.split("/")[1]}
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          {caseHref && caseLabel ? (
            <Link className="bl-panel-case" href={caseHref}>
              {caseLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        {highlights && highlights.length ? (
          <div className="bl-panel-does">
            {highlightsLabel ? <h4>{highlightsLabel}</h4> : null}
            <ul>
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
