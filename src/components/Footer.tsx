"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bl-footer">
      <div className="bl-wrap bl-footer-row">
        <nav aria-label={t("footer.title")}>
          <Link href="/contact" className="bl-link">
            {t("footer.links.contact")}
          </Link>
          <Link href="/about" className="bl-link">
            {t("footer.links.about")}
          </Link>
          <Link href="/portfolio" className="bl-link">
            {t("footer.links.portfolio")}
          </Link>
        </nav>
        <span className="bl-credit">Base Logic Labs · Auckland, NZ</span>
      </div>
    </footer>
  );
}
