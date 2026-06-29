"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import type { PointerEvent } from "react";
import { profile } from "@/data/profile";
import Typewriter from "@/components/ui/Typewriter";

export default function Hero() {
  const reduce = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 150, damping: 15 });
  const rotateY = useSpring(ry, { stiffness: 150, damping: 15 });

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 16);
    rx.set(-py * 16);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className="flex flex-col items-center md:flex-row gap-8 md:gap-20">
      <div
        className="shrink-0"
        style={{ perspective: 1000 }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 120, damping: 18 }
          }
        >
          <Image
            className="rounded-full object-cover size-56 sm:size-72 md:size-[350px] object-[center_20%]"
            src="/images/hero_image.jpg"
            alt="Joshua Carreon Image"
            width={300}
            height={300}
            priority
            quality={75}
          />
        </motion.div>
      </div>

      <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
        <Typewriter
          segments={[
            {
              text: "Hello there!",
              as: "h3",
              className: "text-zinc-500 dark:text-zinc-400",
            },
            {
              text: `I'm ${profile.name}`,
              as: "h1",
              className: "font-bold text-zinc-900 dark:text-zinc-100",
            },
            {
              text: profile.subtitle,
              as: "h3",
              className: "max-w-md text-zinc-500 dark:text-zinc-400",
            },
          ]}
        />
        <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
          <button
            onClick={() =>
              window.open(
                "https://linkedin.com/in/gabriel-joshua-carreon",
                "_blank",
                "noopener,noreferrer",
              )
            }
            className="rounded-full px-6 py-3 bg-zinc-900 text-white border border-zinc-900 cursor-pointer transition-colors duration-200 hover:bg-zinc-700 hover:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100 dark:hover:bg-zinc-300 dark:hover:border-zinc-300"
          >
            Say Hi!
          </button>
          <button
            onClick={() =>
              window.open("/resume.pdf", "_blank", "noopener,noreferrer")
            }
            className="rounded-full px-6 py-3 border border-zinc-300 text-zinc-900 cursor-pointer transition-colors duration-200 hover:bg-zinc-100 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:hover:border-zinc-600"
          >
            Resume
          </button>
        </div>
      </div>
    </div>
  );
}
