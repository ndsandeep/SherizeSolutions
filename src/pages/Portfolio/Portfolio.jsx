import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageShell, CTASection } from "@/components/layout/PageShell";
import { Reveal } from "@/components/shared/Reveal";
import { BackButton } from "@/components/layout/BackButton";
import { ServiceMarquee } from "@/components/sections/ServiceMarquee";
import { PortfolioHero } from "./components/PortfolioHero";
import { PortfolioServicesCoverflow } from "./components/PortfolioServicesCoverflow";
import { PortfolioWebsitesShowcase } from "./components/PortfolioWebsitesShowcase";
import { PortfolioWebAppPortals } from "./components/PortfolioWebAppPortals";
import { PortfolioMobileShowcase } from "./components/PortfolioMobileShowcase";
import { SpecularButton } from "./components/SpecularButton";

import {
  AI_TECH_CAPABILITIES,
  DELIVERY_PROCESS,
  TALENT_PIPELINE,
} from "./data/portfolioData";
import "./Portfolio.css";

export default function Portfolio() {
  return (
    <div className="portfolio-page-container">
      <PageShell>
        <BackButton />

        {/* 1. Portfolio Introduction & Company Profile */}
        <PortfolioHero />

        <ServiceMarquee single />

        {/* 2. Our Services and Capabilities */}
        <PortfolioServicesCoverflow />

        {/* 3. Website Development Projects (All Linked) */}
        <PortfolioWebsitesShowcase />

        {/* 4. Web Application Projects */}
        <PortfolioWebAppPortals />

        {/* 5. Mobile Application Projects */}
        <PortfolioMobileShowcase />

        {/* 6. AI & Technology Capabilities */}
        <section className="portfolio-section-white">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                Architecture &amp; Compliance
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-dark">
                AI, Technology &amp; Digital Capabilities
              </h2>
              <p className="portfolio-subtitle-dark">
                Documented platform capabilities powering Sherize Solutions, with unverified stack
                details transparently marked for confirmation.
              </p>
            </Reveal>

            <div className="portfolio-tech-grid">
              {AI_TECH_CAPABILITIES.map((cap) => (
                <article key={cap.title} className="portfolio-tech-card">
                  <div className="portfolio-project-top">
                    <span className="portfolio-project-cat">
                      <Cpu className="w-3.5 h-3.5 inline mr-1.5" />
                      {cap.status}
                    </span>
                  </div>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Our Approach, Process & Women-First Talent Pipeline */}
        <section className="portfolio-section-dark">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                Delivery &amp; Compliance
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-light">Our Approach &amp; Process</h2>
              <p className="portfolio-subtitle-light">
                Every enquiry called (up to 3 attempts per lead, 150 calls/day per dedicated agent),
                100% of calls recorded and QA-reviewed, backed by TRAI &amp; DND compliance.
              </p>
            </Reveal>

            <div className="portfolio-process-steps">
              {DELIVERY_PROCESS.map((p) => (
                <div key={p.step} className="portfolio-process-box">
                  <span className="portfolio-process-num">STEP {p.step}</span>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>

            <div className="portfolio-header" style={{ marginBottom: "2rem" }}>
              <span className="portfolio-eyebrow">
                <Users className="w-4 h-4" />
                Women First, Trained Well
              </span>
              <h3 className="portfolio-heading-light" style={{ fontSize: "1.85rem" }}>
                Talent Development &amp; Compliance Promise
              </h3>
            </div>

            <div className="portfolio-webapp-grid">
              <div className="portfolio-webapp-card">
                <span className="portfolio-eyebrow">
                  <Users className="w-4 h-4" />4-Stage Women-First Pipeline
                </span>
                <ul className="portfolio-webapp-modules" style={{ marginBottom: 0 }}>
                  {TALENT_PIPELINE.map((t) => (
                    <li key={t.step}>
                      <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                      <span>
                        <strong>
                          {t.step}. {t.title}:
                        </strong>{" "}
                        {t.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="portfolio-webapp-card">
                <span className="portfolio-eyebrow">
                  <ShieldCheck className="w-4 h-4" />
                  Compliance Promise
                </span>
                <ul className="portfolio-webapp-modules" style={{ marginBottom: 0 }}>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>Consent-based data only &amp; scripts approved by you</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>Opt-outs removed immediately &amp; data used only for your campaign</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>Every call recorded, customers informed, complaints answered in 48 hrs</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>TRAI &amp; DND rules followed, hidden customer numbers, encrypted transit</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Final Contact CTA */}
        <CTASection
          eyebrow="Let's grow together"
          title="Every Client We Serve"
          highlight="Creates an Opportunity."
          text="Start with a small trial campaign, or tell us what you need. Contact us at +91 76720 73746 or info@sherize.in (Mon–Sat, 10am to 7pm IST, Hitech City, Hyderabad)."
          actions={
            <>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium btn-glow shine"
              >
                Request a Quotation <ArrowRight className="h-4 w-4" />
              </Link>
              <SpecularButton to="/services" label="Explore Services" />
            </>
          }
        />
      </PageShell>
    </div>
  );
}
