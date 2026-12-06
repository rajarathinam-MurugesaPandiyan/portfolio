import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { OPEN_SOURCE_SPOTLIGHT } from "../../constants";

export const CinderUISpotlight = () => {
  const [copied, setCopied] = useState(false);
  const [previewTab, setPreviewTab] = useState<"ui" | "tokens">("ui");
  const [shieldEnabled, setShieldEnabled] = useState(true);

  const handleCopyInstall = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(
          OPEN_SOURCE_SPOTLIGHT.installCommand,
        );
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      id="cinder-ui-spotlight"
      className="cinder-spotlight"
      aria-labelledby="cinder-spotlight-title"
    >
      <div className="cinder-spotlight-grid">
        <div className="cinder-spotlight-content">
          <div className="cinder-spotlight-badges">
            <span className="cinder-founder-badge">
              <span className="cinder-spark-dot" aria-hidden="true"></span>
              <span>{OPEN_SOURCE_SPOTLIGHT.badge}</span>
            </span>
            <span className="cinder-meta-pill">
              {OPEN_SOURCE_SPOTLIGHT.roleBadge}
            </span>
            <span className="cinder-live-pill">
              <span className="status-dot" aria-hidden="true"></span>
              <span>{OPEN_SOURCE_SPOTLIGHT.versionBadge}</span>
            </span>
            <span className="cinder-meta-pill">
              {OPEN_SOURCE_SPOTLIGHT.licenseBadge}
            </span>
          </div>

          <div className="cinder-title-block">
            <h3 id="cinder-spotlight-title" className="cinder-spotlight-title">
              {OPEN_SOURCE_SPOTLIGHT.name}
            </h3>
            <code className="cinder-package-pill">
              {OPEN_SOURCE_SPOTLIGHT.packageName}
            </code>
          </div>

          <p className="cinder-spotlight-tagline">
            {OPEN_SOURCE_SPOTLIGHT.tagline}
          </p>
          <p className="cinder-spotlight-desc">
            {OPEN_SOURCE_SPOTLIGHT.description}
          </p>

          <div className="cinder-metrics-row">
            {OPEN_SOURCE_SPOTLIGHT.highlights.map((item) => (
              <div className="cinder-metric-box" key={item.label}>
                <span className="cinder-metric-value">{item.value}</span>
                <span className="cinder-metric-label">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="cinder-install-bar">
            <div className="cinder-install-code-wrap">
              <span className="cinder-prompt" aria-hidden="true">
                $
              </span>
              <code className="cinder-install-command">
                {OPEN_SOURCE_SPOTLIGHT.installCommand}
              </code>
            </div>
            <button
              type="button"
              className={`cinder-copy-btn ${copied ? "copied" : ""}`}
              onClick={handleCopyInstall}
              aria-label={
                copied ? "Install command copied" : "Copy install command"
              }
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <span className="visually-hidden" role="status" aria-live="polite">
            {copied ? "Install command copied to clipboard" : ""}
          </span>

          <div className="cinder-actions">
            <a
              href={OPEN_SOURCE_SPOTLIGHT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinder-btn-primary"
            >
              <span>Explore Live Docs</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={OPEN_SOURCE_SPOTLIGHT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinder-btn-secondary"
            >
              <SiGithub size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={OPEN_SOURCE_SPOTLIGHT.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinder-btn-secondary"
            >
              <span>npm Package</span>
            </a>
          </div>
        </div>

        <div className="cinder-preview-panel">
          <div className="cinder-preview-header">
            <div className="cinder-preview-dots" aria-hidden="true">
              <span className="dot dot-r"></span>
              <span className="dot dot-y"></span>
              <span className="dot dot-g"></span>
            </div>
            <span className="cinder-preview-label">Cinder Slate Preview</span>
            <div
              className="cinder-preview-tabs"
              role="tablist"
              aria-label="Cinder UI preview mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={previewTab === "ui"}
                className={`cinder-preview-tab ${previewTab === "ui" ? "active" : ""}`}
                onClick={() => setPreviewTab("ui")}
              >
                Interactive UI
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={previewTab === "tokens"}
                className={`cinder-preview-tab ${previewTab === "tokens" ? "active" : ""}`}
                onClick={() => setPreviewTab("tokens")}
              >
                CSS Tokens
              </button>
            </div>
          </div>

          {previewTab === "ui" ? (
            <div className="cinder-preview-body" role="tabpanel">
              <div className="cinder-mock-card">
                <div className="cinder-mock-card-top">
                  <div>
                    <div className="cinder-mock-title">
                      Design System Surface
                    </div>
                    <div className="cinder-mock-sub">
                      Accessible headless primitives
                    </div>
                  </div>
                  <span
                    className={`cinder-mock-status ${shieldEnabled ? "enabled" : "paused"}`}
                  >
                    {shieldEnabled ? "Synchronized" : "Standby"}
                  </span>
                </div>

                <div className="cinder-mock-switch-row">
                  <div className="cinder-mock-switch-text">
                    <span className="cinder-mock-switch-title">
                      Token-Driven Theme Engine
                    </span>
                    <span className="cinder-mock-switch-desc">
                      Zero CSS-in-JS runtime overhead
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={shieldEnabled}
                    aria-label="Toggle token-driven theme engine preview"
                    className={`cinder-switch ${shieldEnabled ? "on" : ""}`}
                    onClick={() => setShieldEnabled((prev) => !prev)}
                  >
                    <span className="cinder-switch-thumb" />
                  </button>
                </div>

                <div className="cinder-primitives-chips">
                  {OPEN_SOURCE_SPOTLIGHT.previewPrimitives.map((prim) => (
                    <span className="cinder-primitive-chip" key={prim}>
                      {prim}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="cinder-preview-body" role="tabpanel">
              <pre className="cinder-tokens-code">
                <code>{`:root {
  /* Zero-runtime Cinder Slate override */
  --cinder-primary: #3b82f6;
  --cinder-surface: #09090b;
  --cinder-border: #27272a;
  --cinder-radius: 0.75rem;
}`}</code>
              </pre>
              <div className="cinder-tech-badges-row">
                {OPEN_SOURCE_SPOTLIGHT.architectureTags.map((tag) => (
                  <span className="slide-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
