import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Smartphone } from "lucide-react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { MOBILE_APP_PROJECTS } from "../data/portfolioData";
import { dataService } from "@/admin_services/dataService";
import sherizeIcon from "../assets/sherize-icon.png";
import alankritaLogo from "@/assets/images/portfolio/alankrita-logo.png";
import kuyyamLogo from "@/assets/images/portfolio/kuyyam-logo.png";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const SHERIZE_PLAY_URL = "https://play.google.com/store/apps/details?id=in.sherize.app";

const APP_META = [
  {
    id: "sherize-agent",
    projectName: "Sherize Agent App",
    shortBrand: "SHERIZE",
    subBrand: "Agent Companion",
    logo: sherizeIcon,
    externalUrl: SHERIZE_PLAY_URL,
    externalLabel: "Get on Google Play",
    rotateY: 16,
    rotateZ: -2,
    offsetY: 22,
    floatAmplitude: 6,
    floatDuration: 4.4,
    floatDelay: 0,
    accentHex: "#D6A35B",
  },
  {
    id: "kuyyam-media",
    projectName: "Kuyyam Media App",
    shortBrand: "KUYYAM",
    subBrand: "Media Studio",
    logo: kuyyamLogo,
    externalUrl: null,
    externalLabel: null,
    rotateY: 0,
    rotateZ: 0,
    offsetY: 0,
    floatAmplitude: 7,
    floatDuration: 4.9,
    floatDelay: -1.6,
    accentHex: "#167D8D",
  },
  {
    id: "alankrita-business",
    projectName: "Alankrita Business App",
    shortBrand: "ALANKRITA",
    subBrand: "Annamma Traders",
    logo: alankritaLogo,
    externalUrl: null,
    externalLabel: null,
    rotateY: -16,
    rotateZ: 2,
    offsetY: 22,
    floatAmplitude: 6,
    floatDuration: 4.6,
    floatDelay: -3.1,
    accentHex: "#D6A35B",
  },
];

const FLOAT_STYLES = `
@keyframes sherizeMobileFloat {
  0%, 100% {
    transform: translate3d(0, var(--float-neg, -6px), 0);
  }
  50% {
    transform: translate3d(0, var(--float-pos, 6px), 0);
  }
}
.sherize-phone-float {
  animation: sherizeMobileFloat var(--float-duration, 4.6s) ease-in-out var(--float-delay, 0s) infinite;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  .sherize-phone-float {
    animation: none !important;
    transform: none !important;
  }
}
`;

