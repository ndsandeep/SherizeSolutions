import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useInView } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { lenisRef, prefersReducedMotion } from "@/lib/motion";
import festivalPreparationsImg from "@/assets/images/gallery/celebrations/festival-preparations.jpg";
import diwaliPujaImg from "@/assets/images/gallery/celebrations/diwali-puja.jpg";
import festivalDiyaGaneshaImg from "@/assets/images/gallery/celebrations/festival-diya-ganesha.jpg";
import diwaliCelebrationImg from "@/assets/images/gallery/celebrations/diwali-celebration.jpg";
import celebrationVideo1 from "@/assets/videos/gallery/celebration-video-1.mp4";
import celebrationVideo2 from "@/assets/videos/gallery/celebration-video-2.mp4";
import diwaliCelebrationVideo from "@/assets/videos/gallery/diwali-celebration.mp4";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const CELEBRATION_PHOTOS = [
  {
    id: "festival-preparations",
    src: festivalPreparationsImg,
    alt: "Sherize team members preparing flowers and traditional decor before festivities",
    objectPosition: "50% 26%",
    desktopOffset: "lg:mt-0",
    mobileOffset: "",
    delay: 0.1,
  },
  {
    id: "diwali-puja",
    src: diwaliPujaImg,
    alt: "Sherize team member lighting the ceremonial lamp during office puja",
    objectPosition: "50% 22%",
    desktopOffset: "lg:mt-6",
    mobileOffset: "mt-3 sm:mt-4",
    delay: 0.18,
  },
  {
    id: "festival-diya-ganesha",
    src: festivalDiyaGaneshaImg,
    alt: "Glowing festive diya beside traditional Ganesha idols and fresh flowers",
    objectPosition: "50% 50%",
    desktopOffset: "lg:mt-2",
    mobileOffset: "",
    delay: 0.26,
  },
  {
    id: "diwali-celebration",
    src: diwaliCelebrationImg,
    alt: "Sherize team member decorating a Happy Diwali floral table with marigold petals and diya",
    objectPosition: "50% 24%",
    desktopOffset: "lg:mt-8",
    mobileOffset: "mt-3 sm:mt-4",
    delay: 0.34,
  },
];

// Flexible video list (2 celebration videos first, followed by team games video when added)
const CELEBRATION_VIDEOS = [
  {
    id: "celebration-video-1",
    src: celebrationVideo1,
    title: "Sherize Celebration Highlights",
    aspectClass: "aspect-[9/16]",
    thumbnailSeekSeconds: 2,
  },
  {
    id: "diwali-celebration",
    src: diwaliCelebrationVideo,
    title: "Diwali Festivities & Sparklers",
    aspectClass: "aspect-[9/16]",
    thumbnailSeekSeconds: 45,
  },
  {
    id: "celebration-video-2",
    src: celebrationVideo2,
    title: "Team Fun & Festive Games",
    aspectClass: "aspect-[9/16]",
    thumbnailSeekSeconds: 2,
  },
];

