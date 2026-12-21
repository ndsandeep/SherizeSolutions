import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { lenisRef, prefersReducedMotion } from "@/lib/motion";
import teamGroupImg from "@/assets/images/gallery/hero/team-hero-first.jpg";
import plantGiftingImg from "@/assets/images/gallery/hero/team-group-updated.jpg";
import officeCelebrationImg from "@/assets/images/gallery/hero/office-celebration.jpg";

const HEADING_LINES = [
  { text: "Life at", accent: false },
  { text: "Sherize.", accent: true },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function MaskedHeadingLines({ reducedMotion }) {
  return (
    <h1 className="font-display text-[42px] sm:text-[56px] lg:text-[62px] xl:text-[72px] font-semibold tracking-tight leading-[1.04] mb-5">
      {HEADING_LINES.map((line, index) => (
        <span
          key={line.text}
          className="block overflow-hidden pb-[0.08em] -mb-[0.04em]"
        >
          <motion.span
            initial={
              reducedMotion
                ? false
                : {
                    y: "110%",
                    opacity: 0,
                  }
            }
            animate={{
              y: "0%",
              opacity: 1,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    duration: 0.78,
                    delay: 0.14 + index * 0.12,
                    ease: EASE_EDITORIAL,
                  }
            }
            className={`inline-block will-change-transform ${
              line.accent ? "text-[#D6A35B]" : "text-white"
            }`}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function CollageFrame({
  src,
  alt,
  objectPosition,
  zoomOrigin = "50% 35%",
  delay = 0.2,
  duration = 0.82,
  reducedMotion,
  priority = false,
  className = "",
}) {
  return (
    <motion.div
      data-editorial-photo="true"
      initial={
        reducedMotion
          ? false
          : {
              clipPath: "inset(100% 0% 0% 0% round 16px)",
              opacity: 0.9,
            }
      }
      animate={{
        clipPath: "inset(0% 0% 0% 0% round 16px)",
        opacity: 1,
      }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration,
              delay,
              ease: EASE_EDITORIAL,
            }
      }
      className={`group relative overflow-hidden rounded-2xl bg-[#101D2B]/60 ring-1 ring-white/15 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        style={{
          objectPosition,
          transformOrigin: zoomOrigin,
        }}
        className={`w-full h-full object-cover ${
          reducedMotion
            ? ""
            : "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        }`}
      />
    </motion.div>
  );
}

export function GalleryHero({ targetId = "gallery-featured" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  // Preload the primary hero photograph cleanly while GalleryHero is mounted
  useEffect(() => {
    const existing = document.head.querySelector(
      `link[rel="preload"][data-gallery-hero="primary"]`
    );
    if (existing) return undefined;

    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = teamGroupImg;
    link.setAttribute("data-gallery-hero", "primary");
    document.head.appendChild(link);

    return () => {
      link.remove();
    };
  }, []);

  const handleExploreClick = () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 0.9 });
      return;
    }
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      aria-label="Life at Sherize Editorial Hero"
      className="relative min-h-[100svh] pt-[72px] overflow-x-clip flex items-center"
      style={{
        background: "linear-gradient(135deg, #101D2B 0%, #167D8D 100%)",
      }}
    >
      {/* Subtle depth highlight matching the dark teal gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 48% at 84% 20%, rgba(214, 163, 91, 0.1) 0%, transparent 70%), radial-gradient(ellipse 50% 45% at 15% 85%, rgba(16, 29, 43, 0.25) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column — Editorial Content */}
          <div
            data-hero-copy="true"
            className="lg:col-span-5 text-left"
          >
            {/* Eyebrow */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.06, ease: EASE_EDITORIAL }
              }
              className="inline-flex items-center gap-3 mb-4"
            >
              <span className="h-[2px] w-7 rounded-full bg-[#D6A35B]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#D6A35B]">
                THE SHERIZE EXPERIENCE
              </span>
            </motion.div>

            {/* Main Heading (Line-by-Line Masked Reveal) */}
            <MaskedHeadingLines reducedMotion={reducedMotion} />

            {/* Tagline */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.62, delay: 0.34, ease: EASE_EDITORIAL }
              }
              className="text-lg sm:text-xl font-medium text-[#E2E8F0] tracking-tight mb-3.5"
            >
              Beyond work. Beyond boundaries.
            </motion.p>

            {/* Description */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.62, delay: 0.44, ease: EASE_EDITORIAL }
              }
              className="text-[15px] sm:text-base lg:text-[17px] text-[#CBD5E1] leading-relaxed max-w-[460px] mb-7"
            >
              Discover the people, celebrations, partnerships and everyday moments that make us who we are.
            </motion.p>

            {/* Smooth Scroll CTA Button */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.62, delay: 0.54, ease: EASE_EDITORIAL }
              }
            >
              <button
                type="button"
                onClick={handleExploreClick}
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#D6A35B] hover:bg-[#E1B472] text-[#101D2B] text-sm font-semibold tracking-wide shadow-[0_12px_28px_-10px_rgba(0,0,0,0.4)] hover:shadow-[0_16px_32px_-10px_rgba(214,163,91,0.45)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>Explore Our Journey</span>
                <ArrowDown
                  size={16}
                  className="text-[#101D2B] transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </button>
            </motion.div>
          </div>

          {/* Right Column — Editorial Photo Collage */}
          <div
            data-hero-collage="true"
            className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4"
          >
            {/* Primary Top Photograph */}
            <CollageFrame
              src={teamGroupImg}
              alt="Sherize Solutions team standing together indoors"
              objectPosition="50% 40%"
              zoomOrigin="45% 38%"
              delay={0.16}
              duration={0.86}
              reducedMotion={reducedMotion}
              priority
              className="w-full h-[200px] sm:h-[270px] lg:h-[268px] xl:h-[310px] 2xl:h-[350px]"
            />

            {/* Bottom Asymmetric Pair */}
            <div className="grid grid-cols-2 sm:grid-cols-[1.08fr_0.92fr] gap-3.5 sm:gap-4 items-start">
              {/* Appreciation / Plant Gifting (Left) */}
              <CollageFrame
                src={plantGiftingImg}
                alt="Sherize team appreciation plant gifting moment"
                objectPosition="50% 24%"
                zoomOrigin="50% 26%"
                delay={0.34}
                duration={0.8}
                reducedMotion={reducedMotion}
                className="w-full h-[185px] sm:h-[240px] lg:h-[222px] xl:h-[255px] 2xl:h-[290px]"
              />

              {/* Diwali Celebration (Right — subtle downward editorial offset) */}
              <CollageFrame
                src={officeCelebrationImg}
                alt="Diwali celebration and marigold flower decoration at Sherize office"
                objectPosition="50% 34%"
                zoomOrigin="36% 32%"
                delay={0.48}
                duration={0.8}
                reducedMotion={reducedMotion}
                className="w-full mt-2.5 sm:mt-4 h-[185px] sm:h-[240px] lg:h-[234px] xl:h-[268px] 2xl:h-[304px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/15"
      />
    </section>
  );
}
