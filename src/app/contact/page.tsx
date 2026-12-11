"use client";

// Disable static generation for this page to avoid context issues
export const dynamic = "force-dynamic";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Footer from "@/components/Footer";
import { DeveloperFooter } from "@/components/FooterDev";
import "../home.css";
import "../inner.css";

const fallbackFeatures = [
  "Free initial consultation",
  "Custom strategy development",
  "Fast response guaranteed",
  "Transparent pricing",
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<
    { type: "idle" } | { type: "success" } | { type: "error"; message: string }
  >({ type: "idle" });
  const { t } = useLanguage();

  const features = t("contact.features");
  const featureList: string[] = Array.isArray(features)
    ? (features as string[])
    : fallbackFeatures;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setIsSubmitting(true);
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus({
          type: "error",
          message: result.error ?? "Something went wrong. Please try again.",
        });
      } else {
        form.reset();
        setStatus({ type: "success" });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const info = [
    ["contact.info.email", "contact.info.values.email"],
    ["contact.info.phone", "contact.info.values.phone"],
    ["contact.info.location", "contact.info.values.location"],
    ["contact.info.availability", "contact.info.values.availability"],
  ] as const;

  return (
    <div className="bl" suppressHydrationWarning>
      <main>
        <section className="bl-pf-head">
          <div className="bl-wrap">
            <h1 className="bl-display bl-enter">{t("contact.title")}</h1>
            <p className="bl-lede bl-enter" style={{ ["--i" as string]: 1 }}>
              {t("contact.subtitle")}
            </p>
          </div>
        </section>

        <section className="bl-pf-panels">
          <div className="bl-wrap bl-contact">
            <form className="bl-form" onSubmit={handleSubmit}>
              <h2 className="bl-display">{t("contact.form.title")}</h2>

              <div className="bl-field-row">
                <div className="bl-field">
                  <label htmlFor="name">{t("contact.form.name")}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder={t("contact.form.namePlaceholder")}
                  />
                </div>
                <div className="bl-field">
                  <label htmlFor="email">{t("contact.form.email")}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder={t("contact.form.emailPlaceholder")}
                  />
                </div>
              </div>

              <div className="bl-field">
                <label htmlFor="phone">{t("contact.form.phone")}</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  placeholder={t("contact.form.phonePlaceholder")}
                />
              </div>

              <div className="bl-field">
                <label htmlFor="message">{t("contact.form.message")}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder={t("contact.form.messagePlaceholder")}
                />
              </div>

              <div className="bl-hp" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <button
                type="submit"
                className="bl-btn bl-btn--solid"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  t("contact.form.sending")
                ) : (
                  <>
                    <Send size={18} aria-hidden="true" />
                    {t("contact.form.submit")}
                  </>
                )}
              </button>

              <p
                className={`bl-form-status${
                  status.type === "error" ? " is-error" : ""
                }`}
                role="status"
                aria-live="polite"
              >
                {status.type === "success"
                  ? "Message sent. I will reply within 24 hours."
                  : status.type === "error"
                  ? status.message
                  : ""}
              </p>
            </form>

            <aside className="bl-contact-side">
              <h2 className="bl-display">{t("contact.info.title")}</h2>
              <dl className="bl-info">
                {info.map(([label, value]) => (
                  <div key={label}>
                    <dt>{t(label)}</dt>
                    <dd>{t(value)}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="bl-display">Why choose us?</h3>
              <ul className="bl-checklist">
                {featureList.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
      <DeveloperFooter />
    </div>
  );
}
