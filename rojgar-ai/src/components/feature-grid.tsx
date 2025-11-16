"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "AI Eligibility Twin",
    description:
      "Upload scores, category info, and certifications to generate a living profile twin that scores you against every upcoming notification.",
    metrics: "96% accuracy in cut-off predictions",
  },
  {
    title: "Dynamic Vacancy Radar",
    description:
      "Auto-sync official notifications across UPSC, SSC, RRB, State PSCs, and PSUs with vernacular summaries and instant trend flags.",
    metrics: "115+ boards tracked in real time",
  },
  {
    title: "Journey Designer",
    description:
      "Craft prep schedules with smart rest periods, adaptive mock tests, and mentor nudges powered by behavioural analytics.",
    metrics: "4.8/5 learner satisfaction",
  },
  {
    title: "Application Guardian",
    description:
      "Form-fill companions, document validators, and payment reminders ensure your submissions are flawless every time.",
    metrics: "0 rejected forms in the last 90 days",
  },
];

export function FeatureGrid() {
  return (
    <section className="relative px-4 py-16 sm:py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl font-semibold text-white sm:text-4xl"
          >
            Built to elevate every stage of your government job journey.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
            className="mt-4 text-base text-slate-200/80 sm:text-lg"
          >
            From discovering opportunities to celebrating your appointment letter, Rojgar AI designs
            a cinematic experience tailored to your ambitions.
          </motion.p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.32 }}
              transition={{ delay: idx * 0.08, duration: 0.6, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_-40px_rgba(15,118,210,0.75)] backdrop-blur-xl"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/20 via-transparent to-sky-400/15 opacity-0 transition duration-500 group-hover:opacity-100" />
              <span className="text-xs uppercase tracking-[0.32em] text-indigo-200/70">Feature</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200/80">{feature.description}</p>
              <p className="mt-6 text-sm font-semibold text-indigo-200">{feature.metrics}</p>
              <motion.div
                className="mt-6 h-1 w-full rounded-full bg-white/10"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
              >
                <div className="h-full w-full origin-left rounded-full bg-gradient-to-r from-indigo-400 via-violet-500 to-slate-200" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
