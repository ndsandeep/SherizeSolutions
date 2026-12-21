import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import clientMeetingVideo from "@/assets/videos/gallery/Client_Meeting.mp4";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function GalleryClientEngagements({ id = "client-engagements" }) {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const userPausedRef = useRef(false);

  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  // Viewport-aware autoplay / pause using IntersectionObserver
  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame) return undefined;

    video.muted = isMuted;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting) {
          if (!reducedMotion && !userPausedRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else {
          videoRef.current.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Keep fullscreen state synced with browser Escape / native controls
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const toggleFullscreen = () => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;

    if (!document.fullscreenElement) {
      if (frame.requestFullscreen) {
        frame.requestFullscreen().catch(() => {});
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Client Engagements"
      className="relative bg-[#FAF9F6] py-12 sm:py-14 lg:py-12 overflow-x-clip scroll-mt-[72px]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Right Column on Desktop, First on Mobile — Editorial Copy */}
          <motion.div
            data-engagements-copy="true"
            initial={reducedMotion ? false : { opacity: 0, x: 32 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 32 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.78, delay: 0.08, ease: EASE_EDITORIAL }
            }
            className="order-1 lg:order-2 lg:col-span-7 text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="h-[2px] w-6 rounded-full bg-[#167D8D]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#167D8D]">
                CLIENT ENGAGEMENTS
              </span>
            </div>

            {/* Heading with Smooth Masked Text Reveal */}
            <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[48px] xl:text-[54px] font-semibold tracking-tight leading-[1.08] text-[#101D2B] mb-4">
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.04em]">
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
                      : { duration: 0.74, delay: 0.14, ease: EASE_EDITORIAL }
                  }
                  className="inline-block will-change-transform"
                >
                  Building Stronger
                </motion.span>
              </span>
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
                      : { duration: 0.74, delay: 0.26, ease: EASE_EDITORIAL }
                  }
                  className="inline-block text-[#D6A35B] will-change-transform"
                >
                  Partnerships.
                </motion.span>
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl font-medium text-[#101D2B] tracking-tight mb-3.5">
              Great partnerships begin with meaningful conversations.
            </p>

            {/* Description */}
            <p className="text-[15px] sm:text-base lg:text-[17px] text-[#475569] leading-relaxed max-w-[520px] mb-6">
              Connecting ideas, building relationships, and growing together through meaningful discussions and collaborative opportunities.
            </p>

            {/* Bottom Label + Small Golden Decorative Line */}
            <div className="inline-flex items-center gap-3.5">
              <span className="h-[2px] w-10 rounded-full bg-[#D6A35B]" />
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#101D2B]/70">
                CLIENT MOMENTS
              </span>
            </div>
          </motion.div>

          {/* Left Column on Desktop, Second on Mobile — Portrait 9:16 Video */}
          <motion.div
            data-engagements-video="true"
            initial={reducedMotion ? false : { opacity: 0, x: -32 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -32 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.05, ease: EASE_EDITORIAL }
            }
            className="order-2 lg:order-1 lg:col-span-5 flex justify-center"
          >
            <div
              ref={frameRef}
              className="group relative w-full max-w-[300px] sm:max-w-[312px] aspect-[9/16] rounded-2xl overflow-hidden border border-[#D6A35B]/45 bg-[#101D2B] shadow-[0_22px_54px_-18px_rgba(16,29,43,0.28),0_0_24px_-12px_rgba(214,163,91,0.35)]"
            >
              <video
                ref={videoRef}
                src={clientMeetingVideo}
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                aria-label="Sherize client meeting conversation video"
                className="w-full h-full object-contain cursor-pointer bg-[#101D2B]"
              />

              {/* Subtle bottom control bar scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#101D2B]/80 via-[#101D2B]/30 to-transparent"
              />

              {/* Accessible Video Controls */}
              <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/75 hover:bg-[#101D2B] text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} className="translate-x-[1px]" />}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/75 hover:bg-[#101D2B] text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={
                    isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                  }
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/75 hover:bg-[#101D2B] text-white border border-[#D6A35B]/45 hover:border-[#D6A35B] backdrop-blur-sm transition-colors cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 size={15} />
                  ) : (
                    <Maximize2 size={15} />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
