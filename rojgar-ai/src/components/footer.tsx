"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="px-4 pb-16 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[28px] border border-white/10 bg-black/[0.35] px-6 py-8 backdrop-blur-2xl sm:flex-row sm:items-center sm:justify-between">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-sm text-slate-200/70"
        >
          © {new Date().getFullYear()} Rojgar AI. Crafted to empower every Indian aspirant.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-4 text-sm text-indigo-100/80"
        >
          <Link href="#discover" className="hover:text-white">
            Discover
          </Link>
          <Link href="#contact" className="hover:text-white">
            Contact
          </Link>
          <Link href="mailto:theutkrishti@gmail.com" className="hover:text-white">
            Support
          </Link>
        </motion.div>
      </div>
    </footer>
  );
}