function CelebrationVideoCard({
  video,
  index,
  isInView,
  reducedMotion,
  registerVideoRef,
  onPlayStarted,
}) {
  const frameRef = useRef(null);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Register ref for cross-video pause coordination
  useEffect(() => {
    registerVideoRef(index, videoRef.current);
    return () => registerVideoRef(index, null);
  }, [index, registerVideoRef]);

  // Pause automatically when leaving the viewport
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Sync fullscreen indicator state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === frameRef.current);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      onPlayStarted(index);
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const toggleFullscreen = (e) => {
    e.stopPropagation();
    const frame = frameRef.current;
    const el = videoRef.current;
    if (!frame || !el) return;
    if (document.fullscreenElement !== frame) {
      if (frame.requestFullscreen) {
        frame.requestFullscreen().catch(() => {});
      } else if (el.webkitEnterFullscreen) {
        el.webkitEnterFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <motion.div
      data-celebration-video={video.id}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 26,
            }
      }
      animate={
        reducedMotion || isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 26 }
      }
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: 0.72,
              delay: 0.14 + index * 0.12,
              ease: EASE_EDITORIAL,
            }
      }
      className="w-full max-w-[300px] sm:max-w-[310px] mx-auto shrink-0 snap-center"
    >
      <div
        ref={frameRef}
        className={`group relative w-full ${video.aspectClass} rounded-2xl overflow-hidden border border-[#D6A35B]/35 hover:border-[#D6A35B] bg-[#101D2B] shadow-[0_20px_48px_-18px_rgba(16,29,43,0.28)] transition-colors duration-300`}
      >
        <video
          ref={videoRef}
          src={video.src}
          muted={isMuted}
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            if (el.currentTime < 0.1 && el.duration > video.thumbnailSeekSeconds) {
              el.currentTime = video.thumbnailSeekSeconds;
            }
          }}
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          aria-label={video.title}
          className="w-full h-full object-contain bg-[#101D2B] cursor-pointer"
        />

        {/* Subtle bottom controls scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#101D2B]/85 via-[#101D2B]/30 to-transparent"
        />

        {/* Centered Golden Play Button Overlay when paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Play ${video.title}`}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D6A35B] hover:bg-[#E1B472] text-[#101D2B] ring-4 ring-[#101D2B]/35 shadow-[0_14px_34px_-6px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <Play size={24} className="fill-[#101D2B] translate-x-[1.5px]" />
          </button>
        )}

        {/* Bottom Accessible Controls */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/80 hover:bg-[#101D2B] text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause size={15} />
              ) : (
                <Play size={15} className="translate-x-[1px]" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? `Unmute ${video.title}` : `Mute ${video.title}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/80 hover:bg-[#101D2B] text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen
                ? `Exit fullscreen for ${video.title}`
                : `Enter fullscreen for ${video.title}`
            }
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/80 hover:bg-[#101D2B] text-white border border-[#D6A35B]/50 hover:border-[#D6A35B] backdrop-blur-sm transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function GalleryCelebrations({ id = "celebrations" }) {
  const sectionRef = useRef(null);
  const videoBlockRef = useRef(null);
  const carouselRef = useRef(null);
  const videoRefs = useRef([]);

  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const isVideoInView = useInView(videoBlockRef, { once: true, amount: 0.15 });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  // Preload all four celebration photographs cleanly on mount
  useEffect(() => {
    const links = CELEBRATION_PHOTOS.map((photo) => {
      const existing = document.head.querySelector(
        `link[rel="preload"][data-celebration-preload="${photo.id}"]`
      );
      if (existing) return null;
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = photo.src;
      link.setAttribute("data-celebration-preload", photo.id);
      document.head.appendChild(link);
      return link;
    }).filter(Boolean);

    return () => links.forEach((link) => link.remove());
  }, []);

  // Lightbox keyboard navigation + background scroll lock
  useEffect(() => {
    if (activePhotoIndex === null) return undefined;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop?.();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (event.key === "ArrowRight") {
        setActivePhotoIndex((prev) => (prev + 1) % CELEBRATION_PHOTOS.length);
      } else if (event.key === "ArrowLeft") {
        setActivePhotoIndex(
          (prev) =>
            (prev - 1 + CELEBRATION_PHOTOS.length) % CELEBRATION_PHOTOS.length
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
  }, [activePhotoIndex]);

  const registerVideoRef = (index, el) => {
    videoRefs.current[index] = el;
  };

  // Pause all other celebration videos whenever one starts playing
  const handleVideoPlayStarted = (playingIndex) => {
    videoRefs.current.forEach((el, idx) => {
      if (idx !== playingIndex && el && !el.paused) {
        el.pause();
      }
    });
  };

  const handleCarouselScroll = () => {
    const track = carouselRef.current;
    if (!track || CELEBRATION_VIDEOS.length <= 1) return;
    const children = Array.from(track.children);
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let bestDist = Infinity;
    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        closest = idx;
      }
    });
    setActiveSlideIndex(closest);
  };

  const scrollToSlide = (index) => {
    const track = carouselRef.current;
    if (!track) return;
    const target = track.children[index];
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveSlideIndex(index);
  };

  const activePhoto =
    activePhotoIndex !== null ? CELEBRATION_PHOTOS[activePhotoIndex] : null;

  const desktopGridColsClass =
    CELEBRATION_VIDEOS.length >= 3
      ? "md:grid md:grid-cols-3 md:max-w-[1020px]"
      : CELEBRATION_VIDEOS.length === 2
        ? "md:grid md:grid-cols-2 md:max-w-[680px]"
        : "md:grid md:grid-cols-1 md:max-w-[340px]";

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Celebrating Together"
      className="relative bg-[#FAF9F6] py-14 sm:py-16 lg:py-20 overflow-x-clip scroll-mt-[72px]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-[680px] mx-auto mb-10 sm:mb-12">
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
            <span className="h-[2px] w-6 rounded-full bg-[#167D8D]" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#167D8D]">
              CELEBRATIONS &amp; TEAM SPIRIT
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[#167D8D]" />
          </motion.div>

          {/* Masked Reveal Heading */}
          <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.08] text-[#101D2B] mb-4">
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
                Celebrating{" "}
                <span className="text-[#D6A35B]">Together.</span>
              </motion.span>
            </span>
          </h2>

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
            className="text-[15px] sm:text-base lg:text-[17px] text-[#475569] leading-relaxed"
          >
            From traditional festivities to fun-filled team activities, every celebration brings us closer and creates memories beyond work.
          </motion.p>
        </div>

        {/* Four Portrait Photographs: 4-Column Row on Desktop, 2-Column Responsive Grid on Mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6 items-start mb-14 sm:mb-16">
          {CELEBRATION_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              data-celebration-photo={photo.id}
              onClick={() => setActivePhotoIndex(index)}
              aria-label={`View photograph ${index + 1}: ${photo.alt}`}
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
              className={`group relative block w-full aspect-[3/4] overflow-hidden rounded-2xl border border-[#D6A35B]/30 hover:border-[#D6A35B] bg-[#EAE5DC] shadow-[0_16px_38px_-18px_rgba(16,29,43,0.2)] hover:shadow-[0_20px_42px_-14px_rgba(214,163,91,0.32)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A35B] ${photo.mobileOffset} ${photo.desktopOffset}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="eager"
                decoding="async"
                style={{ objectPosition: photo.objectPosition }}
                className={`w-full h-full object-cover ${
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
          ))}
        </div>

        {/* Moments in Motion Subsection */}
        <div
          ref={videoBlockRef}
          data-moments-motion="true"
          className="pt-4 sm:pt-6 border-t border-[#101D2B]/10"
        >
          <div className="text-center max-w-[560px] mx-auto mt-8 sm:mt-10 mb-8 sm:mb-10">
            <h3 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-semibold tracking-tight leading-tight text-[#101D2B] mb-2.5">
              Moments in <span className="text-[#D6A35B]">Motion.</span>
            </h3>
            <p className="text-base sm:text-lg text-[#475569]">
              Experience the joy beyond the photographs.
            </p>
          </div>

          {/* Responsive Carousel on Mobile (when multiple videos) + Balanced Multi-Column Grid on Desktop */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className={`flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 md:overflow-visible md:mx-auto md:gap-6 lg:gap-8 justify-start md:justify-center ${desktopGridColsClass} [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
          >
            {CELEBRATION_VIDEOS.map((video, index) => (
              <CelebrationVideoCard
                key={video.id}
                video={video}
                index={index}
                isInView={isVideoInView}
                reducedMotion={reducedMotion}
                registerVideoRef={registerVideoRef}
                onPlayStarted={handleVideoPlayStarted}
              />
            ))}
          </div>

          {/* Mobile Carousel Navigation Controls & Indicators (shown automatically when multiple videos exist) */}
          {CELEBRATION_VIDEOS.length > 1 && (
            <div className="flex md:hidden items-center justify-center gap-4 mt-5">
              <button
                type="button"
                onClick={() =>
                  scrollToSlide(
                    (activeSlideIndex - 1 + CELEBRATION_VIDEOS.length) %
                      CELEBRATION_VIDEOS.length
                  )
                }
                aria-label="Previous celebration video"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D6A35B]/50 text-[#101D2B] hover:bg-[#D6A35B]/15 transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {CELEBRATION_VIDEOS.map((video, idx) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to video ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeSlideIndex === idx
                        ? "w-6 bg-[#D6A35B]"
                        : "w-2 bg-[#101D2B]/25"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  scrollToSlide(
                    (activeSlideIndex + 1) % CELEBRATION_VIDEOS.length
                  )
                }
                aria-label="Next celebration video"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D6A35B]/50 text-[#101D2B] hover:bg-[#D6A35B]/15 transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* Bottom Tagline */}
          <div className="text-center mt-10 sm:mt-12">
            <span className="inline-block h-[2px] w-10 rounded-full bg-[#D6A35B] mb-3" />
            <p className="text-sm sm:text-base font-medium text-[#475569] tracking-wide">
              Shared traditions. Shared laughter. Lasting memories.
            </p>
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox */}
      {activePhoto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Celebrations gallery lightbox: ${activePhoto.alt}`}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-[9999] bg-[#0B1622]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActivePhotoIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActivePhotoIndex(
                  (prev) =>
                    (prev - 1 + CELEBRATION_PHOTOS.length) %
                    CELEBRATION_PHOTOS.length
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
                setActivePhotoIndex(
                  (prev) => (prev + 1) % CELEBRATION_PHOTOS.length
                );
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
                  {activePhotoIndex + 1} / {CELEBRATION_PHOTOS.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
