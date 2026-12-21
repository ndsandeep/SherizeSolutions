import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useInView } from "framer-motion";
import {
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
import teamLunchPhoto from "@/assets/images/gallery/team-outings/1000191147.jpg";
import momentsTogetherVideo from "@/assets/videos/gallery/lv_0_20261202183015.mp4";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const VIDEO_THUMBNAIL_TIME = 5.4;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function GalleryTeamOutings({ id = "team-outings" }) {
  const sectionRef = useRef(null);
  const thumbVideoRef = useRef(null);
  const playerFrameRef = useRef(null);
  const modalVideoRef = useRef(null);

  const isInView = useInView(sectionRef, { once: true, amount: 0.14 });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Modal video player states
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  const closePhotoLightbox = useCallback(() => {
    setIsPhotoOpen(false);
  }, []);

  const closeVideoPlayer = useCallback(() => {
    const videoEl = modalVideoRef.current;
    if (videoEl) {
      videoEl.pause();
    }
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setIsVideoOpen(false);
  }, []);

  // Lock background scroll + handle Escape key whenever either modal is open
  useEffect(() => {
    if (!isPhotoOpen && !isVideoOpen) return undefined;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop?.();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (isVideoOpen) closeVideoPlayer();
        if (isPhotoOpen) closePhotoLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      lenisRef.current?.start?.();
    };
  }, [isPhotoOpen, isVideoOpen, closePhotoLightbox, closeVideoPlayer]);

  // Keep fullscreen indicator synchronized with browser fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === playerFrameRef.current);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const togglePlay = () => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play().catch((err) => {
        if (err?.name === "NotAllowedError") {
          videoEl.muted = true;
          setIsMuted(true);
          videoEl.play().catch(() => {});
        }
      });
    } else {
      videoEl.pause();
    }
  };

  const toggleMute = () => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    const nextMuted = !videoEl.muted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && videoEl.volume === 0) {
      videoEl.volume = 0.7;
      setVolume(0.7);
    }
  };

  const handleVolumeChange = (event) => {
    const nextVol = Number(event.target.value);
    const videoEl = modalVideoRef.current;
    setVolume(nextVol);
    if (videoEl) {
      videoEl.volume = nextVol;
      videoEl.muted = nextVol === 0;
    }
    setIsMuted(nextVol === 0);
  };

  const handleSeek = (event) => {
    const nextTime = Number(event.target.value);
    const videoEl = modalVideoRef.current;
    setCurrentTime(nextTime);
    if (videoEl) {
      videoEl.currentTime = nextTime;
    }
  };

  const toggleFullscreen = () => {
    const frame = playerFrameRef.current;
    const videoEl = modalVideoRef.current;
    if (!frame || !videoEl) return;

    if (document.fullscreenElement !== frame) {
      if (frame.requestFullscreen) {
        frame.requestFullscreen().catch(() => {});
      } else if (videoEl.webkitEnterFullscreen) {
        videoEl.webkitEnterFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Together Beyond Work"
      className="relative bg-[#FAF9F6] py-14 sm:py-16 lg:py-20 overflow-x-clip scroll-mt-[72px]"
    >
      <div className="relative z-10 max-w-[960px] mx-auto px-5 sm:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-[660px] mx-auto mb-9 sm:mb-12">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion || isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.04, ease: EASE_EDITORIAL }
            }
            className="inline-flex items-center gap-2.5 mb-3"
          >
            <span className="h-[2px] w-6 rounded-full bg-[#D6A35B]" />
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#167D8D]">
              BEYOND THE WORKPLACE
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[#D6A35B]" />
          </motion.div>

          <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] font-semibold tracking-tight leading-[1.1] text-[#101D2B] mb-3">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.04em]">
              <motion.span
                initial={reducedMotion ? false : { y: "105%", opacity: 0 }}
                animate={
                  reducedMotion || isInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.72, delay: 0.08, ease: EASE_EDITORIAL }
                }
                className="inline-block will-change-transform"
              >
                Together Beyond <span className="text-[#D6A35B]">Work.</span>
              </motion.span>
            </span>
          </h2>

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
                : { duration: 0.58, delay: 0.16, ease: EASE_EDITORIAL }
            }
            className="text-sm sm:text-base text-[#475569] leading-relaxed"
          >
            Sharing laughter, building connections, and creating memories beyond the office.
          </motion.p>
        </div>

        {/* Side-by-Side Media Cards on Desktop, Vertical Stack on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch max-w-[440px] md:max-w-[840px] mx-auto">
          {/* Left Card — Team Lunch Photograph */}
          <motion.article
            data-outing-card="team-lunch-photo"
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 26 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.72, delay: 0.14, ease: EASE_EDITORIAL }
            }
            className="group flex flex-col rounded-2xl border border-[#101D2B]/10 hover:border-[#D6A35B]/75 bg-white p-3.5 sm:p-4 shadow-[0_20px_50px_-24px_rgba(16,29,43,0.18)] hover:shadow-[0_26px_58px_-22px_rgba(16,29,43,0.26)] transition-all duration-300"
          >
            <button
              type="button"
              onClick={() => setIsPhotoOpen(true)}
              aria-label="Open Team Lunch photograph in fullscreen lightbox"
              className="relative w-full h-[360px] sm:h-[400px] lg:h-[430px] rounded-xl overflow-hidden bg-[#101D2B] border border-[#101D2B]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A35B] cursor-pointer"
            >
              <img
                src={teamLunchPhoto}
                alt="Sherize team sharing a joyful team lunch around a long wooden restaurant table"
                loading="lazy"
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <span
                aria-hidden="true"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/75 text-white border border-[#D6A35B]/50 opacity-85 group-hover:opacity-100 group-hover:bg-[#101D2B] transition-all duration-300 backdrop-blur-sm"
              >
                <Expand size={15} />
              </span>
            </button>

            <div className="pt-4 pb-1 px-1 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg sm:text-[19px] font-semibold text-[#101D2B] leading-snug">
                  Team Lunch
                </h3>
                <p className="text-xs sm:text-[13px] text-[#475569] mt-0.5">
                  Good food. Great company.
                </p>
              </div>
              <span className="shrink-0 text-[10px] font-bold tracking-[0.18em] uppercase text-[#167D8D] bg-[#167D8D]/10 border border-[#167D8D]/20 px-2.5 py-1 rounded-full">
                Photo
              </span>
            </div>
          </motion.article>

          {/* Right Card — Moments Together Video Thumbnail */}
          <motion.article
            data-outing-card="moments-together-video"
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 26 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.72, delay: 0.24, ease: EASE_EDITORIAL }
            }
            className="group flex flex-col rounded-2xl border border-[#101D2B]/10 hover:border-[#D6A35B]/75 bg-white p-3.5 sm:p-4 shadow-[0_20px_50px_-24px_rgba(16,29,43,0.18)] hover:shadow-[0_26px_58px_-22px_rgba(16,29,43,0.26)] transition-all duration-300"
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              aria-label="Open Moments Together video player"
              className="relative w-full h-[360px] sm:h-[400px] lg:h-[430px] rounded-xl overflow-hidden bg-[#101D2B] border border-[#101D2B]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A35B] cursor-pointer"
            >
              <video
                ref={thumbVideoRef}
                src={`${momentsTogetherVideo}#t=${VIDEO_THUMBNAIL_TIME}`}
                muted
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const el = e.currentTarget;
                  if (el.duration > VIDEO_THUMBNAIL_TIME && Math.abs(el.currentTime - VIDEO_THUMBNAIL_TIME) > 0.2) {
                    el.currentTime = VIDEO_THUMBNAIL_TIME;
                  }
                }}
                aria-label="Moments Together team outing video preview"
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02] pointer-events-none"
              />

              {/* Subtle ambient scrim for gold play button legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#101D2B]/20 group-hover:bg-[#101D2B]/10 transition-colors duration-300"
              />

              {/* Centered Gold Play Button */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D6A35B] group-hover:bg-[#E1B472] text-[#101D2B] ring-4 ring-[#101D2B]/40 shadow-[0_14px_34px_-6px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-105"
              >
                <Play size={24} className="fill-[#101D2B] translate-x-[1.5px]" />
              </span>
            </button>

            <div className="pt-4 pb-1 px-1 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg sm:text-[19px] font-semibold text-[#101D2B] leading-snug">
                  Moments Together
                </h3>
                <p className="text-xs sm:text-[13px] text-[#475569] mt-0.5">
                  Creating memories beyond the workplace.
                </p>
              </div>
              <span className="shrink-0 text-[10px] font-bold tracking-[0.18em] uppercase text-[#D6A35B] bg-[#101D2B] border border-[#D6A35B]/35 px-2.5 py-1 rounded-full">
                Video
              </span>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox */}
      {isPhotoOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Team Lunch fullscreen photo lightbox"
            onClick={closePhotoLightbox}
            className="fixed inset-0 z-[9999] bg-[#0B1622]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closePhotoLightbox}
              aria-label="Close photo lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/55 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center max-w-[92vw] max-h-[90vh]"
            >
              <img
                src={teamLunchPhoto}
                alt="Sherize team sharing a joyful team lunch around a long wooden restaurant table"
                loading="lazy"
                decoding="async"
                className="max-h-[78vh] max-w-[88vw] w-auto h-auto object-contain rounded-xl border border-[#D6A35B]/45 shadow-2xl"
              />
              <div className="mt-3.5 text-center">
                <p className="font-display text-base sm:text-lg font-semibold text-white">
                  Team Lunch
                </p>
                <p className="text-xs sm:text-sm text-[#D6A35B] mt-0.5">
                  Good food. Great company.
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Video Player Modal */}
      {isVideoOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Moments Together video player"
            onClick={closeVideoPlayer}
            className="fixed inset-0 z-[9999] bg-[#0B1622]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeVideoPlayer}
              aria-label="Close video player"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/55 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center max-w-[92vw] max-h-[90vh]"
            >
              <div
                ref={playerFrameRef}
                className="relative h-[min(74vh,640px)] max-w-[90vw] aspect-[478/850] rounded-2xl overflow-hidden border border-[#D6A35B]/50 bg-[#101D2B] shadow-2xl"
              >
                <video
                  ref={modalVideoRef}
                  src={momentsTogetherVideo}
                  playsInline
                  preload="auto"
                  onLoadedMetadata={(e) => {
                    setDuration(e.currentTarget.duration || 0);
                  }}
                  onTimeUpdate={(e) => {
                    setCurrentTime(e.currentTarget.currentTime || 0);
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  aria-label="Moments Together team outing video"
                  className="w-full h-full object-contain bg-[#101D2B] cursor-pointer"
                />

                {/* Centered Gold Play Overlay while paused */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play Moments Together video"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D6A35B] hover:bg-[#E1B472] text-[#101D2B] ring-4 ring-[#101D2B]/40 shadow-[0_14px_34px_-6px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:scale-105 cursor-pointer"
                  >
                    <Play size={24} className="fill-[#101D2B] translate-x-[1.5px]" />
                  </button>
                )}

                {/* Bottom Controls Bar */}
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0B1622]/95 via-[#0B1622]/75 to-transparent px-3.5 pt-8 pb-3">
                  {/* Seek Bar */}
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-[11px] font-medium tabular-nums text-white/85 min-w-[32px]">
                      {formatTime(currentTime)}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={duration || 0}
                      step={0.1}
                      value={currentTime}
                      onChange={handleSeek}
                      aria-label="Seek video timeline"
                      className="w-full h-1.5 accent-[#D6A35B] cursor-pointer"
                    />
                    <span className="text-[11px] font-medium tabular-nums text-white/75 min-w-[32px] text-right">
                      {formatTime(duration)}
                    </span>
                  </div>

                  {/* Playback, Volume & Fullscreen Buttons */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause video" : "Play video"}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-white/20 transition-colors cursor-pointer"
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
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-white/20 transition-colors cursor-pointer"
                      >
                        {isMuted || volume === 0 ? (
                          <VolumeX size={15} />
                        ) : (
                          <Volume2 size={15} />
                        )}
                      </button>

                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        aria-label="Video volume"
                        className="w-16 sm:w-20 h-1.5 accent-[#D6A35B] cursor-pointer"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label={
                        isFullscreen
                          ? "Exit fullscreen video"
                          : "Enter fullscreen video"
                      }
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#101D2B]/90 hover:bg-[#167D8D] text-white border border-[#D6A35B]/50 transition-colors cursor-pointer"
                    >
                      {isFullscreen ? (
                        <Minimize2 size={15} />
                      ) : (
                        <Maximize2 size={15} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-center">
                <p className="font-display text-base sm:text-lg font-semibold text-white">
                  Moments Together
                </p>
                <p className="text-xs sm:text-sm text-[#D6A35B] mt-0.5">
                  Creating memories beyond the workplace.
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
