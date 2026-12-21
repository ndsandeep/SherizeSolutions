import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * Isolated SpecularButton for Portfolio page.
 */
export function SpecularButton({
  to = "/services",
  label = "Explore Services",
  className = "",
}) {
  const btnRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  return (
    <Link
      ref={btnRef}
      to={to}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`portfolio-specular-btn ${className}`}
      style={{
        "--spec-x": `${coords.x}%`,
        "--spec-y": `${coords.y}%`,
        "--spec-opacity": isHovered ? 1 : 0,
      }}
    >
      <span className="portfolio-specular-glow" aria-hidden="true" />
      <span className="portfolio-specular-sheen" aria-hidden="true" />
      <span className="portfolio-specular-content">
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 portfolio-specular-icon" />
      </span>
    </Link>
  );
}
