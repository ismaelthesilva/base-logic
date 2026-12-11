"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import "../home.css";
import "../inner.css";

// Disable static generation for this page
export const dynamic = "force-dynamic";

const journey = [
  {
    title: "Community Leadership",
    period: "20+ years",
    description:
      "Built elite soft skills as Pastor and Community Leader: empathy, communication, crisis management, and understanding human needs.",
  },
  {
    title: "World Champion",
    period: "2x world titles",
    description:
      "Brazilian Jiu-Jitsu World Champion demonstrating discipline, focus, and performance under pressure, skills that translate directly to product development.",
  },
  {
    title: "Product Engineering",
    period: "Present",
    description:
      "Full Stack Product Engineer combining technical expertise with deep understanding of user psychology and business strategy.",
  },
  {
    title: "Base Logic Labs",
    period: "Founder",
    description:
      "Leading studio that bridges Silicon Valley engineering with sales psychology, serving global clients from New Zealand.",
  },
];

const services = [
  {
    title: "Custom SaaS Development",
    description:
      "End-to-end MVP building using the T3 Stack or Next.js ecosystem. Focus on Vertical SaaS for niche industries.",
    features: [
      "Full-Stack Next.js Applications",
      "PostgreSQL Database Architecture",
      "Stripe & Payment Integration",
      "Role-Based Access Control (RBAC)",
      "API Design & Development",
      "Scalable Cloud Infrastructure",
    ],
  },
  {
    title: "AI & Automation Integration",
    description:
      "Implementing LLMs (OpenAI/Anthropic) for RAG pipelines, chatbots, and automated business workflows.",
    features: [
      "Custom AI Chatbots",
      "RAG Pipeline Development",
      "Business Process Automation",
      "OpenAI & Anthropic Integration",
      "Intelligent Document Processing",
      "AI-Enhanced User Experiences",
    ],
  },
  {
    title: "Conversion-Driven UI/UX",
    description:
      "Auditing and rebuilding interfaces specifically to increase user retention and sales by combining code with copywriting psychology.",
    features: [
      "Conversion Rate Optimization",
      "Psychology-Driven Design",
      "A/B Testing Implementation",
      "User Journey Mapping",
      "Persuasive Copywriting",
      "Analytics & Performance Tracking",
    ],
  },
];

const values = [
  {
    title: "Business-First Mindset",
    description:
      "Every technical decision is a business decision. I build solutions that drive measurable ROI and solve real problems.",
  },
  {
    title: "Global Perspective",
    description:
      "Experience across NZ, Brazil, and USA means I understand diverse markets and can work seamlessly with international teams.",
  },
  {
    title: "Product Excellence",
    description:
      "Combining technical expertise with psychology and pedagogy to create products that people actually want to use.",
  },
];

export default function About() {
  return (
    <div className="bl" suppressHydrationWarning>
      <main>
        <section className="bl-pf-head">
          <div className="bl-wrap">
            <h1 className="bl-display bl-enter">
              The Man Behind <em>The Code</em>
            </h1>
            <p className="bl-lede bl-enter" style={{ ["--i" as string]: 1 }}>
              Full Stack Product Engineer meets 20+ years of leadership
              experience and world-class discipline.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-about bl-about--top">
              <div className="bl-media bl-portrait">
                <Image
                  src="/images/isma-profile21.jpg"
                  alt="Ismael Silva, Founder of Base Logic Labs"
                  width={1000}
                  height={1000}
                  sizes="(max-width: 767px) 70vw, 460px"
                  priority
                />
              </div>
              <div className="bl-about-copy bl-prose">
                <h2 className="bl-display bl-h2">
                  From Community Leader to <em>Product Engineer</em>
                </h2>
                <p>
                  I&apos;m not your typical developer. Before writing my first
                  line of code, I spent{" "}
                  <strong>20 years as a Pastor and Community Leader</strong>,
                  developing elite soft skills that most engineers never
                  acquire: empathy, communication, crisis management, and the
                  ability to understand what people truly need, not just what
                  they say they want.
                </p>
                <p>
                  This unique background gives me an{" "}
                  <strong>unfair advantage</strong> in product engineering. I
                  don&apos;t just build features, I architect solutions that
                  solve real human problems. My time leading communities taught
                  me how to identify pain points, manage stakeholder
                  expectations, and deliver results under pressure.
                </p>
                <h3>The Product Mindset</h3>
                <p>
                  To me, <strong>code is a tool to solve human problems</strong>
                  . Every line I write is informed by pedagogy and deep user
                  journey understanding. I approach development with the same
                  care I brought to helping people navigate life&apos;s
                  challenges, with empathy, strategic thinking, and a focus on
                  outcomes.
                </p>
                <h3>Discipline Under Pressure</h3>
                <p>
                  I&apos;m also a{" "}
                  <strong>2x World Brazilian Jiu-Jitsu Champion</strong>. This
                  isn&apos;t just a cool fact. It demonstrates discipline,
                  focus, and the ability to perform under immense pressure. In
                  both BJJ and product development, success comes from strategy,
                  persistence, and the mental toughness to push through when
                  things get difficult.
                </p>
                <h3>Global Perspective, Remote Ready</h3>
                <p>
                  Having lived and worked in{" "}
                  <strong>New Zealand, Brazil, and the United States</strong>, I
                  bring a truly global perspective to every project. I&apos;m
                  comfortable working across time zones and cultures, making me
                  the ideal technical partner for distributed teams and
                  international projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Journey */}
        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  My <em>Journey</em>
                </h2>
                <p className="bl-lede">
                  From community leadership to world-class product engineering.
                </p>
              </div>
            </div>
            <ol className="bl-steps">
              {journey.map((step, i) => (
                <li className="bl-step" key={step.title}>
                  <span className="bl-step-no" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="bl-display">{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="bl-step-meta">{step.period}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What I build */}
        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  What I <em>Build</em>
                </h2>
                <p className="bl-lede">
                  Specialized solutions that combine technical excellence with
                  business strategy.
                </p>
              </div>
              <Link
                href="/services"
                className="bl-link bl-link--drawn"
                style={{ fontWeight: 600 }}
              >
                All services →
              </Link>
            </div>
            <ul className="bl-services">
              {services.map((service) => (
                <li className="bl-service" key={service.title}>
                  <h3 className="bl-display">{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Values */}
        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  Core <em>Values</em>
                </h2>
                <p className="bl-lede">
                  The principles that guide everything I build.
                </p>
              </div>
            </div>
            <ul className="bl-cols">
              {values.map((value) => (
                <li key={value.title}>
                  <h3 className="bl-display">{value.title}</h3>
                  <p>{value.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bl-sec bl-close">
          <div className="bl-wrap">
            <h2 className="bl-display">
              Let&apos;s Build Something <em>Exceptional</em>
            </h2>
            <p className="bl-lede">
              Ready to work with a Product Engineer who understands both code
              and business strategy?
            </p>
            <div className="bl-close-row">
              <Link href="/contact" className="bl-btn bl-btn--solid">
                Book Strategy Call
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/portfolio" className="bl-btn bl-btn--ghost">
                View Portfolio
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <DeveloperFooter />
    </div>
  );
}
