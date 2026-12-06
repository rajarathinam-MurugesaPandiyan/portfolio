import { useState } from "react";
import { Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiX, SiYoutube } from "react-icons/si";
import { Button } from "../Button/Button";
import { PERSONAL_INFO, FOOTER_DATA, ASSETS } from "../../constants";
import { getRoutePath, navigateToSection } from "../../navigation";
import "./Footer.css";

export const Footer = () => {
  const [quickMsg, setQuickMsg] = useState("");

  const handleSendQuickMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMsg.trim()) return;
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(FOOTER_DATA.quickMsgSubject)}&body=${encodeURIComponent(quickMsg)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <footer className="footer-section" id="contact">
      <div className="container">
        {/* Connect Section */}
        <div className="footer-connect">
          <div className="connect-text-group">
            <h2 className="connect-title">{FOOTER_DATA.connectTitle}</h2>
            <p className="connect-subtitle">{FOOTER_DATA.connectSubtitle}</p>
          </div>
          <Button
            variant="primary"
            className="footer-hire-btn"
            onClick={() => {
              window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(FOOTER_DATA.opportunitySubject)}`;
            }}
          >
            {FOOTER_DATA.emailMeCta}
          </Button>
        </div>

        <div className="footer-divider" aria-hidden="true"></div>

        {/* Footer Main */}
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo footer-logo">
              <span className="logo-icon">RR</span>
              <span className="logo-text">{PERSONAL_INFO.fullName}</span>
            </div>
            <p className="footer-desc">{FOOTER_DATA.brandDesc}</p>
            <div className="social-links">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title="GitHub"
                aria-label="GitHub"
              >
                <SiGithub size={18} aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={16} aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title="YouTube"
                aria-label="YouTube"
              >
                <SiYoutube size={18} aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title="Twitter / X"
                aria-label="Twitter / X"
              >
                <SiX size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4 className="link-title">{FOOTER_DATA.navSectionTitle}</h4>
              <ul>
                <li>
                  <a
                    href={getRoutePath("home")}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("home");
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href={getRoutePath("service")}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("service");
                    }}
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href={getRoutePath("skills")}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("skills");
                    }}
                  >
                    Skills
                  </a>
                </li>
                <li>
                  <a
                    href={getRoutePath("experience")}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("experience");
                    }}
                  >
                    Experience
                  </a>
                </li>
                <li>
                  <a
                    href={getRoutePath("project")}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("project");
                    }}
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href={ASSETS.resumePdf}
                    download={PERSONAL_INFO.resumeDownloadName}
                    className="footer-resume-link"
                  >
                    {FOOTER_DATA.downloadCvText}
                  </a>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4 className="link-title">{FOOTER_DATA.contactSectionTitle}</h4>
              <ul>
                <li>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="footer-contact-link"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                    className="footer-contact-link"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.tectriadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link"
                  >
                    tectriad.in
                  </a>
                </li>
                <li className="footer-location">{PERSONAL_INFO.location}</li>
              </ul>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4 className="link-title">{FOOTER_DATA.quickMsgTitle}</h4>
            <p className="footer-quick-desc">{FOOTER_DATA.quickMsgDesc}</p>
            <form
              onSubmit={handleSendQuickMsg}
              className="newsletter-input-group"
            >
              <label htmlFor="quick-msg-input" className="visually-hidden">
                {FOOTER_DATA.quickMsgTitle}
              </label>
              <input
                id="quick-msg-input"
                type="text"
                placeholder={FOOTER_DATA.quickMsgPlaceholder}
                className="newsletter-input"
                value={quickMsg}
                onChange={(e) => setQuickMsg(e.target.value)}
              />
              <button
                type="submit"
                className="newsletter-submit"
                title="Send Email"
                aria-label="Send Email"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.fullName}.{" "}
            {FOOTER_DATA.rightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
};
