import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { COMPANY_PROFILE } from "../data/portfolioData";

import hiringmamaImg from "@/assets/images/portfolio/websites/hiringmama.png";
import legendaryImg from "@/assets/images/portfolio/websites/legendary-business-awards.png";
import prAgenciesImg from "@/assets/images/portfolio/websites/pr-agencies.png";
import sinduImg from "@/assets/images/portfolio/websites/sindu-advertisers.png";
import marutiImg from "@/assets/images/portfolio/websites/maruti-jewellery.png";
import alankritaImg from "@/assets/images/portfolio/websites/alankrita.png";
import codewizenImg from "@/assets/images/portfolio/websites/codewizen.png";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const SHOWCASE_ITEMS = [
  { id: "codewizen", title: "CodeWizen", domain: "codewizen.com", src: codewizenImg },
  { id: "alankrita", title: "Alankrita", domain: "annammatraders.in", src: alankritaImg },
  { id: "hiringmama", title: "HiringMama", domain: "hiringmama.com", src: hiringmamaImg },
  {
    id: "legendary",
    title: "Legendary Business Awards",
    domain: "legendarybusinessawards.com",
    src: legendaryImg,
    trimTopBar: true,
  },
  { id: "sindu", title: "Sindu Advertisers", domain: "sinduadvertisers.com", src: sinduImg },
  {
    id: "pr-agencies",
    title: "PR Agencies",
    domain: "pr-agencies-two.vercel.app",
    src: prAgenciesImg,
  },
  { id: "maruti", title: "Maruti Jewellery", domain: "marutijewellers.in", src: marutiImg },
];

const HERO_ROWS = [
  {
    id: "row-1",
    direction: -1,
    duration: 38,
    items: [SHOWCASE_ITEMS[0], SHOWCASE_ITEMS[2], SHOWCASE_ITEMS[3], SHOWCASE_ITEMS[1]],
    mobileVisible: true,
  },
  {
    id: "row-2",
    direction: 1,
    duration: 44,
    items: [SHOWCASE_ITEMS[4], SHOWCASE_ITEMS[5], SHOWCASE_ITEMS[6], SHOWCASE_ITEMS[0]],
    mobileVisible: true,
  },
  {
    id: "row-3",
    direction: -1,
    duration: 40,
    items: [SHOWCASE_ITEMS[1], SHOWCASE_ITEMS[6], SHOWCASE_ITEMS[2], SHOWCASE_ITEMS[5], SHOWCASE_ITEMS[3]],
    mobileVisible: false,
  },
];

const SERVICE_LABELS = ["BPO Support", "Digital Marketing", "Websites & Apps"];

function BrowserTile({ item }) {
  return (
    <div className="shrink-0 w-[210px] sm:w-[270px] lg:w-[330px] rounded-xl overflow-hidden border border-[#D6A35B]/30 bg-[#0D1824] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.72)]">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#101D2B]/95 border-b border-white/10">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6A35B]/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#167D8D]/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
        </div>
        <span className="text-[9px] sm:text-[10px] font-medium tracking-wide text-white/65 truncate max-w-[160px]">
          {item.domain}
        </span>
      </div>
      <div className="relative aspect-[2.15/1] w-full overflow-hidden bg-[#0D1824]">
        <img
          src={item.src}
          alt={`${item.title} website preview`}
          loading="eager"
          decoding="async"
          className={`w-[calc(100%+8px)] max-w-none h-full object-cover ${
            item.trimTopBar ? "object-bottom scale-[1.06]" : "object-top"
          }`}
        />
      </div>
    </div>
  );
}

