import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { lenisRef, prefersReducedMotion } from "@/lib/motion";
import welcomeKit1 from "@/assets/images/gallery/welcome-kits/welcome-kit-1.jpg";
import welcomeKit2 from "@/assets/images/gallery/welcome-kits/welcome-kit-2.jpg";
import welcomeKit3 from "@/assets/images/gallery/welcome-kits/welcome-kit-3.jpg";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const WELCOME_KIT_PHOTOS = [
  {
    id: "welcome-kit-1",
    src: welcomeKit1,
    alt: "Sherize team member presenting a welcome gift box and pouch to a new colleague",
    delay: 0.1,
  },
  {
    id: "welcome-kit-2",
    src: welcomeKit2,
    alt: "Warm welcome moment as a new Sherize team member receives his welcome kit",
    delay: 0.2,
  },
  {
    id: "welcome-kit-3",
    src: welcomeKit3,
    alt: "Two Sherize team members holding an open branded Sherize welcome kit box",
    delay: 0.3,
  },
];

export function GalleryWelcomeKits({ id = "welcome-kits" }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  // Preload all three welcome-kit photographs cleanly on mount
  useEffect(() => {
    const links = WELCOME_KIT_PHOTOS.map((photo) => {
      const existing = document.head.querySelector(
        `link[rel="preload"][data-welcome-kit-preload="${photo.id}"]`
      );
      if (existing) return null;
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = photo.src;
      link.setAttribute("data-welcome-kit-preload", photo.id);
      document.head.appendChild(link);
      return link;
    }).filter(Boolean);

    return () => links.forEach((link) => link.remove());
  }, []);

  // Keyboard navigation + background scroll lock while lightbox is open
  useEffect(() => {
    if (activeIndex === null) return undefined;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop?.();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % WELCOME_KIT_PHOTOS.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) =>
            (prev - 1 + WELCOME_KIT_PHOTOS.length) % WELCOME_KIT_PHOTOS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      lenisRef.current?.start?.();
    };
  }, [activeIndex]);

  const activePhoto =
    activeIndex !== null ? WELCOME_KIT_PHOTOS[activeIndex] : null;

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="A Warm Welcome"
      className="relative bg-[#101D2B] py-14 sm:py-16 lg:py-20 overflow-x-clip scroll-mt-[72px]"
    >
      {/* Subtle Teal Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 45% at 20% 22%, rgba(22, 125, 141, 0.16) 0%, transparent 72%), radial-gradient(ellipse 52% 45% at 82% 78%, rgba(22, 125, 141, 0.14) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-[680px] mx-auto mb-10 sm:mb-12">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion || isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.04, ease: EASE_EDITORIAL }
            }
            className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-[#167D8D]/45 bg-[#167D8D]/15 mb-4"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A35B]" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#D6A35B]">
              EVERY BEGINNING MATTERS
            </span>
          </motion.div>

          {/* Masked Reveal Heading */}
          <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.08] text-white mb-4">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.04em]">
              <motion.span
                initial={reducedMotion ? false : { y: "110%", opacity: 0 }}
                animate={
                  reducedMotion || isInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "110%", opacity: 0 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.76, delay: 0.1, ease: EASE_EDITORIAL }
                }
                className="inline-block will-change-transform"
              >
                A Warm <span className="text-[#D6A35B]">Welcome.</span>
              </motion.span>
            </span>
          </h2>

          {/* Description */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.62, delay: 0.24, ease: EASE_EDITORIAL }
            }
            className="text-[15px] sm:text-base lg:text-[17px] text-[#CBD5E1] leading-relaxed"
          >
            At Sherize, every new journey begins with warmth, encouragement, and a sense of belonging. Our welcome kits are a small gesture of appreciation as we welcome new talent into our growing family.
          </motion.p>
        </div>

        {/* 3-Column Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-5 lg:gap-7 max-w-[290px] sm:max-w-[920px] mx-auto">
          {WELCOME_KIT_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              data-welcome-kit-photo={photo.id}
              onClick={() => setActiveIndex(index)}
              aria-label={`View welcome kit photograph ${index + 1}: ${photo.alt}`}
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 26,
                      scale: 0.97,
                    }
              }
              animate={
                reducedMotion || isInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 26, scale: 0.97 }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.72,
                      delay: photo.delay,
                      ease: EASE_EDITORIAL,
                    }
              }
              className="group relative block w-full aspect-[9/16] overflow-hidden rounded-2xl border border-[#167D8D]/40 hover:border-[#D6A35B] bg-[#0B1622] shadow-[0_20px_44px_-18px_rgba(0,0,0,0.5)] hover:shadow-[0_22px_48px_-14px_rgba(214,163,91,0.3)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A35B]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="eager"
                decoding="async"
                className={`w-full h-full object-cover object-center ${
                  reducedMotion
                    ? ""
                    : "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                }`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#101D2B]/75 text-[#D6A35B] border border-[#D6A35B]/45 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
              >
                <Expand size={14} />
              </span>
            </motion.button>
          ))}
        </div>

        {/* Closing Tagline */}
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
              : { duration: 0.6, delay: 0.36, ease: EASE_EDITORIAL }
          }
          className="text-center mt-9 sm:mt-11"
        >
          <span className="inline-block h-[2px] w-10 rounded-full bg-[#D6A35B] mb-3" />
          <p className="text-sm sm:text-base font-medium text-[#CBD5E1] tracking-wide">
            New beginnings. Meaningful connections.
          </p>
        </motion.div>
      </div>

      {/* Fullscreen Image Preview Lightbox */}
      {activePhoto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Welcome kit gallery lightbox: ${activePhoto.alt}`}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[9999] bg-[#0B1622]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (prev) =>
                    (prev - 1 + WELCOME_KIT_PHOTOS.length) %
                    WELCOME_KIT_PHOTOS.length
                );
              }}
              aria-label="Previous photograph"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((prev) => (prev + 1) % WELCOME_KIT_PHOTOS.length);
              }}
              aria-label="Next photograph"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center max-w-[90vw] max-h-[88vh]"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[80vh] max-w-[86vw] w-auto h-auto object-contain rounded-xl border border-[#D6A35B]/45 shadow-2xl"
              />
              <div className="mt-3 text-center">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D6A35B]">
                  {activeIndex + 1} / {WELCOME_KIT_PHOTOS.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
