"use client";

import Image from "next/image";
import { motion, type Transition } from "motion/react";
import { Project } from "@/data/profile";

export default function ProjectCard({
  project,
  index,
  transition,
}: {
  project: Project;
  index: number;
  transition?: Transition;
}) {
  return (
    <motion.div
      layoutId={`project-${index}`}
      transition={transition}
      className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
    >
      <motion.div
        layoutId={`project-${index}-image`}
        transition={transition}
        className="relative aspect-3/2 w-full overflow-hidden"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 90vw, 640px"
          className="object-cover"
          draggable={false}
        />
      </motion.div>

      <div className="p-4">
        <motion.h3
          layoutId={`project-${index}-title`}
          transition={transition}
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
        >
          {project.title}
        </motion.h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
