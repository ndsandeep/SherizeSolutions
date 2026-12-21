import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { prefersReducedMotion, hasFinePointer } from "@/lib/motion";
import vijayaFounderImg from "@/assets/images/about/founders/1000188972.jpg";
import madhuriCofounderImg from "@/assets/images/about/founders/1000194335.jpg";
import chapter04HardestPartImg from "@/assets/images/about-story/chapter-04-hardest-part.jpg";
import chapter05BuildingRightImg from "@/assets/images/about-story/chapter-05-building-it-right.jpg";
import chapter06WomenStayImg from "@/assets/images/about-story/chapter-06-women-who-chose-to-stay.jpg";
import chapter07WhyWeDoThisImg from "@/assets/images/about-story/chapter-07-why-we-do-this.jpg";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const VIJAYA_STORY = [
  "I'm Vijayalakshmi, Founder of Sherize Solutions.",
  "I studied in a Telugu-medium government school. Around us, among relatives and in society, a girl's education was never a priority. Many girls in rural areas have dreams, but very few get the chance to even begin. I was lucky in one way: my family always stood by me. My parents, my elder sister and my younger brother did so much for me. With their support and good marks, I completed most of my education for free, cleared EAMCET on my own with no coaching, and finished my B.Tech in first class.",
  "After my B.Tech, I came to Hitech City for coaching. Every day I saw people walking into big companies, and I spent hours online reading about how founders started, many from backgrounds like mine. I grew my network on LinkedIn with founders and managers, and I realised something that changed my life: you don't need big money to begin. You need the right people, the right guidance and one brave step.",
  "For many girls, a degree starts a countdown: maybe one year, and then marriage. I had that one year. I had a job offer in hand, and I chose to start my own company instead. A part of me was scared of wasting a year and falling behind. But I told myself: if I lose a year, I lose a year. I'm starting.",
];

const MADHURI_STORY = [
  "My cousin, Madhuri akka, completed her degree, and soon after, she got married. Then came the children. Around her, everyone in the family was going to work and building their careers, but with small children at home, going out for a job was never possible for her. Her career never got a chance to start.",
  'Year after year, she waited for the right opportunity, something she could do from home while being there for her children. And she wasn\'t alone. Many of her friends, and so many women like her, were living the same story: educated, capable and ready to work, but stuck at home with a career gap and no honest way back. The work-from-home "jobs" they found were often frauds that asked them to pay first.',
];

const WHERE_STORIES_MET = [
  "When Madhuri akka and I talked, we saw the same problem from two sides. I had found my way to start. She was still waiting for hers. So we asked ourselves: what if we build the opportunity we both wished we had?",
  "That's how Sherize was born: a working platform created by women, for women.",
];

const JOURNEY_CHAPTERS = [
  {
    number: "04",
    title: "The Hardest Part",
    align: "left",
    image: chapter04HardestPartImg,
    imageAlt:
      "Woman climbing a rocky mountain trail toward a sunlit peak, symbolizing early obstacles and perseverance",
    paragraphs: [
      "We believed that if we offered real work, with real pay, women would come and stay. Many came. But many didn't stay.",
      'We were genuine, but not everyone on the other side was. Some didn\'t give proper working hours. Some didn\'t reply on time. Some left suddenly, without a word, in the middle of work we had promised to our clients. Some came only to "try it and see", took our time and training, and walked away.',
      "Those first months hurt deeply. There were days I wondered if this was a failure, and if work from home could ever really work. But I knew the problem wasn't the idea. We needed a stronger structure.",
    ],
  },
  {
    number: "05",
    title: "Building It Right",
    align: "right",
    image: chapter05BuildingRightImg,
    imageAlt:
      "Woman working confidently on a Sherize laptop alongside training onboarding guidelines and full-time commitments",
    paragraphs: [
      "So we made Sherize strict, in a good way. Full-time roles only. Clear working hours. Proper training. Regular check-ins. And from our side, a promise we have never broken: we pay on time, every time, and we never ask anyone to pay to work with us.",
    ],
  },
  {
    number: "06",
    title: "Women Who Chose to Stay",
    align: "left",
    image: chapter06WomenStayImg,
    imageAlt:
      "Mother smiling while working remotely from home on her laptop beside her sleeping baby",
    paragraphs: [
      "And then, the right women came.",
      "One of our team members joined us with an 8-month-old baby, still feeding her little one. She works with us full-time today. Another joined when her baby was just 3 months old, during a very difficult time for her family. She is a full-time employee with us now.",
      "They aren't the only ones. Many women like them, who once thought their careers were over, are now working with Sherize from their homes, with sincerity and pride.",
    ],
  },
  {
    number: "07",
    title: "Why We Do This",
    align: "right",
    image: chapter07WhyWeDoThisImg,
    imageAlt:
      "Group of women collaborating together around glowing teal and gold building blocks symbolizing empowerment",
    paragraphs: [
      "Our vision is simple: to prove that work from home can work, and that when women decide to do something, they can do anything.",
      "Every client who works with Sherize helps another woman restart her career.",
    ],
  },
];

