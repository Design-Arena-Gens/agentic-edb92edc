"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import {
  JobPosting,
  jobPostings,
  qualificationOrder,
  experienceOrder,
  JobCategory,
  QualificationLevel,
} from "../lib/jobs";
import clsx from "clsx";

type Filters = {
  keyword: string;
  category: JobCategory | "All";
  location: string;
  qualification: QualificationLevel | "Any";
  experience: (typeof experienceOrder)[number] | "Any";
};

const defaultFilters: Filters = {
  keyword: "",
  category: "All",
  location: "",
  qualification: "Any",
  experience: "Any",
};

function computeMatchScore(job: JobPosting, filters: Filters) {
  let score = 65;

  if (filters.category !== "All") {
    score += job.category === filters.category ? 12 : -8;
  }

  if (filters.keyword) {
    const match = `${job.title} ${job.organization} ${job.tags.join(" ")}`.toLowerCase();
    score += match.includes(filters.keyword.toLowerCase()) ? 10 : -4;
  }

  if (filters.location) {
    score += job.location.toLowerCase().includes(filters.location.toLowerCase()) ? 6 : -6;
  }

  if (filters.qualification !== "Any") {
    const targetIndex = qualificationOrder.indexOf(filters.qualification);
    const jobIndex = qualificationOrder.indexOf(job.qualification);
    if (targetIndex <= jobIndex) {
      score += 8 + (jobIndex === targetIndex ? 4 : 0);
    } else {
      score -= 12;
    }
  }

  if (filters.experience !== "Any") {
    const targetIndex = experienceOrder.indexOf(filters.experience as (typeof experienceOrder)[number]);
    const jobIndex = experienceOrder.indexOf(job.experience);
    if (targetIndex <= jobIndex) {
      score += 4;
    } else {
      score -= 6;
    }
  }

  if (job.deadline) {
    score += 4;
  }

  return Math.max(35, Math.min(99, score));
}

