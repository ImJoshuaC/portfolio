"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  const projects = profile.projects;
  const [active, setActive] = useState(Math.floor(profile.projects.length / 2));
  const [selected, setSelected] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const dragging = useRef(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageW, setStageW] = useState(0);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setStageW(entry.contentRect.width)
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardW = Math.min(Math.max(stageW * 0.88, 280), 640);
  const spacing = cardW * 0.55;

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cardH, setCardH] = useState(0);
  useEffect(() => {
    const measure = () => {
      let max = 0;
      for (const el of cardRefs.current) {
        if (el) max = Math.max(max, el.offsetHeight);
      }
      if (max) setCardH(max);
    };
    measure();
    const ro = new ResizeObserver(measure);
    cardRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [stageW, projects.length]);

  const stageH = (cardH || cardW * (2 / 3) + 120) + 16 + 8;

  const last = projects.length - 1;
  const prev = useCallback(() => setActive((a) => Math.max(0, a - 1)), []);
  const next = useCallback(
    () => setActive((a) => Math.min(last, a + 1)),
    [last]
  );
  const close = () => setSelected(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selected !== null) {
        if (e.key === "Escape") close();
        return;
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, prev, next]);

  useEffect(() => {
    if (selected === null) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 260, damping: 30 };

  const contentContainer = {
    hidden: {},
    show: reduce
      ? {}
      : { transition: { delayChildren: 0.2, staggerChildren: 0.06 } },
  };
  const fadeRise = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0 },
  };

  const active_p = selected !== null ? projects[selected] : null;

  return (
    <div className="flex w-full max-w-6xl flex-col items-center gap-8">
      <h2 className="text-zinc-900 dark:text-zinc-100">Projects</h2>

      <motion.div
        ref={stageRef}
        className="relative w-full select-none overflow-hidden"
        style={{ perspective: 1200, height: stageH, touchAction: "pan-y" }}
        aria-roledescription="carousel"
        onPanStart={() => (dragging.current = false)}
        onPan={(_, info) => {
          if (Math.abs(info.offset.x) > 8) dragging.current = true;
        }}
        onPanEnd={(_, info) => {
          if (info.offset.x <= -50) next();
          else if (info.offset.x >= 50) prev();
        }}
      >
        {projects.map((p, i) => {
          const offset = i - active;
          const isActive = offset === 0;
          const rotateY = Math.max(-50, Math.min(50, -offset * 35));
          return (
            <motion.div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-4 cursor-pointer"
              style={{
                width: cardW,
                marginLeft: -cardW / 2,
                transformStyle: "preserve-3d",
              }}
              animate={{
                x: offset * spacing,
                rotateY,
                scale: isActive ? 1 : 0.85,
                opacity: Math.abs(offset) > 2 ? 0 : isActive ? 1 : 0.6,
                zIndex: 10 - Math.abs(offset),
                filter: isActive ? "blur(0px)" : "blur(1px)",
              }}
              whileHover={
                reduce || !isActive ? undefined : { scale: 1.03, y: -6 }
              }
              transition={spring}
              onClick={() => {
                if (dragging.current) {
                  dragging.current = false;
                  return;
                }
                isActive ? setSelected(i) : setActive(i);
              }}
            >
              <ProjectCard project={p} index={i} transition={spring} />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="flex items-center gap-4">
        <button
          onClick={prev}
          disabled={active === 0}
          aria-label="Previous project"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-30 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          ‹
        </button>

        <div className="flex items-center gap-2">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active
                  ? "w-6 bg-zinc-900 dark:bg-zinc-100"
                  : "w-2 bg-zinc-300 dark:bg-zinc-700"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={active === last}
          aria-label="Next project"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-30 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          ›
        </button>
      </div>

      <AnimatePresence>
        {active_p && selected !== null && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
              onClick={close}
            >
              <motion.div
                layoutId={`project-${selected}`}
                transition={spring}
                role="dialog"
                aria-modal="true"
                aria-label={active_p.title}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
              >
                <button
                  onClick={close}
                  aria-label="Close"
                  className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
                >
                  ✕
                </button>

                <motion.div
                  layoutId={`project-${selected}-image`}
                  transition={spring}
                  className="relative aspect-3/2 w-full overflow-hidden"
                >
                  <Image
                    src={active_p.image}
                    alt={active_p.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 672px"
                    className="object-cover"
                  />
                </motion.div>

                <motion.div
                  className="p-6"
                  variants={contentContainer}
                  initial="hidden"
                  animate="show"
                >
                  <motion.h3
                    layoutId={`project-${selected}-title`}
                    transition={spring}
                    className="text-xl font-semibold text-zinc-900 dark:text-zinc-100"
                  >
                    {active_p.title}
                  </motion.h3>

                  <motion.div
                    variants={fadeRise}
                    className="mt-2 flex flex-wrap gap-1.5"
                  >
                    {active_p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </motion.div>

                  <motion.p
                    variants={fadeRise}
                    className="mt-4 text-zinc-600 dark:text-zinc-300"
                  >
                    {active_p.description}
                  </motion.p>

                  {active_p.link && (
                    <motion.a
                      href={active_p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      variants={fadeRise}
                      className="mt-5 inline-block rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                    >
                      View Project →
                    </motion.a>
                  )}
                </motion.div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
