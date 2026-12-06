import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiYoutube } from "react-icons/si";
import { Button } from "../Button/Button";
import { HERO_DATA, PERSONAL_INFO, ASSETS } from "../../constants";
import { getRoutePath, navigateToSection } from "../../navigation";
import "./Hero.css";

const DEV_WATCHER_QUIPS = [
  "Scanning clean builds — zero bloated templates here.",
  "Running `callora detect --dir .` — clean APIs ready.",
  "Co-founder @ Tectriad · Building tools devs actually enjoy.",
  "Still deciding? Poke a mood tile or hit Teleport Me.",
];

const HERO_MOODS = [
  { label: "UI Components", targetId: "cinder-ui-spotlight" },
  { label: "Go & API CLI", targetId: "callora-spotlight" },
  { label: "Tectriad Studio", targetId: "tectriad-spotlight" },
  { label: "Work Experience", targetId: "experience" },
  { label: "Play Hex Dojo", targetId: "dev-dojo" },
];

const scrollToSection = (id: string) => {
  navigateToSection(id);
};

export const Hero = () => {
  const [quipIndex, setQuipIndex] = useState(0);

  const handlePokeEye = () => {
    setQuipIndex((prev) => (prev + 1) % DEV_WATCHER_QUIPS.length);
  };

  const handleTeleport = () => {
    const picked = HERO_MOODS[Math.floor(Math.random() * HERO_MOODS.length)];
    scrollToSection(picked.targetId);
  };

  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-container">
          <div className="hero-left">
            <span className="hello-badge">{HERO_DATA.badge}</span>
            <h1 className="hero-title">
              {HERO_DATA.titlePrefix}{" "}
              <span className="highlight-orange">
                {HERO_DATA.highlightName}
              </span>
              ,
              <br />
              {HERO_DATA.role}
            </h1>

            <div className="hero-founder-chips">
              <a
                href={getRoutePath("tectriad-spotlight")}
                className="hero-founder-chip"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("tectriad-spotlight");
                }}
              >
                <span className="founder-chip-dot" aria-hidden="true"></span>
                <span className="founder-chip-text">
                  <strong>{HERO_DATA.coFounderChipText}</strong>
                  <span className="founder-chip-sub">
                    {HERO_DATA.coFounderChipSubtext}
                  </span>
                </span>
              </a>

              <a
                href={getRoutePath("cinder-ui-spotlight")}
                className="hero-founder-chip"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("cinder-ui-spotlight");
                }}
              >
                <span className="founder-chip-dot" aria-hidden="true"></span>
                <span className="founder-chip-text">
                  <strong>{HERO_DATA.founderChipText}</strong>
                  <span className="founder-chip-sub">
                    {HERO_DATA.founderChipSubtext}
                  </span>
                </span>
              </a>
            </div>

            <div className="hero-quote">
              <div className="quote-icon">"</div>
              <p>
                {HERO_DATA.quote.map((line, idx) => (
                  <span key={idx}>
                    {line}
                    {idx < HERO_DATA.quote.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-stage-card">
              <div className="experience-badge">
                <div className="stars">{HERO_DATA.experienceStars}</div>
                <div className="years">
                  <span className="years-number">
                    {HERO_DATA.experienceNumber}
                  </span>
                  <span className="years-text">
                    Years
                    <br />
                    Experience
                  </span>
                </div>
              </div>

              <div className="hero-actions">
                <Button
                  variant="primary"
                  className="hero-primary-btn"
                  onClick={() => scrollToSection("project")}
                >
                  <span className="btn-status-dot"></span>
                  <span>{HERO_DATA.ctaProjects}</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const link = document.createElement("a");
                    link.href = ASSETS.resumePdf;
                    link.download = PERSONAL_INFO.resumeDownloadName;
                    link.click();
                  }}
                >
                  {HERO_DATA.ctaResume}
                </Button>
              </div>

              <div className="hero-social-pills">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-pill"
                  title={HERO_DATA.githubTitle}
                >
                  <SiGithub size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-pill"
                  title={HERO_DATA.linkedinTitle}
                >
                  <FaLinkedin size={15} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-pill"
                  title={HERO_DATA.youtubeTitle}
                >
                  <SiYoutube size={16} aria-hidden="true" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bored.com-inspired Dev Watcher Bar & Mood Shortcuts */}
        <div className="hero-discovery-bar">
          <div className="dev-watcher-group">
            <button
              type="button"
              className="dev-watcher-eye-btn"
              onClick={handlePokeEye}
              aria-label="Poke the Dev Watcher for a developer tip"
              title="Click me"
            >
              <span className="dev-eye-orb" aria-hidden="true">
                <span className="dev-eye-pupil"></span>
              </span>
            </button>
            <div className="dev-watcher-copy">
              <span className="dev-watcher-kicker">Dev Watcher</span>
              <p className="dev-watcher-quip" role="status" aria-live="polite">
                {DEV_WATCHER_QUIPS[quipIndex]}
              </p>
            </div>
          </div>

          <div className="hero-mood-actions">
            <div
              className="hero-mood-pills"
              role="group"
              aria-label="Explore by developer mood"
            >
              {HERO_MOODS.map((mood) => (
                <button
                  key={mood.targetId}
                  type="button"
                  className="hero-mood-pill"
                  onClick={() => scrollToSection(mood.targetId)}
                >
                  {mood.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="hero-teleport-btn"
              onClick={handleTeleport}
            >
              <RefreshCw size={14} aria-hidden="true" />
              <span>Teleport Me</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
