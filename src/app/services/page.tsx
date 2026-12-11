"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import "../home.css";
import "../inner.css";

const differentiators = [
  {
    title: "Technical Excellence",
    description:
      "Enterprise-grade architecture using Next.js, TypeScript, and PostgreSQL.",
  },
  {
    title: "Business Strategy",
    description:
      "20+ years of leadership experience translates to products that drive ROI.",
  },
  {
    title: "Conversion Focus",
    description:
      "Psychology-driven design that increases user retention and revenue.",
  },
];

const services = [
  {
    title: "Custom SaaS Development",
    subtitle: "Vertical SaaS. Built to Scale.",
    description:
      "End-to-end MVP building using the T3 Stack or Next.js ecosystem. Specialized in Vertical SaaS solutions for niche industries with proven frameworks.",
    features: [
      "Next.js & React Applications",
      "PostgreSQL Database Architecture",
      "Role-Based Access Control (RBAC)",
      "Stripe Payment Integration",
      "RESTful API Design",
      "Cloud Deployment (Vercel/AWS)",
    ],
    deliverables: [
      "Production-ready MVP with scalable architecture",
      "Comprehensive API documentation",
      "Admin dashboard with analytics",
      "Automated testing and CI/CD pipeline",
    ],
    investment: "Starting at $8,000",
    timeline: "4-8 weeks",
    results: "Scalable platforms handling 10K+ users with 99.9% uptime",
  },
  {
    title: "AI & Automation Integration",
    subtitle: "Intelligent Workflows.",
    description:
      "Implementing LLMs (OpenAI/Anthropic) for RAG pipelines, chatbots, and automated business workflows that save time and increase efficiency.",
    features: [
      "Custom AI Chatbots",
      "RAG Pipeline Development",
      "OpenAI & Anthropic APIs",
      "Business Process Automation",
      "Document Intelligence",
      "AI-Enhanced User Experiences",
    ],
    deliverables: [
      "Production-ready AI integrations",
      "Custom-trained models for your data",
      "Automated workflow implementations",
      "Performance monitoring and optimization",
    ],
    investment: "Starting at $6,000",
    timeline: "3-6 weeks",
    results: "60% reduction in manual tasks, 3x faster customer support",
  },
  {
    title: "Conversion-Driven UI/UX",
    subtitle: "Psychology Meets Code.",
    description:
      "Auditing and rebuilding interfaces specifically to increase user retention and sales. Combining engineering excellence with copywriting psychology.",
    features: [
      "Conversion Rate Optimization",
      "Psychology-Driven Design",
      "A/B Testing Framework",
      "User Journey Mapping",
      "Persuasive Copywriting",
      "Analytics & Heat Mapping",
    ],
    deliverables: [
      "Complete UI/UX audit with actionable insights",
      "Redesigned high-converting interfaces",
      "A/B testing implementation and analysis",
      "Conversion-optimized copy and CTAs",
    ],
    investment: "Starting at $4,500",
    timeline: "2-4 weeks",
    results: "Average 150% increase in conversion rates within 60 days",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "Deep dive into your business, target audience, and goals to create a custom roadmap for success.",
    duration: "1 week",
  },
  {
    step: "02",
    title: "Design & Development",
    description:
      "Build your solution using proven frameworks and conversion-focused design principles.",
    duration: "2-4 weeks",
  },
  {
    step: "03",
    title: "Launch & Optimize",
    description:
      "Deploy your project with comprehensive testing, then continuously optimize for maximum results.",
    duration: "1 week + ongoing",
  },
];

const testimonials = [
  {
    name: "Jackie Souto",
    role: "BJJ World Champion & Coach",
    company: "Jackie Souto Academy",
    quote:
      "Ismael built a complete SaaS platform for my academy with payment integration, course management, and user authentication. His understanding of both the technical side and business strategy was invaluable.",
    results: "Full-featured academy platform with 300+ active students",
  },
  {
    name: "BJJ Championship",
    role: "Event Organizer",
    company: "World BJJ Championships",
    quote:
      "The BJJChamp platform Ismael architected now handles 10K+ monthly users with real-time data and complex role-based permissions. His product engineering mindset made all the difference.",
    results: "Scalable platform serving 10K+ users monthly",
  },
];

const guarantees = [
  {
    title: "100% Satisfaction Guarantee",
    description:
      "If you're not completely satisfied with the results, I'll work for free until you are, or refund your investment.",
  },
  {
    title: "On-Time Delivery",
    description:
      "Your project will be delivered on schedule, or you get 20% off your investment. No excuses, no delays.",
  },
  {
    title: "Performance Promise",
    description:
      "Your website will achieve 90+ Lighthouse performance scores and load in under 3 seconds, guaranteed.",
  },
];

