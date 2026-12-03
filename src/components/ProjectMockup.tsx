import { useState } from "react";
import type { VisualMockupType } from "../types/portfolio";

interface ProjectMockupProps {
  type: VisualMockupType;
  compact?: boolean;
}

export default function ProjectMockup({ type, compact = false }: ProjectMockupProps) {
  const [jambyteSubject, setJambyteSubject] = useState<"Physics" | "Math" | "Chem">("Physics");

  const label =
    type === "datamesolution"
      ? "Platform Architecture Visualization"
      : "Conceptual UI Visualization";

  return (
    <div className="relative rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#F3F1EC] dark:bg-[#0D1016] p-4 overflow-hidden select-none">
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-200/80 dark:border-zinc-800/80 text-[11px] font-mono-nums text-[#525866] dark:text-zinc-400">
        <span>{label}</span>
        <span>
          {type === "datamesolution"
            ? "Web · Mobile · Admin"
            : type === "jambyte"
              ? "CBT + Grounded AI"
              : type === "finance"
                ? "Ledger + AI Coach"
                : type === "skillpath"
                  ? "Next.js · FastAPI"
                  : type === "actionai"
                    ? "Thread → Actions"
                    : "SMB Ops Workspace"}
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
              00:14:32 CBT
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[11px] font-semibold text-[#111315] dark:text-white mb-1">
                {jambyteSubject === "Physics"
                  ? "Syllabus Topic: Projectile Motion"
                  : jambyteSubject === "Math"
                    ? "Syllabus Topic: Quadratic Roots"
                    : "Syllabus Topic: Chemical Equilibrium"}
              </div>
              <p className="text-[11px] text-[#525866] dark:text-zinc-400 leading-relaxed">
                {jambyteSubject === "Physics"
                  ? "Authored lesson note + 10 timed UTME items. Calculator docked."
                  : jambyteSubject === "Math"
                    ? "Authored derivation steps + weak-topic tag: Discriminant."
                    : "Le Chatelier concept card + past year drill ready."}
              </p>
            </div>
            {!compact && (
              <div className="p-3 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
                <div className="text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-400 mb-1">
                  AI Tutor Diagnosis
                </div>
                <p className="text-[11px] text-[#525866] dark:text-zinc-400 leading-relaxed">
                  Explains missed step #3 using authored syllabus context (Gemini / Groq route).
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {type === "datamesolution" && (
        <div className="space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[10px] text-[#525866] dark:text-zinc-400">Wallet &amp; Virtual Acct</div>
              <div className="font-mono-nums font-bold text-[#111315] dark:text-white mt-0.5">
                Instant Credit
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[10px] text-[#525866] dark:text-zinc-400">Telecom &amp; Bills</div>
              <div className="font-mono-nums font-bold text-[#111315] dark:text-white mt-0.5">
                Data · Power · TV
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[10px] text-[#525866] dark:text-zinc-400">Reseller Network</div>
              <div className="font-mono-nums font-bold text-[#1D4ED8] dark:text-blue-400 mt-0.5">
                15,000+ Users
              </div>
            </div>
          </div>
          {!compact && (
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800 flex items-center justify-between text-[11px]">
              <span className="text-[#525866] dark:text-zinc-400">
                Gateway Webhook → Wallet Ledger → Carrier API → Receipt Log
              </span>
              <span className="font-mono-nums font-semibold text-emerald-700 dark:text-emerald-400">
                Live
              </span>
            </div>
          )}
        </div>
      )}

      {type === "finance" && (
        <div className="space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[10px] text-[#525866] dark:text-zinc-400">Cash Ledger</div>
              <div className="font-mono-nums font-semibold text-[#111315] dark:text-white mt-0.5">
                Inflow / Expense
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[10px] text-[#525866] dark:text-zinc-400">Credit &amp; Loans</div>
              <div className="font-mono-nums font-semibold text-[#111315] dark:text-white mt-0.5">
                Owed / Borrowed
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
              <div className="text-[10px] text-[#525866] dark:text-zinc-400">Reminders</div>
              <div className="font-mono-nums font-semibold text-[#1D4ED8] dark:text-blue-400 mt-0.5">
                WhatsApp Flow
              </div>
            </div>
          </div>
          {!compact && (
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800 text-[11px] text-[#525866] dark:text-zinc-400">
              Deterministic SQL totals paired with Gemini coaching commentary (PostgreSQL + Paystack exploration).
            </div>
          )}
        </div>
      )}

      {type === "skillpath" && (
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800 font-mono-nums text-[11px]">
            <span className="text-[#111315] dark:text-white">Next.js Client</span>
            <span className="text-[#525866] dark:text-zinc-500">→</span>
            <span className="text-[#1D4ED8] dark:text-blue-400">FastAPI + Neon PG</span>
            <span className="text-[#525866] dark:text-zinc-500">→</span>
            <span className="text-[#111315] dark:text-white">Groq / Gemini</span>
          </div>
          {!compact && (
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
                <span className="font-semibold text-[#111315] dark:text-white">Milestone 01:</span>{" "}
                <span className="text-[#525866] dark:text-zinc-400">Semantic HTML &amp; Layout</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
                <span className="font-semibold text-[#111315] dark:text-white">Milestone 02:</span>{" "}
                <span className="text-[#525866] dark:text-zinc-400">DOM State &amp; Fetch</span>
              </div>
            </div>
          )}
        </div>
      )}

      {type === "actionai" && (
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="font-semibold text-[#525866] dark:text-zinc-400 mb-1">Input Thread</div>
            <p className="text-[#111315] dark:text-zinc-300 leading-snug">
              &ldquo;Let&apos;s ship the landing copy Friday—David, can you check DNS?&rdquo;
            </p>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="font-semibold text-[#1D4ED8] dark:text-blue-400 mb-1">Extracted Output</div>
            <p className="text-[#111315] dark:text-zinc-300 leading-snug">
              Task: Verify DNS · Due: Friday · Open Question: Copy sign-off?
            </p>
          </div>
        </div>
      )}

      {type === "bizmio" && (
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="font-semibold text-[#111315] dark:text-white">Daily Stock</div>
            <div className="text-[#525866] dark:text-zinc-400 mt-0.5">Low-item alerts</div>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="font-semibold text-[#111315] dark:text-white">Staff Shift</div>
            <div className="text-[#525866] dark:text-zinc-400 mt-0.5">Closing checklist</div>
          </div>
          <div className="p-2.5 rounded-lg bg-white dark:bg-[#151922] border border-stone-200/80 dark:border-zinc-800">
            <div className="font-semibold text-[#111315] dark:text-white">Records</div>
            <div className="text-[#525866] dark:text-zinc-400 mt-0.5">Supplier notes</div>
          </div>
        </div>
      )}
    </div>
  );
}
