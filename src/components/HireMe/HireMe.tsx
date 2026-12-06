import { Button } from "../Button/Button";
import { HIRE_ME_STATS, HIRE_ME_DATA, PERSONAL_INFO } from "../../constants";
import { getRoutePath } from "../../navigation";
import "./HireMe.css";

export const HireMe = () => {
  return (
    <section className="hire-me-section">
      <div className="container">
        <div className="hire-me-card">
          <div className="stats-group">
            {HIRE_ME_STATS.map((stat, idx) => (
              <div className="stat-item" key={idx}>
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="hire-me-action">
            <Button
              variant="primary"
              className="hire-me-btn"
              onClick={() => {
                const element = document.getElementById("contact");
                if (element) {
                  try {
                    window.history.pushState(
                      { sectionId: "contact" },
                      "",
                      getRoutePath("contact"),
                    );
                  } catch {
                    // Ignore history errors in restricted environments
                  }
                  element.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(HIRE_ME_DATA.emailSubject)}`;
                }
              }}
            >
              {HIRE_ME_DATA.ctaText}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