function SplitHeadingWords({ text, reducedMotion, isInView }) {
  const words = useMemo(() => text.split(" "), [text]);

  return (
    <h1 className="font-display text-[32px] sm:text-[46px] lg:text-[52px] xl:text-[58px] font-bold tracking-tight leading-[1.06] text-[#FAF9F6] mb-3">
      {words.map((word, idx) => {
        const isBrandAccent = word === "Sherize";
        return (
          <span key={`${word}-${idx}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <motion.span
                initial={reducedMotion ? false : { y: "108%", opacity: 0 }}
                animate={
                  reducedMotion || isInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "108%", opacity: 0 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : isInView
                    ? { duration: 0.65, delay: 0.08 + idx * 0.06, ease: EASE_EDITORIAL }
                    : { duration: 0.16, delay: 0, ease: "easeOut" }
                }
                className={`inline-block will-change-transform ${
                  isBrandAccent ? "text-[#D6A35B]" : ""
                }`}
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </h1>
  );
}

function BlurTagline({ text, reducedMotion, isInView }) {
  const words = useMemo(() => text.split(" "), [text]);

  return (
    <p
      aria-label={text}
      className="font-display text-lg sm:text-2xl lg:text-[26px] font-semibold tracking-tight text-[#D6A35B] mb-4"
    >
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`}>
            <motion.span
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 10, filter: "blur(8px)" }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : isInView
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 10, filter: "blur(8px)" }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : isInView
                  ? { duration: 0.6, delay: 0.24 + idx * 0.055, ease: EASE_EDITORIAL }
                  : { duration: 0.16, delay: 0, ease: "easeOut" }
              }
              className="inline-block will-change-[opacity,transform,filter]"
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </p>
  );
}

export function PortfolioHero() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.12 });

  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const [isDesktopPointer, setIsDesktopPointer] = useState(
    () =>
      typeof window !== "undefined" &&
      hasFinePointer() &&
      !prefersReducedMotion() &&
      window.innerWidth >= 1024,
  );
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768,
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 22 });
  const parallaxX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const parallaxY = useTransform(smoothY, [-1, 1], [-10, 10]);

  useEffect(() => {
    const links = SHOWCASE_ITEMS.map((item) => {
      const existing = document.head.querySelector(
        `link[rel="preload"][data-portfolio-preload="${item.id}"]`,
      );
      if (existing) return null;
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = item.src;
      link.setAttribute("data-portfolio-preload", item.id);
      document.head.appendChild(link);
      return link;
    }).filter(Boolean);

    return () => links.forEach((link) => link.remove());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fpQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      const rm = rmQuery.matches;
      setReducedMotion(rm);
      setIsMobileViewport(window.innerWidth < 768);
      setIsDesktopPointer(!rm && fpQuery.matches && window.innerWidth >= 1024);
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

  const handlePointerMove = (e) => {
    if (!isDesktopPointer || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      data-portfolio-hero="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] w-full flex items-center pt-[86px] sm:pt-[94px] pb-10 sm:pb-12 overflow-hidden bg-[#101D2B]"
    >
      {/* Subtle Teal & Gold Brand Ambient Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 80% 24%, rgba(22, 125, 141, 0.28) 0%, transparent 68%), radial-gradient(ellipse 52% 48% at 15% 84%, rgba(214, 163, 91, 0.14) 0%, transparent 66%), linear-gradient(135deg, #0B1520 0%, #101D2B 55%, #0E2332 100%)",
        }}
      />

      {/* Cinematic Diagonal Alternating Website Showcase Background */}
      <motion.div
        aria-hidden="true"
        data-hero-showcase-bg="true"
        style={isDesktopPointer ? { x: parallaxX, y: parallaxY } : undefined}
        className="pointer-events-none absolute -inset-y-24 -right-24 left-[18%] sm:left-[26%] lg:left-[34%] z-[1] flex flex-col justify-center gap-4 sm:gap-6 select-none opacity-80 sm:opacity-90"
      >
        <div
          className="flex flex-col gap-4 sm:gap-5 -rotate-[10deg] origin-center"
          style={
            isMobileViewport || reducedMotion
              ? undefined
              : {
                  transform: "perspective(1200px) rotateY(-8deg) rotateX(4deg) rotate(-10deg)",
                }
          }
        >
          {HERO_ROWS.map((row) => {
            const trackItems = [...row.items, ...row.items];
            const speed = isMobileViewport ? row.duration * 1.35 : row.duration;

            return (
              <div
                key={row.id}
                className={`${row.mobileVisible ? "flex" : "hidden md:flex"} overflow-visible`}
              >
                <motion.div
                  data-hero-marquee-row={row.id}
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          x: row.direction < 0 ? ["0%", "-50%"] : ["-50%", "0%"],
                        }
                  }
                  transition={
                    reducedMotion
                      ? undefined
                      : {
                          x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: speed,
                            ease: "linear",
                          },
                        }
                  }
                  className="flex gap-4 sm:gap-5 will-change-transform"
                >
                  {trackItems.map((item, idx) => (
                    <BrowserTile key={`${row.id}-${item.id}-${idx}`} item={item} />
                  ))}
                </motion.div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Directional Dark Navy Gradient Overlay (Stronger Left, Lighter Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background: isMobileViewport
            ? "linear-gradient(180deg, rgba(16,29,43,0.92) 0%, rgba(16,29,43,0.84) 55%, rgba(16,29,43,0.94) 100%)"
            : "linear-gradient(90deg, rgba(16,29,43,0.98) 0%, rgba(16,29,43,0.94) 36%, rgba(16,29,43,0.74) 58%, rgba(16,29,43,0.34) 86%, rgba(16,29,43,0.42) 100%), linear-gradient(180deg, rgba(16,29,43,0.72) 0%, transparent 22%, transparent 80%, rgba(16,29,43,0.9) 100%)",
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-[650px]">
          {/* Eyebrow */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 10 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : isInView
                ? { duration: 0.52, ease: EASE_EDITORIAL }
                : { duration: 0.16, ease: "easeOut" }
            }
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#D6A35B]/35 bg-[#167D8D]/15 backdrop-blur-md mb-4"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A35B]" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#D6A35B]">
              COMPANY PORTFOLIO 2026
            </span>
          </motion.div>

          {/* Main Heading — Split Text */}
          <SplitHeadingWords
            text={COMPANY_PROFILE.title}
            reducedMotion={reducedMotion}
            isInView={isInView}
          />

          {/* Tagline — Blur Text */}
          <BlurTagline
            text={COMPANY_PROFILE.tagline}
            reducedMotion={reducedMotion}
            isInView={isInView}
          />

          {/* Description */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : isInView
                ? { duration: 0.62, delay: 0.36, ease: EASE_EDITORIAL }
                : { duration: 0.16, ease: "easeOut" }
            }
            className="text-sm sm:text-base lg:text-[17px] text-[#CBD5E1] leading-relaxed mb-6 max-w-[590px]"
          >
            {COMPANY_PROFILE.summary}
          </motion.p>

          {/* Service Labels */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : isInView
                ? { duration: 0.58, delay: 0.44, ease: EASE_EDITORIAL }
                : { duration: 0.16, ease: "easeOut" }
            }
            className="flex flex-wrap gap-2.5 mb-7"
          >
            {SERVICE_LABELS.map((label) => (
              <span
                key={label}
                className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium text-[#FAF9F6] border border-[#167D8D]/45 bg-[#101D2B]/75 backdrop-blur-sm"
              >
                {label}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : isInView
                ? { duration: 0.6, delay: 0.52, ease: EASE_EDITORIAL }
                : { duration: 0.16, ease: "easeOut" }
            }
            className="flex flex-wrap items-center gap-3.5"
          >
            <Link
              to="/services"
              className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-semibold text-sm text-[#101D2B] bg-gradient-to-r from-[#D6A35B] via-[#E5B874] to-[#D6A35B] shadow-[0_14px_32px_-12px_rgba(214,163,91,0.55)] hover:shadow-[0_18px_38px_-10px_rgba(214,163,91,0.75)] transition-all duration-300 overflow-hidden"
            >
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-500 ease-out"
                  style={{
                    background:
                      "linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.45) 50%, transparent 75%)",
                  }}
                />
              )}
              <span className="relative z-10">Explore Our Services</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-[#FAF9F6] border border-[#D6A35B]/45 bg-[#101D2B]/70 hover:bg-[#167D8D]/25 hover:border-[#D6A35B] backdrop-blur-md transition-all duration-300"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
