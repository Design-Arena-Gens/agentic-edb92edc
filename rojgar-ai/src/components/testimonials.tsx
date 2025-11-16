"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Rojgar AI gave me clarity, structure, and momentum. The AI mock interviews mirrored my SSC panel experience almost exactly.",
    name: "Priyanka Sharma",
    title: "Selected - SSC CGL 2024",
    location: "Jaipur, Rajasthan",
  },
  {
    quote:
      "As a first-generation graduate, I felt lost. The vernacular explainers and mentor connects helped me secure a PSU banking role.",
    name: "Amit Verma",
    title: "Probationary Officer - Canara Bank",
    location: "Patna, Bihar",
  },
  {
    quote:
      "Handling documents for armed forces exams was tough. The compliance locker alerted me before deadlines and kept everything audit-ready.",
    name: "Dr. Neha Shinde",
    title: "Medical Officer - AFMS",
    location: "Pune, Maharashtra",
  },
];

export function Testimonials() {
  return (
    <section className="relative px-4 pb-20 md:px-8">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-white/[0.06] p-10 shadow-[0_50px_140px_-60px_rgba(76,29,149,0.6)] backdrop-blur-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center text-3xl font-semibold text-white sm:text-[2.3rem]"
        >
          Stories from aspirants who trusted the journey.
        </motion.h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-black/40 p-6"
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/20 via-transparent to-sky-400/20 opacity-0 transition duration-500 group-hover:opacity-100" />
              <p className="text-sm leading-relaxed text-slate-200/85">“{testimonial.quote}”</p>
              <div className="mt-6 space-y-1">
                <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                <p className="text-xs uppercase tracking-[0.26em] text-indigo-200/80">{testimonial.title}</p>
                <p className="text-xs text-slate-200/60">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
