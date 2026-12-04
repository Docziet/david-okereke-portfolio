import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { EDUCATION, EXPERIENCES, PROFILE } from "../data/portfolioData";
import type { EditableProfileData, ProjectCaseStudy } from "../types/portfolio";
import { sanitizeSafeHref } from "../lib/urlSafety";

interface RecruiterModalProps {
  open: boolean;
  onClose: () => void;
  profileData: EditableProfileData;
  publicProjects: ProjectCaseStudy[];
  onOpenCV: () => void;
  onOpenProject: (project: ProjectCaseStudy) => void;
}

export default function RecruiterModal({
  open,
  onClose,
  profileData,
  publicProjects,
  onOpenCV,
  onOpenProject,
}: RecruiterModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const liveProducts = publicProjects.filter((p) => p.status === "Live");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/65 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="recruiter-view-title"
        >
          <motion.div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015] text-[#111315] dark:text-zinc-100 shadow-2xl"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 border-b border-stone-200 dark:border-zinc-800 bg-[#FAF8F5]/95 dark:bg-[#0D1015]/95 backdrop-blur-md">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono-nums font-semibold text-[#1D4ED8] dark:text-blue-400">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Recruiter &amp; Hiring Manager Brief</span>
                </div>
                <h2
                  id="recruiter-view-title"
                  className="font-display text-2xl font-bold text-[#111315] dark:text-white"
                >
                  {profileData.fullName}
                </h2>
                <p className="text-xs text-[#525866] dark:text-zinc-400">
                  {profileData.location} · {profileData.availability}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close recruiter view"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#151922] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 text-sm">
              {/* Role Positioning */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROFILE.careerTracks.map((track) => (
                  <div
                    key={track.label}
                    className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-1"
                  >
                    <div className="font-mono-nums text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-400">
                      {track.label}
                    </div>
                    <div className="font-display font-bold text-[#111315] dark:text-white">
                      {track.title}
                    </div>
                    <p className="text-xs text-[#525866] dark:text-zinc-300 leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Verified Live Products */}
              <div className="space-y-3">
                <h3 className="font-display font-bold text-base text-[#111315] dark:text-white">
                  Live Deployed Products ({liveProducts.length})
                </h3>
                <div className="divide-y divide-stone-200 dark:divide-zinc-800 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] overflow-hidden">
                  {liveProducts.map((p) => {
                    const safeUrl = sanitizeSafeHref(p.liveUrl);
                    return (
                      <div
                        key={p.id}
                        className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[#111315] dark:text-white">
                            {p.title}{" "}
                            <span className="text-xs font-normal text-[#525866] dark:text-zinc-400">
                              · {p.category}
                            </span>
                          </div>
                          <p className="text-xs text-[#525866] dark:text-zinc-300 truncate">
                            {p.subtitle}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 text-xs">
                          {safeUrl && (
                            <a
                              href={safeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                            >
                              <span>Live</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenProject(p);
                            }}
                            className="font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
                          >
                            Case Study
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Experience & Education */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-2.5">
                  <div className="font-display font-bold text-sm text-[#111315] dark:text-white">
                    Recent Experience &amp; Teaching
                  </div>
                  <ul className="space-y-2 text-xs text-[#525866] dark:text-zinc-300">
                    {EXPERIENCES.slice(0, 3).map((exp) => (
                      <li key={exp.id}>
                        <div className="font-semibold text-[#111315] dark:text-white">
                          {exp.role}
                        </div>
                        <div>
                          {exp.organization} · {exp.period}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[#111315] dark:text-white">
                    <GraduationCap className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
                    <span>Education &amp; Scholarships</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#525866] dark:text-zinc-300">
                    {EDUCATION.map((edu) => (
                      <li key={edu.id}>
                        <div className="font-semibold text-[#111315] dark:text-white">
                          {edu.degree}
                        </div>
                        <div>
                          {edu.institution} · {edu.status}
                        </div>
                      </li>
                    ))}
                    <li className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium pt-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>MTN Foundation ICT Scholar &amp; Federal Govt. Scholar</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Direct Contact + CV Action */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-200 dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#525866] dark:text-zinc-300">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{PROFILE.phone}</span>
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCV();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open Visual &amp; ATS CV</span>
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
