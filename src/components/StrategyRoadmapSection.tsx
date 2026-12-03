import { useState } from "react";
import { DISCREPANCIES_AUDIT, RECOMMENDED_ROADMAP } from "../data/portfolioData";
import { ChevronDown, ChevronUp } from "lucide-react";

type StrategyTab = "roadmap" | "verification" | "maintenance";

export default function StrategyRoadmapSection() {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<StrategyTab>("roadmap");

  return (
    <section
      id="strategy"
      className="py-16 border-b border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D1015]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#11141A] p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mono-nums text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                06. Career Strategy, Document Verification &amp; Build Roadmap
              </p>
              <h2 className="font-display text-2xl font-bold text-[#111315] dark:text-white">
                Transparent audit of source documents &amp; next competitive milestones.
              </h2>
              <p className="text-sm text-[#525866] dark:text-zinc-300">
                Inspect recommended high-leverage projects for Frontend &amp; AI roles, cross-CV
                discrepancies flagged for confirmation, and instructions for updating this site.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-[#181C24] text-[#111315] dark:text-white hover:border-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-center"
            >
              <span>{expanded ? "Hide Strategy Notes" : "Inspect Roadmap & Audit"}</span>
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {expanded && (
            <div className="mt-8 pt-6 border-t border-stone-200 dark:border-zinc-800 space-y-6">
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 w-fit">
                {(
                  [
                    { id: "roadmap", label: "Recommended Next Builds" },
                    { id: "verification", label: "CV Facts Audit (6 Items)" },
                    { id: "maintenance", label: "Update & Deploy Guide" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === tab.id
                        ? "bg-white dark:bg-[#1B202A] text-[#111315] dark:text-white shadow-sm"
                        : "text-[#525866] dark:text-zinc-400"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === "roadmap" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {RECOMMENDED_ROADMAP.map((rec) => (
                    <div
                      key={rec.title}
                      className="p-5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D1015] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-nums">
                        <span className="font-semibold text-[#1D4ED8] dark:text-blue-400">
                          {rec.careerTarget}
                        </span>
                        <span className="text-[#525866] dark:text-zinc-400">{rec.priority}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#111315] dark:text-white">
                        {rec.title}
                      </h3>
                      <p className="text-xs text-[#525866] dark:text-zinc-300 leading-relaxed">
                        {rec.whyItMatters}
                      </p>
                      <p className="font-mono-nums text-[11px] text-[#525866] dark:text-zinc-400 pt-1">
                        {rec.skillsDemonstrated.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "verification" && (
                <div className="divide-y divide-stone-200 dark:divide-zinc-800 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D1015]">
                  {DISCREPANCIES_AUDIT.map((item) => (
                    <div key={item.topic} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
                      <div className="md:col-span-3 font-bold text-[#111315] dark:text-white">
                        {item.topic}
                      </div>
                      <div className="md:col-span-4 text-[#525866] dark:text-zinc-400">
                        <strong className="text-[#111315] dark:text-zinc-200">Sources:</strong>{" "}
                        {item.sourcesFound}
                      </div>
                      <div className="md:col-span-5 text-[#525866] dark:text-zinc-300">
                        <strong className="text-[#1D4ED8] dark:text-blue-400">Action:</strong>{" "}
                        {item.actionNeeded}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "maintenance" && (
                <div className="p-5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D1015] space-y-3 text-xs text-[#525866] dark:text-zinc-300 leading-relaxed">
                  <p>
                    <strong className="text-[#111315] dark:text-white">Single Data File:</strong>{" "}
                    All portfolio sections, case studies, skills, certifications, and both Visual &amp;
                    ATS CV outputs read from{" "}
                    <code className="font-mono-nums px-1.5 py-0.5 rounded bg-stone-100 dark:bg-zinc-800">
                      src/data/portfolioData.ts
                    </code>
                    . Updating a role, project status, or adding a live link there updates the entire
                    website and printable CVs simultaneously.
                  </p>
                  <p>
                    <strong className="text-[#111315] dark:text-white">Adding Real Screenshots:</strong>{" "}
                    Drop verified product screenshots into{" "}
                    <code className="font-mono-nums px-1.5 py-0.5 rounded bg-stone-100 dark:bg-zinc-800">
                      src/assets/
                    </code>{" "}
                    and swap out the conceptual mockup component inside{" "}
                    <code className="font-mono-nums px-1.5 py-0.5 rounded bg-stone-100 dark:bg-zinc-800">
                      CaseStudyModal.tsx
                    </code>
                    .
                  </p>
                  <p>
                    <strong className="text-[#111315] dark:text-white">Building &amp; Deploying:</strong>{" "}
                    Run{" "}
                    <code className="font-mono-nums px-1.5 py-0.5 rounded bg-stone-100 dark:bg-zinc-800">
                      npm run build
                    </code>{" "}
                    to output static assets into{" "}
                    <code className="font-mono-nums px-1.5 py-0.5 rounded bg-stone-100 dark:bg-zinc-800">
                      dist/
                    </code>{" "}
                    (ready for GitHub Pages via{" "}
                    <code className="font-mono-nums px-1.5 py-0.5 rounded bg-stone-100 dark:bg-zinc-800">
                      npm run deploy
                    </code>
                    , Vercel, or Netlify).
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
