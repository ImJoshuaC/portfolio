"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profile, TechItem } from "@/data/profile";

function TechPill({ name, icon }: TechItem) {
  return (
    <motion.span
      variants={{
        hidden: { opacity: 0, y: 8 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex cursor-default items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
    >
      {icon.startsWith("devicon-") ? (
        <i className={`${icon} text-lg leading-none`} aria-hidden />
      ) : (
        <Image
          src={icon}
          alt=""
          width={18}
          height={18}
          unoptimized
          className="h-[18px] w-[18px] object-contain"
        />
      )}
      {name}
    </motion.span>
  );
}

export default function StackSection() {
  const reduce = useReducedMotion();

  const container = reduce
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.04 } },
      };

  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-8">
      <h2 className="text-zinc-900 dark:text-zinc-100">Tech Stack</h2>

      <div className="flex w-full flex-col gap-8">
        {profile.stack.map((category) => (
          <div
            key={category.label}
            className="flex flex-col items-center gap-3"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {category.label}
            </h3>
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-wrap justify-center gap-2.5"
            >
              {category.items.map((item) => (
                <TechPill key={item.name} {...item} />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
