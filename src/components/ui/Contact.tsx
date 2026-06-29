"use client";

import { ComponentType, SVGProps } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Mail } from "lucide-react";
import { profile, ContactLink } from "@/data/profile";

type IconProps = SVGProps<SVGSVGElement>;

function GithubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3.01-.4c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const CONTACT_ICONS: Record<
  ContactLink["icon"],
  ComponentType<IconProps>
> = {
  email: Mail,
  linkedin: LinkedinIcon,
  github: GithubIcon,
};

export default function Contact() {
  const reduce = useReducedMotion();

  const linkContainer = reduce
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
      };

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={reduce ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center gap-3"
      >
        <h2 className="text-zinc-900 dark:text-zinc-100">Let&apos;s connect</h2>
        <p className="max-w-md text-zinc-600 dark:text-zinc-300">
          I&apos;m open to new opportunities and collaborations — reach out
          anytime.
        </p>
      </motion.div>

      <motion.ul
        variants={linkContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-wrap justify-center gap-2.5"
      >
        {profile.contacts.map((contact) => {
          const Icon = CONTACT_ICONS[contact.icon];
          const isExternal = !contact.href.startsWith("mailto:");
          return (
            <motion.li
              key={contact.label}
              variants={{
                hidden: { opacity: 0, y: 8 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <a
                href={contact.href}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={`${contact.label}: ${contact.handle}`}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <Icon
                  className="h-4 w-4 text-zinc-500 dark:text-zinc-400"
                  aria-hidden
                  strokeWidth={2}
                />
                {contact.label}
              </a>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
