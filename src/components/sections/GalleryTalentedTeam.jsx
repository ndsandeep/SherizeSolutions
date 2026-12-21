import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { prefersReducedMotion } from "@/lib/motion";
import vedhaSamhitaImg from "@/assets/images/gallery/team-profiles/vedha-samhita.jpg";
import yalamuriAnushaImg from "@/assets/images/gallery/team-profiles/yalamuri-anusha.jpg";
import vigneswariImg from "@/assets/images/gallery/team-profiles/vigneswari.jpg";
import guttiGaneshImg from "@/assets/images/gallery/team-profiles/gutti-ganesh.jpg";
import vamshiThallapellyImg from "@/assets/images/gallery/team-profiles/vamshi-thallapelly.jpg";
import ponagantiPravalikaImg from "@/assets/images/gallery/team-profiles/ponaganti-pravalika.jpg";
import kurellaDhanaImg from "@/assets/images/gallery/team-profiles/kurella-dhana-sri-satya.jpg";
import bandaruKavyanjaliImg from "@/assets/images/gallery/team-profiles/bandaru-kavyanjali.jpg";
import tejaswiniImg from "@/assets/images/gallery/team-profiles/tejaswini-kanamarlapudi.jpg";
import dieckmanSandeepImg from "@/assets/images/gallery/team-profiles/dieckman-sandeep.jpg";
import jhansiLakshmiImg from "@/assets/images/gallery/team-profiles/jhansi-lakshmi-porumalla.jpg";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

// Reusable employee profiles registry — append additional team members here
const EMPLOYEE_PROFILES = [
  {
    id: "vedha-samhita",
    name: "Vedha Samhita",
    designation: "HR Executive",
    department: "HR DEPARTMENT",
    src: vedhaSamhitaImg,
    alt: "Vedha Samhita, HR Executive at Sherize Solutions",
    cropOrigin: "49% 38%",
    cropScale: 1.55,
    objectPosition: "50% 42%",
  },
  {
    id: "yalamuri-anusha",
    name: "Yalamuri Anusha",
    designation: "HR Executive",
    department: "HR DEPARTMENT",
    src: yalamuriAnushaImg,
    alt: "Yalamuri Anusha, HR Executive at Sherize Solutions",
    cropOrigin: "50% 15%",
    cropScale: 1,
    objectPosition: "50% 12%",
  },
  {
    id: "vigneswari",
    name: "Vigneswari",
    designation: "Software Developer",
    department: "PRODUCT & TECHNOLOGY",
    src: vigneswariImg,
    alt: "Vigneswari, Software Developer at Sherize Solutions",
    cropOrigin: "50% 15%",
    cropScale: 1,
    objectPosition: "50% 12%",
  },
  {
    id: "gutti-ganesh",
    name: "Gutti Ganesh",
    designation: "Social Media Executive & Video Editor",
    department: "Marketing & Digital Media",
    src: guttiGaneshImg,
    alt: "Gutti Ganesh, Social Media Executive & Video Editor at Sherize Solutions",
    cropOrigin: "50% 20%",
    cropScale: 1,
    objectPosition: "50% 18%",
  },
  {
    id: "vamshi-thallapelly",
    name: "Vamshi Thallapelly",
    designation: "Digital Marketing Executive",
    department: "Marketing & Digital Media",
    src: vamshiThallapellyImg,
    alt: "Vamshi Thallapelly, Digital Marketing Executive at Sherize Solutions",
    cropOrigin: "50% 15%",
    cropScale: 1,
    objectPosition: "50% 15%",
  },
  {
    id: "ponaganti-pravalika",
    name: "Ponaganti Pravalika",
    designation: "Digital Marketing Executive",
    department: "Marketing & Digital Media",
    src: ponagantiPravalikaImg,
    alt: "Ponaganti Pravalika, Digital Marketing Executive at Sherize Solutions",
    cropOrigin: "50% 15%",
    cropScale: 1,
    objectPosition: "50% 15%",
  },
  {
    id: "kurella-dhana-sri-satya",
    name: "Kurella Dhana Sri Satya",
    designation: "Business Development Executive",
    department: "Business Development",
    src: kurellaDhanaImg,
    alt: "Kurella Dhana Sri Satya, Business Development Executive at Sherize Solutions",
    cropOrigin: "50% 20%",
    cropScale: 1,
    objectPosition: "50% 18%",
  },
  {
    id: "bandaru-kavyanjali",
    name: "Bandaru Kavyanjali",
    designation: "Business Development Executive",
    department: "Business Development",
    src: bandaruKavyanjaliImg,
    alt: "Bandaru Kavyanjali, Business Development Executive at Sherize Solutions",
    cropOrigin: "50% 20%",
    cropScale: 1,
    objectPosition: "50% 18%",
  },
  {
    id: "tejaswini-kanamarlapudi",
    name: "Tejaswini Kanamarlapudi",
    designation: "Customer Care Executive",
    department: "Business Development",
    src: tejaswiniImg,
    alt: "Tejaswini Kanamarlapudi, Customer Care Executive at Sherize Solutions",
    cropOrigin: "50% 15%",
    cropScale: 1,
    objectPosition: "50% 15%",
  },
  {
    id: "n-dieckman-sandeep",
    name: "N. Dieckman Sandeep",
    designation: "Java Full Stack Developer",
    department: "Product & Technology",
    src: dieckmanSandeepImg,
    alt: "N. Dieckman Sandeep, Java Full Stack Developer at Sherize Solutions",
    cropOrigin: "50% 15%",
    cropScale: 1,
    objectPosition: "50% 15%",
  },
  {
    id: "jhansi-lakshmi-porumalla",
    name: "Jhansi Lakshmi Porumalla",
    designation: "Software Developer",
    department: "Product & Technology",
    src: jhansiLakshmiImg,
    alt: "Jhansi Lakshmi Porumalla, Software Developer at Sherize Solutions",
    cropOrigin: "50% 15%",
    cropScale: 1,
    objectPosition: "50% 15%",
  },
];

