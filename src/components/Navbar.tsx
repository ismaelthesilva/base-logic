"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogIn, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import "./navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Derive login state from the HttpOnly cookie via the /api/auth/me endpoint
    fetch("/api/auth/me")
      .then((r) => setIsLoggedIn(r.ok))
      .catch(() => setIsLoggedIn(false));
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {}
    setIsLoggedIn(false);
    setIsOpen(false);
    router.push("/");
  };

  const navigationLinks = [
    { name: t("nav.home") || "Home", href: "/" },
    { name: t("nav.about") || "About", href: "/about" },
    { name: t("nav.services") || "Services", href: "/services" },
    { name: t("nav.portfolio") || "Portfolio", href: "/portfolio" },
    { name: t("nav.contact") || "Contact", href: "/contact" },
  ];

  const current = (path: string): "page" | undefined =>
    pathname === path ? "page" : undefined;

  return (
    <nav className="bl-nav" aria-label="Main">
      <div className="bl-nav-row">
        <Link href="/" className="bl-nav-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ismacopyLogo.png" alt="" width={32} height={32} />
          <span>Base Logic</span>
        </Link>

        <div className="bl-nav-links">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              className="bl-nav-link"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="bl-nav-tools">
          <div className="bl-nav-desktop">
            <LanguageSwitcher />
            <ThemeToggle />
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="bl-nav-cta bl-nav-cta--ghost"
                >
                  <LayoutDashboard size={14} aria-hidden="true" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="bl-nav-cta bl-nav-cta--ghost"
                >
                  <LogOut size={14} aria-hidden="true" />
                  Logout
                </button>
              </>
            ) : (
              <Link href="/auth/login" className="bl-nav-cta">
                <LogIn size={14} aria-hidden="true" />
                Login
              </Link>
            )}
          </div>

          <div className="bl-nav-mobile">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              className="bl-nav-icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Menu size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="bl-nav-panel md:hidden">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              onClick={() => setIsOpen(false)}
              className="bl-nav-link"
            >
              {link.name}
            </Link>
          ))}
          {isLoggedIn ? (
            <>
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="bl-nav-cta bl-nav-cta--ghost"
              >
                <LayoutDashboard size={14} aria-hidden="true" />
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="bl-nav-cta bl-nav-cta--ghost"
              >
                <LogOut size={14} aria-hidden="true" />
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/auth/login"
              onClick={() => setIsOpen(false)}
              className="bl-nav-cta"
            >
              <LogIn size={14} aria-hidden="true" />
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
