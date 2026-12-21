import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Instagram } from "lucide-react";

/**
 * Isolated SpecularButton for Careers page.
 */
export function SpecularButton({
  to,
  href,
  label = "Join for more updates",
  icon = "arrow",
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

  const inner = (
    <>
      <span className="careers-specular-glow" aria-hidden="true" />
      <span className="careers-specular-sheen" aria-hidden="true" />
      <span className="careers-specular-content">
        {icon === "instagram" && <Instagram className="h-4 w-4 text-[#FFB703]" />}
        <span>{label}</span>
        {icon !== "instagram" && <ArrowRight className="h-4 w-4 careers-specular-icon" />}
      </span>
    </>
  );

  const style = {
    "--spec-x": `${coords.x}%`,
    "--spec-y": `${coords.y}%`,
    "--spec-opacity": isHovered ? 1 : 0,
  };

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`careers-specular-btn ${className}`}
        style={style}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      ref={btnRef}
      to={to || "/contact"}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`careers-specular-btn ${className}`}
      style={style}
    >
      {inner}
    </Link>
  );
}
