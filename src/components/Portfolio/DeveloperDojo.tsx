import { useState } from "react";

interface DojoTokenQuestion {
  name: string;
  hex: string;
  options: string[];
  hint: string;
}

const DOJO_QUESTIONS: DojoTokenQuestion[] = [
  {
    name: "Arcade Acid Lime",
    hex: "#CCFF00",
    options: ["#CCFF00", "#3B82F6", "#00E5FF"],
    hint: "High-voltage square CTA & highlight pop",
  },
  {
    name: "Paper Cream Canvas",
    hex: "#F4F4F0",
    options: ["#F4F4F0", "#09090B", "#ECECE5"],
    hint: "Light-mode zine background",
  },
  {
    name: "Tangerine Spark",
    hex: "#FF6B00",
    options: ["#FF6B00", "#FF5CAD", "#FFE600"],
    hint: "Bold neo-brutalist secondary accent",
  },
  {
    name: "Electric Cyan",
    hex: "#00E5FF",
    options: ["#00E5FF", "#34D399", "#CCFF00"],
    hint: "Interactive hover & catalog block accent",
  },
];

export const DeveloperDojo = () => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedHex, setSelectedHex] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);

  const current = DOJO_QUESTIONS[questionIndex];
  const isCorrect = selectedHex === current.hex;

  const handleSelectOption = (hex: string) => {
    if (selectedHex !== null) return;
    setSelectedHex(hex);
    if (hex === current.hex) {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    setSelectedHex(null);
    setQuestionIndex((prev) => (prev + 1) % DOJO_QUESTIONS.length);
  };

  return (
    <article
      id="dev-dojo"
      className="dev-dojo-card"
      aria-labelledby="dev-dojo-title"
    >
      <div className="dev-dojo-grid">
        <div className="dev-dojo-info">
          <div className="cinder-spotlight-badges">
            <span className="cinder-founder-badge">Design Dojo</span>
            <span className="cinder-live-pill">Streak: {streak}</span>
          </div>
          <h3 id="dev-dojo-title" className="dev-dojo-title">
            Hex Token Dojo — Test Your UI Eye
          </h3>
          <p className="dev-dojo-desc">
            Inspired by classic browser design dojos: match the live{" "}
            <strong>{current.name}</strong> swatch to its exact hex token.
          </p>
        </div>

        <div className="dev-dojo-stage">
          <div
            className="dev-dojo-swatch"
            style={{ backgroundColor: current.hex }}
            aria-label={`Color swatch for ${current.name}`}
          >
            <span className="dev-dojo-swatch-label">{current.hint}</span>
          </div>

          <div
            className="dev-dojo-options"
            role="group"
            aria-label="Hex code choices"
          >
            {current.options.map((hex) => {
              const isPicked = selectedHex === hex;
              const isRightAnswer = selectedHex !== null && hex === current.hex;
              return (
                <button
                  key={hex}
                  type="button"
                  className={`dev-dojo-option-btn ${
                    isRightAnswer ? "correct" : isPicked ? "wrong" : ""
                  }`}
                  onClick={() => handleSelectOption(hex)}
                >
                  {hex}
                </button>
              );
            })}
          </div>

          <div className="dev-dojo-footer">
            <span className="dev-dojo-feedback" role="status" aria-live="polite">
              {selectedHex === null
                ? "Pick the matching hex value above."
                : isCorrect
                  ? `Exact match! ${current.hex} locked in.`
                  : `Close — ${current.name} is ${current.hex}.`}
            </span>
            <button
              type="button"
              className="dev-dojo-next-btn"
              onClick={handleNext}
            >
              Next Swatch
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
