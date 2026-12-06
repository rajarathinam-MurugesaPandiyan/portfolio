import { ArrowRight } from "lucide-react";
import "./Button.css";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  onClick?: () => void;
  className?: string;
  hasArrow?: boolean;
  type?: "button" | "submit" | "reset";
}

export const Button = ({
  children,
  variant = "primary",
  onClick,
  className = "",
  hasArrow = false,
  type = "button",
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`.trim()}
      onClick={onClick}
    >
      {children}
      {hasArrow && (
        <ArrowRight className="btn-arrow" size={20} aria-hidden="true" />
      )}
    </button>
  );
};
