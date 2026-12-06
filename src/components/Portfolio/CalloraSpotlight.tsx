import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { CALLORA_SPOTLIGHT } from "../../constants";

const STUDIO_ENDPOINTS = [
  {
    id: "orders",
    method: "POST",
    path: "/api/v1/orders",
    status: "201 Created · 38ms",
    payload: `// Auth: Bearer {{token}} · Mock DTO
{
  "id": "ord_9481",
  "customer_email": "user@example.com",
  "amount": 240,
  "paid": true
}`,
  },
  {
    id: "health",
    method: "GET",
    path: "/api/v1/health",
    status: "200 OK · 12ms",
    payload: `// Static AST Route · Zero-Dep Check
{
  "status": "healthy",
  "spec": "openapi-3.0.3",
  "routes": 14
}`,
  },
  {
    id: "profile",
    method: "PATCH",
    path: "/api/v1/profile",
    status: "200 OK · 24ms",
    payload: `// Git Model Diff (Δ) · Bearer {{token}}
{
  "role": "co-founder",
  "org": "tectriad",
  "watch": true
}`,
  },
];

export const CalloraSpotlight = () => {
  const [copied, setCopied] = useState(false);
  const [previewTab, setPreviewTab] = useState<"studio" | "cli">("studio");
  const [activeEndpointId, setActiveEndpointId] = useState("orders");

  const activeEndpoint =
    STUDIO_ENDPOINTS.find((ep) => ep.id === activeEndpointId) ||
    STUDIO_ENDPOINTS[0];

  const handleCopyInstall = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CALLORA_SPOTLIGHT.installCommand);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      id="callora-spotlight"
      className="cinder-spotlight"
      aria-labelledby="callora-spotlight-title"
    >
      <div className="cinder-spotlight-grid">
        <div className="cinder-spotlight-content">
          <div className="cinder-spotlight-badges">
            <span className="cinder-founder-badge">
              <span className="cinder-spark-dot" aria-hidden="true"></span>
              <span>{CALLORA_SPOTLIGHT.badge}</span>
            </span>
            <span className="cinder-meta-pill">
              {CALLORA_SPOTLIGHT.roleBadge}
            </span>
            <span className="cinder-live-pill">
              <span className="status-dot" aria-hidden="true"></span>
              <span>{CALLORA_SPOTLIGHT.statusBadge}</span>
            </span>
            <span className="cinder-meta-pill">
              {CALLORA_SPOTLIGHT.orgBadge}
            </span>
          </div>

          <div className="cinder-title-block">
            <h3 id="callora-spotlight-title" className="cinder-spotlight-title">
              {CALLORA_SPOTLIGHT.name}
            </h3>
            <code className="cinder-package-pill">
              {CALLORA_SPOTLIGHT.stackLabel}
            </code>
          </div>

          <p className="cinder-spotlight-tagline">
            {CALLORA_SPOTLIGHT.tagline}
          </p>
          <p className="cinder-spotlight-desc">
            {CALLORA_SPOTLIGHT.description}
          </p>

          <div className="cinder-metrics-row">
            {CALLORA_SPOTLIGHT.highlights.map((item) => (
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
                {CALLORA_SPOTLIGHT.installCommand}
              </code>
            </div>
            <button
              type="button"
              className={`cinder-copy-btn ${copied ? "copied" : ""}`}
              onClick={handleCopyInstall}
              aria-label={
                copied ? "Callora command copied" : "Copy Callora install command"
              }
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <span className="visually-hidden" role="status" aria-live="polite">
            {copied ? "Callora install command copied to clipboard" : ""}
          </span>

          <div className="cinder-actions">
            <a
              href={CALLORA_SPOTLIGHT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinder-btn-primary"
            >
              <span>Launch Callora</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={CALLORA_SPOTLIGHT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinder-btn-secondary"
            >
              <SiGithub size={16} aria-hidden="true" />
              <span>GitHub Repo</span>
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
            <span className="cinder-preview-label">Callora Studio</span>
            <div
              className="cinder-preview-tabs"
              role="tablist"
              aria-label="Callora preview mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={previewTab === "studio"}
                className={`cinder-preview-tab ${previewTab === "studio" ? "active" : ""}`}
                onClick={() => setPreviewTab("studio")}
              >
                API Studio
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={previewTab === "cli"}
                className={`cinder-preview-tab ${previewTab === "cli" ? "active" : ""}`}
                onClick={() => setPreviewTab("cli")}
              >
                CLI Scan
              </button>
            </div>
          </div>

          {previewTab === "studio" ? (
            <div className="cinder-preview-body" role="tabpanel">
              <div className="cinder-mock-card">
                <div
                  className="callora-endpoint-switcher"
                  role="group"
                  aria-label="Sample API routes"
                >
                  {STUDIO_ENDPOINTS.map((ep) => {
                    const isActive = ep.id === activeEndpoint.id;
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        aria-pressed={isActive}
                        className={`callora-route-btn ${isActive ? "active" : ""}`}
                        onClick={() => setActiveEndpointId(ep.id)}
                      >
                        {ep.method} {ep.path}
                      </button>
                    );
                  })}
                </div>

                <div className="cinder-mock-card-top">
                  <div className="callora-endpoint-row">
                    <span className="callora-method-pill">
                      {activeEndpoint.method}
                    </span>
                    <code className="cinder-mock-sub">
                      {activeEndpoint.path}
                    </code>
                  </div>
                  <span className="cinder-mock-status enabled">
                    {activeEndpoint.status}
                  </span>
                </div>

                <pre className="cinder-tokens-code">
                  <code>{activeEndpoint.payload}</code>
                </pre>

                <div className="cinder-primitives-chips">
                  {CALLORA_SPOTLIGHT.frameworks.map((framework) => (
                    <span className="cinder-primitive-chip" key={framework}>
                      {framework}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="cinder-preview-body" role="tabpanel">
              <pre className="cinder-tokens-code">
                <code>{CALLORA_SPOTLIGHT.cliOutputLines.join("\n")}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
