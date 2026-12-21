import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  IndianRupee,
  Languages,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { dataService } from "@/admin_services/dataService";
import { prefersReducedMotion } from "@/lib/motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function buildApplyHref(job) {
  const raw = (job.applyLink || "").trim();
  if (raw.startsWith("http://") || raw.startsWith("https://") || raw.startsWith("mailto:")) {
    return raw;
  }
  const to = raw || "hr@sherize.in";
  const subject = encodeURIComponent(`Application for ${job.title}`);
  return `mailto:${to}?subject=${subject}`;
}

function normalizeList(val) {
  if (Array.isArray(val)) return val.map((item) => String(item).trim()).filter(Boolean);
  if (typeof val === "string") {
    return val
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * Parses a raw multi-section job description string (e.g. pasted into a single
 * Description field in Admin) into structured, ordered sections so it never
 * renders as an unformatted wall of text.
 */
function parseRawJobDescription(raw) {
  if (!raw || typeof raw !== "string") return null;

  const sectionMarkers = [
    { key: "aboutUs", regex: /\bAbout Us\b\s*[-–:]?\s*/i },
    { key: "careerPath", regex: /\bInternship \+ Full-time Path\b\s*[-–:]?\s*/i },
    { key: "responsibilities", regex: /\bRoles\s*&\s*Responsibilities\b\s*[-–:]?\s*/i },
    { key: "requirements", regex: /\bRequirements\b\s*[-–:]?\s*/i },
    { key: "offers", regex: /\b(?:What We Offer|Benefits)\b\s*[-–:]?\s*/i },
    { key: "applicationDetails", regex: /\b(?:Application Details|How to Apply)\b\s*[-–:]?\s*/i },
    { key: "shortVersion", regex: /\bShort Version(?:\s*\([^)]*\))?\b\s*[-–:]?\s*/i },
  ];

  const matches = [];
  for (const m of sectionMarkers) {
    const found = m.regex.exec(raw);
    if (found) {
      matches.push({ key: m.key, index: found.index, end: found.index + found[0].length });
    }
  }

  if (matches.length < 2) return null;

  matches.sort((a, b) => a.index - b.index);

  const splitBullets = (text) =>
    text
      .split(/\s+-\s+|^\s*-\s+/m)
      .map((s) => s.trim().replace(/^[-•]\s*/, ""))
      .filter(Boolean);

  const result = {
    intro: raw.slice(0, matches[0].index).trim(),
  };

  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const nextIdx = i + 1 < matches.length ? matches[i + 1].index : raw.length;
    const body = raw.slice(cur.end, nextIdx).trim();
    if (["responsibilities", "requirements", "offers", "careerPath"].includes(cur.key)) {
      result[cur.key] = splitBullets(body);
    } else {
      result[cur.key] = body;
    }
  }

  return result;
}

function getPreviewText(job) {
  const parsed = parseRawJobDescription(job.desc);
  if (parsed) {
    if (parsed.shortVersion) return parsed.shortVersion;
    if (parsed.intro) return parsed.intro;
    const firstItems = parsed.responsibilities?.slice(0, 2).join(" • ");
    if (firstItems) return firstItems;
  }
  return job.desc || "";
}

