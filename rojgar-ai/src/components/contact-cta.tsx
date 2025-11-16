"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function ContactCTA() {
  return (
    <section id="contact" className="relative px-4 pb-24 md:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-indigo-600/40 via-violet-500/30 to-sky-400/30 p-8 text-center shadow-[0_60px_160px_-70px_rgba(59,130,246,0.9)] backdrop-blur-2xl sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-indigo-100/85">Owner Information</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-[2.5rem]">
            Rojgar AI — founded to unlock opportunity for every aspirant.
          </h2>
          <p className="mt-4 text-base text-indigo-50/80">
            Connect for partnerships, campus programs, or to onboard your coaching institute. Together, we can rewrite
            the future of public service careers.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
          className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2"
        >
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-100/70">Product Name</p>
            <p className="mt-2 text-lg font-semibold text-white">Rojgar AI</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-100/70">CEO &amp; Founder</p>
            <p className="mt-2 text-lg font-semibold text-white">Ravi Kr. Singh</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-100/70">Mobile</p>
            <Link href="tel:+917255947629" className="mt-2 block text-lg font-semibold text-white hover:underline">
              +91-7255947629
            </Link>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-100/70">Email</p>
            <Link
              href="mailto:theutkrishti@gmail.com"
              className="mt-2 block text-lg font-semibold text-white hover:underline"
            >
              theutkrishti@gmail.com
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="#discover"
            className="sparkle inline-flex items-center justify-center rounded-full bg-black/30 px-8 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-black/40"
          >
            Explore Jobs Now
          </Link>
          <Link
            href="mailto:theutkrishti@gmail.com?subject=Partner%20with%20Rojgar%20AI"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Request a Demo
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
