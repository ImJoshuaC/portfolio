"use client";

import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";

export default function Experience() {
  const experience = profile.experience;
  const reduce = useReducedMotion();

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-10">
      <h2 className="text-zinc-900 dark:text-zinc-100">Experience</h2>

      <ol className="flex w-full flex-col gap-4">
        {experience.map((item, i) => (
          <motion.li
            key={`${item.company}-${i}`}
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.4, ease: "easeOut", delay: i * 0.06 }
            }
          >
            <div className="group grid gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md sm:grid-cols-[8.5rem_1fr] sm:gap-6 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
              <div className="flex items-baseline gap-2 sm:flex-col sm:items-start sm:gap-1 sm:border-r sm:border-zinc-100 sm:pr-6 dark:sm:border-zinc-800">
                <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {item.startDate}
                </span>
                <span className="text-xs font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                  {item.endDate}
                </span>
              </div>

              <div>
                {item.kind === "education" && (
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                      className="h-3.5 w-3.5"
                    >
                      <path d="M12 3 1 8.5l11 5.5 9-4.5V16h2V8.5L12 3Z" />
                      <path d="M5 12.4v3.1c0 1.66 3.13 3 7 3s7-1.34 7-3v-3.1l-7 3.5-7-3.5Z" />
                    </svg>
                    Education
                  </span>
                )}
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  {item.company}
                </p>
                <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