function SmartphoneMockup({
  app,
  meta,
  index,
  isSelected,
  isHovered,
  isDesktop,
  isStageInView,
  reducedMotion,
  canHover,
  selectionPulseKey,
  onSelect,
  onHoverChange,
  mobileStyle,
}) {
  const [tapScope, animateTap] = useAnimate();
  const [sheenScope, animateSheen] = useAnimate();
  const prevPulseRef = useRef(selectionPulseKey);

  const isStraightened = isSelected || isHovered;
  const activeRotateY =
    reducedMotion || isStraightened ? 0 : isDesktop ? meta.rotateY : mobileStyle.rotateY;
  const activeRotateZ =
    reducedMotion || isStraightened ? 0 : isDesktop ? meta.rotateZ : 0;
  const activeScale = isDesktop
    ? isHovered
      ? 1.08
      : isSelected
      ? 1.05
      : 0.96
    : isSelected
    ? 1.02
    : mobileStyle.scale;
  const activeY = reducedMotion
    ? 0
    : isHovered
    ? -16
    : isSelected
    ? isDesktop
      ? -10
      : -6
    : 0;
  const activeZ = reducedMotion
    ? 0
    : isHovered && isSelected
    ? 56
    : isHovered || isSelected
    ? isDesktop
      ? 40
      : 28
    : 0;

  const triggerInteractionPulse = useCallback(() => {
    if (reducedMotion) return;
    if (tapScope.current) {
      animateTap(
        tapScope.current,
        {
          scale: [1, 0.94, 1.05, 1],
          y: [0, 4, -9, 0],
        },
        { duration: 0.42, ease: EASE_EDITORIAL },
      );
    }
    if (sheenScope.current) {
      animateSheen(
        sheenScope.current,
        {
          x: ["-130%", "150%"],
          opacity: [0, 0.55, 0],
        },
        { duration: 0.55, ease: "easeOut" },
      );
    }
  }, [animateSheen, animateTap, reducedMotion, sheenScope, tapScope]);

  // Trigger pulse feedback when selected via indicator pills or swipe buttons
  useEffect(() => {
    if (selectionPulseKey !== prevPulseRef.current) {
      prevPulseRef.current = selectionPulseKey;
      if (isSelected) {
        triggerInteractionPulse();
      }
    }
  }, [isSelected, selectionPulseKey, triggerInteractionPulse]);

  const handlePress = () => {
    onSelect(index);
    triggerInteractionPulse();
  };

  return (
    /* Layer 1: Scroll-Reveal & Mobile Carousel Horizontal Position */
    <motion.div
      data-phone-card={meta.id}
      data-phone-selected={isSelected ? "true" : "false"}
      data-phone-hovered={isHovered ? "true" : "false"}
      initial={reducedMotion ? false : isDesktop ? { opacity: 0, y: 28 } : false}
      animate={
        isDesktop
          ? reducedMotion || isStageInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 28 }
          : {
              x: mobileStyle.x,
              opacity: mobileStyle.opacity,
            }
      }
      transition={
        isDesktop
          ? reducedMotion
            ? { duration: 0 }
            : isStageInView
            ? { duration: 0.55, delay: index * 0.08, ease: EASE_EDITORIAL }
            : { duration: 0.2, ease: "easeOut" }
          : reducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 240, damping: 28 }
      }
      style={{
        zIndex: isHovered ? 45 : isSelected ? 35 : isDesktop ? 10 + (index === 1 ? 4 : 0) : mobileStyle.zIndex,
        paddingTop: isDesktop ? `${meta.offsetY}px` : undefined,
        perspective: "1400px",
      }}
      className={isDesktop ? "relative flex justify-center" : "absolute flex justify-center"}
    >
      {/* Layer 2: Continuous Compositor Floating Loop (Runs Independently on All 3 Phones) */}
      <div
        className={!reducedMotion && isStageInView ? "sherize-phone-float" : undefined}
        style={{
          "--float-neg": `-${meta.floatAmplitude}px`,
          "--float-pos": `${meta.floatAmplitude}px`,
          "--float-duration": `${meta.floatDuration}s`,
          "--float-delay": `${meta.floatDelay}s`,
        }}
      >
        {/* Layer 3: Hover & Selection 3D Perspective, Lift, Forward Z-Depth & Gold Border */}
        <motion.button
          type="button"
          onClick={handlePress}
          onMouseEnter={() => canHover && onHoverChange(index)}
          onMouseLeave={() => canHover && onHoverChange(null)}
          aria-label={`Inspect ${app.name}`}
          aria-pressed={isSelected}
          animate={{
            transformPerspective: 1200,
            y: activeY,
            z: activeZ,
            rotateY: activeRotateY,
            rotateZ: activeRotateZ,
            scale: activeScale,
          }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 24, mass: 0.85 }
          }
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
          className={`group relative w-[188px] sm:w-[196px] lg:w-[208px] xl:w-[218px] h-[364px] sm:h-[378px] lg:h-[396px] xl:h-[412px] rounded-[34px] p-[8px] bg-gradient-to-b from-[#23394F] via-[#101D2B] to-[#0A131E] text-left border transition-[border-color,box-shadow] duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D8D] ${
            isSelected
              ? "border-[#D6A35B] shadow-[0_32px_64px_-18px_rgba(16,29,43,0.6),0_0_28px_-3px_rgba(214,163,91,0.52)]"
              : isHovered
              ? "border-[#D6A35B]/85 shadow-[0_30px_58px_-18px_rgba(16,29,43,0.52),0_0_20px_-6px_rgba(214,163,91,0.34)]"
              : "border-[#D6A35B]/35 shadow-[0_24px_46px_-18px_rgba(16,29,43,0.42)] hover:border-[#D6A35B]/80"
          }`}
        >
          {/* Layer 4: Tactile Tap/Click Pulse Wrapper (Fires Even When Re-clicking Selected Phone) */}
          <div ref={tapScope} className="relative w-full h-full">
            {/* Subtle outer side hardware accents */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[11px] top-[76px] h-11 w-[2.5px] rounded-r bg-[#D6A35B]/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[11px] top-[68px] h-7 w-[2.5px] rounded-l bg-white/25"
            />

            {/* Inner Smartphone Display Screen */}
            <div className="relative w-full h-full rounded-[26px] overflow-hidden bg-gradient-to-b from-[#0E1E2E] via-[#101D2B] to-[#09131E] border border-white/10 flex flex-col justify-between p-4">
              {/* Click/Tap Specular Gold Sweep */}
              <span
                ref={sheenScope}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 opacity-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(214, 163, 91, 0.38), rgba(255, 255, 255, 0.28), transparent)",
                }}
              />

              {/* Ambient Screen Backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: isStraightened
                    ? "radial-gradient(ellipse 80% 55% at 50% 34%, rgba(22, 125, 141, 0.34), transparent 72%), radial-gradient(ellipse 65% 45% at 50% 85%, rgba(214, 163, 91, 0.16), transparent 70%)"
                    : "radial-gradient(ellipse 75% 50% at 50% 35%, rgba(22, 125, 141, 0.22), transparent 72%)",
                }}
              />

              {/* Top Speaker / Dynamic Notch */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-3.5 rounded-full bg-[#060C14] border border-white/10 flex items-center justify-end px-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#167D8D]/80" />
                </div>
              </div>

              {/* Brand Logo Container (when original asset is provided) + Clean Brand Typography */}
              <div className="relative z-10 flex flex-col items-center text-center my-auto px-1">
                {meta.logo && (
                  <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] border border-[#D6A35B]/55 mb-4 flex items-center justify-center shrink-0">
                    <img
                      src={meta.logo}
                      alt={app.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                <span className="text-[9px] font-bold tracking-[0.26em] uppercase text-[#D6A35B] mb-1">
                  {meta.shortBrand}
                </span>
                <h3 className="font-display text-[15px] xl:text-base font-semibold text-white leading-snug">
                  {app.name}
                </h3>
                <span className="mt-1 text-[10px] font-medium text-white/60">
                  {meta.subBrand}
                </span>
              </div>

              {/* Minimal Bottom Home Pill */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <span className="text-[10px] font-medium tracking-wide text-[#D6A35B]/90">
                  {isSelected ? "Selected App" : "Tap to Explore"}
                </span>
                <span className="w-14 h-1 rounded-full bg-white/30" />
              </div>
            </div>
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
}

export function PortfolioMobileShowcase() {
  const headerRef = useRef(null);
  const stageRef = useRef(null);
  const dragStartRef = useRef(null);

  const isHeaderInView = useInView(headerRef, { once: false, amount: "some" });
  const isStageInView = useInView(stageRef, { once: false, amount: "some" });

  const [mobileProjects, setMobileProjects] = useState(
    () => dataService.getPortfolio()?.mobileApps || MOBILE_APP_PROJECTS,
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const load = () => {
      const data = dataService.getPortfolio()?.mobileApps;
      if (Array.isArray(data)) setMobileProjects(data);
    };
    load();
    window.addEventListener("sherize_data_updated", load);
    return () => window.removeEventListener("sherize_data_updated", load);
  }, []);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [externalPulseKey, setExternalPulseKey] = useState(0);

  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const [canHover, setCanHover] = useState(
    () => typeof window !== "undefined" && hasFinePointer() && !prefersReducedMotion(),
  );
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1024,
  );
  const [isTablet, setIsTablet] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 640 && window.innerWidth < 1024,
  );

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fpQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      const rm = rmQuery.matches;
      setReducedMotion(rm);
      setCanHover(!rm && fpQuery.matches);
      setIsDesktop(window.innerWidth >= 1024);
      setIsTablet(window.innerWidth >= 640 && window.innerWidth < 1024);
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

  const apps = useMemo(() => {
    const featured = APP_META.map((meta) => {
      const project = mobileProjects.find((p) => p.name === meta.projectName);
      if (!project) return null;
      return {
        meta: project.url
          ? { ...meta, externalUrl: project.url, externalLabel: meta.externalLabel || "View App" }
          : meta,
        app: project,
      };
    }).filter(Boolean);

    const extras = mobileProjects
      .filter((p) => !APP_META.some((m) => m.projectName === p.name))
      .map((p, idx) => ({
        meta: {
          id: `custom-mobile-${idx}`,
          projectName: p.name,
          shortBrand: p.platform || "MOBILE",
          subBrand: p.status || "App",
          logo: sherizeIcon,
          externalUrl: p.url || null,
          externalLabel: p.url ? "View App" : null,
          rotateY: 0,
          rotateZ: 0,
          offsetY: 12,
          floatAmplitude: 6,
          floatDuration: 4.5,
          floatDelay: -1,
          accentHex: "#167D8D",
        },
        app: p,
      }));

    const combined = [...featured, ...extras];
    return combined.length > 0
      ? combined
      : APP_META.map((meta) => ({
          meta,
          app: { name: meta.projectName, platform: "Mobile App", description: "" },
        }));
  }, [mobileProjects]);

  const total = apps.length;
  const activeItem = apps[selectedIndex] || apps[0];
  const activeApp = activeItem.app;
  const activeMeta = activeItem.meta;

  const selectWithPulse = useCallback((idx) => {
    setSelectedIndex(idx);
    setExternalPulseKey((k) => k + 1);
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + total) % total);
    setHoveredIndex(null);
    setExternalPulseKey((k) => k + 1);
  }, [total]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % total);
    setHoveredIndex(null);
    setExternalPulseKey((k) => k + 1);
  }, [total]);

  const handlePointerDown = (e) => {
    if (isDesktop || (e.button !== undefined && e.button !== 0)) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    if (isDesktop || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerCancel = () => {
    dragStartRef.current = null;
  };

  return (
    <section
      id="mobile-ecosystem"
      aria-label="Mobile Application Projects"
      className="portfolio-section-light relative overflow-x-clip"
    >
      <style>{FLOAT_STYLES}</style>

      <div className="portfolio-container">
        {/* Preserved Editorial Header with Bidirectional Scroll Reveal */}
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
            Mobile Ecosystem
            <span className="portfolio-eyebrow-line" />
          </span>
          <h2 className="portfolio-heading-dark">Mobile Application Projects</h2>
          <p className="portfolio-subtitle-dark">
            Live agent applications and client/product mobile apps currently in active
            development.
          </p>
        </motion.div>

        {/* Centered 3-Phone Floating 3D Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          style={{ perspective: "1400px", touchAction: "pan-y" }}
          className={
            isDesktop
              ? "relative flex items-center justify-center gap-10 lg:gap-12 xl:gap-16 py-12 min-h-[470px]"
              : "relative w-full h-[420px] flex items-center justify-center overflow-hidden select-none"
          }
        >
          {apps.map(({ app, meta }, idx) => {
            // Cyclic offset for < 1024px swipe/tap stage across 3 apps
            let diff = idx - selectedIndex;
            if (diff > 1) diff -= total;
            if (diff < -1) diff += total;

            const mobileXStep = isTablet ? 205 : 148;
            const mobileStyle = {
              x: diff * mobileXStep,
              rotateY: diff === 0 ? 0 : diff < 0 ? 18 : -18,
              scale: diff === 0 ? 1.02 : 0.82,
              opacity: diff === 0 ? 1 : 0.62,
              zIndex: diff === 0 ? 30 : 18,
            };

            return (
              <SmartphoneMockup
                key={meta.id}
                app={app}
                meta={meta}
                index={idx}
                isSelected={idx === selectedIndex}
                isHovered={idx === hoveredIndex}
                isDesktop={isDesktop}
                isStageInView={isStageInView}
                reducedMotion={reducedMotion}
                canHover={canHover}
                selectionPulseKey={externalPulseKey}
                onSelect={(i) => setSelectedIndex(i)}
                onHoverChange={(i) => setHoveredIndex(i)}
                mobileStyle={mobileStyle}
              />
            );
          })}
        </div>

        {/* Mobile/Tablet Swipe & Tap Controls */}
        {!isDesktop && (
          <div className="flex items-center justify-center gap-4 mt-1 mb-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous mobile application"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#101D2B]/20 bg-white text-[#101D2B] hover:border-[#D6A35B] shadow-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {apps.map(({ app, meta }, idx) => (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => selectWithPulse(idx)}
                  aria-label={`Select ${app.name}`}
                  aria-pressed={idx === selectedIndex}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === selectedIndex
                      ? "w-7 bg-[#D6A35B]"
                      : "w-2 bg-[#101D2B]/25"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next mobile application"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#101D2B]/20 bg-white text-[#101D2B] hover:border-[#D6A35B] shadow-sm transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Selected Application Description Reveal Card (01–03 Navigation, No Status Badges) */}
        <div className="mt-4 sm:mt-6 max-w-[780px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMeta.id}
              data-mobile-detail={activeMeta.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: EASE_EDITORIAL }}
              className="rounded-3xl bg-[#101D2B] border border-[#D6A35B]/45 p-6 sm:p-8 text-white shadow-[0_24px_56px_-22px_rgba(16,29,43,0.4)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6A35B]">
                  <Smartphone className="w-4 h-4 text-[#167D8D]" />
                  {activeApp.platform}
                </span>

                <div className="flex items-center gap-1.5" aria-label="Application selector">
                  {apps.map(({ app, meta }, idx) => (
                    <button
                      key={meta.id}
                      type="button"
                      onClick={() => selectWithPulse(idx)}
                      aria-label={`View ${app.name}`}
                      aria-pressed={idx === selectedIndex}
                      className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                        idx === selectedIndex
                          ? "bg-[#D6A35B] text-[#101D2B]"
                          : "bg-white/10 text-white/75 hover:bg-white/20"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white leading-snug mb-2.5">
                {activeApp.name}
              </h3>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {activeApp.description}
              </p>

              {activeMeta.externalUrl && (
                <div className="mt-5">
                  <a
                    href={activeMeta.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-btn-primary"
                    style={{ display: "inline-flex" }}
                  >
                    <span>{activeMeta.externalLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
