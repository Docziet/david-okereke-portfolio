import { useState } from "react";
import type { VisualMockupType } from "../types/portfolio";

interface ProjectMockupProps {
  type: VisualMockupType;
  compact?: boolean;
}

export default function ProjectMockup({ type, compact = false }: ProjectMockupProps) {
  const [jambyteSubject, setJambyteSubject] = useState<"Physics" | "Math" | "Chem">("Physics");

  const label =
    type === "datamesolution-evolution"
      ? "Conceptual Infrastructure & Fallback Flow"
      : "Conceptual UI Visualization (Upload screenshots in Admin Studio)";

  return (
    <div className="relative rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#F3F1EC] dark:bg-[#0D1016] p-4 overflow-hidden select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-200/80 dark:border-zinc-800/80 text-[11px] font-mono-nums text-[#525866] dark:text-zinc-400">
        <span>{label}</span>
        <span>
          {type === "datamesolution-evolution"
            ? ".com → .ng Evolution"
            : type === "bizmio"
              ? "Warm Editorial Ledger"
              : type === "dwellingly"
                ? "Rental Infrastructure (Active Dev)"
                : type.startsWith("ux-")
                  ? "UX/UI Prototype Study"
                  : "Product Preview"}
        </span>
      </div>

      {type === "jambyte" && (
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-1 rounded-md bg-white dark:bg-[#151922] border border-stone-200 dark:border-zinc-800">
              {(["Physics", "Math", "Chem"] as const).map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setJambyteSubject(subj);
                  }}
                  className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                    jambyteSubject === subj
                      ? "bg-[#1D4ED8] text-white"
                      : "text-[#525866] dark:text-zinc-400"
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
            <span className="font-mono-nums text-[11px] font-semibold text-[#111315] dark:text-zinc-200">
              jambyte.vercel.app
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[11px] font-semibold text-[#111315] dark:text-white mb-1">
                {jambyteSubject === "Physics"
                  ? "UTME CBT: Projectile Motion"
                  : jambyteSubject === "Math"
                    ? "UTME CBT: Quadratic Roots"
                    : "UTME CBT: Chemical Equilibrium"}
              </div>
              <p className="text-[11px] text-[#525866] dark:text-zinc-400 leading-relaxed">
                Structured syllabus-aligned revision paired with timed daily CBT practice.
              </p>
            </div>
            {!compact && (
              <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
                <div className="text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-400 mb-1">
                  AI Study Support Direction
                </div>
                <p className="text-[11px] text-[#525866] dark:text-zinc-400 leading-relaxed">
                  Weak-topic identification and concept explanations anchored to syllabus context.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {type === "datamesolution-evolution" && (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800 space-y-1">
              <div className="font-mono-nums text-[10px] font-semibold text-[#525866] dark:text-zinc-400">
                Original Platform · datamesolution.com
              </div>
              <div className="font-semibold text-[#111315] dark:text-white">
                Core VTU &amp; Subscription Storefront
              </div>
              <p className="text-[11px] text-[#525866] dark:text-zinc-400">
                Data, airtime, cable TV, electricity, bulk SMS, wallet funding &amp; resellers.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-[#1D4ED8]/40 dark:border-blue-500/40 space-y-1">
              <div className="font-mono-nums text-[10px] font-semibold text-[#1D4ED8] dark:text-blue-400">
                Platform Evolution · datamesolution.ng
              </div>
              <div className="font-semibold text-[#111315] dark:text-white">
                Reliability &amp; Structured Service Focus
              </div>
              <p className="text-[11px] text-[#525866] dark:text-zinc-400">
                Categorized plans, improved token/PIN generation, WhatsApp bot &amp; fallback workflows.
              </p>
            </div>
          </div>

          {!compact && (
            <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800 font-mono-nums text-[11px] text-[#525866] dark:text-zinc-300 flex flex-wrap items-center justify-between gap-2">
              <span>User Request</span>
              <span>→</span>
              <span>Wallet Ledger Lock</span>
              <span>→</span>
              <span>Primary Provider</span>
              <span>→</span>
              <span className="text-[#1D4ED8] dark:text-blue-400">Fallback / Refund Guard</span>
              <span>→</span>
              <span className="text-emerald-700 dark:text-emerald-400">Receipt / WhatsApp Notify</span>
            </div>
          )}
        </div>
      )}

      {type === "finance" && (
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="text-[10px] text-[#525866] dark:text-zinc-400">Income &amp; Expense</div>
            <div className="font-mono-nums font-semibold text-[#111315] dark:text-white mt-0.5">
              Categorized
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="text-[10px] text-[#525866] dark:text-zinc-400">Loans &amp; Credit</div>
            <div className="font-mono-nums font-semibold text-[#111315] dark:text-white mt-0.5">
              Owed / Borrowed
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="text-[10px] text-[#525866] dark:text-zinc-400">WhatsApp &amp; AI</div>
            <div className="font-mono-nums font-semibold text-[#1D4ED8] dark:text-blue-400 mt-0.5">
              Editable Nudges
            </div>
          </div>
        </div>
      )}

      {type === "bizmio" && (
        <div className="p-3 rounded-lg bg-[#FAF6EE] dark:bg-[#131915] border border-emerald-900/20 dark:border-emerald-700/30 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#14532D] dark:text-emerald-400">
              BizMIO · Warm Editorial Ledger
            </span>
            <span className="font-mono-nums text-[10px] text-[#525866] dark:text-zinc-400">
              bizmio.ai.studio
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="p-2 rounded bg-white dark:bg-[#1A221D] border border-stone-200 dark:border-zinc-800">
              Daily Operations
            </div>
            <div className="p-2 rounded bg-white dark:bg-[#1A221D] border border-stone-200 dark:border-zinc-800">
              Business Records
            </div>
            <div className="p-2 rounded bg-white dark:bg-[#1A221D] border border-stone-200 dark:border-zinc-800">
              Calm Dashboard
            </div>
          </div>
        </div>
      )}

      {type === "dwellingly" && (
        <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200 dark:border-zinc-800 text-xs space-y-1">
          <div className="font-semibold text-[#111315] dark:text-white">
            Live Rental Infrastructure (Active Development): dwellingly.ai.studio
          </div>
          <p className="text-[11px] text-[#525866] dark:text-zinc-400">
            Marketplace discovery, multi-unit tenancy history, Paystack &amp; NIP transfer verification,
            delegated management, and verified residential communities.
          </p>
        </div>
      )}

      {type === "mentorgrid" && (
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200 dark:border-zinc-800">
            <div className="font-semibold text-[#111315] dark:text-white">Track 01</div>
            <div className="text-[#525866] dark:text-zinc-400">HTML &amp; Semantics</div>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200 dark:border-zinc-800">
            <div className="font-semibold text-[#111315] dark:text-white">Track 02</div>
            <div className="text-[#525866] dark:text-zinc-400">CSS Grid &amp; Flex</div>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200 dark:border-zinc-800">
            <div className="font-semibold text-[#1D4ED8] dark:text-blue-400">In Development</div>
            <div className="text-[#525866] dark:text-zinc-400">JS Labs</div>
          </div>
        </div>
      )}

      {type === "skillpath" && (
        <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800 font-mono-nums text-[11px]">
          <span className="text-[#111315] dark:text-white">Next.js Client</span>
          <span>→</span>
          <span className="text-[#1D4ED8] dark:text-blue-400">FastAPI + Neon PG</span>
          <span>→</span>
          <span className="text-[#111315] dark:text-white">Groq / Gemini</span>
        </div>
      )}

      {type === "actionai" && (
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            Raw Chat Thread →
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800 text-[#1D4ED8] dark:text-blue-400">
            Tasks · Deadlines · Open Questions
          </div>
        </div>
      )}

      {type.startsWith("ux-") && (
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 text-[11px]">
          <div className="sm:col-span-8 p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200 dark:border-zinc-800">
            <div className="font-semibold text-[#111315] dark:text-white mb-1">
              Desktop Presentation Frame
            </div>
            <p className="text-[#525866] dark:text-zinc-400">
              {type === "ux-dreamfund"
                ? "Goal-based FinTech savings onboarding & milestone dashboard study."
                : type === "ux-brainbench"
                  ? "Training tracks & CBT readiness web architecture prototype."
                  : type === "ux-airbnb"
                    ? "Destination search prominence & editorial listing hierarchy exercise."
                    : "Unofficial FinTech hero & conversion hierarchy exploration."}
            </p>
          </div>
          <div className="sm:col-span-4 p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200 dark:border-zinc-800">
            <div className="font-semibold text-[#1D4ED8] dark:text-blue-400 mb-1">
              Mobile Frame
            </div>
            <p className="text-[#525866] dark:text-zinc-400">
              Touch-friendly responsive adaptation.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
