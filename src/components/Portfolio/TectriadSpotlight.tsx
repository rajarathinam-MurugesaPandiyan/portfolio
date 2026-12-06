import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { TECTRIAD_DATA } from "../../constants";

export const TectriadSpotlight = () => {
  return (
    <article
      id="tectriad-spotlight"
      className="tectriad-spotlight"
      aria-labelledby="tectriad-spotlight-title"
    >
      <div className="tectriad-spotlight-grid">
        <div className="tectriad-spotlight-content">
          <div className="cinder-spotlight-badges">
            <span className="cinder-founder-badge">
              <span className="cinder-spark-dot" aria-hidden="true"></span>
              <span>{TECTRIAD_DATA.badge}</span>
            </span>
            <span className="cinder-meta-pill">{TECTRIAD_DATA.roleBadge}</span>
            <span className="cinder-live-pill">
              <span className="status-dot" aria-hidden="true"></span>
              <span>{TECTRIAD_DATA.domainBadge}</span>
            </span>
          </div>

          <div className="cinder-title-block">
            <h3 id="tectriad-spotlight-title" className="cinder-spotlight-title">
              {TECTRIAD_DATA.name}
            </h3>
            <span className="cinder-meta-pill">
              {TECTRIAD_DATA.coFoundersNote}
            </span>
          </div>

          <p className="cinder-spotlight-tagline">{TECTRIAD_DATA.tagline}</p>
          <p className="cinder-spotlight-desc">{TECTRIAD_DATA.description}</p>

          <div className="cinder-actions">
            <a
              href={TECTRIAD_DATA.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinder-btn-primary"
            >
              <span>Visit Tectriad</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={TECTRIAD_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinder-btn-secondary"
            >
              <SiGithub size={16} aria-hidden="true" />
              <span>Tectriad GitHub</span>
            </a>
          </div>
        </div>

        <div className="tectriad-products-grid">
          {TECTRIAD_DATA.products.map((product) => (
            <a
              key={product.name}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tectriad-product-card"
            >
              <div className="tectriad-product-top">
                <span className="tectriad-product-name">{product.name}</span>
                <span className="tectriad-product-category">
                  {product.category}
                </span>
              </div>
              <p className="tectriad-product-desc">{product.description}</p>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};
