import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { CASE_STUDIES, COMPACT_PROJECTS } from "../data/portfolioData";
import type { ProjectCaseStudy, ProjectCategory } from "../types/portfolio";
import ProjectMockup from "./ProjectMockup";
import CaseStudyModal from "./CaseStudyModal";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = [
  "All",
  "AI & EdTech",
  "FinTech & Commerce",
  "Productivity & AI",
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const visibleProjects =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-20 lg:py-24 border-b border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#090B0E]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
              02. Selected Work &amp; Case Studies
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] dark:text-white">
              Products, prototypes, and systems built to solve real problems.
            </h2>
            <p className="text-sm md:text-base text-[#525866] dark:text-zinc-300 leading-relaxed">
              Each project distinguishes shipped production work from active development and
              conceptual prototypes. Select any case study to inspect problem framing, architecture,
              and trade-offs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-[#11141A] border border-stone-200 dark:border-zinc-800 w-fit shrink-0"
          >
            {FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={filter === option}
                onClick={() => setFilter(option)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === option
                    ? "bg-white dark:bg-[#1B202A] text-[#111315] dark:text-white shadow-sm"
                    : "text-[#525866] dark:text-zinc-400 hover:text-[#111315] dark:hover:text-white"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Bento Grid of Flagship Case Studies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
              onClick={() => setSelectedProject(project)}
              className={`group rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 flex flex-col justify-between gap-5 cursor-pointer hover:border-[#1D4ED8]/60 dark:hover:border-blue-500/60 transition-colors ${
                filter === "All" && idx < 2 ? "lg:col-span-1" : ""
              }`}
            >
              <div className="space-y-4">
                {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>
                  <span
                    className={`font-semibold ${
                      project.status === "Live Product"
                        ? "text-emerald-700 dark:text-emerald-400"
                        : project.status === "In Development"
                          ? "text-[#1D4ED8] dark:text-blue-400"
                          : "text-amber-700 dark:text-amber-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#111315] dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-[#525866] dark:text-zinc-300 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <ProjectMockup type={project.mockupType} compact />

                <p className="text-sm text-[#525866] dark:text-zinc-300 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#525866] dark:text-zinc-400 truncate max-w-[65%]">
                  {project.technologies.slice(0, 3).join(" · ")}
                </span>

                <div className="flex items-center gap-3 shrink-0">
                  {project.links[0] && (
                    <a
                      href={project.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#525866] dark:text-zinc-300 hover:text-[#111315] dark:hover:text-white"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Case Study</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Research, In-Development & Business Initiatives Index */}
        <div className="pt-10 border-t border-stone-200 dark:border-zinc-800">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h3 className="font-display text-xl font-bold text-[#111315] dark:text-white">
              Research, Additional Builds &amp; Real-World Ventures
            </h3>
            <span className="text-xs text-[#525866] dark:text-zinc-400">
              Documented honestly with current stage
            </span>
          </div>

          <div className="divide-y divide-stone-200 dark:divide-zinc-800 border-y border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] rounded-xl overflow-hidden">
            {COMPACT_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#1D4ED8] dark:text-blue-400">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-[#111315] dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#525866] dark:text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="text-xs text-[#525866] dark:text-zinc-400 pt-0.5">
                    {item.stackNote}
                  </p>
                </div>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-stone-300 dark:border-zinc-700 rounded-lg hover:border-[#1D4ED8] dark:hover:border-blue-500 text-[#111315] dark:text-zinc-200 transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                  >
                    <span>View Listing</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
