import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { WEB_APP_PROJECTS } from "../data/portfolioData";
import { dataService } from "@/admin_services/dataService";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Animated 3D isometric monitor SVG illustrating abstract live call analytics,
 * campaign progress ring, and waveform playback without confidential data.
 */
function Monitor3DIllustration({ reducedMotion, interactive3D }) {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl border border-[#167D8D]/30 bg-gradient-to-br from-[#09141F] via-[#0F2030] to-[#112A3A]"
      style={{ perspective: "900px" }}
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22,125,141,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,125,141,0.35) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Ambient teal + gold backlighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-48 h-32 rounded-full blur-2xl bg-[#167D8D]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-2 w-28 h-28 rounded-full blur-2xl bg-[#D6A35B]/20"
      />

      <motion.div
        animate={reducedMotion ? undefined : { y: [-4, 4, -4] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
        }
        style={
          interactive3D
            ? { transform: "rotateX(7deg) rotateY(-10deg)", transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative z-10 w-[86%] max-w-[295px]"
      >
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          {/* Outer 3D Monitor Chassis */}
          <rect
            x="24"
            y="12"
            width="272"
            height="142"
            rx="14"
            fill="#0D1A28"
            stroke="#D6A35B"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          {/* Inner Screen Glass */}
          <rect x="33" y="21" width="254" height="118" rx="9" fill="#102234" />

          {/* Screen Top Chrome Bar */}
          <rect x="33" y="21" width="254" height="18" rx="9" fill="#152B40" />
          <circle cx="46" cy="30" r="2.8" fill="#D6A35B" />
          <circle cx="56" cy="30" r="2.8" fill="#167D8D" />
          <circle cx="66" cy="30" r="2.8" fill="#94A3B8" fillOpacity="0.45" />
          <rect x="108" y="26.5" width="104" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.1" />

          {/* Abstract Credit & Campaign Metric Tiles */}
          <rect
            x="45"
            y="47"
            width="74"
            height="36"
            rx="6"
            fill="#167D8D"
            fillOpacity="0.18"
            stroke="#167D8D"
            strokeOpacity="0.45"
          />
          <rect x="53" y="55" width="32" height="5" rx="2.5" fill="#D6A35B" />
          <rect x="53" y="65" width="52" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.75" />

          <rect
            x="127"
            y="47"
            width="74"
            height="36"
            rx="6"
            fill="#D6A35B"
            fillOpacity="0.12"
            stroke="#D6A35B"
            strokeOpacity="0.4"
          />
          <rect x="135" y="55" width="38" height="5" rx="2.5" fill="#167D8D" />
          <rect x="135" y="65" width="48" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.75" />

          {/* Abstract Progress Ring Widget */}
          <rect
            x="209"
            y="47"
            width="66"
            height="80"
            rx="8"
            fill="#0D1A28"
            stroke="#167D8D"
            strokeOpacity="0.4"
          />
          <circle cx="242" cy="82" r="18" stroke="#167D8D" strokeOpacity="0.28" strokeWidth="4.5" />
          <motion.circle
            cx="242"
            cy="82"
            r="18"
            stroke="#D6A35B"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="84 113"
            animate={reducedMotion ? undefined : { rotate: [0, 360] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 14, repeat: Infinity, ease: "linear" }
            }
            style={{ transformOrigin: "242px 82px" }}
          />
          <rect x="225" y="110" width="34" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.55" />

          {/* Abstract Call Audio Waveform Strip */}
          <rect
            x="45"
            y="91"
            width="156"
            height="36"
            rx="7"
            fill="#0D1A28"
            stroke="#FFFFFF"
            strokeOpacity="0.1"
          />
          <circle cx="60" cy="109" r="7" fill="#D6A35B" fillOpacity="0.9" />
          <polygon points="58,105.5 64,109 58,112.5" fill="#101D2B" />

          {[10, 18, 12, 22, 15, 24, 14, 20, 11, 17, 13, 19].map((h, i) => (
            <motion.rect
              key={i}
              x={76 + i * 9.5}
              y={109 - h / 2}
              width="5"
              height={h}
              rx="2.5"
              fill={i % 3 === 0 ? "#D6A35B" : "#167D8D"}
              animate={
                reducedMotion
                  ? undefined
                  : { scaleY: [0.65, 1.15, 0.72] }
              }
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 1.6,
                      repeat: Infinity,
                      repeatType: "mirror",
                      delay: i * 0.1,
                      ease: "easeInOut",
                    }
              }
              style={{ transformOrigin: `${78.5 + i * 9.5}px 109px` }}
            />
          ))}

          {/* Monitor Stand & Metallic Gold Base */}
          <path d="M144 154H176L182 172H138L144 154Z" fill="#162B3D" stroke="#167D8D" strokeOpacity="0.45" />
          <rect x="114" y="172" width="92" height="7" rx="3.5" fill="#D6A35B" fillOpacity="0.85" />
        </svg>
      </motion.div>
    </div>
  );
}

/**
 * Animated 3D team hierarchy & encrypted security shield illustration
 * for the Team Leader & Admin Portals panel.
 */
function TeamSecurity3DIllustration({ reducedMotion, interactive3D }) {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl border border-[#D6A35B]/30 bg-gradient-to-br from-[#09141F] via-[#101D2B] to-[#132A38]"
      style={{ perspective: "900px" }}
    >
      {/* Radial concentric security rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-56 h-56 rounded-full border border-[#167D8D]/20" />
        <div className="absolute w-36 h-36 rounded-full border border-[#D6A35B]/20" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-44 h-32 rounded-full blur-2xl bg-[#D6A35B]/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 bottom-2 w-32 h-28 rounded-full blur-2xl bg-[#167D8D]/28"
      />

      <motion.div
        animate={reducedMotion ? undefined : { y: [4, -4, 4] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
        }
        style={
          interactive3D
            ? { transform: "rotateX(7deg) rotateY(10deg)", transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative z-10 w-[86%] max-w-[295px]"
      >
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          {/* Floating Back Glass Security Layer */}
          <rect
            x="38"
            y="24"
            width="244"
            height="142"
            rx="16"
            fill="#0D1A28"
            fillOpacity="0.92"
            stroke="#167D8D"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />

          {/* Encrypted Connecting Arcs */}
          <motion.path
            d="M160 72L92 126M160 72L160 132M160 72L228 126"
            stroke="#D6A35B"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            animate={reducedMotion ? undefined : { strokeDashoffset: [0, -20] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 2.8, repeat: Infinity, ease: "linear" }
            }
          />

          {/* Central Gold Security Shield */}
          <motion.g
            animate={reducedMotion ? undefined : { scale: [1, 1.04, 1] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ transformOrigin: "160px 64px" }}
          >
            <path
              d="M160 28L192 40V64C192 84.5 178.4 101.8 160 108C141.6 101.8 128 84.5 128 64V40L160 28Z"
              fill="#102537"
              stroke="#D6A35B"
              strokeWidth="2.2"
            />
            <path
              d="M160 36L184 45V63.5C184 79.4 173.8 92.8 160 98.2C146.2 92.8 136 79.4 136 63.5V45L160 36Z"
              fill="#167D8D"
              fillOpacity="0.22"
            />
            {/* Lock / Verified Check */}
            <path
              d="M151 64.5L157.2 70.5L170 57.5"
              stroke="#D6A35B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Left Role Node — Team Leader */}
          <g>
            <rect
              x="54"
              y="112"
              width="70"
              height="40"
              rx="9"
              fill="#112436"
              stroke="#167D8D"
              strokeOpacity="0.7"
            />
            <circle cx="72" cy="132" r="7" fill="#167D8D" fillOpacity="0.3" stroke="#167D8D" />
            <circle cx="72" cy="130" r="2.4" fill="#D6A35B" />
            <rect x="84" y="126" width="30" height="4.5" rx="2.2" fill="#FFFFFF" fillOpacity="0.85" />
            <rect x="84" y="134" width="22" height="4" rx="2" fill="#D6A35B" fillOpacity="0.75" />
          </g>

          {/* Center Role Node — Compliance Layer */}
          <g>
            <rect
              x="128"
              y="118"
              width="64"
              height="36"
              rx="9"
              fill="#13293B"
              stroke="#D6A35B"
              strokeOpacity="0.75"
            />
            <rect x="142" y="129" width="36" height="4.5" rx="2.2" fill="#D6A35B" />
            <rect x="147" y="138" width="26" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.65" />
          </g>

          {/* Right Role Node — Admin Control */}
          <g>
            <rect
              x="196"
              y="112"
              width="70"
              height="40"
              rx="9"
              fill="#112436"
              stroke="#167D8D"
              strokeOpacity="0.7"
            />
            <circle cx="214" cy="132" r="7" fill="#D6A35B" fillOpacity="0.22" stroke="#D6A35B" />
            <circle cx="214" cy="132" r="2.5" fill="#FFFFFF" />
            <rect x="226" y="126" width="30" height="4.5" rx="2.2" fill="#FFFFFF" fillOpacity="0.85" />
            <rect x="226" y="134" width="24" height="4" rx="2" fill="#167D8D" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}

function GlassPortalPanel({ app, index, reducedMotion, canInteractive3D }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: false, amount: 0.12 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);

  const [glowPos, setGlowPos] = useState({ x: 50, y: 30, active: false });

  const handlePointerMove = (e) => {
    if (!canInteractive3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    setGlowPos({
      x: Math.round((nx + 0.5) * 100),
      y: Math.round((ny + 0.5) * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      data-webapp-panel={index === 0 ? "client-portal" : "admin-portals"}
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 28, scale: 0.97 }
      }
      animate={
        reducedMotion || isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 28, scale: 0.97 }
      }
      transition={
        reducedMotion
          ? { duration: 0 }
          : isInView
          ? { duration: 0.7, delay: index * 0.1, ease: EASE_EDITORIAL }
          : { duration: 0.18, ease: "easeOut" }
      }
      style={{ perspective: "1200px" }}
      className="h-full"
    >
      <motion.article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          canInteractive3D
            ? {
                rotateX,
                rotateY,
                transformPerspective: 1200,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="group relative flex flex-col h-full rounded-3xl overflow-hidden border border-[#D6A35B]/35 hover:border-[#D6A35B]/85 bg-gradient-to-br from-[#162739]/85 via-[#101D2B]/90 to-[#0C1824]/95 backdrop-blur-xl p-6 sm:p-8 text-white shadow-[0_26px_64px_-24px_rgba(0,0,0,0.7)] hover:shadow-[0_32px_74px_-20px_rgba(0,0,0,0.8),0_0_30px_-6px_rgba(214,163,91,0.35)] transition-[border-color,box-shadow] duration-400"
      >
        {/* Top Luminous Gold & Teal Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D6A35B]/75 to-transparent"
        />

        {/* Cursor-tracking Hover Specular Glow (Desktop pointer only) */}
        {canInteractive3D && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: glowPos.active ? 1 : 0,
              background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, rgba(214, 163, 91, 0.14), rgba(22, 125, 141, 0.1) 45%, transparent 72%)`,
            }}
          />
        )}

        {/* 3D Animated SVG / CSS Illustration Stage */}
        <div className="relative z-10 w-full h-[200px] sm:h-[224px] mb-6">
          {index === 0 ? (
            <Monitor3DIllustration
              reducedMotion={reducedMotion}
              interactive3D={canInteractive3D}
            />
          ) : (
            <TeamSecurity3DIllustration
              reducedMotion={reducedMotion}
              interactive3D={canInteractive3D}
            />
          )}
        </div>

        {/* Status Pill */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6A35B]">
            <Layers className="w-4 h-4 text-[#D6A35B]" />
            {app.status}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#167D8D] ring-4 ring-[#167D8D]/20" />
        </div>

        {/* Title & Description */}
        <h3 className="relative z-10 font-display text-xl sm:text-2xl font-bold text-white leading-snug mb-3">
          {app.name}
        </h3>

        <p className="relative z-10 text-sm sm:text-[15px] text-white/80 leading-relaxed mb-5">
          {app.description}
        </p>

        {/* Feature Bullet List */}
        <ul className="relative z-10 space-y-2.5 flex-1 mb-7">
          {(app.modules || []).filter(Boolean).map((mod) => (
            <li
              key={mod}
              className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-white/90 leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
              <span>{mod}</span>
            </li>
          ))}
        </ul>

        {/* Preserved CTA Link — Bottom Aligned */}
        <div className="relative z-10 mt-auto pt-2">
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-btn-primary"
            style={{ display: "inline-flex" }}
          >
            <span>Open {app.displayUrl}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function PortfolioWebAppPortals() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: false, amount: 0.14 });

  const [webApps, setWebApps] = useState(
    () => dataService.getPortfolio()?.webApps || WEB_APP_PROJECTS,
  );
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const load = () => {
      const data = dataService.getPortfolio()?.webApps;
      if (Array.isArray(data)) setWebApps(data);
    };
    load();
    window.addEventListener("sherize_data_updated", load);
    return () => window.removeEventListener("sherize_data_updated", load);
  }, []);
  const [canInteractive3D, setCanInteractive3D] = useState(
    () =>
      typeof window !== "undefined" &&
      hasFinePointer() &&
      !prefersReducedMotion() &&
      window.innerWidth >= 1024,
  );

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fpQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      const rm = rmQuery.matches;
      setReducedMotion(rm);
      setCanInteractive3D(!rm && fpQuery.matches && window.innerWidth >= 1024);
    };
    update();
    rmQuery.addEventListener("change", update);
    fpQuery.addEventListener("change", update);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      rmQuery.removeEventListener("change", update);
      fpQuery.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="webapp-portals"
      aria-label="Web Application Projects"
      className="portfolio-section-dark relative overflow-x-clip"
    >
      {/* Subtle Scoped Teal & Gold Ambient Backlighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 45% at 22% 35%, rgba(22, 125, 141, 0.16) 0%, transparent 70%), radial-gradient(ellipse 46% 42% at 80% 72%, rgba(214, 163, 91, 0.08) 0%, transparent 72%)",
        }}
      />

      <div className="portfolio-container relative z-10">
        <motion.div
          ref={headerRef}
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={
            reducedMotion || isHeaderInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : isHeaderInView
              ? { duration: 0.65, ease: EASE_EDITORIAL }
              : { duration: 0.18, ease: "easeOut" }
          }
          className="portfolio-header"
        >
          <span className="portfolio-eyebrow">
            <span className="portfolio-eyebrow-line" />
            Our Own Product &amp; Portals
            <span className="portfolio-eyebrow-line" />
          </span>
          <h2 className="portfolio-heading-light">Web Application Projects</h2>
          <p className="portfolio-subtitle-light">
            The Sherize BPO Platform—designed and developed in-house so clients see every call,
            outcome, and recording live while teams manage operations securely.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-9 items-stretch">
          {webApps.map((app, index) => (
            <GlassPortalPanel
              key={app.name + "-" + index}
              app={app}
              index={index}
              reducedMotion={reducedMotion}
              canInteractive3D={canInteractive3D}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
