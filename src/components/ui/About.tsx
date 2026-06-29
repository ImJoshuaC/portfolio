"use client";

import Image from "next/image";
import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { GraduationCap, MapPin, Briefcase, LucideIcon } from "lucide-react";
import { profile, AboutFact } from "@/data/profile";

const FACT_ICONS: Record<NonNullable<AboutFact["icon"]>, LucideIcon> = {
  education: GraduationCap,
  location: MapPin,
  work: Briefcase,
};

const HIGHLIGHTS = [
  "Computer Science",
  "University of the Philippines Visayas",
  "Pasig City",
  "3D product configurator",
  "medical assessment platform",
  "mobile marketplace",
  "sweating the details",
  "done before the deadline",
  "plan well and stay locked in",
];

function highlightBio(text: string, phrases: string[]) {
  const pattern = new RegExp(
    `(${phrases
      .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|")})`,
    "g",
  );
  return text.split(pattern).map((part, i) =>
    phrases.includes(part) ? (
      <span key={i} className="font-medium text-zinc-900 dark:text-zinc-100">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function About() {
  const reduce = useReducedMotion();

  const pillContainer = reduce
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
      };

  return (
    <div className="flex w-full max-w-5xl flex-col items-center gap-10 md:flex-row md:items-start md:gap-12">
      <motion.div
        initial={{ opacity: 0, x: reduce ? 0 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={
          reduce ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }
        }
        className="group relative w-72 shrink-0 sm:w-80 md:w-[24rem] lg:w-[26rem]"
      >
        <span
          aria-hidden
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-zinc-200 transition-transform duration-300 ease-out group-hover:translate-x-2 group-hover:translate-y-2 dark:border-zinc-700"
        />
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          <Image
            src="/images/about_image.jpg"
            alt={profile.name}
            fill
            sizes="(max-width: 768px) 20rem, (max-width: 1024px) 24rem, 26rem"
            className="object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reduce ? 0 : 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.5, ease: "easeOut", delay: 0.1 }
        }
        className="flex flex-1 flex-col items-center gap-6 text-center md:items-start md:text-left"
      >
        <h2 className="text-zinc-900 dark:text-zinc-100">About me</h2>

        <div className="flex flex-col gap-4 text-zinc-600 md:text-justify dark:text-zinc-300">
          {profile.about.map((paragraph, i) => (
            <p key={i}>{highlightBio(paragraph, HIGHLIGHTS)}</p>
          ))}
        </div>

        <motion.ul
          variants={pillContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-1 flex flex-wrap justify-center gap-2.5 md:justify-start"
        >
          {profile.aboutFacts.map((fact) => {
            const Icon = fact.icon ? FACT_ICONS[fact.icon] : null;
            return (
              <motion.li
                key={fact.label}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="inline-flex cursor-default items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                {Icon && (
                  <Icon
                    className="h-4 w-4 text-zinc-500 dark:text-zinc-400"
                    aria-hidden
                    strokeWidth={2}
                  />
                )}
                {fact.label}
              </motion.li>
            );
          })}
        </motion.ul>
      </motion.div>
    </div>
  );
}
