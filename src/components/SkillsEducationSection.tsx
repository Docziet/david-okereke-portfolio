import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Award, GraduationCap } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  SKILL_GROUPS,
} from "../data/portfolioData";

export default function SkillsEducationSection() {
  const [certFilter, setCertFilter] = useState<"All" | "Completed" | "In Progress">("All");

  const visibleCerts =
    certFilter === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.status === certFilter);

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

        {/* Part C: Certifications (Completed vs In Progress) */}
        <div className="pt-12 border-t border-stone-200 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400 mb-1">
                Verified Training Records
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-nums text-[#525866] dark:text-zinc-400">
                    <span>{cert.domain}</span>
                    <span>{cert.year}</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-[#111315] dark:text-white leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#525866] dark:text-zinc-300">{cert.issuer}</p>
                </div>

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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
