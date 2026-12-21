import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { INDUSTRIES_SERVED, SERVICES_PILLARS } from "../data/portfolioData";

import connectBpoImg from "@/assets/images/portfolio/services/connect-bpo.jpg";
import growMarketingImg from "@/assets/images/portfolio/services/grow-marketing.jpg";
import buildTechnologyImg from "@/assets/images/portfolio/services/build-technology.jpg";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const SERVICE_IMAGES = {
  Connect: {
    src: connectBpoImg,
    alt: "Smiling Sherize customer support specialist with headset working at a laptop",
    objectPos: "object-[50%_20%]",
  },
  Grow: {
    src: growMarketingImg,
    alt: "Digital marketing strategist holding a campaign analytics dashboard in a modern agency office",
    objectPos: "object-[50%_18%]",
  },
  Build: {
    src: buildTechnologyImg,
    alt: "Software engineer coding at a laptop with glowing application architecture visuals",
    objectPos: "object-[50%_22%]",
  },
};

function getCyclicOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function PortfolioServicesCoverflow() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const stageRef = useRef(null);
  const dragStartRef = useRef(null);

  const isHeaderInView = useInView(headerRef, { once: false, amount: 0.15 });
  const isStageInView = useInView(stageRef, { once: false, amount: 0.14 });

  // Connect (index 0) starts in the center
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const [canHover, setCanHover] = useState(
    () => typeof window !== "undefined" && hasFinePointer() && !prefersReducedMotion(),
  );
  const [viewportMode, setViewportMode] = useState(() => {
    if (typeof window === "undefined") return "desktop";
    if (window.innerWidth < 640) return "mobile";
    if (window.innerWidth < 1024) return "tablet";
    return "desktop";
  });

  useEffect(() => {
    const links = Object.entries(SERVICE_IMAGES).map(([key, img]) => {
      const existing = document.head.querySelector(
        `link[rel="preload"][data-service-coverflow-preload="${key}"]`,
      );
      if (existing) return null;
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = img.src;
      link.setAttribute("data-service-coverflow-preload", key);
      document.head.appendChild(link);
      return link;
    }).filter(Boolean);
    return () => links.forEach((l) => l.remove());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fpQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const update = () => {
      const rm = rmQuery.matches;
      setReducedMotion(rm);
      setCanHover(!rm && fpQuery.matches);
      if (window.innerWidth < 640) setViewportMode("mobile");
      else if (window.innerWidth < 1024) setViewportMode("tablet");
      else setViewportMode("desktop");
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

  const total = SERVICES_PILLARS.length;
  const activeService = SERVICES_PILLARS[activeIndex] || SERVICES_PILLARS[0];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleStageKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;

    // Trigger swipe/drag slide only for clear horizontal gestures
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerCancel = () => {
    dragStartRef.current = null;
  };

  // Responsive 3D coverflow geometry matching angled reference spacing
  const offsetDistance =
    viewportMode === "mobile" ? 168 : viewportMode === "tablet" ? 235 : 325;
  const sideRotateDeg = viewportMode === "mobile" ? 26 : 34;
  const sideScale = viewportMode === "mobile" ? 0.78 : 0.83;

  return (
    <section
      ref={sectionRef}
      id="services-capabilities"
      aria-label="Our Services and Capabilities"
      className="portfolio-section-light overflow-x-clip"
    >
      <div className="portfolio-container">
        {/* Preserved Editorial Header (with repeatable bidirectional reveal) */}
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
            What We Do
            <span className="portfolio-eyebrow-line" />
          </span>
          <h2 className="portfolio-heading-dark">
            Our Services &amp; Capabilities
          </h2>
          <p className="portfolio-subtitle-dark">
            End to end, not one vendor for one task. From your first website to a full
            customer-care desk and a growing online audience, Sherize brings technology and
            people together under one roof.
          </p>
        </motion.div>

        {/* 3D Perspective Coverflow Stage */}
        <motion.div
          ref={stageRef}
          initial={reducedMotion ? false : { opacity: 0, y: 26 }}
          animate={
            reducedMotion || isStageInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 26 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : isStageInView
              ? { duration: 0.72, delay: 0.08, ease: EASE_EDITORIAL }
              : { duration: 0.18, ease: "easeOut" }
          }
          role="region"
          aria-roledescription="carousel"
          aria-label="Core Services 3D Coverflow"
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          style={{ perspective: "1400px", touchAction: "pan-y" }}
          className="relative w-full h-[400px] sm:h-[435px] lg:h-[470px] flex items-center justify-center overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D8D] rounded-3xl"
        >
          {SERVICES_PILLARS.map((svc, idx) => {
            const offset = getCyclicOffset(idx, activeIndex, total);
            const isCenter = offset === 0;
            const media = SERVICE_IMAGES[svc.pillar] || SERVICE_IMAGES.Connect;

            const targetX = offset * offsetDistance;
            const targetRotateY = offset === 0 ? 0 : offset < 0 ? sideRotateDeg : -sideRotateDeg;
            const targetScale = isCenter ? 1 : sideScale;
            const targetOpacity = isCenter
              ? 1
              : viewportMode === "mobile"
              ? 0.56
              : 0.9;
            const zIndex = isCenter ? 30 : 15;

            return (
              <motion.article
                key={svc.pillar}
                data-coverflow-card={svc.pillar.toLowerCase()}
                data-coverflow-position={offset === 0 ? "center" : offset < 0 ? "left" : "right"}
                initial={false}
                animate={{
                  transformPerspective: 1400,
                  x: targetX,
                  rotateY: targetRotateY,
                  scale: targetScale,
                  opacity: targetOpacity,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 230,
                        damping: 26,
                        mass: 0.9,
                      }
                }
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                style={{
                  zIndex,
                  backfaceVisibility: "hidden",
                }}
                className={`group absolute w-[238px] sm:w-[305px] lg:w-[344px] h-[355px] sm:h-[395px] lg:h-[430px] rounded-3xl overflow-hidden bg-[#101D2B] text-white border transition-[border-color,box-shadow] duration-400 ${
                  isCenter
                    ? `border-[#D6A35B]/75 shadow-[0_32px_68px_-22px_rgba(16,29,43,0.68)] ${
                        canHover
                          ? "hover:border-[#D6A35B] hover:shadow-[0_36px_74px_-20px_rgba(16,29,43,0.75),0_0_28px_-4px_rgba(214,163,91,0.42)]"
                          : ""
                      }`
                    : `border-[#D6A35B]/25 shadow-[0_22px_48px_-20px_rgba(16,29,43,0.52)] cursor-pointer ${
                        canHover
                          ? "hover:border-[#D6A35B]/75 hover:shadow-[0_26px_54px_-18px_rgba(16,29,43,0.6),0_0_20px_-4px_rgba(214,163,91,0.3)]"
                          : ""
                      }`
                }`}
              >
                {/* Service Image Header */}
                <div className="relative h-[55%] w-full overflow-hidden bg-[#0B1520]">
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="eager"
                    decoding="sync"
                    draggable={false}
                    className={`w-full h-full object-cover ${media.objectPos} ${
                      canHover
                        ? "transition-[scale,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        : ""
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101D2B] via-[#101D2B]/35 to-transparent"
                  />

                  <span className="absolute top-3.5 left-3.5 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-[0.18em] bg-[#101D2B]/85 text-[#D6A35B] border border-[#D6A35B]/45 backdrop-blur-sm">
                    {svc.code}
                  </span>
                </div>

                {/* Dark Navy Typography Area */}
                <div className="relative h-[45%] flex flex-col justify-between p-4 sm:p-5 lg:p-6">
                  <div>
                    <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-[#167D8D] mb-1">
                      {svc.subtitle}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">
                      {svc.pillar}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed line-clamp-2">
                      {svc.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-2 border-t border-white/10">
                    {isCenter ? (
                      <>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D6A35B]">
                          Active Service
                        </span>

                        <Link
                          to={svc.serviceLink}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-white/90 hover:text-[#D6A35B] transition-colors"
                        >
                          <span>View Service Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </>
                    ) : (
                      <span className="text-[11px] font-medium text-[#D6A35B]/85">
                        Click to focus →
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Navigation Arrows & Three Indicators */}
        <div className="mt-4 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous service"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#101D2B]/20 bg-white text-[#101D2B] hover:border-[#D6A35B] hover:bg-[#101D2B] hover:text-[#D6A35B] shadow-sm transition-colors duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5" role="group" aria-label="Service slide indicators">
              {SERVICES_PILLARS.map((svc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={svc.pillar}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select ${svc.pillar}`}
                    aria-pressed={isActive}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-8 bg-[#D6A35B]"
                        : "w-2.5 bg-[#101D2B]/25 hover:bg-[#167D8D]/70"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next service"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#101D2B]/20 bg-white text-[#101D2B] hover:border-[#D6A35B] hover:bg-[#101D2B] hover:text-[#D6A35B] shadow-sm transition-colors duration-200 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsDetailsExpanded((prev) => !prev)}
            aria-expanded={isDetailsExpanded}
            aria-controls="service-active-details"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#101D2B] text-white border border-[#D6A35B]/50 hover:bg-[#167D8D] hover:border-[#D6A35B] shadow-sm transition-colors duration-200 cursor-pointer"
          >
            <span>Explore Service</span>
            {isDetailsExpanded ? (
              <ChevronUp className="w-4 h-4 text-[#D6A35B]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#D6A35B]" />
            )}
          </button>
        </div>

        {/* Expandable Complete Active Service Specification Panel */}
        <AnimatePresence initial={false}>
          {isDetailsExpanded && (
            <motion.div
              id="service-active-details"
              key={`details-${activeService.pillar}`}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.35, ease: EASE_EDITORIAL }}
              className="mt-7 max-w-[820px] mx-auto rounded-3xl bg-[#101D2B] border border-[#D6A35B]/45 p-6 sm:p-8 text-white shadow-[0_24px_56px_-22px_rgba(16,29,43,0.45)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#D6A35B]">
                    {activeService.code} · {activeService.subtitle}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    {activeService.pillar}
                  </h3>
                </div>

                <Link
                  to={activeService.serviceLink}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#D6A35B] text-[#101D2B] hover:bg-[#E7B973] transition-colors"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed mb-5">
                {activeService.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeService.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Preserved Six Existing Industry Cards */}
        <div className="portfolio-industries-strip mt-12">
          {INDUSTRIES_SERVED.map((ind) => (
            <div key={ind.name} className="portfolio-industry-chip">
              <strong>{ind.name}</strong>
              <span>{ind.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