export function JobExplorer() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [selectedJob, setSelectedJob] = useState<JobPosting>(jobPostings[0]);

  const filteredJobs = useMemo(() => {
    return jobPostings
      .map((job) => {
        const matchScore = computeMatchScore(job, filters);
        return { job, matchScore };
      })
      .filter(({ job }) => {
        if (filters.keyword) {
          const searchSpace = `${job.title} ${job.organization} ${job.tags.join(" ")}`.toLowerCase();
          if (!searchSpace.includes(filters.keyword.toLowerCase())) {
            return false;
          }
        }
        if (filters.category !== "All" && job.category !== filters.category) {
          return false;
        }
        if (filters.location) {
          if (!job.location.toLowerCase().includes(filters.location.toLowerCase())) {
            return false;
          }
        }
        if (filters.qualification !== "Any") {
          const userIndex = qualificationOrder.indexOf(filters.qualification);
          const jobIndex = qualificationOrder.indexOf(job.qualification);
          if (userIndex > jobIndex) {
            return false;
          }
        }
        if (filters.experience !== "Any") {
          const userIndex = experienceOrder.indexOf(filters.experience as (typeof experienceOrder)[number]);
          const jobIndex = experienceOrder.indexOf(job.experience);
          if (userIndex > jobIndex) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [filters]);

  const categories: (JobCategory | "All")[] = [
    "All",
    "Administration",
    "Railways",
    "Banking",
    "Defense",
    "Healthcare",
    "Education",
  ];

  return (
    <section id="discover" className="relative px-4 pb-20 pt-4 sm:pb-28 md:px-8">
      <div className="absolute inset-x-0 top-0 z-0 h-full">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-transparent" />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-white/[0.07] p-6 shadow-[0_50px_140px_-60px_rgba(56,189,248,0.75)] backdrop-blur-3xl sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end">
          <div className="flex-1">
            <h2 className="text-3xl font-semibold text-white sm:text-[2.4rem]">Smart Discovery Console</h2>
            <p className="mt-3 max-w-xl text-sm text-slate-200/80 sm:text-base">
              Stack your eligibility, compare vacancies, and receive an AI-ranked list of opportunities with one
              holistic dashboard.
            </p>
          </div>
          <button
            onClick={() => {
              setFilters(defaultFilters);
              setSelectedJob(jobPostings[0]);
            }}
            className="self-start rounded-full border border-white/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-100/80 transition hover:bg-white/10"
          >
            Reset
          </button>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
          <div className="rounded-[26px] border border-white/10 bg-black/30 p-5 shadow-inner shadow-indigo-900/40">
            <div className="grid grid-cols-2 gap-3 text-left text-xs text-slate-100/80">
              <label className="col-span-2 text-[0.7rem] uppercase tracking-[0.26em] text-slate-200/60">
                Keyword
                <input
                  value={filters.keyword}
                  onChange={(event) => setFilters((prev) => ({ ...prev, keyword: event.target.value }))}
                  placeholder="IAS, engineering, nursing..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white outline-none transition focus:border-sky-400/60 focus:bg-black/40"
                />
              </label>
              <label className="col-span-2 text-[0.7rem] uppercase tracking-[0.26em] text-slate-200/60">
                Location
                <input
                  value={filters.location}
                  onChange={(event) => setFilters((prev) => ({ ...prev, location: event.target.value }))}
                  placeholder="Delhi, Maharashtra..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white outline-none transition focus:border-indigo-400/60 focus:bg-black/40"
                />
              </label>
              <div className="col-span-2 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setFilters((prev) => ({ ...prev, category }))}
                    className={clsx(
                      "rounded-full px-4 py-2 text-xs font-medium transition",
                      filters.category === category
                        ? "bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/40"
                        : "bg-white/[0.08] text-indigo-100/80 hover:bg-white/[0.14]",
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="col-span-1 text-[0.7rem] uppercase tracking-[0.26em] text-slate-200/60">
                Qualification
                <select
                  value={filters.qualification}
                  onChange={(event) =>
                    setFilters((prev) => ({ ...prev, qualification: event.target.value as Filters["qualification"] }))
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white outline-none transition focus:border-sky-400/60 focus:bg-black/40"
                >
                  <option value="Any">Any</option>
                  {qualificationOrder.map((qualification) => (
                    <option key={qualification} value={qualification}>
                      {qualification}
                    </option>
                  ))}
                </select>
              </label>
              <label className="col-span-1 text-[0.7rem] uppercase tracking-[0.26em] text-slate-200/60">
                Experience
                <select
                  value={filters.experience}
                  onChange={(event) =>
                    setFilters((prev) => ({ ...prev, experience: event.target.value as Filters["experience"] }))
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white outline-none transition focus:border-indigo-400/60 focus:bg-black/40"
                >
                  <option value="Any">Any</option>
                  {experienceOrder.map((experience) => (
                    <option key={experience} value={experience}>
                      {experience}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-xs text-slate-200/70">
              <p className="text-[0.66rem] uppercase tracking-[0.28em] text-indigo-200/80">AI Synopsis</p>
              <p className="mt-3 text-sm">
                {filteredJobs.length} curated roles fit your filters. Tap a listing to unlock its guided journey,
                critical deadlines, and prep sprints.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
            <div className="flex max-h-[540px] flex-col gap-4 overflow-hidden rounded-[26px] border border-white/10 bg-black/30 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-100/70">Matches</p>
                <div className="flex items-center gap-2 text-xs text-slate-200/60">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                  Confidence score
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map(({ job, matchScore }) => {
                    const isActive = selectedJob.id === job.id;
                    return (
                      <button
                        key={job.id}
                        onClick={() => setSelectedJob(job)}
                        className={clsx(
                          "w-full rounded-2xl border border-white/10 bg-white/[0.08] p-4 text-left transition hover:bg-white/[0.14]",
                          isActive &&
                            "border-indigo-400/60 bg-gradient-to-r from-indigo-500/20 via-transparent to-sky-400/10",
                        )}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold text-white">{job.title}</p>
                            <p className="text-xs text-slate-200/70">{job.organization}</p>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className="text-sm font-semibold text-emerald-300">{matchScore}%</span>
                            <span className="text-[0.65rem] uppercase tracking-[0.28em] text-slate-200/50">Fit</span>
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-white/10 px-3 py-1 text-[0.7rem] text-indigo-100/80">
                            {job.location}
                          </span>
                          <span className="rounded-full border border-white/10 px-3 py-1 text-[0.7rem] text-indigo-100/80">
                            {job.qualification}
                          </span>
                          <span className="rounded-full border border-white/10 px-3 py-1 text-[0.7rem] text-indigo-100/80">
                            Apply by {job.deadline}
                          </span>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-6 text-center text-sm text-slate-200/70">
                    <p>No roles match your filters yet.</p>
                    <p className="mt-2 text-xs">
                      Widen qualification or location preferences to unlock more personalized matches.
                    </p>
                  </div>
                )}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedJob.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative rounded-[26px] border border-white/10 bg-black/25 p-6"
              >
                <div className="absolute right-6 top-6 rounded-full border border-emerald-400/50 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200">
                  Guided Journey
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-white sm:text-[1.8rem]">{selectedJob.title}</h3>
                  <p className="mt-2 text-sm text-indigo-100/80">{selectedJob.organization}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200/80">{selectedJob.description}</p>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.7rem] uppercase tracking-[0.28em] text-indigo-200/80">Location</p>
                    <p className="mt-2 text-sm text-white">{selectedJob.location}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.7rem] uppercase tracking-[0.28em] text-indigo-200/80">Salary Band</p>
                    <p className="mt-2 text-sm text-white">{selectedJob.salary}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.7rem] uppercase tracking-[0.28em] text-indigo-200/80">Qualification</p>
                    <p className="mt-2 text-sm text-white">{selectedJob.qualification}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.7rem] uppercase tracking-[0.28em] text-indigo-200/80">Deadline</p>
                    <p className="mt-2 text-sm text-white">{selectedJob.deadline}</p>
                    {selectedJob.examDate && (
                      <p className="text-xs text-slate-200/70">Exam on {selectedJob.examDate}</p>
                    )}
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-200/70">Step-by-step walkthrough</p>
                  <div className="relative flex flex-col gap-4">
                    <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-indigo-400/60 via-sky-400/40 to-transparent" />
                    {selectedJob.steps.map((step, index) => (
                      <motion.div
                        key={step.title}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.06 }}
                        className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-4 ps-12"
                      >
                        <div className="absolute left-4 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-200/40 bg-indigo-500/20 text-xs font-semibold text-white">
                          {index + 1}
                        </div>
                        <h4 className="text-sm font-semibold text-white">{step.title}</h4>
                        <p className="mt-2 text-sm text-slate-200/75">{step.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
