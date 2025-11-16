"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "72%", label: "faster vacancy discovery", detail: "thanks to instant eligibility notifications" },
  { value: "4.2L", label: "documents auto-validated", detail: "to prevent application rejection" },
  { value: "19", label: "languages supported", detail: "including Hindi, Bengali, Tamil & Marathi" },
  { value: "28", label: "state PSC tie-ups", detail: "for integrated interview and prep journeys" },
];

export function ImpactMetrics() {
  return (
    <section className="px-4 pb-16 md:px-8 md:pb-24">
      <div className="mx-auto max-w-5xl rounded-[30px] border border-white/10 bg-white/[0.06] p-8 text-center shadow-[0_40px_120px_-40px_rgba(37,99,235,0.6)] backdrop-blur-3xl sm:p-12">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl font-semibold text-white sm:text-[2.4rem]"
        >
          Impact that scales with every aspirant community.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="mx-auto mt-4 max-w-2xl text-base text-slate-200/80"
        >
          Rojgar AI combines job intelligence, vernacular accessibility, and mentor ecosystems to deliver
          measurable outcomes for India’s youth.
        </motion.p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.08, duration: 0.5, ease: "easeOut" }}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-white/5 p-5"
            >
              <p className="text-3xl font-semibold text-white">{metric.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.26em] text-indigo-200/80">{metric.label}</p>
              <p className="mt-3 text-xs text-slate-200/70">{metric.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