/**
 * React Bits-inspired Split Text reveal per word inside overflow-clipped masks.
 */
function SplitTextLines({ lines, reducedMotion, isInView }) {
  return (
    <h2 className="font-display text-[32px] sm:text-[46px] lg:text-[56px] font-semibold tracking-tight leading-[1.08] text-[#101D2B]">
      {lines.map((line, lineIdx) => {
        const words = line.text.split(" ");
        return (
          <span key={line.text} className="block">
            {words.map((word, wordIdx) => {
              const cleanWord = word.replace(/[.,]/g, "").toLowerCase();
              const isHighlighted = line.highlightWord === cleanWord;
              const wordDelay = 0.08 + lineIdx * 0.14 + wordIdx * 0.045;

              return (
                <span key={`${lineIdx}-${wordIdx}`}>
                  <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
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
                          : isInView
                          ? { duration: 0.68, delay: wordDelay, ease: EASE_EDITORIAL }
                          : { duration: 0.18, delay: 0, ease: "easeOut" }
                      }
                      className={`inline-block will-change-transform ${
                        isHighlighted ? "text-[#D6A35B]" : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {wordIdx < words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </span>
        );
      })}
    </h2>
  );
}

/**
 * Animated vertical/horizontal gold editorial connector between chapters.
 */
function ChapterConnector({ reducedMotion, orientation = "vertical", className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const isVertical = orientation === "vertical";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`flex items-center justify-center ${className}`}
    >
      <div className={isVertical ? "relative h-14 sm:h-16 w-px flex flex-col items-center" : "relative w-12 h-px"}>
        <motion.div
          initial={reducedMotion ? false : isVertical ? { scaleY: 0 } : { scaleX: 0 }}
          animate={
            reducedMotion || inView
              ? isVertical
                ? { scaleY: 1 }
                : { scaleX: 1 }
              : isVertical
              ? { scaleY: 0 }
              : { scaleX: 0 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.72, ease: EASE_EDITORIAL }
          }
          style={{ transformOrigin: isVertical ? "top center" : "left center" }}
          className={
            isVertical
              ? "w-[1.5px] h-full bg-gradient-to-b from-[#D6A35B]/20 via-[#D6A35B] to-[#D6A35B]/20"
              : "h-[1.5px] w-full bg-gradient-to-r from-[#D6A35B]/20 via-[#D6A35B] to-[#D6A35B]/20"
          }
        />
        {isVertical && (
          <motion.span
            initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={reducedMotion || inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.45, delay: 0.3, ease: EASE_EDITORIAL }}
            className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#D6A35B] ring-4 ring-[#FAF9F6]"
          />
        )}
      </div>
    </div>
  );
}

/**
 * Scroll Reveal story paragraph matching React Bits soft focus + vertical settle.
 */
function StoryParagraph({ children, index = 0, reducedMotion, dark = false, emphasize = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.12 });

  return (
    <motion.p
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={reducedMotion || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : inView
          ? { duration: 0.64, delay: Math.min(index * 0.08, 0.28), ease: EASE_EDITORIAL }
          : { duration: 0.18, delay: 0, ease: "easeOut" }
      }
      className={
        dark
          ? emphasize
            ? "font-display text-xl sm:text-2xl lg:text-[26px] font-medium text-[#D6A35B] leading-[1.45]"
            : "text-base sm:text-[17px] text-[#E2E8F0] leading-[1.8] font-light"
          : "text-[15px] sm:text-base text-[#334155] leading-[1.8]"
      }
    >
      {children}
    </motion.p>
  );
}

/**
 * Editorial founder portrait frame with mask reveal, zero face/award crop,
 * and subtle multi-layer scroll parallax.
 */
function FounderEditorialPortrait({
  src,
  alt,
  name,
  designation,
  side,
  reducedMotion,
  imgClassName = "w-full h-full object-contain",
  imgStyle,
}) {
  const frameRef = useRef(null);
  const isInView = useInView(frameRef, { once: false, amount: 0.12 });
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const accentParallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const isLeft = side === "left";

  return (
    <motion.div
      ref={frameRef}
      initial={reducedMotion ? false : { opacity: 0, x: isLeft ? -34 : 34 }}
      animate={reducedMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -34 : 34 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : isInView
          ? { duration: 0.78, ease: EASE_EDITORIAL }
          : { duration: 0.2, ease: "easeOut" }
      }
      className="relative max-w-[420px] w-full mx-auto"
    >
      {/* Parallax gold architectural back-frame */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: accentParallaxY }}
        className={`pointer-events-none absolute -inset-2.5 sm:-inset-3.5 rounded-2xl border border-[#D6A35B]/40 ${
          isLeft ? "-translate-x-1.5 translate-y-1.5" : "translate-x-1.5 translate-y-1.5"
        }`}
      />

      {/* Masked image reveal wrapper */}
      <motion.div
        initial={
          reducedMotion
            ? false
            : { clipPath: isLeft ? "inset(0% 100% 0% 0% round 1rem)" : "inset(0% 0% 0% 100% round 1rem)" }
        }
        animate={
          reducedMotion || isInView
            ? { clipPath: "inset(0% 0% 0% 0% round 1rem)" }
            : { clipPath: isLeft ? "inset(0% 100% 0% 0% round 1rem)" : "inset(0% 0% 0% 100% round 1rem)" }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : isInView
            ? { duration: 0.85, delay: 0.08, ease: EASE_EDITORIAL }
            : { duration: 0.2, delay: 0, ease: "easeOut" }
        }
        className="relative rounded-2xl overflow-hidden border border-[#101D2B]/12 bg-[#101D2B] shadow-[0_24px_56px_-22px_rgba(16,29,43,0.34)]"
      >
        <motion.div
          style={reducedMotion ? undefined : { y: imageParallaxY }}
          className="relative aspect-[3/4] w-full bg-[#101D2B] overflow-hidden"
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={imgStyle}
            className={imgClassName}
          />
        </motion.div>

        {/* Clean editorial nameplate below photo so neither awards nor portrait are covered */}
        <div className="bg-[#101D2B] px-5 py-4 border-t border-[#D6A35B]/30 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg sm:text-[19px] font-semibold text-white leading-tight">
              {name}
            </h3>
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#D6A35B] mt-1">
              {designation}
            </p>
          </div>
          <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#D6A35B] to-[#167D8D] shrink-0" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function ChapterEditorialImage({ number, image, alt, isLeft, reducedMotion, canHover }) {
  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : { opacity: 0, x: isLeft ? -24 : 24, scale: 0.96 }
      }
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.72, delay: 0.1, ease: EASE_EDITORIAL }
      }
      className="mt-5 w-full"
    >
      <div
        data-chapter-image={number}
        className={`relative w-full aspect-video rounded-[16px] overflow-hidden border border-[#D6A35B]/55 bg-[#101D2B] shadow-[0_18px_40px_-20px_rgba(16,29,43,0.28)] ${
          canHover
            ? "group transition-[translate,transform,box-shadow,border-color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#D6A35B] hover:shadow-[0_24px_52px_-18px_rgba(16,29,43,0.36),0_0_24px_-4px_rgba(214,163,91,0.45)]"
            : ""
        }`}
      >
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={`pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 ${
            canHover
              ? "transition-[scale,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.14]"
              : ""
          }`}
        />
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`relative z-10 w-full h-full object-contain ${
            canHover
              ? "transition-[scale,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              : ""
          }`}
        />

        {/* React Bits-inspired Diagonal Golden Glare Sweep (desktop hover only) */}
        {canHover && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[16px]"
          >
            <span
              className="block h-full w-full -translate-x-[125%] opacity-0 transition-[translate,transform,opacity] duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[125%] group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(115deg, transparent 22%, rgba(214, 163, 91, 0.1) 38%, rgba(255, 238, 194, 0.36) 50%, rgba(214, 163, 91, 0.1) 62%, transparent 78%)",
              }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function FoundersStory({ id = "founders-story" }) {
  const headerRef = useRef(null);
  const meetRef = useRef(null);
  const plaqueRef = useRef(null);

  const isHeaderInView = useInView(headerRef, { once: false, amount: 0.15 });
  const isMeetInView = useInView(meetRef, { once: false, amount: 0.12 });
  const isPlaqueInView = useInView(plaqueRef, { once: false, amount: 0.15 });

  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const [canHover, setCanHover] = useState(
    () => typeof window !== "undefined" && hasFinePointer() && !prefersReducedMotion(),
  );

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fpQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      const rm = rmQuery.matches;
      setReducedMotion(rm);
      setCanHover(!rm && fpQuery.matches);
    };
    update();
    rmQuery.addEventListener("change", update);
    fpQuery.addEventListener("change", update);
    return () => {
      rmQuery.removeEventListener("change", update);
      fpQuery.removeEventListener("change", update);
    };
  }, []);

  return (
    <section
      id={id}
      aria-label="The Story Behind Sherize"
      className="relative overflow-x-clip bg-[#FAF9F6]"
    >
      {/* Opening Header + Chapters 01 & 02 on Warm Off-White (#FAF9F6) */}
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-12">
        {/* Masthead */}
        <div ref={headerRef} className="text-center max-w-[780px] mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={reducedMotion || isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.55, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <span className="h-[1.5px] w-7 bg-[#D6A35B]" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.26em] uppercase text-[#167D8D]">
              THE STORY BEHIND SHERIZE
            </span>
            <span className="h-[1.5px] w-7 bg-[#D6A35B]" />
          </motion.div>

          <SplitTextLines
            reducedMotion={reducedMotion}
            isInView={isHeaderInView}
            lines={[
              { text: "One had no time." },
              { text: "One had no start." },
              { text: "Together, we built Sherize.", highlightWord: "sherize" },
            ]}
          />
        </div>

        <ChapterConnector reducedMotion={reducedMotion} className="mb-10 sm:mb-12" />

        {/* Chapter 01 — Vijaya's Story (Photo Left, Story Right) */}
        <div
          data-story-chapter="01"
          className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14 items-center"
        >
          <div className="lg:col-span-5">
            <FounderEditorialPortrait
              src={vijayaFounderImg}
              alt="Vijayalakshmi M., Founder and CEO of Sherize Solutions, seated at her office desk alongside Sherize recognition awards"
              name="Vijayalakshmi M."
              designation="Founder & CEO"
              side="left"
              reducedMotion={reducedMotion}
            />
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.76, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3.5 mb-3">
              <span className="font-display text-4xl sm:text-5xl font-semibold text-[#D6A35B]/85 leading-none">
                01
              </span>
              <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-[#D6A35B] to-transparent" />
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#167D8D]">
                Chapter 01
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#101D2B] tracking-tight mb-5">
              Vijaya's Story
            </h3>

            <div className="space-y-4">
              {VIJAYA_STORY.map((para, idx) => (
                <StoryParagraph key={idx} index={idx} reducedMotion={reducedMotion}>
                  {para}
                </StoryParagraph>
              ))}
            </div>
          </motion.div>
        </div>

        <ChapterConnector reducedMotion={reducedMotion} className="my-12 sm:my-16" />

        {/* Chapter 02 — Madhuri's Story (Story Left, Photo Right) */}
        <div
          data-story-chapter="02"
          className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14 items-center"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.76, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            <div className="flex items-center gap-3.5 mb-3">
              <span className="font-display text-4xl sm:text-5xl font-semibold text-[#D6A35B]/85 leading-none">
                02
              </span>
              <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-[#D6A35B] to-transparent" />
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#167D8D]">
                Chapter 02
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#101D2B] tracking-tight mb-5">
              Madhuri's Story
            </h3>

            <div className="space-y-4">
              {MADHURI_STORY.map((para, idx) => (
                <StoryParagraph key={idx} index={idx} reducedMotion={reducedMotion}>
                  {para}
                </StoryParagraph>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <FounderEditorialPortrait
              src={madhuriCofounderImg}
              alt="Datti Madhuri, Co-founder and COO at Sherize Solutions, in a royal blue saree"
              name="Datti Madhuri"
              designation="Co-founder & COO"
              side="right"
              reducedMotion={reducedMotion}
              imgClassName="w-full h-full object-cover"
              imgStyle={{
                objectPosition: "44% 38%",
                transformOrigin: "44% 39%",
                transform: "scale(1.55)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Chapter 03 — Dark Navy Spotlight Band: Where Our Stories Met */}
      <div
        ref={meetRef}
        data-story-chapter="03"
        className="relative bg-[#101D2B] py-16 sm:py-20 lg:py-24 my-4 border-y border-[#D6A35B]/30 overflow-hidden"
      >
        {/* Subtle Golden Spotlight Effect */}
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? false : { opacity: 0.4, scale: 0.94 }}
          animate={
            reducedMotion
              ? { opacity: 0.8 }
              : isMeetInView
              ? { opacity: [0.65, 1, 0.78], scale: [0.98, 1.03, 1] }
              : { opacity: 0.4, scale: 0.94 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 4.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
          }
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 62% 58% at 50% 48%, rgba(214, 163, 91, 0.17) 0%, rgba(22, 125, 141, 0.1) 46%, transparent 76%)",
          }}
        />

        <div className="relative z-10 max-w-[820px] mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={reducedMotion || isMeetInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.6, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <span className="h-px w-8 bg-[#D6A35B]/70" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.24em] uppercase text-[#D6A35B]">
              Chapter 03
            </span>
            <span className="h-px w-8 bg-[#D6A35B]/70" />
          </motion.div>

          <motion.h3
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={reducedMotion || isMeetInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.68, delay: 0.08, ease: EASE_EDITORIAL }}
            className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white tracking-tight mb-7"
          >
            Where Our <span className="text-[#D6A35B]">Stories Met</span>
          </motion.h3>

          <div className="space-y-6">
            {WHERE_STORIES_MET.map((para, idx) => (
              <StoryParagraph
                key={idx}
                index={idx + 1}
                reducedMotion={reducedMotion}
                dark
                emphasize={idx === 1}
              >
                {para}
              </StoryParagraph>
            ))}
          </div>
        </div>
      </div>

      {/* Chapters 04 – 07 Editorial Sequence + Closing Signature Plaque */}
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20">
        <div className="relative space-y-10 sm:space-y-12">
          {/* Continuous subtle vertical timeline line on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-[#D6A35B]/15 via-[#D6A35B]/55 to-[#D6A35B]/15"
          />

          {JOURNEY_CHAPTERS.map((chapter, idx) => {
            const isLeft = chapter.align === "left";

            return (
              <div key={chapter.number} className="relative">
                <div
                  data-story-chapter={chapter.number}
                  className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-start"
                >
                  {/* Chapter Marker Column */}
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.12 }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.68, ease: EASE_EDITORIAL }}
                    className={`md:col-span-5 md:row-start-1 ${
                      isLeft
                        ? "md:col-start-1 md:text-right md:pr-6"
                        : "md:col-start-8 md:text-left md:pl-6"
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-3 mb-2 ${
                        isLeft ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <span className="font-display text-3xl sm:text-4xl font-semibold text-[#D6A35B] leading-none">
                        {chapter.number}
                      </span>
                      <span className="h-[1.5px] w-9 bg-[#D6A35B]" />
                      <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#167D8D]">
                        Chapter {chapter.number}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#101D2B] tracking-tight leading-snug">
                      {chapter.title}
                    </h3>

                    {/* Chapter Visual Below Heading */}
                    <ChapterEditorialImage
                      number={chapter.number}
                      image={chapter.image}
                      alt={chapter.imageAlt}
                      isLeft={isLeft}
                      reducedMotion={reducedMotion}
                      canHover={canHover}
                    />
                  </motion.div>

                  {/* Center Diamond Node */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex md:col-start-6 md:col-span-2 md:row-start-1 md:justify-center md:pt-3"
                  >
                    <motion.span
                      initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: EASE_EDITORIAL }}
                      className="w-3 h-3 rotate-45 bg-[#D6A35B] ring-4 ring-[#FAF9F6]"
                    />
                  </div>

                  {/* Narrative Card Column */}
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, x: isLeft ? 28 : -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.12 }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.7, delay: 0.06, ease: EASE_EDITORIAL }}
                    className={`md:col-span-5 md:row-start-1 rounded-2xl border border-[#101D2B]/10 bg-white p-6 sm:p-7 shadow-[0_18px_44px_-24px_rgba(16,29,43,0.16)] ${
                      isLeft ? "md:col-start-8" : "md:col-start-1"
                    }`}
                  >
                    <div className="space-y-3.5">
                      {chapter.paragraphs.map((para, pIdx) => (
                        <StoryParagraph key={pIdx} index={pIdx} reducedMotion={reducedMotion}>
                          {para}
                        </StoryParagraph>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {idx < JOURNEY_CHAPTERS.length - 1 && (
                  <ChapterConnector reducedMotion={reducedMotion} className="md:hidden my-6" />
                )}
              </div>
            );
          })}
        </div>

        {/* Closing Founders Signature Plaque (Verbatim from PDF) */}
        <motion.div
          ref={plaqueRef}
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={reducedMotion || isPlaqueInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.72, ease: EASE_EDITORIAL }}
          className="mt-14 sm:mt-16 rounded-2xl bg-[#101D2B] border border-[#D6A35B]/45 px-6 sm:px-10 py-8 sm:py-10 shadow-[0_24px_56px_-22px_rgba(16,29,43,0.36)] relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#D6A35B] via-[#167D8D] to-[#D6A35B]"
          />
          <p className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
            Two women started this. Many more are building it with us.
          </p>
          <div className="mt-3 space-y-1 text-sm sm:text-[15px] font-medium text-[#D6A35B]">
            <p>Vijayalakshmi Maddiboyina, Founder &amp; CEO</p>
            <p>Madhuri, Co-founder &amp; COO</p>
          </div>
          <p className="mt-1 text-xs sm:text-[13px] tracking-[0.14em] uppercase text-[#CBD5E1]">
            Sherize Solutions Private Limited
          </p>
        </motion.div>
      </div>
    </section>
  );
}
