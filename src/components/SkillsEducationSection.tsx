import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  SKILL_GROUPS,
} from "../data/portfolioData";
import { sanitizeSafeHref, sanitizeSafeImageSrc } from "../lib/urlSafety";
import type { CertificationItem } from "../types/portfolio";

interface SkillsEducationSectionProps {
  certifications?: CertificationItem[];
}

export default function SkillsEducationSection({
  certifications = CERTIFICATIONS,
}: SkillsEducationSectionProps) {
  const [certFilter, setCertFilter] = useState<"All" | "Completed" | "In Progress">("All");
  const [zoomCert, setZoomCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!zoomCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomCert]);

  const visibleCerts =
    certFilter === "All"
      ? certifications
      : certifications.filter((c) => c.status === certFilter);

  return (
    <section
      id="skills"
      className="py-20 lg:py-24 border-b border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#090B0E]"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-20">
        {/* Part A: Evidence-Based Skills Matrix (Zero arbitrary percentages) */}
        <div>
          <div className="space-y-3 max-w-2xl mb-12">
            <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
              04. Skills &amp; Evidence-Based Proficiency
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] dark:text-white">
              Capabilities grounded in shipped work, teaching, and active study.
            </h2>
            <p className="text-sm md:text-base text-[#525866] dark:text-zinc-300 leading-relaxed">
              Rather than arbitrary skill percentages, every competency below reflects how it has
              been applied in production, classroom instruction, or ongoing postgraduate research.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
                className="p-6 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-5"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#111315] dark:text-white">
                    {group.category}
                  </h3>
                  <p className="text-xs text-[#525866] dark:text-zinc-400 mt-1 leading-relaxed">
                    {group.subtitle}
                  </p>
                </div>

                <div className="divide-y divide-stone-200/80 dark:divide-zinc-800/80 border-t border-stone-200/80 dark:border-zinc-800/80">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="py-3 space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#111315] dark:text-zinc-100">
                          {skill.name}
                        </span>
                        <span
                          className={`font-mono-nums text-[11px] font-medium shrink-0 ${
                            skill.evidenceLevel === "Production & Applied"
                              ? "text-emerald-700 dark:text-emerald-400"
                              : skill.evidenceLevel === "Working Knowledge"
                                ? "text-[#1D4ED8] dark:text-blue-400"
                                : "text-amber-700 dark:text-amber-400"
                          }`}
                        >
                          {skill.evidenceLevel}
                        </span>
                      </div>
                      <p className="text-xs text-[#525866] dark:text-zinc-400 leading-relaxed">
                        {skill.evidenceNote}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part B: Education, Research & Honours */}
        <div id="education" className="pt-12 border-t border-stone-200 dark:border-zinc-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
                  05. Academic Background &amp; Research
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#111315] dark:text-white">
                  Federal University of Technology, Akure (FUTA)
                </h2>
              </div>

              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] dark:text-blue-400">
                        <GraduationCap className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </span>
                      <span>{edu.status}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#111315] dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-[#525866] dark:text-zinc-300">
                      {edu.institution}
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#525866] dark:text-zinc-300 list-disc pl-4 pt-1">
                      {edu.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Honours & Scholarships Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
                  Scholarships &amp; Recognition
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#111315] dark:text-white">
                  Verified Achievements
                </h2>
              </div>

              <div className="divide-y divide-stone-200 dark:divide-zinc-800 border border-stone-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-[#11141A]">
                {ACHIEVEMENTS.map((ach) => (
                  <div key={ach.title} className="p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#111315] dark:text-white inline-flex items-center gap-2">
                        <Award className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
                        <span>{ach.title}</span>
                      </h3>
                      <span className="font-mono-nums text-[11px] text-[#525866] dark:text-zinc-400 shrink-0">
                        {ach.period}
                      </span>
                    </div>
                    <p className="text-xs text-[#525866] dark:text-zinc-300 leading-relaxed pl-6">
                      {ach.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part C: Visual Certifications Gallery */}
        <div className="pt-12 border-t border-stone-200 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400 mb-1">
                Visual Credentials &amp; Training Gallery
              </p>
              <h3 className="font-display text-2xl font-bold text-[#111315] dark:text-white">
                Certifications &amp; Technical Programs
              </h3>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-[#11141A] border border-stone-200 dark:border-zinc-800 w-fit">
              {(["All", "Completed", "In Progress"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setCertFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    certFilter === status
                      ? "bg-white dark:bg-[#1B202A] text-[#111315] dark:text-white shadow-sm"
                      : "text-[#525866] dark:text-zinc-400 hover:text-[#111315] dark:hover:text-white"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCerts.map((cert) => {
              const safeImg = sanitizeSafeImageSrc(cert.imageUrl);
              const safeCredential = sanitizeSafeHref(cert.credentialUrl);
              return (
                <article
                  key={cert.id}
                  className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] overflow-hidden flex flex-col justify-between"
                >
                  {/* Visual Certificate Frame */}
                  {safeImg ? (
                    <button
                      type="button"
                      onClick={() => setZoomCert(cert)}
                      aria-label={`Inspect ${cert.title} certificate`}
                      className="group relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-zinc-900 border-b border-stone-200 dark:border-zinc-800 cursor-pointer"
                    >
                      <img
                        src={safeImg}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/75 text-white text-[11px] font-medium">
                        <Maximize2 className="w-3 h-3" />
                        <span>View Scan</span>
                      </span>
                    </button>
                  ) : (
                    <div className="aspect-[16/10] w-full bg-[#F3F1EC] dark:bg-[#0D1015] border-b border-stone-200 dark:border-zinc-800 p-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[11px] font-mono-nums text-[#525866] dark:text-zinc-400">
                        <span>{cert.issuer}</span>
                        <span>{cert.year}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-nums text-[#1D4ED8] dark:text-blue-400">
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Verified Credential Record</span>
                        </div>
                        <div className="font-display text-base font-bold text-[#111315] dark:text-white leading-snug">
                          {cert.title}
                        </div>
                      </div>
                      <div className="text-[11px] text-[#525866] dark:text-zinc-400">
                        {cert.status === "Completed"
                          ? "Certificate scan can be uploaded & updated in Admin Studio"
                          : "Coursework currently in progress"}
                      </div>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-nums text-[#525866] dark:text-zinc-400">
                        <span>{cert.domain}</span>
                        <span>{cert.year}</span>
                      </div>
                      <h4 className="font-display text-base font-bold text-[#111315] dark:text-white leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-medium text-[#525866] dark:text-zinc-300">
                        {cert.issuer}
                      </p>
                      {cert.description && (
                        <p className="text-xs text-[#525866] dark:text-zinc-400 leading-relaxed pt-1">
                          {cert.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-stone-200/80 dark:border-zinc-800 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
                        {cert.status === "Completed" ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                            <span className="text-emerald-700 dark:text-emerald-400">Completed</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                            <span className="text-amber-700 dark:text-amber-400">In Progress</span>
                          </>
                        )}
                      </div>

                      {safeCredential && (
                        <a
                          href={safeCredential}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline whitespace-nowrap"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Image Lightbox Modal */}
      {zoomCert && sanitizeSafeImageSrc(zoomCert.imageUrl) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-zoom-title"
          onClick={() => setZoomCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 p-4 border-b border-stone-200 dark:border-zinc-800">
              <div>
                <h4
                  id="cert-zoom-title"
                  className="font-display font-bold text-base text-[#111315] dark:text-white"
                >
                  {zoomCert.title}
                </h4>
                <p className="text-xs text-[#525866] dark:text-zinc-400">
                  {zoomCert.issuer} · {zoomCert.year} · {zoomCert.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 dark:border-zinc-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-stone-100 dark:bg-[#090B0E] p-4 flex items-center justify-center max-h-[78vh] overflow-auto">
              <img
                src={sanitizeSafeImageSrc(zoomCert.imageUrl) || ""}
                alt={zoomCert.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
