import { PROFILE } from "../data/portfolioData";

interface FooterProps {
  onOpenCV: () => void;
  onOpenAdmin?: () => void;
}

export default function Footer({ onOpenCV, onOpenAdmin }: FooterProps) {
  return (
    <footer className="no-print border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D1015] py-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#525866] dark:text-zinc-400">
        <p>
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Portfolio copyright"
            className="cursor-default select-none hover:text-[#111315] dark:hover:text-zinc-200 transition-colors"
          >
            &copy; {new Date().getFullYear()}
          </button>{" "}
          {PROFILE.fullName}. Crafted in Nigeria.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111315] dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111315] dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.datamesolution}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111315] dark:hover:text-white transition-colors"
          >
            Datamesolution
          </a>
          <button
            type="button"
            onClick={onOpenCV}
            className="font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
          >
            Visual &amp; ATS CV
          </button>
        </div>
      </div>
    </footer>
  );
}
