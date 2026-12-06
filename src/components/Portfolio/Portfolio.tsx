import { useMemo, useState } from "react";
import { RefreshCw, Search, Trophy } from "lucide-react";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import { Button } from "../Button/Button";
import { CinderUISpotlight } from "./CinderUISpotlight";
import { CalloraSpotlight } from "./CalloraSpotlight";
import { TectriadSpotlight } from "./TectriadSpotlight";
import { DeveloperDojo } from "./DeveloperDojo";
import { FeaturedCarousel } from "./FeaturedCarousel";
import { Testimonials } from "../Testimonials/Testimonials";
import { Player } from "@lottiefiles/react-lottie-player";
import {
  AWARDS_DATA,
  AWARDS_HEADER,
  FEATURED_SLIDES,
  PORTFOLIO_HEADER,
  PROJECT_CATEGORIES,
  PERSONAL_INFO,
} from "../../constants";
import "./Portfolio.css";

const DIRECTORY_FILTERS = [
  "All",
  "Open Source",
  "Go",
  "React & UI",
  "Flutter",
] as const;

type DirectoryFilter = (typeof DIRECTORY_FILTERS)[number];

export const Portfolio = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [directoryQuery, setDirectoryQuery] = useState("");
  const [directoryFilter, setDirectoryFilter] = useState<DirectoryFilter>("All");

  const indexedProjects = useMemo(
    () =>
      FEATURED_SLIDES.map((project, slideIndex) => ({
        project,
        slideIndex,
      })),
    [],
  );

  const filteredDirectory = useMemo(() => {
    const query = directoryQuery.trim().toLowerCase();

    return indexedProjects.filter(({ project }) => {
      const tagsLower = project.tags.map((t) => t.toLowerCase());
      const matchesFilter =
        directoryFilter === "All" ||
        (directoryFilter === "Open Source" &&
          tagsLower.some((t) => t.includes("open source"))) ||
        (directoryFilter === "Go" && tagsLower.some((t) => t === "go")) ||
        (directoryFilter === "React & UI" &&
          tagsLower.some(
            (t) =>
              t.includes("react") ||
              t.includes("design system") ||
              t.includes("ui/ux"),
          )) ||
        (directoryFilter === "Flutter" &&
          tagsLower.some((t) => t.includes("flutter")));

      if (!matchesFilter) return false;
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        tagsLower.some((t) => t.includes(query))
      );
    });
  }, [directoryFilter, directoryQuery, indexedProjects]);

  const handleRandomPick = () => {
    const pool =
      filteredDirectory.length > 0 ? filteredDirectory : indexedProjects;
    const candidates =
      pool.length > 1
        ? pool.filter((item) => item.slideIndex !== activeSlideIndex)
        : pool;
    const picked =
      candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    setActiveSlideIndex(picked.slideIndex);
  };

  const handleResetDirectory = () => {
    setDirectoryQuery("");
    setDirectoryFilter("All");
  };

  return (
    <section className="portfolio-section" id="project">
      <div className="container">
        <div className="portfolio-header-container">
          <SectionHeader
            title={PORTFOLIO_HEADER.title}
            highlight={PORTFOLIO_HEADER.highlight}
          />
          <Button
            variant="primary"
            onClick={() => window.open(PERSONAL_INFO.githubUrl, "_blank")}
          >
            {PORTFOLIO_HEADER.ctaButtonText}
          </Button>
        </div>

        {/* Founded Open-Source Spotlight: Cinder UI */}
        <CinderUISpotlight />

        {/* Open-Source API Studio & CLI Spotlight: Callora */}
        <CalloraSpotlight />

        {/* Co-Founded Venture Spotlight: Tectriad */}
        <TectriadSpotlight />

        {/* Large featured project Carousel */}
        <FeaturedCarousel
          categories={PROJECT_CATEGORIES}
          activeSlideIndex={activeSlideIndex}
          onSlideChange={setActiveSlideIndex}
        />

        {/* Curated Developer Directory Index */}
        <div className="project-index-header">
          <h3 className="project-index-title">
            Curated Engineering &amp; Open-Source Directory
          </h3>
          <p className="project-index-subtitle">
            Search by stack, filter by category, or trigger a random build to
            preview in the spotlight
          </p>
        </div>

        <div className="directory-toolbar">
          <div className="directory-search-row">
            <div className="directory-search-wrap">
              <Search
                size={16}
                aria-hidden="true"
                className="directory-search-icon"
              />
              <input
                type="text"
                value={directoryQuery}
                onChange={(e) => setDirectoryQuery(e.target.value)}
                placeholder="Search builds, languages, or tools..."
                aria-label="Search curated engineering builds"
                className="directory-search-input"
              />
            </div>
            <button
              type="button"
              className="directory-random-btn"
              onClick={handleRandomPick}
            >
              <RefreshCw size={15} aria-hidden="true" />
              <span>Random Pick</span>
            </button>
          </div>

          <div className="directory-filters-row">
            <div
              className="directory-filter-pills"
              role="group"
              aria-label="Directory category filters"
            >
              {DIRECTORY_FILTERS.map((filter) => {
                const isSelected = directoryFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isSelected}
                    className={`directory-filter-btn ${isSelected ? "active" : ""}`}
                    onClick={() => setDirectoryFilter(filter)}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            <span className="directory-count-tag">
              Showing {filteredDirectory.length} of {FEATURED_SLIDES.length}
            </span>
          </div>
        </div>

        {filteredDirectory.length === 0 ? (
          <div className="directory-empty-card">
            <p className="directory-empty-text">
              No builds match &ldquo;{directoryQuery}&rdquo; under{" "}
              {directoryFilter}.
            </p>
            <Button
              type="button"
              variant="primary"
              onClick={handleResetDirectory}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="project-index-grid">
            {filteredDirectory.map(({ project, slideIndex }) => {
              const isSelected = slideIndex === activeSlideIndex;
              const statusClass =
                project.status === "Live" ? "status-live" : "status-in-progress";

              return (
                <article
                  key={project.id}
                  className={`project-index-card ${isSelected ? "selected" : ""}`}
                >
                  <div className="project-index-top">
                    <div className="project-index-meta-left">
                      <span className="directory-index-num">
                        #{String(slideIndex + 1).padStart(2, "0")}
                      </span>
                      <span className={`project-status-pill ${statusClass}`}>
                        <span className="status-dot" aria-hidden="true"></span>
                        <span>{project.statusBadge}</span>
                      </span>
                    </div>
                    {project.role && (
                      <span className="project-role-tag">{project.role}</span>
                    )}
                  </div>
                  <h4 className="project-index-card-title">{project.title}</h4>
                  <p className="project-index-card-desc">
                    {project.description}
                  </p>
                  <div className="project-index-tags">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="project-index-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-index-actions">
                    <button
                      type="button"
                      className={`project-index-focus-btn ${isSelected ? "active" : ""}`}
                      onClick={() => setActiveSlideIndex(slideIndex)}
                    >
                      {isSelected
                        ? "Active in Spotlight"
                        : "Preview in Carousel"}
                    </button>
                    <div className="project-index-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-index-ext-link"
                        >
                          {project.liveLabel || "Live"}
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-index-ext-link"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bored.com-inspired Interactive Design Dojo */}
        <DeveloperDojo />

        {/* Colleague Testimonials */}
        <Testimonials />

        {/* Honors & Awards Section */}
        <div className="awards-header-container">
          <div className="awards-badge">
            <Trophy size={15} aria-hidden="true" />
            <span>{AWARDS_HEADER.badge}</span>
          </div>
          <h3 className="awards-title">{AWARDS_HEADER.title}</h3>
          <p className="awards-subtitle">{AWARDS_HEADER.subtitle}</p>
        </div>

        {/* Awards grid */}
        <div className="projects-grid awards-grid">
          {AWARDS_DATA.map((award, idx) => (
            <div className="project-card award-card" key={idx}>
              <div className="project-image award-image">
                <div className="award-lottie-wrapper">
                  <Player
                    autoplay
                    loop
                    src={award.animation}
                    className="award-lottie-player"
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
              </div>
              <div className="project-meta">
                <span className="project-category">{award.category}</span>
                <div className="project-author">
                  <span>• {award.author}</span>
                  <span>• {award.date}</span>
                </div>
              </div>
              <h4 className="project-title">{award.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
