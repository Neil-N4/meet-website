"use client";

import { motion, useReducedMotion } from "framer-motion";

export function SignalLine({
  vertical = false,
  className = "",
}: {
  vertical?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (vertical) {
    return (
      <div className={`relative w-px bg-white/8 ${className}`} aria-hidden="true">
        <motion.div
          animate={reduceMotion ? undefined : { y: ["0%", "100%", "0%"] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-0 h-10 w-[3px] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,transparent,var(--accent),transparent)]"
        />
      </div>
    );
  }

  return (
    <div className={`relative h-px bg-white/8 ${className}`} aria-hidden="true">
      <motion.div
        animate={reduceMotion ? undefined : { x: ["0%", "100%", "0%"] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 h-[3px] w-14 -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,transparent,var(--accent),transparent)]"
      />
    </div>
  );
}