export default function Services() {
  return (
    <div className="bl" suppressHydrationWarning>
      <main>
        <section className="bl-pf-head">
          <div className="bl-wrap">
            <h1 className="bl-display bl-enter">
              Product <em>Engineering</em>
            </h1>
            <p className="bl-lede bl-enter" style={{ ["--i" as string]: 1 }}>
              Specialized solutions that combine Silicon Valley engineering with
              revenue-focused strategy.
            </p>
            <div
              className="bl-actions bl-enter"
              style={{ ["--i" as string]: 2, marginTop: "2rem" }}
            >
              <Link href="/contact" className="bl-btn bl-btn--solid">
                Book Strategy Call
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-head">
              <h2 className="bl-display bl-h2">
                What makes Base Logic Labs <em>different?</em>
              </h2>
            </div>
            <ul className="bl-cols">
              {differentiators.map((item) => (
                <li key={item.title}>
                  <h3 className="bl-display">{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Offerings */}
        <section className="bl-sec" id="offerings">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  Three core <em>service offerings</em>
                </h2>
                <p className="bl-lede">
                  Each service is designed to solve specific business challenges
                  with measurable results. No cookie-cutter solutions, just
                  proven frameworks tailored to your needs.
                </p>
              </div>
            </div>

            <div className="bl-offers">
              {services.map((service) => (
                <article className="bl-offer" key={service.title}>
                  <header className="bl-offer-head">
                    <h3 className="bl-display">{service.title}</h3>
                    <p className="bl-offer-sub">{service.subtitle}</p>
                    <p className="bl-offer-desc">{service.description}</p>
                  </header>

                  <div className="bl-offer-lists">
                    <div>
                      <h4>What you get</h4>
                      <ul>
                        {service.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>Results you&apos;ll see</h4>
                      <ul>
                        {service.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <footer className="bl-offer-foot">
                    <dl>
                      <div>
                        <dt>Investment</dt>
                        <dd>{service.investment}</dd>
                      </div>
                      <div>
                        <dt>Timeline</dt>
                        <dd>{service.timeline}</dd>
                      </div>
                      <div>
                        <dt>Proven results</dt>
                        <dd>{service.results}</dd>
                      </div>
                    </dl>
                    <Link href="/contact" className="bl-btn bl-btn--solid">
                      Get started
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  My proven <em>3-step process</em>
                </h2>
                <p className="bl-lede">
                  From strategy to launch, every step is designed to maximize
                  your results and minimize your stress.
                </p>
              </div>
            </div>
            <ol className="bl-steps bl-steps--three">
              {processSteps.map((step) => (
                <li className="bl-step" key={step.step}>
                  <span className="bl-step-no" aria-hidden="true">
                    {step.step}
                  </span>
                  <h3 className="bl-display">{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="bl-step-meta">{step.duration}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Proof */}
        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  Real results from <em>real clients</em>
                </h2>
                <p className="bl-lede">
                  Don&apos;t just take my word for it. Here&apos;s what happens
                  when you work with someone who understands both technology and
                  psychology.
                </p>
              </div>
            </div>
            <ul className="bl-quotes">
              {testimonials.map((item) => (
                <li key={item.name}>
                  <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                  <p className="bl-quote-result">{item.results}</p>
                  <p className="bl-quote-who">
                    <strong>{item.name}</strong>
                    {item.role}, {item.company}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Guarantees */}
        <section className="bl-sec">
          <div className="bl-wrap">
            <div className="bl-head">
              <div className="bl-head-copy">
                <h2 className="bl-display bl-h2">
                  My iron-clad <em>guarantees</em>
                </h2>
                <p className="bl-lede">
                  I&apos;m so confident in my ability to deliver results that I
                  put my money where my mouth is.
                </p>
              </div>
            </div>
            <ul className="bl-cols">
              {guarantees.map((item) => (
                <li key={item.title}>
                  <h3 className="bl-display">{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bl-sec bl-close">
          <div className="bl-wrap">
            <h2 className="bl-display">
              Ready to build something <em>exceptional?</em>
            </h2>
            <p className="bl-lede">
              Partner with a Product Engineer who understands both code and
              business strategy. Let&apos;s architect your next big win.
            </p>
            <div className="bl-close-row">
              <Link href="/contact" className="bl-btn bl-btn--solid">
                Book Strategy Call
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <span className="bl-note">
                30-minute consultation · No pressure · Tailored solutions
              </span>
            </div>
            <ul className="bl-meta">
              <li>30-day post-launch support</li>
              <li>Performance optimization</li>
              <li>Strategy consultation</li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
      <DeveloperFooter />
    </div>
  );
}
