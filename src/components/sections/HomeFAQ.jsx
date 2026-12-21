import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { KineticHeading } from "@/components/shared/KineticHeading";

const FAQ_ITEMS = [
  {
    q: "1. What services does Sherize Solutions offer?",
    a: "Sherize Solutions provides a range of IT services, including custom software development, web and mobile application development, UI/UX design, quality assurance, and digital solutions to help businesses grow.",
  },
  {
    q: "2. Do you provide custom software development?",
    a: "Yes. We develop customized software solutions based on your business requirements, objectives, and workflows to deliver efficient and scalable applications.",
  },
  {
    q: "3. Which technologies do you specialize in?",
    a: "We work with modern technologies and frameworks across frontend, backend, mobile application development, and databases to build reliable and high-performance digital solutions.",
  },
  {
    q: "4. Do you develop web and mobile applications?",
    a: "Yes. We design and develop responsive websites and mobile applications that provide seamless user experiences across different devices and platforms.",
  },
  {
    q: "5. How can I start a project with Sherize Solutions?",
    a: "You can get started by contacting our team through the website enquiry form or email. Share your project requirements, and our team will connect with you to discuss the scope and next steps.",
  },
  {
    q: "6. How do you ensure the security of client projects?",
    a: "We follow appropriate development practices and security measures to help protect client data, application functionality, and project information throughout the development process.",
  },
  {
    q: "7. How long does project development take?",
    a: "Project timelines depend on the complexity, features, and requirements. After understanding your project scope, our team will provide an estimated development timeline.",
  },
  {
    q: "8. Do you provide support after project completion?",
    a: "Yes. We can provide ongoing maintenance, technical assistance, bug fixes, and updates based on the agreed project support requirements.",
  },
  {
    q: "9. Do you work with startups and established businesses?",
    a: "Yes. We work with startups, small businesses, and established organizations, providing digital solutions aligned with their business goals and growth requirements.",
  },
  {
    q: "10. How can I request a project consultation?",
    a: "You can contact us through our website's contact form or official communication channels. Share your requirements, and our team will get in touch to discuss your project.",
  },
];

export function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative pt-16 sm:pt-24 pb-4 sm:pb-6 bg-[#FAF9F6] overflow-hidden">
      <div className="w-full max-w-[1040px] mx-auto px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-[#D6A35B] font-semibold mb-4">
            <span className="h-px w-8 bg-[#D6A35B]/60" />
            FAQ
            <span className="h-px w-8 bg-[#D6A35B]/60" />
          </span>
          <KineticHeading
            as="h2"
            className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-[#101D2B] leading-[1.1]"
          >
            Sherize Solutions –{" "}
            <span className="text-gradient">Frequently Asked Questions</span>
          </KineticHeading>
        </Reveal>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.q}
                onMouseEnter={() => setOpenIndex(idx)}
                onMouseLeave={() => setOpenIndex((prev) => (prev === idx ? null : prev))}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-[#D6A35B]/60 shadow-[0_14px_34px_-12px_rgba(16,29,43,0.12)]"
                    : "bg-white/80 border-[rgba(16,29,43,0.1)] hover:bg-white hover:border-[#D6A35B]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-[#167D8D] leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? "bg-[#167D8D] border-[#167D8D] text-white"
                        : "bg-[#FAF9F6] border-[rgba(16,29,43,0.15)] text-[#101D2B]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-6 pt-2 text-base sm:text-lg text-[#0E1B28] leading-relaxed border-t border-[rgba(16,29,43,0.06)]">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
