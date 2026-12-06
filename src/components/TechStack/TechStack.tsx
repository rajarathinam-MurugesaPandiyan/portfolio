import React, { useState } from "react";
import { Code2, Layers, Server } from "lucide-react";
import {
  SiApachekafka,
  SiDocker,
  SiFlutter,
  SiPostgresql,
  SiReact,
} from "react-icons/si";
import {
  TECH_STACK_HEADER,
  TECH_STACK_TABS,
  TECH_STACK_HIGHLIGHTS,
  TECH_STACK_ITEMS,
  type TechCategory,
  type TechItem,
} from "../../constants";
import "./TechStack.css";

const renderFrameworkSvg = (iconName?: string) => {
  switch (iconName) {
    case "react":
      return <SiReact className="tech-vector-icon react-icon" aria-hidden="true" />;
    case "flutter":
      return <SiFlutter className="tech-vector-icon flutter-icon" aria-hidden="true" />;
    case "layers":
      return <Layers className="tech-vector-icon layers-icon" aria-hidden="true" />;
    case "server":
      return <Server className="tech-vector-icon server-icon" aria-hidden="true" />;
    case "kafka":
      return <SiApachekafka className="tech-vector-icon kafka-icon" aria-hidden="true" />;
    case "database":
      return <SiPostgresql className="tech-vector-icon db-icon" aria-hidden="true" />;
    case "docker":
      return <SiDocker className="tech-vector-icon docker-icon" aria-hidden="true" />;
    default:
      return <Code2 className="tech-vector-icon" aria-hidden="true" />;
  }
};

export const TechStack: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TechCategory>("all");

  const filteredItems: TechItem[] =
    activeTab === "all"
      ? TECH_STACK_ITEMS
      : TECH_STACK_ITEMS.filter((item) => item.category === activeTab);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    const count = TECH_STACK_TABS.length;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % count;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = count - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextTab = TECH_STACK_TABS[nextIdx];
      setActiveTab(nextTab.id as TechCategory);
      const tabEl = document.getElementById(`tech-tab-${nextTab.id}`);
      tabEl?.focus();
    }
  };

  return (
    <section className="tech-stack-section" id="skills">
      <div className="container">
        {/* Section Header */}
        <div className="tech-stack-header-wrapper">
          <div className="tech-stack-badge">
            <Code2 size={15} aria-hidden="true" />
            <span>{TECH_STACK_HEADER.badge}</span>
          </div>
          <h2 className="tech-stack-title">
            {TECH_STACK_HEADER.title}{" "}
            <span className="highlight-orange">
              {TECH_STACK_HEADER.highlight}
            </span>
          </h2>
          <p className="tech-stack-subtitle">{TECH_STACK_HEADER.subtitle}</p>
        </div>

        {/* Highlight Summary Strip */}
        <div className="tech-highlights-strip">
          {TECH_STACK_HIGHLIGHTS.map((item, idx) => (
            <div className="tech-highlight-pill" key={idx}>
              <span className="highlight-pill-label">{item.label}</span>
              <span className="highlight-pill-value">{item.value}</span>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div
          className="tech-filter-tabs"
          role="tablist"
          aria-label="Technology Categories"
        >
          {TECH_STACK_TABS.map((tab, idx) => {
            const count =
              tab.id === "all"
                ? TECH_STACK_ITEMS.length
                : TECH_STACK_ITEMS.filter((t) => t.category === tab.id).length;
            const isSelected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                id={`tech-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls="tech-stack-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`tech-tab-btn ${isSelected ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id as TechCategory)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span>{tab.label}</span>
                <span className="tech-tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Tech Cards Grid */}
        <div
          className="tech-grid"
          id="tech-stack-panel"
          role="tabpanel"
          aria-labelledby={`tech-tab-${activeTab}`}
          key={activeTab}
        >
          {filteredItems.map((item) => {
            const isLanguage = item.category === "language";

            return (
              <div
                key={item.id}
                className={`tech-card ${isLanguage ? "language-card" : "framework-card"}`}
              >
                <div className="tech-card-top-row">
                  <div
                    className={`tech-icon-container ${
                      isLanguage ? "image-icon-container" : "svg-icon-container"
                    }`}
                  >
                    {item.iconType === "image" && item.imageSrc ? (
                      <img
                        src={item.imageSrc}
                        alt={`${item.name} logo`}
                        className="tech-brand-image"
                        loading="lazy"
                      />
                    ) : (
                      renderFrameworkSvg(item.svgIcon)
                    )}
                  </div>

                  <div className="tech-header-info">
                    <div className="tech-name-row">
                      <h3 className="tech-name">{item.name}</h3>
                      <span className="tech-experience-pill">
                        {item.experience}
                      </span>
                    </div>
                    <div className="tech-meta-badges">
                      <span className="tech-category-pill">
                        {item.categoryLabel}
                      </span>
                      <span className="tech-level-badge">
                        <span className="level-dot"></span>
                        {item.level}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="tech-desc">{item.description}</p>

                <div className="tech-tags-list">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
