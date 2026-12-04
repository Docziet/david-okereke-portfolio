import { useState } from "react";
import { Menu, X } from "lucide-react";

export type AppView = "portfolio" | "cv" | "admin";

interface NavbarProps {
  activeView: AppView;
  onNavigateView: (view: AppView, sectionId?: string) => void;
}

export default function Navbar({
  activeView,
  onNavigateView,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigateView(view, sectionId);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-stone-200/80 dark:border-zinc-800/80 bg-[#FAF8F5]/90 dark:bg-[#090B0E]/90 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick("portfolio", "top")}
          className="font-display text-lg font-bold tracking-tight text-[#111315] dark:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          Okereke David
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525866] dark:text-zinc-400"
        >
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "projects")}
            className="hover:text-[#111315] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "research")}
            className="hover:text-[#111315] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Research
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "experience")}
            className="hover:text-[#111315] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "skills")}
            className="hover:text-[#111315] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Skills &amp; Credentials
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("cv")}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === "cv"
                ? "text-[#1D4ED8] dark:text-blue-400 font-semibold underline underline-offset-8 decoration-2"
                : "hover:text-[#111315] dark:hover:text-white"
            }`}
          >
            Visual CV
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "contact")}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Connect
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-200 dark:border-zinc-800 text-[#111315] dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#090B0E] px-6 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "projects")}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#111315] dark:text-zinc-200"
          >
            Projects &amp; Case Studies
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "research")}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#111315] dark:text-zinc-200"
          >
            Academic Research
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "experience")}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#111315] dark:text-zinc-200"
          >
            Experience &amp; Skills
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "skills")}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#111315] dark:text-zinc-200"
          >
            Skills &amp; Credentials
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("cv")}
            className="block w-full text-left py-2.5 text-sm font-semibold text-[#1D4ED8] dark:text-blue-400"
          >
            Visual &amp; ATS CV
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick("portfolio", "contact")}
            className="mt-2 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
          >
            Connect
          </button>
        </div>
      )}
    </header>
  );
}
