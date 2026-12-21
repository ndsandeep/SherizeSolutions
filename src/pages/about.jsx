import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { WaveDivider } from "@/components/shared/WaveDivider";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import { PageShell, CTASection } from "@/components/layout/PageShell";
import { AboutHero } from "@/components/sections/AboutHero";
import { AboutStory } from "@/components/sections/AboutStory";
import { FoundersStory } from "@/components/sections/FoundersStory";
import { InfinityStory } from "@/components/sections/InfinityStory";
import { BackButton } from "@/components/layout/BackButton";

function SectionDivider() {
  return <WaveDivider />;
}

export default function AboutPage() {
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <PageShell>
      <BackButton />

      {/* Massive Cinematic Hero */}
      <AboutHero />

      {/* Pinned, scroll-driven storytelling with the 3D infinity symbol */}
      <InfinityStory />

      <SectionDivider />

      {/* Editorial Founders Story Section */}
      <FoundersStory />

      <SectionDivider />

      {/* Interactive Our Purpose Section */}
      <AboutStory />

      <SectionDivider />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      >
        <CTASection
          eyebrow="Your future, your terms"
          title="Build Your Future With"
          highlight="Sherize"
          text="Join a growing platform where technology meets opportunity. Work flexibly, earn confidently, and grow with purpose."
          actions={
            <>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium btn-glow shine"
              >
                <Download className="h-4 w-4" /> Download App
              </a>
              <Link
                to="/opportunities"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-[#15222F] hover:bg-[#1B8898] text-white border border-[#D6A35B]/60 shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore Careers <ArrowRight className="h-4 w-4 text-[#D6A35B]" />
              </Link>
            </>
          }
        />
      </motion.div>
    </PageShell>
  );
}
