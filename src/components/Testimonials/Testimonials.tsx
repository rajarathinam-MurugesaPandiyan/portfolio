import React, { useState } from "react";
import { MessageSquare } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import {
  TESTIMONIALS_DATA,
  TESTIMONIALS_HEADER,
  PERSONAL_INFO,
} from "../../constants";
import "./Testimonials.css";

export const Testimonials: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number | null>(null);

  return (
    <div className="testimonials-section-wrapper">
      <div className="testimonials-header">
        <div className="testimonials-badge">
          <MessageSquare size={15} aria-hidden="true" />
          <span>{TESTIMONIALS_HEADER.badge}</span>
        </div>
        <h3 className="testimonials-title">{TESTIMONIALS_HEADER.title}</h3>
        <p className="testimonials-subtitle">{TESTIMONIALS_HEADER.subtitle}</p>
      </div>

      <div className="testimonials-grid">
        {TESTIMONIALS_DATA.map((item) => (
          <div
            key={`testimonial-${item.id}`}
            className={`testimonial-card ${activeTab === item.id ? "active" : ""}`}
            onMouseEnter={() => setActiveTab(item.id)}
            onMouseLeave={() => setActiveTab(null)}
          >
            <div className="testimonial-card-top">
              <div className="testimonial-stars">★★★★★</div>
              <span className="testimonial-company-tag">{item.company}</span>
            </div>

            <div className="testimonial-quote-icon">“</div>
            <p className="testimonial-body">"{item.content}"</p>

            <div className="testimonial-card-bottom">
              <div
                className="testimonial-avatar"
                style={{ background: item.avatarBg }}
                aria-hidden="true"
              >
                {item.initials}
              </div>
              <div className="testimonial-author-info">
                <div className="testimonial-name-row">
                  <h4 className="testimonial-name">{item.name}</h4>
                  <span
                    className="verified-badge"
                    title={TESTIMONIALS_HEADER.verifiedTitle}
                  >
                    ✓
                  </span>
                </div>
                <p className="testimonial-role">{item.role}</p>
                <p className="testimonial-relationship">{item.relationship}</p>
              </div>
            </div>

            <div className="testimonial-tag-pill">
              <span>{item.highlightTag}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="testimonials-cta-container">
        <a
          href={PERSONAL_INFO.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-endorse-btn"
        >
          <FaLinkedin size={18} aria-hidden="true" />
          <span>{TESTIMONIALS_HEADER.linkedinCta}</span>
        </a>
      </div>
    </div>
  );
};
