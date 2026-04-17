"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article";
  y?: number;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  y = 18,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReducedMotion();

  const Component =
    as === "section" ? motion.section : as === "article" ? motion.article : motion.div;

  return (
    <Component
      ref={ref as never}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      animate={
        reduceMotion
          ? { opacity: 1 }
          : inView
            ? { opacity: 1, y: 0 }
            : undefined
      }
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Component>
  );
}