export function EmployeeProfileCard({ employee, index, isInView, reducedMotion }) {
  const cropScale = employee.cropScale ?? 1;
  const cropOrigin = employee.cropOrigin ?? "50% 15%";
  const objectPosition = employee.objectPosition ?? "50% 15%";

  return (
    <motion.article
      data-employee-card={employee.id}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 24,
            }
      }
      animate={
        reducedMotion || isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 24 }
      }
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: 0.7,
              delay: 0.14 + (index % 4) * 0.08,
              ease: EASE_EDITORIAL,
            }
      }
      className={`group flex flex-col w-full h-full rounded-2xl bg-[#0D1A27]/95 border border-[#D6A35B]/45 hover:border-[#D6A35B] p-3 sm:p-4 shadow-[0_18px_42px_-16px_rgba(0,0,0,0.48)] hover:shadow-[0_22px_48px_-14px_rgba(214,163,91,0.38)] transition-all duration-300 ${
        reducedMotion ? "" : "hover:-translate-y-1"
      }`}
    >
      {/* Consistent 3:4 Portrait Container */}
      <div className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-white border border-[#167D8D]/40 mb-3.5 sm:mb-4 shrink-0">
        <div
          className={`w-full h-full ${
            reducedMotion
              ? ""
              : "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          }`}
        >
          <img
            src={employee.src}
            alt={employee.alt}
            loading="eager"
            decoding="async"
            style={{
              objectPosition,
              transformOrigin: cropOrigin,
              transform: cropScale !== 1 ? `scale(${cropScale})` : undefined,
            }}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Aligned Employee Details */}
      <div className="flex-1 flex flex-col text-center px-0.5 sm:px-1">
        <h3 className="font-display text-[15px] sm:text-lg font-bold text-white tracking-tight leading-snug mb-1">
          {employee.name}
        </h3>
        {employee.designation && (
          <p className="text-xs sm:text-sm font-medium text-[#D6A35B] leading-snug mb-2">
            {employee.designation}
          </p>
        )}
        <p className="mt-auto pt-1 text-[10px] sm:text-xs font-medium tracking-wider uppercase text-[#CBD5E1]/80 leading-snug">
          {employee.department}
        </p>
      </div>
    </motion.article>
  );
}

export function GalleryTalentedTeam({ id = "talented-team" }) {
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
      aria-label="Our Talented Team"
      className="relative py-14 sm:py-16 lg:py-18 overflow-x-clip scroll-mt-[72px]"
      style={{
        background:
          "linear-gradient(145deg, #101D2B 0%, #112638 56%, #143A4A 100%)",
      }}
    >
      {/* Subtle Teal Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 48% at 80% 24%, rgba(22, 125, 141, 0.18) 0%, transparent 72%), radial-gradient(ellipse 50% 45% at 18% 78%, rgba(214, 163, 91, 0.08) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-[640px] mx-auto mb-9 sm:mb-11">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion || isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.04, ease: EASE_EDITORIAL }
            }
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#167D8D]/45 bg-[#167D8D]/15 mb-4"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A35B]" />
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#D6A35B]">
              DEDICATED PROFESSIONALS
            </span>
          </motion.div>

          <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[46px] font-semibold tracking-tight leading-[1.1] text-white mb-3">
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
                Our Talented <span className="text-[#D6A35B]">Team.</span>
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
                : { duration: 0.58, delay: 0.18, ease: EASE_EDITORIAL }
            }
            className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed"
          >
            Passionate individuals driving client success, growth, and collaboration every day.
          </motion.p>
        </div>

        {/* Single Uniform Team Grid — 4 per row desktop, 2 per row tablet/mobile (>=360px) */}
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6 items-stretch max-w-[300px] min-[360px]:max-w-none mx-auto">
          {EMPLOYEE_PROFILES.map((employee, index) => (
            <EmployeeProfileCard
              key={employee.id}
              employee={employee}
              index={index}
              isInView={isInView}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
