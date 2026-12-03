import { motion } from "framer-motion";
import { ASSETS, PROFILE, TESTIMONIALS } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 lg:py-24 border-b border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#0D1015]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative Column (7 cols) */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono-nums text-xs font-semibold tracking-wider text-[#1D4ED8] dark:text-blue-400">
              01. Profile &amp; Philosophy
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] dark:text-white leading-tight">
              A product-minded builder bridging user empathy, frontend craft, and applied AI.
            </h2>

            <div className="space-y-4 text-base text-[#525866] dark:text-zinc-300 leading-relaxed max-w-[68ch]">
              <p>
                My path in technology did not begin inside an abstract textbook—it started by solving
                real everyday problems. While earning my Bachelor of Technology in Computer Science at
                the Federal University of Technology, Akure (graduating with a{" "}
                <strong className="font-semibold text-[#111315] dark:text-white">
                  4.32 / 5.00 CGPA, Second Class Upper
                </strong>
                ), I founded <strong className="font-semibold text-[#111315] dark:text-white">Datamesolution Technologies</strong>,
                turning campus connectivity friction into a multi-service digital platform serving
                thousands of Nigerian users.
              </p>
              <p>
                Across teaching over 700 participants during my NYSC service at Brainbench, mentoring
                100+ aspiring developers and 3MTT fellows at Kinplus Technologies, and now pursuing an{" "}
                <strong className="font-semibold text-[#111315] dark:text-white">
                  M.Tech in Information Technology
                </strong>{" "}
                focused on agentic AI systems, I approach engineering as service: understand people
                deeply, design clear interfaces, and build software that genuinely helps.
              </p>
            </div>

            {/* Guiding Scripture / Work Ethic Pull Quote (no thick left bar) */}
            <blockquote className="py-5 my-6 border-y border-stone-200 dark:border-zinc-800">
              <p className="font-display text-lg md:text-xl italic text-[#111315] dark:text-zinc-100 leading-relaxed">
                &ldquo;{PROFILE.faithQuotes.work.text}&rdquo;
              </p>
              <footer className="mt-2 text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
                {PROFILE.faithQuotes.work.reference} · Guiding Principle in Work &amp; Stewardship
              </footer>
            </blockquote>

            {/* Verified Colleague & Learner Feedback */}
            <div className="pt-2">
              <h3 className="font-display text-lg font-semibold text-[#111315] dark:text-white mb-4">
                Perspectives from Collaborators &amp; Learners
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {TESTIMONIALS.map((t) => (
                  <div
                    key={t.name}
                    className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#11141A] flex flex-col justify-between gap-4"
                  >
                    <p className="text-xs leading-relaxed text-[#525866] dark:text-zinc-300">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 pt-2 border-t border-stone-200/70 dark:border-zinc-800">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-stone-200 dark:border-zinc-700 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#111315] dark:text-white truncate">
                          {t.name}
                        </div>
                        <div className="text-[11px] text-[#525866] dark:text-zinc-400 truncate">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Media Column (5 cols) */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-2xl overflow-hidden border border-stone-200 dark:border-zinc-800 bg-stone-100 dark:bg-zinc-900 aspect-[4/4.3]">
              <img
                src={ASSETS.portraitDatame}
                alt="Okereke David Chidozie wearing Datamesolution shirt"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="text-xs text-[#525866] dark:text-zinc-400 italic">
              Fig. 04 — Leading Datamesolution Technologies while advancing frontend engineering and
              applied AI research.
            </p>

            {/* Honest Technical Positioning Box */}
            <div className="p-5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#11141A] space-y-2">
              <div className="text-xs font-mono-nums font-semibold text-[#1D4ED8] dark:text-blue-400">
                Candid Proficiency Note
              </div>
              <p className="text-xs leading-relaxed text-[#525866] dark:text-zinc-300">
                I believe credibility beats exaggeration. My immediate engineering strength is
                translating user-centered product designs into clean HTML, CSS, JavaScript, and React
                interfaces—backed by 4+ years of real product leadership and teaching. Alongside this,
                I am actively deepening Python, FastAPI, and agentic AI engineering through Jambyte,
                SkillPath AI, and my M.Tech thesis.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
