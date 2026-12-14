"use client";

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import NewTabHint from "./NewTabHint";

interface NavLink {
  href: string;
  label: string;
}

interface NavProps {
  activePage?: "colegios" | "empresas" | "salud" | null;
  sectionLinks?: NavLink[];
  mobileLinks?: NavLink[];
}

const DEMO_URL = "https://calendar.app.google/eM6oThKNK9euEWmg7";
const SCHOOL_LOGIN_URL = "https://school.muud.app/welcome";
const BUSINESS_LOGIN_URL = "https://business.muud.app";
const HEALTH_LOGIN_URL = "https://health.muud.app/";

export default function Nav({
  activePage = null,
  sectionLinks = [],
  mobileLinks,
}: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const loginRef = useRef<HTMLDivElement>(null);
  const loginTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDialogElement>(null);

  const t = useTranslations("nav");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!loginOpen) return;
    function closeOnOutsideClick(e: MouseEvent) {
      if (!loginRef.current?.contains(e.target as Node)) setLoginOpen(false);
    }
    document.addEventListener("click", closeOnOutsideClick);
    return () => document.removeEventListener("click", closeOnOutsideClick);
  }, [loginOpen]);

  function onLoginKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape" && loginOpen) {
      setLoginOpen(false);
      loginTriggerRef.current?.focus();
    }
  }

  function onLoginBlur(e: FocusEvent) {
    // relatedTarget is null when focus leaves the window; keep the menu open then.
    if (e.relatedTarget && !loginRef.current?.contains(e.relatedTarget as Node)) {
      setLoginOpen(false);
    }
  }

  // showModal() provides the focus trap, Escape, inert background and focus
  // restoration on close, all natively.
  function openMobileMenu() {
    mobileMenuRef.current?.showModal();
    setMobileOpen(true);
  }

  function closeMobileMenu() {
    mobileMenuRef.current?.close();
  }

  const mobile = mobileLinks ?? sectionLinks;

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <Link href="/" aria-label={t("home")}>
            <Image
              className="nav-logo"
              src="/brand/logo-muud.png"
              alt=""
              width={400}
              height={341}
              sizes="45px"
              preload
            />
          </Link>
          <div className="nav-center">
            <nav className="seg" aria-label={t("solutionsNav")}>
              <Link href="/colegios" className={activePage === "colegios" ? "active" : ""} aria-current={activePage === "colegios" ? "page" : undefined}>{t("schools")}</Link>
              <Link href="/empresas" className={activePage === "empresas" ? "active" : ""} aria-current={activePage === "empresas" ? "page" : undefined}>{t("business")}</Link>
              <Link href="/salud" className={activePage === "salud" ? "active" : ""} aria-current={activePage === "salud" ? "page" : undefined}>{t("health")}</Link>
            </nav>
            {sectionLinks.length > 0 && (
              <nav className="nav-links" aria-label={t("sectionsNav")}>
                {sectionLinks.map((l) => (
                  <a key={l.href} href={l.href}>{l.label}</a>
                ))}
              </nav>
            )}
          </div>
          <div className="nav-actions">
            <div
              ref={loginRef}
              className={`login${loginOpen ? " open" : ""}`}
              onKeyDown={onLoginKeyDown}
              onBlur={onLoginBlur}
            >
              <button
                ref={loginTriggerRef}
                type="button"
                className="login-trigger"
                aria-expanded={loginOpen}
                aria-controls="login-menu"
                onClick={() => setLoginOpen((o) => !o)}
              >
                {t("login")}
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="login-menu" id="login-menu">
                <a href={SCHOOL_LOGIN_URL}>
                  <span className="lm-ico" aria-hidden="true" style={{ background: "rgba(84,196,232,.16)" }}>🏫</span>
                  <span>{t("loginSchool")}<small>{t("loginSchoolDescription")}</small></span>
                </a>
                <a href={BUSINESS_LOGIN_URL}>
                  <span className="lm-ico" aria-hidden="true" style={{ background: "rgba(249,139,107,.16)" }}>💼</span>
                  <span>{t("loginBusiness")}<small>{t("loginBusinessDescription")}</small></span>
                </a>
                <a href={HEALTH_LOGIN_URL}>
                  <span className="lm-ico" aria-hidden="true" style={{ background: "rgba(200,192,242,.28)" }}>🩺</span>
                  <span>{t("loginHealth")}<small>{t("loginHealthDescription")}</small></span>
                </a>
              </div>
            </div>
            <button
              type="button"
              className="nav-burger"
              aria-label={t("openMenu")}
              aria-haspopup="dialog"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={openMobileMenu}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={mobileMenuRef}
        id="mobile-menu"
        className="mobile-menu"
        aria-label={t("menuLabel")}
        onClose={() => setMobileOpen(false)}
        onClick={(e) => {
          if (e.target === mobileMenuRef.current) closeMobileMenu();
        }}
      >
        <div className="mobile-menu-inner">
          <button type="button" className="mm-close" aria-label={t("closeMenu")} onClick={closeMobileMenu}>
            <span aria-hidden="true">✕</span>
          </button>
          <nav aria-label={t("menuLabel")} className="mm-links">
            {mobile.map((l) => (
              <a key={l.href} href={l.href} onClick={closeMobileMenu}>{l.label}</a>
            ))}
            {activePage !== "colegios" && (
              <Link href="/colegios" onClick={closeMobileMenu}>{t("forSchools")}</Link>
            )}
            {activePage !== "empresas" && (
              <Link href="/empresas" onClick={closeMobileMenu}>{t("forBusiness")}</Link>
            )}
            {activePage !== "salud" && (
              <Link href="/salud" onClick={closeMobileMenu}>{t("forHealth")}</Link>
            )}
          </nav>
          <div className="mm-login">
            <span className="mm-login-label">{t("login")}</span>
            <a href={SCHOOL_LOGIN_URL} className="btn btn-ghost" onClick={closeMobileMenu}>
              <span aria-hidden="true">🏫</span> {t("loginSchool")}
            </a>
            <a href={BUSINESS_LOGIN_URL} className="btn btn-ghost" onClick={closeMobileMenu}>
              <span aria-hidden="true">💼</span> {t("loginBusiness")}
            </a>
            <a href={HEALTH_LOGIN_URL} className="btn btn-ghost" onClick={closeMobileMenu}>
              <span aria-hidden="true">🩺</span> {t("loginHealth")}
            </a>
          </div>
          <a className="btn btn-primary" href={DEMO_URL} onClick={closeMobileMenu} target="_blank" rel="noopener noreferrer">
            {t("scheduleDemo")}
            <NewTabHint />
          </a>
        </div>
      </dialog>
    </>
  );
}
