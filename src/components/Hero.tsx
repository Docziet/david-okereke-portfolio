import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Moon, Sun, MapPin, Briefcase, MessageSquare } from "lucide-react";
import { ASSETS, PROFILE } from "../data/portfolioData";
import type { EditableProfileData } from "../types/portfolio";

interface HeroProps {
  theme: "light" | "dark";
  profileData: EditableProfileData;
  onToggleTheme: () => void;
  onOpenCV: () => void;
  onOpenRecruiter: () => void;
  onOpenAskDavid: () => void;
}

const PORTRAITS = [
  {
    id: "executive",
    label: "Technologist",
    src: ASSETS.portraitSuit,
    caption: "Fig. 01 — Okereke David Chidozie · Software, Product & AI",
  },
  {
    id: "founder",
    label: "Founder",
    src: ASSETS.portraitDatame,
    caption: "Fig. 02 — Founder & CEO, Datamesolution Technologies",
  },
  {
    id: "heritage",
    label: "Heritage",
    src: ASSETS.portraitIgboSeated,
    caption: "Fig. 03 — Grounded in Nigerian roots & servant leadership",
  },
];

export default function Hero({
  theme,
  profileData,
  onToggleTheme,
  onOpenCV,
  onOpenRecruiter,
  onOpenAskDavid,
}: HeroProps) {
  const [selectedPortrait, setSelectedPortrait] = useState(0);
  const currentPortrait = PORTRAITS[selectedPortrait];

  return (
    <section
      id="top"
      className="border-b border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#090B0E]"
    >
      <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20">
        {/* Operational Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-stone-200/80 dark:border-zinc-800/80 text-xs text-[#525866] dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#111315] dark:text-zinc-200">
              <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-blue-400" />
              {profileData.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>{profileData.availability}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenRecruiter}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-[#111315] dark:text-zinc-200 hover:border-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Briefcase className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-blue-400" />
              <span>Recruiter View</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] text-[#111315] dark:text-zinc-200 hover:border-stone-300 dark:hover:border-zinc-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column (7 cols) */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-between"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <p className="text-xs font-medium tracking-wider text-[#1D4ED8] dark:text-blue-400 mb-4">
                Frontend Engineering · Product Design · Applied AI · Research
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#111315] dark:text-white leading-[1.08] mb-6"
                style={{
                  fontSize: "clamp(2.25rem, 4vw, 3.55rem)",
                  textWrap: "balance",
                }}
              >
                {profileData.tagline}
              </h1>

              <p className="text-base md:text-lg text-[#525866] dark:text-zinc-300 leading-relaxed max-w-[65ch] mb-8">
                I&apos;m <strong className="font-semibold text-[#111315] dark:text-white">{profileData.fullName}</strong> —{" "}
                {profileData.subheadline}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3 mb-10">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Explore Live Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenAskDavid}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#111315] dark:text-zinc-100 bg-white dark:bg-[#11141A] border border-stone-300 dark:border-zinc-700 hover:border-[#1D4ED8] dark:hover:border-blue-500 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
                  <span>Ask David&apos;s Portfolio</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCV}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#525866] dark:text-zinc-200 hover:text-[#111315] dark:hover:text-white underline underline-offset-4 decoration-stone-300 dark:decoration-zinc-700 cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <FileText className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
                  <span>Visual &amp; ATS CV</span>
                </button>
              </div>
            </div>

            {/* Dual Career Positioning Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-stone-200 dark:border-zinc-800">
              {PROFILE.careerTracks.map((track) => (
                <div key={track.label} className="space-y-1.5">
                  <p className="font-mono-nums text-[11px] font-semibold tracking-wide text-[#1D4ED8] dark:text-blue-400">
                    {track.label}
                  </p>
                  <h2 className="font-display text-base font-semibold text-[#111315] dark:text-white">
                    {track.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#525866] dark:text-zinc-400">
                    {track.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Portrait Column (5 cols) */}
          <motion.div
            className="lg:col-span-5 flex flex-col"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative flex-1 min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-stone-200 dark:border-zinc-800 bg-stone-200 dark:bg-zinc-900">
              <img
                src={currentPortrait.src}
                alt={currentPortrait.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-opacity duration-300"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                <p className="text-xs text-stone-200 font-medium mb-3">
                  {currentPortrait.caption}
                </p>
                <div className="flex items-center gap-1.5 p-1 bg-black/50 backdrop-blur-md rounded-lg w-fit border border-white/15">
                  {PORTRAITS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPortrait(idx)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selectedPortrait === idx
                          ? "bg-white text-[#111315]"
                          : "text-stone-200 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Metrics Strip Below Split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-stone-200 dark:border-zinc-800">
          {PROFILE.verifiedMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display font-mono-nums text-2xl md:text-3xl font-bold text-[#111315] dark:text-white">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#111315] dark:text-zinc-200">
                {metric.label}
              </div>
              <div className="text-xs text-[#525866] dark:text-zinc-400">
                {metric.context}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] py-3 overflow-hidden">
        <div className="flex w-max animate-editorial-marquee text-xs font-medium tracking-wider text-[#525866] dark:text-zinc-400 whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-6 px-3">
              <span>Jambyte (Live)</span>
              <span aria-hidden="true">·</span>
              <span>Datamesolution .com &amp; .ng</span>
              <span aria-hidden="true">·</span>
              <span>Datamesolution Finance</span>
              <span aria-hidden="true">·</span>
              <span>BizMIO</span>
              <span aria-hidden="true">·</span>
              <span>Dwellingly</span>
              <span aria-hidden="true">·</span>
              <span>MentorGrid</span>
              <span aria-hidden="true">·</span>
              <span>UX Case Studies &amp; M.Tech Research</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
