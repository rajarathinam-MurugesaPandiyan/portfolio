import { useState, useEffect } from "react";
import { SiGithub } from "react-icons/si";
import { NAV_ITEMS, PERSONAL_INFO, HEADER_DATA } from "../../constants";
import {
  getRoutePath,
  getSectionIdFromPath,
  navigateToSection,
} from "../../navigation";
import "./Header.css";

export const Header = () => {
  const [activeId, setActiveId] = useState(
    () =>
      (typeof window !== "undefined" &&
        getSectionIdFromPath(window.location.pathname)) ||
      "home",
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (
        Math.ceil(window.innerHeight + window.scrollY) >=
        document.documentElement.scrollHeight - 50
      ) {
        setActiveId("contact");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );

    const sections = document.querySelectorAll("section[id], footer[id]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    setMobileMenuOpen(false);
    navigateToSection(id);
  };

  return (
    <div className={`header-wrapper ${scrolled ? "scrolled" : ""}`}>
      <a
        href="/"
        className="skip-link visually-hidden"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main-content");
          main?.focus();
        }}
      >
        Skip to main content
      </a>
      <header className="header">
        <a
          href={getRoutePath("home")}
          className="logo"
          onClick={(e) => handleClick(e, "home")}
        >
          <span className="logo-icon">{HEADER_DATA.logoIcon}</span>
          <span className="logo-text">{HEADER_DATA.logoText}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-right" aria-label="Primary">
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={getRoutePath(id)}
              className={`nav-link ${activeId === id ? "active" : ""}`}
              onClick={(e) => handleClick(e, id)}
            >
              {label}
            </a>
          ))}
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github-btn"
            title={HEADER_DATA.githubMobileLabel}
            aria-label={HEADER_DATA.githubMobileLabel}
          >
            <SiGithub size={16} aria-hidden="true" />
            <span>{HEADER_DATA.githubLabel}</span>
          </a>
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className={`mobile-menu-toggle ${mobileMenuOpen ? "open" : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={HEADER_DATA.menuAriaLabel}
          aria-expanded={mobileMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </header>

      {/* Mobile Drawer Navigation */}
      <nav
        className={`mobile-nav-menu ${mobileMenuOpen ? "open" : ""}`}
        aria-label="Mobile"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen ? true : undefined}
      >
        <div className="mobile-nav-links">
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={getRoutePath(id)}
              className={`mobile-nav-link ${activeId === id ? "active" : ""}`}
              onClick={(e) => handleClick(e, id)}
            >
              <span>{label}</span>
              {activeId === id && <span className="mobile-active-dot"></span>}
            </a>
          ))}
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-nav-github-btn"
            onClick={() => setMobileMenuOpen(false)}
          >
            <SiGithub size={20} aria-hidden="true" />
            <span>{HEADER_DATA.githubMobileLabel}</span>
          </a>
        </div>
      </nav>
    </div>
  );
};
