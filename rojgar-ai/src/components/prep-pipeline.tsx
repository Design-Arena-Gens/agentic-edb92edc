"use client";

import { motion } from "framer-motion";

const pipeline = [
  {
    phase: "Discover",
    summary: "AI scouts opportunities",
    detail:
      "Spot vacancies by exam board, state, or domain. Eligibility mismatches surface instantly with score explanations.",
  },
  {
    phase: "Prepare",
    summary: "Design your prep universe",
    detail:
      "Blend mock tests, mentorship, and daily habit loops with auto-adjustments for your productivity rhythm.",
  },
  {
    phase: "Apply",
    summary: "Flawless submissions",
    detail:
      "Guided form fill, payment timelines, and document audits keep your applications compliant and punctual.",
  },
  {
    phase: "Interview",
    summary: "Mentor-backed confidence",
    detail:
      "Simulated panel practice, bilingual feedback, and personality dashboards get you ready for the final stage.",
  },
];

export function PrepPipeline() {
  return (
    <section className="px-4 pb-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center text-3xl font-semibold text-white sm:text-[2.3rem]"
        >
          Glide through every phase with cinematic clarity.
        </motion.h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-[0_30px_90px_-50px_rgba(14,116,144,0.6)] backdrop-blur-2xl">
            <p className="text-sm font-semibold text-white">Journey Control Tower</p>
            <p className="mt-3 text-sm text-slate-200/80">
              Orchestrate learning, wellness, finances, and mentor syncs inside a single dashboard that adapts to your
              momentum.
            </p>
            <div className="mt-6 space-y-3 text-xs text-slate-200/70">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-indigo-200/80">Daily Huddle</p>
                <p className="mt-2 text-sm text-white">AI recaps tasks, deadlines, and mindset cues every morning.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-indigo-200/80">Mentor Sync</p>
                <p className="mt-2 text-sm text-white">Pair with ex-officers and toppers for goal reviews.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-indigo-200/80">Wellness Pulse</p>
                <p className="mt-2 text-sm text-white">Mindfulness micro-sessions aligned with exam stress cycles.</p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
            <div className="absolute inset-y-6 left-10 w-px bg-gradient-to-b from-indigo-400/70 via-sky-400/50 to-transparent" />
            <div className="space-y-8">
              {pipeline.map((stage, idx) => (
                <motion.div
                  key={stage.phase}
                  initial={{ opacity: 0, x: 26 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: idx * 0.08, duration: 0.55, ease: "easeOut" }}
                  className="relative ps-16"
                >
                  <div className="absolute left-4 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-indigo-400/60 bg-indigo-500/25 text-sm font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                    {idx + 1}
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                    <p className="text-xs uppercase tracking-[0.26em] text-indigo-200/80">{stage.phase}</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">{stage.summary}</h3>
                    <p className="mt-3 text-sm text-slate-200/80">{stage.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
