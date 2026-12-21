import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { lenisRef, prefersReducedMotion } from "@/lib/motion";
import teamEightLogoImg from "@/assets/images/gallery/team/team-eight-updated.jpg";
import teamElevenGroupImg from "@/assets/images/gallery/team/team-eleven-group.jpg";
import teamFivePortraitImg from "@/assets/images/gallery/team/team-five-portrait.jpg";
import teamThreeWomenImg from "@/assets/images/gallery/team/team-three-women.jpg";
import teamCollabLaptopsImg from "@/assets/images/gallery/team/team-collab-laptops.jpg";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const TEAM_PHOTOS = [
  {
    id: "team-eight-logo",
    src: teamEightLogoImg,
    alt: "Sherize team members standing together in front of the Sherize logo",
    orientation: "landscape",
    delay: 0.12,
  },
  {
    id: "team-eleven-group",
    src: teamElevenGroupImg,
    alt: "Eleven Sherize team members standing together in the office",
    orientation: "landscape",
    delay: 0.22,
  },
  {
    id: "team-five-portrait",
    src: teamFivePortraitImg,
    alt: "Five Sherize team members standing in front of the Sherize sign",
    orientation: "portrait",
    delay: 0.3,
  },
  {
    id: "team-three-women",
    src: teamThreeWomenImg,
    alt: "Three Sherize women team members smiling together in front of the Sherize logo",
    orientation: "portrait",
    delay: 0.38,
  },
  {
    id: "team-collab-laptops",
    src: teamCollabLaptopsImg,
    alt: "Sherize team members collaborating at their desks with laptops",
    orientation: "portrait",
    delay: 0.44,
  },
];

function PhotoTile({ photo, index, isInView, reducedMotion, onOpen, className }) {
  const isLandscape = photo.orientation === "landscape";

  return (
    <motion.button
      type="button"
      data-team-photo={photo.id}
      onClick={() => onOpen(index)}
      aria-label={`View photograph ${index + 1}: ${photo.alt}`}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 24,
              scale: 0.97,
            }
      }
      animate={
        reducedMotion || isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 24, scale: 0.97 }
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
      className={`group relative block w-full overflow-hidden rounded-2xl border border-[#D6A35B]/35 hover:border-[#D6A35B]/90 bg-[#0D1B28] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_44px_-14px_rgba(214,163,91,0.3)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A35B] ${
        isLandscape ? "aspect-[16/9]" : "aspect-[9/16]"
      } ${className || ""}`}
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
        className="pointer-events-none absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#101D2B]/70 text-[#D6A35B] border border-[#D6A35B]/40 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
      >
        <Expand size={14} />
      </span>
    </motion.button>
  );
}

export function GalleryTeam({ id = "meet-our-people" }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  // Preload all four team photographs cleanly on mount
  useEffect(() => {
    const links = TEAM_PHOTOS.map((photo) => {
      const existing = document.head.querySelector(
        `link[rel="preload"][data-team-preload="${photo.id}"]`
      );
      if (existing) return null;
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = photo.src;
      link.setAttribute("data-team-preload", photo.id);
      document.head.appendChild(link);
      return link;
    }).filter(Boolean);

    return () => {
      links.forEach((link) => link.remove());
    };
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
        setActiveIndex((prev) => (prev + 1) % TEAM_PHOTOS.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + TEAM_PHOTOS.length) % TEAM_PHOTOS.length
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

  const showPrev = () =>
    setActiveIndex((prev) => (prev - 1 + TEAM_PHOTOS.length) % TEAM_PHOTOS.length);
  const showNext = () =>
    setActiveIndex((prev) => (prev + 1) % TEAM_PHOTOS.length);

  const landscapePhotos = TEAM_PHOTOS.slice(0, 2);
  const portraitPhotos = TEAM_PHOTOS.slice(2, 4);
  const activePhoto = activeIndex !== null ? TEAM_PHOTOS[activeIndex] : null;

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Meet Our People"
      className="relative py-12 sm:py-14 lg:py-16 overflow-x-clip scroll-mt-[72px]"
      style={{
        background: "linear-gradient(135deg, #101D2B 0%, #167D8D 100%)",
      }}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-[680px] mx-auto mb-8 sm:mb-10">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion || isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.04, ease: EASE_EDITORIAL }
            }
            className="inline-flex items-center gap-3 mb-3.5"
          >
            <span className="h-[1px] w-7 bg-[#D6A35B]/70" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#D6A35B]">
              MEET OUR PEOPLE
            </span>
            <span className="h-[1px] w-7 bg-[#D6A35B]/70" />
          </motion.div>

          {/* Masked Reveal Heading */}
          <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.08] text-white mb-3.5">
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
                The People Behind{" "}
                <span className="text-[#D6A35B]">Sherize.</span>
              </motion.span>
            </span>
          </h2>

          {/* Subtitle */}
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
            className="text-base sm:text-lg text-[#CBD5E1] font-light tracking-wide"
          >
            Different talents. One shared vision.
          </motion.p>
        </div>

        {/* Editorial 4-Photo Bento Gallery: Left 2 Landscapes + Right 2 Portraits matched in exact aspect-ratio height */}
        <div className="max-w-[840px] mx-auto grid grid-cols-1 lg:grid-cols-[256fr_81fr] gap-4 sm:gap-5 items-start">
          {/* Left Column: Two 16:9 Landscape Photographs Stacked Vertically */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {landscapePhotos.map((photo, idx) => (
              <PhotoTile
                key={photo.id}
                photo={photo}
                index={idx}
                isInView={isInView}
                reducedMotion={reducedMotion}
                onOpen={setActiveIndex}
              />
            ))}
          </div>

          {/* Right Column: Two 9:16 Portrait Photographs (stacked on desktop & narrow <400px, side-by-side 400px–1023px) */}
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
            {portraitPhotos.map((photo, idx) => (
              <PhotoTile
                key={photo.id}
                photo={photo}
                index={idx + 2}
                isInView={isInView}
                reducedMotion={reducedMotion}
                onOpen={setActiveIndex}
                className="max-w-[300px] min-[400px]:max-w-none mx-auto"
              />
            ))}
          </div>
        </div>

        {/* Bottom Tagline */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 10 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.6, delay: 0.42, ease: EASE_EDITORIAL }
          }
          className="text-center text-sm sm:text-base text-[#CBD5E1] font-light tracking-wide mt-9 sm:mt-10"
        >
          Together, we create. Together, we grow.
        </motion.p>
      </div>

      {/* Fullscreen Lightbox rendered in portal above fixed navbar and widgets */}
      {activePhoto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Team gallery lightbox: ${activePhoto.alt}`}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[9999] bg-[#0B1622]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>

            {/* Complete Original Photograph */}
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
                  {activeIndex + 1} / {TEAM_PHOTOS.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
