import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertCircle,
  ExternalLink,
  Code2,
  Figma,
  Video,
} from "lucide-react";
import type { ProjectCaseStudy } from "../types/portfolio";
import { sanitizeSafeHref } from "../lib/urlSafety";
import ProjectGallery from "./ProjectGallery";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  isAdmin?: boolean;
}

type ModalTab = "story" | "architecture" | "decisions";

export default function CaseStudyModal({
  project,
  onClose,
  isAdmin = false,
}: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>("story");

  useEffect(() => {
    setActiveTab("story");
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  const buildValidatedLinks = (p: ProjectCaseStudy) => {
    const collected: Array<{ label: string; url: string; kind: "live" | "secondary" | "prototype" | "video" | "repo" }> = [];
    const seen = new Set<string>();

    const pushIfValid = (
      rawUrl: string | undefined,
      label: string,
      kind: "live" | "secondary" | "prototype" | "video" | "repo"
    ) => {
      const safe = sanitizeSafeHref(rawUrl);
      if (safe && !seen.has(safe)) {
        seen.add(safe);
        collected.push({ label, url: safe, kind });
      }
    };

    pushIfValid(p.liveUrl, p.secondaryUrl ? "Open New Platform (.ng)" : "Visit Live Product", "live");
    pushIfValid(p.secondaryUrl, "Original Platform (.com)", "secondary");
    pushIfValid(p.prototypeUrl, "Interactive Prototype", "prototype");
    pushIfValid(p.videoUrl, "Walkthrough Video", "video");
    pushIfValid(p.repoUrl, "Source Repository", "repo");

    for (const link of p.links || []) {
      pushIfValid(link.url, link.label, "live");
    }

    return collected;
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/65 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015] text-[#111315] dark:text-zinc-100 shadow-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 border-b border-stone-200 dark:border-zinc-800 bg-[#FAF8F5]/95 dark:bg-[#0D1015]/95 backdrop-blur-md">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-semibold ${
                      project.status === "Live"
                        ? "text-emerald-700 dark:text-emerald-400"
                        : project.status === "In Development"
                          ? "text-[#1D4ED8] dark:text-blue-400"
                          : "text-amber-700 dark:text-amber-400"
                    }`}
                  >
                    {project.id === "dwellingly"
                      ? "Live (Active Development)"
                      : project.status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                  {project.verificationTier && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{project.verificationTier}</span>
                    </>
                  )}
                </div>
                <h2
                  id="case-study-title"
                  className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#111315] dark:text-white"
                >
                  {project.title}
                </h2>
                <p className="text-sm text-[#525866] dark:text-zinc-300">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#151922] text-[#111315] dark:text-zinc-200 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Disclaimer / Visual Identity Notices when applicable */}
              {(project.disclaimerNote || project.visualIdentityNote) && (
                <div className="p-3.5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-xs space-y-1">
                  {project.disclaimerNote && (
                    <p className="font-semibold text-amber-800 dark:text-amber-300">
                      {project.disclaimerNote}
                    </p>
                  )}
                  {project.visualIdentityNote && (
                    <p className="text-[#525866] dark:text-zinc-300">
                      <span className="font-semibold text-[#111315] dark:text-white">
                        Visual Direction:
                      </span>{" "}
                      {project.visualIdentityNote}
                    </p>
                  )}
                </div>
              )}

              {/* Dynamic Gallery or Conceptual Mockup */}
              <ProjectGallery
                gallery={project.gallery || []}
                layoutStyle={project.layoutStyle || "hero-split"}
                mockupType={project.mockupType}
                projectTitle={project.title}
                isAdmin={isAdmin}
              />

              {/* Role & Technologies Metadata Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-y border-stone-200 dark:border-zinc-800 text-xs">
                <div>
                  <span className="block font-mono-nums text-[#525866] dark:text-zinc-400 mb-1">
                    Specific Role
                  </span>
                  <span className="font-semibold text-[#111315] dark:text-white">
                    {project.role}
                  </span>
                </div>
                <div>
                  <span className="block font-mono-nums text-[#525866] dark:text-zinc-400 mb-1">
                    Technologies &amp; Stack
                  </span>
                  <span className="text-[#111315] dark:text-zinc-200 leading-relaxed">
                    {(project.technologies || []).join(" · ")}
                  </span>
                </div>
              </div>

              {/* Segmented Case Study Navigation Tabs */}
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 w-fit">
                {(
                  [
                    { id: "story", label: "Overview & Problem" },
                    {
                      id: "architecture",
                      label: project.uxDetails ? "UX Process & Status" : "Design & Feature Status",
                    },
                    { id: "decisions", label: "Tradeoffs & Lessons" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeTab === tab.id
                        ? "bg-white dark:bg-[#181C24] text-[#111315] dark:text-white shadow-sm"
                        : "text-[#525866] dark:text-zinc-400 hover:text-[#111315] dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === "story" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Project Overview
                    </h3>
                    <p className="text-[#525866] dark:text-zinc-300">{project.overview}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Problem Statement
                    </h3>
                    <p className="text-[#525866] dark:text-zinc-300">{project.problemStatement}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Target Users
                    </h3>
                    <p className="text-[#525866] dark:text-zinc-300">{project.targetUsers}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Why I Built It
                    </h3>
                    <p className="text-[#525866] dark:text-zinc-300">{project.motivation}</p>
                  </div>
                </div>
              )}

              {activeTab === "architecture" && (
                <div className="space-y-6 text-sm leading-relaxed">
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Design &amp; Product Approach
                    </h3>
                    <p className="text-[#525866] dark:text-zinc-300">{project.designApproach}</p>
                  </div>

                  {/* Structured UX Case Study Details if UX/UI Prototype */}
                  {project.uxDetails && (
                    <div className="p-5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-4">
                      <h4 className="font-display font-semibold text-sm text-[#1D4ED8] dark:text-blue-400">
                        UX Research, Flow &amp; Responsive Decisions
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-1">
                          <div className="font-semibold text-[#111315] dark:text-white">
                            Design Challenge
                          </div>
                          <p className="text-[#525866] dark:text-zinc-300">
                            {project.uxDetails.designChallenge}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-[#111315] dark:text-white">
                            User Journey &amp; Flow
                          </div>
                          <p className="text-[#525866] dark:text-zinc-300">
                            {project.uxDetails.userJourney}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-[#111315] dark:text-white">
                            Design Objectives
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-[#525866] dark:text-zinc-300">
                            {project.uxDetails.designObjectives.map((obj) => (
                              <li key={obj}>{obj}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-[#111315] dark:text-white">
                            Wireframes &amp; Desktop/Mobile Strategy
                          </div>
                          <p className="text-[#525866] dark:text-zinc-300">
                            {project.uxDetails.wireframesNote}{" "}
                            {project.uxDetails.desktopMobileNote}
                          </p>
                        </div>
                      </div>
                      {project.uxDetails.designDecisions.length > 0 && (
                        <div className="pt-3 border-t border-stone-200 dark:border-zinc-800 text-xs space-y-1">
                          <div className="font-semibold text-[#111315] dark:text-white">
                            Key Design Decisions
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-[#525866] dark:text-zinc-300">
                            {project.uxDetails.designDecisions.map((dec) => (
                              <li key={dec}>{dec}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-2.5">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Implemented / Verified</span>
                      </div>
                      <ul className="space-y-2 text-xs text-[#525866] dark:text-zinc-300 list-disc pl-4">
                        {(project.keyFeatures?.implemented || []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-2.5">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                        <Clock className="w-4 h-4" />
                        <span>In Active Development</span>
                      </div>
                      <ul className="space-y-2 text-xs text-[#525866] dark:text-zinc-300 list-disc pl-4">
                        {(project.keyFeatures?.developing || []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-2.5">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                        <Sparkles className="w-4 h-4" />
                        <span>Planned Roadmap</span>
                      </div>
                      <ul className="space-y-2 text-xs text-[#525866] dark:text-zinc-300 list-disc pl-4">
                        {(project.keyFeatures?.planned || []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "decisions" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Challenges Encountered
                    </h3>
                    <ul className="space-y-2 text-[#525866] dark:text-zinc-300 list-disc pl-4">
                      {(project.challenges || []).map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Key Decisions &amp; Trade-offs
                    </h3>
                    <ul className="space-y-2 text-[#525866] dark:text-zinc-300 list-disc pl-4">
                      {(project.tradeoffs || []).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      What I Learned
                    </h3>
                    <ul className="space-y-2 text-[#525866] dark:text-zinc-300 list-disc pl-4">
                      {(project.lessonsLearned || []).map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-base text-[#111315] dark:text-white">
                      Future Improvements
                    </h3>
                    <ul className="space-y-2 text-[#525866] dark:text-zinc-300 list-disc pl-4">
                      {(project.futureImprovements || []).map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Verification Checklist Notice (visible cleanly for transparency/admin) */}
              {project.missingVerificationItems && project.missingVerificationItems.length > 0 && (
                <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-xs space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 font-semibold text-[#525866] dark:text-zinc-300">
                    <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Portfolio Verification Status</span>
                  </div>
                  <ul className="list-disc pl-5 text-[#525866] dark:text-zinc-400 space-y-0.5">
                    {project.missingVerificationItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Footer Links Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-200 dark:border-zinc-800">
                <span className="text-xs text-[#525866] dark:text-zinc-400">
                  {project.gallery && project.gallery.length > 0
                    ? "Verified product screenshots attached."
                    : "Visual preview above is a conceptual visualization until live screenshots are uploaded."}
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                  {buildValidatedLinks(project).map((link) => (
                    <a
                      key={`${link.kind}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        link.kind === "live"
                          ? "text-white bg-[#1D4ED8] hover:bg-[#1E40AF]"
                          : "text-[#111315] dark:text-zinc-100 border border-stone-300 dark:border-zinc-700 hover:border-[#1D4ED8]"
                      }`}
                    >
                      {link.kind === "prototype" ? (
                        <Figma className="w-3.5 h-3.5" />
                      ) : link.kind === "video" ? (
                        <Video className="w-3.5 h-3.5" />
                      ) : link.kind === "repo" ? (
                        <Code2 className="w-3.5 h-3.5" />
                      ) : (
                        <ExternalLink className="w-3.5 h-3.5" />
                      )}
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-semibold border border-stone-300 dark:border-zinc-700 rounded-lg hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
