"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const floatingBlobs: {
  size: number;
  y: [number, number];
  delay: number;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
}[] = [
  { size: 280, y: [-18, 18], delay: 0, top: "-18%", right: "-14%" },
  { size: 220, y: [12, -12], delay: 0.4, bottom: "-10%", left: "8%" },
  { size: 340, y: [-16, 16], delay: 0.8, top: "40%", right: "-22%" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-28 sm:pt-32 md:px-8 lg:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="glow-ring" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 text-center lg:flex-row lg:items-end lg:text-left">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-slate-200 shadow-lg shadow-indigo-500/20 backdrop-blur-xl"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-violet-600 shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
            India&apos;s Smartest Government Job Co-Pilot
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease: "easeOut" }}
            className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-[3.6rem] md:leading-[1.05]"
          >
            <span className="bg-gradient-to-br from-white via-indigo-100 to-sky-200 bg-clip-text text-transparent">
              Rojgar AI
            </span>{" "}
            crafts hyper-personalized career pathways for every government job aspirant.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-balance text-base text-slate-200/80 sm:text-lg"
          >
            Discover vacancies that match your eligibility, decode competition insights, and glide
            through applications with cinematic guidance. Built for India’s youth, attuned to every
            state, quota, and dream.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#discover"
              className="sparkle inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400 px-8 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-600/30 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Launch Smart Discovery
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-indigo-400/40 bg-white/5 px-8 py-3 text-sm font-semibold text-indigo-100 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Talk to Our Team
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3"
          >
            {[
              {
                label: "Adaptive Eligibility Engine",
                value: "45K+",
                description: "Compliance checks simulated every month",
              },
              { label: "Career Journeys Generated", value: "1.2M", description: "Personalized playbooks delivered" },
              { label: "Application Success Lift", value: "3.6×", description: "Average improvement for Rojgar AI users" },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-200/70">{item.label}</p>
                <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-300/70">{item.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: "easeOut" }}
          className="relative mt-10 w-full max-w-lg rounded-[32px] border border-white/10 bg-white/10 p-6 shadow-[0_40px_120px_-40px_rgba(14,116,144,0.45)] backdrop-blur-2xl lg:mt-0"
        >
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-white/10 via-indigo-500/30 to-sky-500/20 blur-3xl" />
          <div className="grid grid-cols-2 gap-4 text-left text-xs text-slate-200/80">
            <div className="col-span-2 rounded-2xl bg-black/30 p-4">
              <p className="text-[0.7rem] uppercase tracking-[0.26em] text-indigo-200/80">
                Live AI Eligibility Pulse
              </p>
              <p className="mt-4 text-sm text-slate-100/90">
                112 new government opportunities unlocked this week for diploma and graduate aspirants.
              </p>
              <div className="mt-5 h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-300 shadow-[0_0_14px_rgba(56,189,248,0.9)]" />
              </div>
            </div>
            <div className="rounded-2xl bg-black/30 p-4">
              <p className="text-[0.7rem] uppercase tracking-[0.26em] text-indigo-200/80">Interview Ready</p>
              <p className="mt-3 text-sm text-white">82%</p>
              <p className="mt-2 text-[0.7rem] text-slate-300/80">
                Of active users completed mock interviews with hiring boards this month.
              </p>
            </div>
            <div className="rounded-2xl bg-black/30 p-4">
              <p className="text-[0.7rem] uppercase tracking-[0.26em] text-indigo-200/80">Application Confidence</p>
              <p className="mt-3 text-sm text-white">95%</p>
              <p className="mt-2 text-[0.7rem] text-slate-300/80">
                Forms submitted through Rojgar AI without rejection alerts.
              </p>
            </div>
          </div>
          <div className="mt-6 rounded-2xl bg-gradient-to-br from-indigo-600/30 via-sky-500/20 to-emerald-400/10 p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-indigo-100/85">Today&apos;s Spotlight</p>
            <p className="mt-3 text-sm font-semibold text-white">RRB Technician 2025 intake opens in 9 days.</p>
            <p className="mt-2 text-xs text-slate-200/80">
              Register now to receive early slot booking, document checklist, and coaching tie-ups powered by Rojgar AI.
            </p>
          </div>
          {floatingBlobs.map((blob, idx) => (
            <motion.div
              key={idx}
              className="pointer-events-none absolute rounded-full bg-gradient-to-br from-indigo-500/35 via-sky-400/25 to-cyan-300/20 blur-3xl"
              style={{
                width: blob.size,
                height: blob.size,
                top: blob.top,
                right: blob.right,
                bottom: blob.bottom,
                left: blob.left,
              }}
              animate={{ y: blob.y }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                repeatType: "mirror",
                delay: blob.delay,
                ease: "easeInOut",
              }}
            >
              <div className="h-full w-full opacity-0" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
