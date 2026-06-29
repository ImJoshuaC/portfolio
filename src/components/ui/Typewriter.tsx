"use client";

import { ElementType, useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";

export type TypewriterSegment = {
  text: string;
  as?: ElementType;
  className?: string;
};

export default function Typewriter({
  segments,
  speed = 0.04,
}: {
  segments: TypewriterSegment[];
  speed?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [counts, setCounts] = useState<number[]>(() => segments.map(() => 0));
  const [activeIndex, setActiveIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCounts(segments.map((s) => s.text.length));
      setDone(true);
      return;
    }

    let cancelled = false;

    const run = async () => {
      for (let i = 0; i < segments.length; i++) {
        if (cancelled) return;
        setActiveIndex(i);
        const { text } = segments[i];

        await animate(0, text.length, {
          duration: text.length * speed,
          ease: "linear",
          onUpdate: (latest) => {
            if (cancelled) return;
            setCounts((prev) => {
              const next = [...prev];
              next[i] = Math.round(latest);
              return next;
            });
          },
        });
      }
      if (!cancelled) setDone(true);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [segments, speed, shouldReduceMotion]);

  return (
    <>
      {segments.map((seg, i) => {
        const Tag = seg.as ?? "p";
        const count = counts[i];
        const showCursor = !done && i === activeIndex;
        return (
          <Tag key={i} className={seg.className}>
            {seg.text.slice(0, count)}
            {showCursor && (
              <motion.span
                aria-hidden
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  times: [0, 0.5, 0.5, 1],
                }}
              >
                |
              </motion.span>
            )}
            <span aria-hidden className="text-transparent">
              {seg.text.slice(count)}
            </span>
          </Tag>
        );
      })}
    </>
  );
}
