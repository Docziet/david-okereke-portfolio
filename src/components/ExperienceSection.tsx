import { useState } from "react";
import { motion } from "framer-motion";
import { EXPERIENCES, PROFILE } from "../data/portfolioData";
import type { ExperienceItem } from "../types/portfolio";

type TrackFilter = "All" | ExperienceItem["track"];

const TRACKS: TrackFilter[] = [
  "All",
  "Professional",
  "Teaching & Mentorship",
  "Leadership & Volunteering",
];

export default function ExperienceSection() {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>("All");

  const filtered =
    selectedTrack === "All"
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.track === selectedTrack);

  return (
    <section
      id="experience"
      className="py-20 lg:py-24 border-b border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D1015]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
              03. Experience, Teaching &amp; Leadership
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] dark:text-white">
              Engineering, instruction, entrepreneurship, and stewardship.
            </h2>
            <p className="text-sm md:text-base text-[#525866] dark:text-zinc-300 leading-relaxed">
              Verified timeline reconstructed from academic, technical, and leadership records—connecting
              hands-on software instruction with product operations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience timeline"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-[#11141A] border border-stone-200 dark:border-zinc-800 w-fit shrink-0"
          >
            {TRACKS.map((track) => (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={selectedTrack === track}
                onClick={() => setSelectedTrack(track)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedTrack === track
                    ? "bg-white dark:bg-[#1B202A] text-[#111315] dark:text-white shadow-sm"
                    : "text-[#525866] dark:text-zinc-400 hover:text-[#111315] dark:hover:text-white"
                }`}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        {/* Two-column editorial layout: Timeline + Teaching/Leadership Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 divide-y divide-stone-200 dark:divide-zinc-800 border-t border-b border-stone-200 dark:border-zinc-800">
            {filtered.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4"
              >
                <div className="md:col-span-4 space-y-1">
                  <div className="font-mono-nums text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                    {exp.period}
                  </div>
                  <div className="text-xs text-[#525866] dark:text-zinc-400">{exp.location}</div>
                  <div className="text-[11px] font-medium text-[#525866] dark:text-zinc-500 pt-1">
                    {exp.track}
                  </div>
                </div>

                <div className="md:col-span-8 space-y-2.5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#111315] dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#525866] dark:text-zinc-300">
                      {exp.organization}
                    </p>
                  </div>
                  <p className="text-sm text-[#525866] dark:text-zinc-300 leading-relaxed">
                    {exp.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#525866] dark:text-zinc-400 list-disc pl-4">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Right Margin Column: Teaching & Servant Leadership Ethos */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#11141A] space-y-3">
              <div className="font-mono-nums text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                Teaching &amp; Mentorship Ethos
              </div>
              <p className="font-display text-base italic text-[#111315] dark:text-zinc-100 leading-relaxed">
                &ldquo;{PROFILE.faithQuotes.teaching.text}&rdquo;
              </p>
              <p className="text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
                {PROFILE.faithQuotes.teaching.reference}
              </p>
              <p className="text-xs text-[#525866] dark:text-zinc-300 leading-relaxed pt-2 border-t border-stone-200 dark:border-zinc-800">
                Across Brainbench (700+ participants), Christ School, and Kinplus Technologies / 3MTT
                (100+ aspiring developers), teaching forces crystal-clear mental models of HTML, CSS,
                JavaScript, and UI/UX principles.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#11141A] space-y-3">
              <div className="font-mono-nums text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                Servant Leadership
              </div>
              <p className="font-display text-base italic text-[#111315] dark:text-zinc-100 leading-relaxed">
                &ldquo;{PROFILE.faithQuotes.leadership.text}&rdquo;
              </p>
              <p className="text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
                {PROFILE.faithQuotes.leadership.reference}
              </p>
              <p className="text-xs text-[#525866] dark:text-zinc-300 leading-relaxed pt-2 border-t border-stone-200 dark:border-zinc-800">
                Whether coordinating Datamesolution product operations, serving as WCCRM Ekiti
                Academic Coordinator, or supporting NYSC OBS Media broadcasts, leadership means
                taking ownership so others can succeed.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
