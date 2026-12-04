import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { COMPACT_PROJECTS } from "../data/portfolioData";
import type { ProjectCaseStudy } from "../types/portfolio";
import { sanitizeSafeHref } from "../lib/urlSafety";
import ProjectGallery from "./ProjectGallery";
import CaseStudyModal from "./CaseStudyModal";

type FilterOption =
  | "All Projects"
  | "Live Products"
  | "Under Development"
  | "Business Technology"
  | "UX/UI Prototypes"
  | "AI and Intelligent Applications"
  | "EdTech"
  | "FinTech"
  | "SaaS and Business Applications"
  | "Product Design";

const FILTERS: FilterOption[] = [
  "All Projects",
  "Live Products",
  "Under Development",
  "Business Technology",
  "UX/UI Prototypes",
  "AI and Intelligent Applications",
  "EdTech",
  "FinTech",
  "SaaS and Business Applications",
  "Product Design",
];

interface ProjectsSectionProps {
  projects: ProjectCaseStudy[];
  selectedProject: ProjectCaseStudy | null;
  onSelectProject: (project: ProjectCaseStudy | null) => void;
  isAdmin?: boolean;
}

function matchesFilter(project: ProjectCaseStudy, filter: FilterOption): boolean {
  if (filter === "All Projects") return true;
  if (filter === "Live Products") {
    return project.status === "Live" || project.portfolioSection === "live";
  }
  if (filter === "Under Development") {
    return (
      project.portfolioSection === "under-development" ||
      project.status === "In Development"
    );
  }
  if (filter === "Business Technology") {
    return (
      project.portfolioSection === "business-infra" ||
      project.category === "Business Technology" ||
      Boolean(project.tags?.includes("Business Technology"))
    );
  }
  if (filter === "UX/UI Prototypes") {
    return (
      project.portfolioSection === "ux-prototype" ||
      project.category === "UX/UI Prototypes" ||
      Boolean(project.tags?.includes("UX/UI Prototypes"))
    );
  }
  return (
    project.category === filter || Boolean(project.tags?.includes(filter))
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
  isAdmin,
}: {
  project: ProjectCaseStudy;
  index: number;
  onSelect: (p: ProjectCaseStudy) => void;
  isAdmin?: boolean;
}) {
  const safeLiveUrl =
    sanitizeSafeHref(project.liveUrl) ||
    sanitizeSafeHref(project.links?.[0]?.url);
  const safeSecondaryUrl = sanitizeSafeHref(project.secondaryUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.16) }}
      onClick={() => onSelect(project)}
      className="group rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 flex flex-col justify-between gap-5 cursor-pointer hover:border-[#1D4ED8]/60 dark:hover:border-blue-500/60 transition-colors"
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
              project.status === "Live"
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
          {project.disclaimerNote && (
            <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400 mt-1.5">
              {project.disclaimerNote}
            </p>
          )}
        </div>

        <ProjectGallery
          gallery={project.gallery || []}
          layoutStyle={project.layoutStyle || "hero-split"}
          mockupType={project.mockupType}
          projectTitle={project.title}
          compact
          isAdmin={isAdmin}
        />

        <p className="text-sm text-[#525866] dark:text-zinc-300 leading-relaxed">
          {project.summary}
        </p>
      </div>

      <div className="pt-4 border-t border-stone-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#525866] dark:text-zinc-400 truncate max-w-[60%]">
          {(project.technologies || []).slice(0, 3).join(" · ")}
        </span>

        <div className="flex items-center gap-3 shrink-0">
          {safeSecondaryUrl && (
            <a
              href={safeSecondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#525866] dark:text-zinc-300 hover:text-[#111315] dark:hover:text-white"
            >
              <span>.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {safeLiveUrl && (
            <a
              href={safeLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <span>{safeSecondaryUrl ? "Visit .ng" : "Visit Live"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Case Study</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({
  projects,
  selectedProject,
  onSelectProject,
  isAdmin = false,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>("All Projects");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (!matchesFilter(project, filter)) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.subtitle,
        project.category,
        project.summary,
        project.status,
        ...(project.technologies || []),
        ...(project.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, filter, searchQuery]);

  const showGrouped = filter === "All Projects" && searchQuery.trim() === "";

  const liveAndInfra = useMemo(
    () =>
      filteredProjects.filter(
        (p) =>
          p.portfolioSection === "live" || p.portfolioSection === "business-infra"
      ),
    [filteredProjects]
  );

  const underDevelopment = useMemo(
    () =>
      filteredProjects.filter(
        (p) => p.portfolioSection === "under-development"
      ),
    [filteredProjects]
  );

  const uxPrototypes = useMemo(
    () =>
      filteredProjects.filter((p) => p.portfolioSection === "ux-prototype"),
    [filteredProjects]
  );

  return (
    <section
      id="projects"
      className="py-20 lg:py-24 border-b border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#090B0E]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
              Selected Work &amp; Case Studies
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] dark:text-white">
              Live products, infrastructure evolution, and UX case studies.
            </h2>
            <p className="text-sm md:text-base text-[#525866] dark:text-zinc-300 leading-relaxed">
              Live deployed products are separated cleanly from active development
              builds and UX/UI design prototypes. Select any card to read problem
              framing, architecture, and honest feature status.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#525866] dark:text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, AI, React, UX..."
              aria-label="Search portfolio projects"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-[#111315] dark:text-white placeholder:text-[#525866] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        {/* Multi-Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 pb-8 mb-10 border-b border-stone-200/80 dark:border-zinc-800/80"
        >
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={filter === option}
              onClick={() => setFilter(option)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === option
                  ? "bg-[#1D4ED8] border-[#1D4ED8] text-white"
                  : "bg-white dark:bg-[#11141A] border-stone-200 dark:border-zinc-800 text-[#525866] dark:text-zinc-300 hover:border-[#1D4ED8]/50"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {showGrouped ? (
          <div className="space-y-16 mb-16">
            {/* 1. Live Products & Business Technology */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#111315] dark:text-white">
                    Live Products &amp; Business Infrastructure
                  </h3>
                  <p className="text-xs text-[#525866] dark:text-zinc-400 mt-1">
                    Deployed web applications and real-world service platforms open for inspection.
                  </p>
                </div>
                <span className="font-mono-nums text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  {liveAndInfra.length} Live Builds
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {liveAndInfra.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={onSelectProject}
                    isAdmin={isAdmin}
                  />
                ))}
              </div>
            </div>

            {/* 2. Products Under Development */}
            {underDevelopment.length > 0 && (
              <div className="pt-10 border-t border-stone-200 dark:border-zinc-800">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#111315] dark:text-white">
                      Products Under Development
                    </h3>
                    <p className="text-xs text-[#525866] dark:text-zinc-400 mt-1">
                      Active engineering builds in EdTech and applied AI—labeled transparently as in progress.
                    </p>
                  </div>
                  <span className="font-mono-nums text-xs text-[#1D4ED8] dark:text-blue-400 font-semibold">
                    {underDevelopment.length} Active Builds
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {underDevelopment.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onSelect={onSelectProject}
                      isAdmin={isAdmin}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* 3. Selected Product Design & UX Case Studies */}
            {uxPrototypes.length > 0 && (
              <div className="pt-10 border-t border-stone-200 dark:border-zinc-800">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#111315] dark:text-white">
                      Selected Product Design &amp; UX Case Studies
                    </h3>
                    <p className="text-xs text-[#525866] dark:text-zinc-400 mt-1">
                      Independent UX/UI prototypes and landing page studies—clearly separated from live production software.
                    </p>
                  </div>
                  <span className="font-mono-nums text-xs text-amber-700 dark:text-amber-400 font-semibold">
                    {uxPrototypes.length} UX Prototypes
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {uxPrototypes.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onSelect={onSelectProject}
                      isAdmin={isAdmin}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={onSelectProject}
                isAdmin={isAdmin}
              />
            ))}
          </div>
        ) : (
          <div className="p-10 mb-16 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-center space-y-2">
            <p className="font-display font-semibold text-[#111315] dark:text-white">
              No projects match &ldquo;{searchQuery || filter}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("All Projects");
                setSearchQuery("");
              }}
              className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Compact Additional Builds & Real-World Ventures Index */}
        <div className="pt-10 border-t border-stone-200 dark:border-zinc-800">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h3 className="font-display text-xl font-bold text-[#111315] dark:text-white">
              Additional Ventures, AI Prototypes &amp; Community Operations
            </h3>
            <span className="text-xs text-[#525866] dark:text-zinc-400">
              Documented honestly with current stage
            </span>
          </div>

          <div className="divide-y divide-stone-200 dark:divide-zinc-800 border-y border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] rounded-xl overflow-hidden">
            {COMPACT_PROJECTS.map((item) => {
              const safeUrl = sanitizeSafeHref(item.url);
              return (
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

                  {safeUrl && (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-stone-300 dark:border-zinc-700 rounded-lg hover:border-[#1D4ED8] dark:hover:border-blue-500 text-[#111315] dark:text-zinc-200 transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                    >
                      <span>View Listing</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => onSelectProject(null)}
        isAdmin={isAdmin}
      />
    </section>
  );
}