export function CareersHiring() {
  const [jobs, setJobs] = useState(() => dataService.getRoles() || []);
  const [expandedId, setExpandedId] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const loadJobs = () => {
      setJobs(dataService.getRoles() || []);
    };
    loadJobs();
    window.addEventListener("sherize_data_updated", loadJobs);
    return () => window.removeEventListener("sherize_data_updated", loadJobs);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!selectedJob) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedJob(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedJob]);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="current-openings"
      aria-label="Current Job Openings"
      className="relative py-20 sm:py-24 lg:py-28 overflow-x-clip text-white border-y border-white/10"
      style={{
        background: "linear-gradient(180deg, #101D2B 0%, #0D1B28 52%, #0F2734 100%)",
      }}
    >
      {/* Subtle Brand Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[460px] h-[460px] rounded-full opacity-35 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(22, 125, 141, 0.36) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 w-[400px] h-[400px] rounded-full opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(214, 163, 91, 0.26) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#167D8D]/20 border border-[#167D8D]/45 mb-5">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!reducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FAF9F6]">
              WE&apos;RE HIRING
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight mb-4">
            Your Next Career Starts Here.
          </h2>

          <p className="text-base sm:text-lg text-white/75 leading-relaxed font-light">
            Explore current job openings at Sherize Solutions. Click the{" "}
            <span className="text-[#D6A35B] font-medium">+</span> button on any role to preview,
            and open <span className="text-[#D6A35B] font-medium">View Description</span> for the
            full JD.
          </p>
        </div>

        {/* Results Count Bar */}
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10 text-sm text-white/70">
          <span className="font-medium text-white/90">
            {jobs.length} {jobs.length === 1 ? "Open Position" : "Open Positions"}
          </span>
          <a
            href="tel:+917672073746"
            className="inline-flex items-center gap-2 hover:text-[#D6A35B] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#5CC2D0]" aria-hidden="true" />
            <span>HR Desk: +91 76720 73746</span>
          </a>
        </div>

        {/* Row-Wise Job Notifications List */}
        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-white/70">
            No open positions are listed right now. Please check back soon or send your resume via
            the Contact page.
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job, idx) => {
              const jobKey = job.id || `${job.title}-${idx}`;
              const isOpen = expandedId === jobKey;
              const applyHref = buildApplyHref(job);
              const isExternal = applyHref.startsWith("http");

              return (
                <article
                  key={jobKey}
                  className={`rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#132536] border-[#167D8D]/70 shadow-[0_14px_35px_-15px_rgba(22,125,141,0.45)]"
                      : "bg-[#101F2E]/90 border-white/12 hover:border-white/25"
                  }`}
                >
                  {/* Row Header */}
                  <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                    <div
                      className="flex-1 min-w-0 cursor-pointer"
                      onClick={() => toggleExpand(jobKey)}
                    >
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight">
                          {job.title}
                        </h3>
                        {job.postedAt && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#167D8D]/25 text-[#7DE0EC] border border-[#167D8D]/40">
                            {job.postedAt}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/75">
                        {job.location && <span>{job.location}</span>}
                        {job.location && job.jobType && <span className="text-white/30">|</span>}
                        {job.jobType && <span>{job.jobType}</span>}
                        {(job.location || job.jobType) && job.experience && (
                          <span className="text-white/30">|</span>
                        )}
                        {job.experience && <span>Experience: {job.experience}</span>}
                      </div>

                      {job.skills && (
                        <p className="mt-2 text-xs sm:text-sm text-white/60">
                          <span className="text-white/80 font-medium">Required Skill:</span>{" "}
                          {job.skills}
                        </p>
                      )}
                    </div>

                    {/* Plus / Minus Toggle Button */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(jobKey)}
                      aria-expanded={isOpen}
                      aria-label={isOpen ? `Collapse ${job.title}` : `Expand ${job.title}`}
                      className={`shrink-0 h-9 w-9 rounded-md flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A35B] ${
                        isOpen
                          ? "bg-[#D6A35B] text-[#101D2B] hover:bg-[#E2B470]"
                          : "bg-[#167D8D] text-white hover:bg-[#1B95A8]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                      ) : (
                        <Plus className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Expanded Inline Preview */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { duration: 0.28, ease: EASE_EDITORIAL }
                        }
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-white/10 space-y-4">
                          {/* Quick Meta */}
                          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75">
                            {job.workMode && (
                              <span>
                                <strong className="text-white/95 font-medium">Work Mode:</strong>{" "}
                                {job.workMode}
                              </span>
                            )}
                            {job.compensation && (
                              <span>
                                <strong className="text-[#D6A35B] font-medium">
                                  Compensation:
                                </strong>{" "}
                                <span className="text-[#E8C48B]">{job.compensation}</span>
                              </span>
                            )}
                            {job.workingHours && (
                              <span>
                                <strong className="text-white/95 font-medium">Hours:</strong>{" "}
                                {job.workingHours}
                              </span>
                            )}
                          </div>

                          {/* Job Description Preview */}
                          {job.desc && (
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55 mb-1.5">
                                Job description
                              </h4>
                              <p className="text-sm text-white/80 leading-relaxed line-clamp-3">
                                {getPreviewText(job)}
                              </p>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="pt-2 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedJob(job)}
                              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold bg-white/10 hover:bg-[#167D8D]/35 text-white border border-white/20 hover:border-[#167D8D] transition-all cursor-pointer"
                            >
                              <span>View Description</span>
                              <ArrowRight className="w-4 h-4 text-[#D6A35B]" aria-hidden="true" />
                            </button>

                            <a
                              href={applyHref}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-[#101D2B] bg-[#D6A35B] hover:bg-[#E2B470] transition-all cursor-pointer"
                            >
                              <Mail className="w-4 h-4" aria-hidden="true" />
                              <span>Apply Now</span>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Job Details Modal (Portaled to document.body to escape PageShell stacking context) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedJob && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedJob(null)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="job-modal-title"
                  data-lenis-prevent
                  initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#101D2B] border border-white/15 text-white shadow-2xl p-6 sm:p-8"
                >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close job details"
                className="sticky top-0 float-right h-9 w-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              {(() => {
                const parsed = parseRawJobDescription(selectedJob.desc);
                const respList =
                  normalizeList(selectedJob.responsibilities).length > 0
                    ? normalizeList(selectedJob.responsibilities)
                    : parsed?.responsibilities || [];
                const reqList =
                  normalizeList(selectedJob.requirements).length > 0
                    ? normalizeList(selectedJob.requirements)
                    : parsed?.requirements || [];
                const offerList =
                  normalizeList(selectedJob.offers).length > 0
                    ? normalizeList(selectedJob.offers)
                    : parsed?.offers || [];
                const pathList =
                  normalizeList(selectedJob.careerPath).length > 0
                    ? normalizeList(selectedJob.careerPath)
                    : parsed?.careerPath || [];
                const aboutText = selectedJob.aboutUs || parsed?.aboutUs || "";
                const summaryText = parsed
                  ? parsed.shortVersion || parsed.intro || ""
                  : selectedJob.desc || "";
                const appDetailsText =
                  selectedJob.howToApply || parsed?.applicationDetails || "";

                return (
                  <>
                    <div className="pr-12 mb-6">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5CC2D0]">
                          <Building2 className="w-4 h-4" aria-hidden="true" />
                          <span>{selectedJob.company || "Sherize Solutions Private Limited"}</span>
                        </div>
                        {selectedJob.postedAt && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#167D8D]/25 text-[#7DE0EC] border border-[#167D8D]/40">
                            {selectedJob.postedAt}
                          </span>
                        )}
                      </div>
                      <h3
                        id="job-modal-title"
                        className="font-display text-2xl sm:text-3xl font-bold text-white"
                      >
                        {selectedJob.title} – Job Description
                      </h3>
                      {summaryText && (
                        <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                          {summaryText}
                        </p>
                      )}
                    </div>

                    {/* Job Highlights Grid */}
                    {(selectedJob.location ||
                      selectedJob.workMode ||
                      selectedJob.jobType ||
                      selectedJob.compensation ||
                      selectedJob.workingHours ||
                      selectedJob.qualification ||
                      selectedJob.experience ||
                      selectedJob.languages) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-7 p-4 rounded-xl bg-white/[0.04] border border-white/10">
                        {selectedJob.location && (
                          <MetaItem icon={MapPin} label="Location" value={selectedJob.location} />
                        )}
                        {selectedJob.workMode && (
                          <MetaItem
                            icon={Building2}
                            label="Work Mode"
                            value={selectedJob.workMode}
                          />
                        )}
                        {selectedJob.jobType && (
                          <MetaItem
                            icon={Briefcase}
                            label="Job Type"
                            value={selectedJob.jobType}
                          />
                        )}
                        {selectedJob.compensation && (
                          <MetaItem
                            icon={IndianRupee}
                            label="Package / Compensation"
                            value={selectedJob.compensation}
                            highlight
                          />
                        )}
                        {selectedJob.workingHours && (
                          <MetaItem
                            icon={Clock}
                            label="Shift / Hours"
                            value={selectedJob.workingHours}
                          />
                        )}
                        {selectedJob.qualification && (
                          <MetaItem
                            icon={GraduationCap}
                            label="Qualification"
                            value={selectedJob.qualification}
                          />
                        )}
                        {selectedJob.experience && (
                          <MetaItem
                            icon={Sparkles}
                            label="Experience"
                            value={selectedJob.experience}
                          />
                        )}
                        {selectedJob.languages && (
                          <MetaItem
                            icon={Languages}
                            label="Languages"
                            value={selectedJob.languages}
                          />
                        )}
                      </div>
                    )}

                    {/* Internship + Full-time Path & About Us */}
                    {(pathList.length > 0 || aboutText) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
                        {pathList.length > 0 && (
                          <div className="p-4 rounded-xl bg-[#D6A35B]/10 border border-[#D6A35B]/25">
                            <DetailList
                              title="Internship + Full-time Path"
                              items={pathList}
                              dotColor="bg-[#D6A35B]"
                              iconColor="text-[#D6A35B]"
                            />
                          </div>
                        )}
                        {aboutText && (
                          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                            <h4 className="font-display text-base font-semibold text-white mb-2.5 flex items-center gap-2">
                              <span
                                className="h-2 w-2 rounded-full bg-[#5CC2D0]"
                                aria-hidden="true"
                              />
                              About Us
                            </h4>
                            <p className="text-sm text-white/80 leading-relaxed">{aboutText}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {selectedJob.skills && (
                      <div className="mb-7">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55 mb-2">
                          Required Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedJob.skills
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean)
                            .map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1 rounded-full text-xs font-medium bg-[#167D8D]/20 text-[#7DE0EC] border border-[#167D8D]/40"
                              >
                                {skill}
                              </span>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* Detailed Sections */}
                    {(respList.length > 0 || reqList.length > 0 || offerList.length > 0) && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-6">
                        <DetailList
                          title="Roles & Responsibilities"
                          items={respList}
                          dotColor="bg-[#D6A35B]"
                          iconColor="text-[#167D8D]"
                        />
                        <DetailList
                          title="Requirements"
                          items={reqList}
                          dotColor="bg-[#167D8D]"
                          iconColor="text-[#D6A35B]"
                        />
                        <DetailList
                          title="What We Offer"
                          items={offerList}
                          dotColor="bg-[#D6A35B]"
                          iconColor="text-[#D6A35B]"
                        />
                      </div>
                    )}

                    {/* How to Apply, JD PDF & Footer Actions */}
                    <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                      {selectedJob.jdPdfUrl && (
                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <h4 className="font-display text-sm font-semibold text-white flex items-center gap-2">
                              <FileText className="w-4 h-4 text-[#D6A35B]" aria-hidden="true" />
                              <span>Official Job Description (PDF)</span>
                            </h4>
                            <a
                              href={selectedJob.jdPdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7DE0EC] hover:text-[#D6A35B] transition-colors"
                            >
                              <span>Open / Download PDF</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                          <iframe
                            src={selectedJob.jdPdfUrl}
                            title={`${selectedJob.title} Job Description PDF`}
                            className="w-full h-[420px] rounded-lg border border-white/10 bg-white"
                          />
                        </div>
                      )}

                      {appDetailsText && (
                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                          <h4 className="font-display text-sm font-semibold text-white mb-1">
                            How to Apply
                          </h4>
                          <p className="text-sm text-white/80 leading-relaxed">{appDetailsText}</p>
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-5 text-sm text-white/80">
                    {selectedJob.applyLink && !selectedJob.applyLink.startsWith("http") && (
                      <a
                        href={`mailto:${selectedJob.applyLink.replace(/^mailto:/i, "")}`}
                        className="inline-flex items-center gap-2 hover:text-[#D6A35B] transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#5CC2D0]" aria-hidden="true" />
                        <span>{selectedJob.applyLink.replace(/^mailto:/i, "")}</span>
                      </a>
                    )}
                    <a
                      href={`tel:+91${(selectedJob.hrPhone || "7672073746").replace(/\D/g, "").slice(-10)}`}
                      className="inline-flex items-center gap-2 hover:text-[#D6A35B] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#5CC2D0]" aria-hidden="true" />
                      <span>{selectedJob.hrPhone || "+91 76720 73746"}</span>
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedJob(null)}
                      className="rounded-xl px-5 py-3 text-sm font-medium border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                    <a
                      href={buildApplyHref(selectedJob)}
                      target={buildApplyHref(selectedJob).startsWith("http") ? "_blank" : undefined}
                      rel={
                        buildApplyHref(selectedJob).startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-[#101D2B] bg-[#D6A35B] hover:bg-[#E2B470] transition-all cursor-pointer"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}

function MetaItem({ icon: Icon, label, value, highlight = false }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon
        className={`w-4 h-4 shrink-0 mt-0.5 ${highlight ? "text-[#D6A35B]" : "text-[#5CC2D0]"}`}
        aria-hidden="true"
      />
      <div>
        <div className="text-[10px] uppercase tracking-wider text-white/50 font-semibold">
          {label}
        </div>
        <div
          className={`text-xs sm:text-sm leading-snug ${
            highlight ? "text-[#D6A35B] font-semibold" : "text-white/90 font-medium"
          }`}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

function DetailList({ title, items, dotColor, iconColor }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <h4 className="font-display text-base font-semibold text-white mb-3.5 flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dotColor}`} aria-hidden="true" />
        {title}
      </h4>
      <ul className="space-y-2.5 text-sm text-white/80 leading-relaxed">
        {items.map((point, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <CheckCircle2 className={`w-4 h-4 ${iconColor} shrink-0 mt-0.5`} aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
