import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { prefersReducedMotion } from "@/lib/motion";
import founderPhoto from "@/assets/images/gallery/leadership/founder-vijayalakshmi.jpg";
import cofounderPhoto from "@/assets/images/gallery/leadership/cofounder-madhuri.jpg";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const LEADERS = [
  {
    id: "founder-vijayalakshmi",
    name: "Vijayalakshmi Maddiboyina",
    designation: "Founder & CEO",
    department: "Management",
    src: founderPhoto,
    alt: "Vijayalakshmi Maddiboyina, Founder & Director at Sherize Solutions",
    enterFromX: -36,
  },
  {
    id: "cofounder-madhuri",
    name: "Madhuri Datti",
    designation: "Co-Founder & COO",
    department: "Management",
    src: cofounderPhoto,
    alt: "Madhuri Datti, Co-Founder at Sherize Solutions",
    objectPosition: "30% 34%",
    enterFromX: 36,
  },
];

export function GalleryLeadership({ id = "leadership" }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.14 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Visionary Leadership"
      className="relative bg-[#FAF9F6] py-10 sm:py-11 lg:py-7 overflow-x-clip scroll-mt-[72px]"
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-[680px] mx-auto mb-5 sm:mb-6">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion || isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.04, ease: EASE_EDITORIAL }
            }
            className="inline-flex items-center gap-2.5 mb-2.5"
          >
            <span className="h-[2px] w-6 rounded-full bg-[#D6A35B]" />
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#167D8D]">
              VISIONARY LEADERSHIP
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[#D6A35B]" />
          </motion.div>

          {/* Smooth Heading Reveal */}
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-semibold tracking-tight leading-[1.1] text-[#101D2B] mb-2">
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
                Meet the Minds Behind{" "}
                <span className="text-[#D6A35B]">Sherize.</span>
              </motion.span>
            </span>
          </h2>

          {/* Subtitle */}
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
                : { duration: 0.58, delay: 0.18, ease: EASE_EDITORIAL }
            }
            className="text-base sm:text-[17px] font-medium text-[#167D8D] tracking-tight mb-1.5"
          >
            United by vision. Driven by purpose.
          </motion.p>

          {/* Description */}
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
                : { duration: 0.58, delay: 0.24, ease: EASE_EDITORIAL }
            }
            className="text-sm sm:text-[15px] text-[#475569] leading-relaxed max-w-[600px] mx-auto"
          >
            Our leadership brings together innovation, dedication, and a shared commitment to empowering people and creating meaningful opportunities.
          </motion.p>
        </div>

        {/* Two Side-by-Side Leadership Cards on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-7 max-w-[300px] sm:max-w-[620px] lg:max-w-[640px] mx-auto">
          {LEADERS.map((leader, index) => (
            <motion.article
              key={leader.id}
              data-leadership-card={leader.id}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: leader.enterFromX }
              }
              animate={
                reducedMotion || isInView
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: leader.enterFromX }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                    duration: 0.75,
                    delay: 0.14 + index * 0.1,
                    ease: EASE_EDITORIAL,
                  }
              }
              className={`group rounded-2xl overflow-hidden bg-gradient-to-b from-[#0E2F5A] via-[#11396E] to-[#0A2242] border border-[#D6A35B]/55 hover:border-[#D6A35B] shadow-[0_18px_42px_-16px_rgba(14,47,90,0.45)] hover:shadow-[0_22px_48px_-14px_rgba(214,163,91,0.42)] transition-all duration-300 ${reducedMotion ? "" : "hover:-translate-y-1"
                }`}
            >
              {/* Full-Width Portrait Frame */}
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#0F3260] border-b border-[#D6A35B]/30">
                <img
                  src={leader.src}
                  alt={leader.alt}
                  loading="lazy"
                  decoding="async"
                  style={{
                    objectPosition: leader.objectPosition || "50% 10%",
                    transformOrigin: "50% 25%",
                  }}
                  className={`w-full h-full object-cover ${reducedMotion
                    ? ""
                    : "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    }`}
                />
              </div>

              {/* Leadership Text Hierarchy */}
              <div className="text-center px-4 py-4">
                <h3 className="font-display text-lg font-semibold text-white tracking-tight leading-snug mb-1">
                  {leader.name}
                </h3>
                <p className="text-sm font-medium text-[#D6A35B] mb-0.5">
                  {leader.designation}
                </p>
                <p className="text-xs font-medium tracking-wider uppercase text-[#CBD5E1]/80">
                  {leader.department}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Tagline */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 8 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.55, delay: 0.34, ease: EASE_EDITORIAL }
          }
          className="text-center mt-5 sm:mt-6"
        >
          <span className="inline-block h-[2px] w-9 rounded-full bg-[#D6A35B] mb-2" />
          <p className="text-sm font-medium text-[#475569] tracking-wide">
            Leading with vision. Growing with purpose.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
