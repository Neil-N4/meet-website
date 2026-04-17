"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { homeFeatures } from "@/lib/site-data";
import { Reveal } from "@/components/reveal";
import { SignalLine } from "@/components/signal-line";

const orbModes = [
  {
    label: "Match",
    title: "Interest-first matching",
    detail: "See students with real overlap before deciding whether to reach out.",
  },
  {
    label: "Communities",
    title: "Student communities",
    detail: "Find campus groups and conversations without digging through scattered channels.",
  },
  {
    label: "Events",
    title: "Who's going visibility",
    detail: "Know who plans to attend before deciding to show up on your own.",
  },
] as const;

function MinimalOrb() {
  const reduceMotion = useReducedMotion();
  const [modeIndex, setModeIndex] = useState(0);
  const [pointer, setPointer] = useState({ x: 35, y: 35 });
  const activeMode = orbModes[modeIndex];

  const orbBackground = useMemo(
    () =>
      `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(255,255,255,0.92), rgba(205,214,232,0.42) 18%, rgba(139,160,255,0.09) 38%, rgba(16,18,24,0.97) 100%)`,
    [pointer.x, pointer.y],
  );

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  }

  return (
    <div className="mx-auto flex max-w-[24rem] flex-col items-center">
      <motion.button
        type="button"
        aria-label={`Interactive orb. Current mode: ${activeMode.title}. Click to cycle.`}
        onClick={() => setModeIndex((current) => (current + 1) % orbModes.length)}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointer({ x: 35, y: 35 })}
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.025, 1],
                opacity: [0.94, 1, 0.94],
                y: [0, -5, 0],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        whileTap={{ scale: 0.985 }}
        className="group relative flex h-[16rem] w-[16rem] items-center justify-center rounded-full outline-none xl:h-[19rem] xl:w-[19rem]"
      >
        <div className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(139,160,255,0.1),transparent_62%)] blur-3xl" />
        <motion.div
          key={activeMode.label}
          initial={reduceMotion ? false : { opacity: 0.72, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundImage: orbBackground }}
          className="pointer-events-none absolute inset-0 rounded-full border border-white/10 shadow-[0_0_0_1px_rgba(139,160,255,0.05),0_0_34px_rgba(139,160,255,0.08)]"
        />
        <div className="pointer-events-none absolute inset-[22%] rounded-full border border-white/8" />
        <div className="pointer-events-none absolute inset-[37%] rounded-full bg-white/6" />
        <motion.div
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-[-8%]"
        >
          <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_18px_rgba(139,160,255,0.6)]" />
        </motion.div>
        <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/28 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--foreground)] backdrop-blur-sm">
          {activeMode.label}
        </div>
      </motion.button>

      <motion.div
        key={activeMode.label}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 text-center"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
          Click the orb
        </p>
        <p className="mt-3 text-2xl font-medium tracking-[-0.04em] text-[var(--foreground)]">
          {activeMode.title}
        </p>
        <p className="mt-2 max-w-sm text-base leading-7 text-[var(--muted)]">
          {activeMode.detail}
        </p>
      </motion.div>
    </div>
  );
}

function ScrollFeatureRail() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const pulseY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative mt-28 lg:mt-36">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
              Product flow
            </p>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="mt-5 text-5xl font-bold leading-[0.95] tracking-[-0.07em] text-[var(--foreground)] sm:text-6xl">
              Scroll through the parts of Meet! students cared about most.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--muted)]">
              The concept centers on reducing the awkwardness of going alone,
              surfacing who else is attending, and keeping the experience clearly
              student-only rather than dating-oriented.
            </p>
          </Reveal>
          <Reveal delay={160} className="mt-8 w-40">
            <SignalLine />
          </Reveal>
        </div>

        <div className="relative pl-10">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/8" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-0 top-0 bottom-0 w-px origin-top bg-[linear-gradient(180deg,var(--accent),transparent_92%)]"
          />
          <motion.div
            style={{ top: pulseY }}
            className="absolute left-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_20px_rgba(139,160,255,0.6)]"
          />

          <div className="space-y-24">
            {homeFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={reduceMotion ? false : { opacity: 0.3, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="relative"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                    0{index + 1}
                  </div>
                  <div className="h-px flex-1 bg-[linear-gradient(90deg,rgba(139,160,255,0.3),transparent)]" />
                </div>
                <h3 className="max-w-2xl text-4xl font-medium tracking-[-0.06em] text-[var(--foreground)] sm:text-5xl">
                  {feature.title}
                </h3>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <>
      <section className="relative overflow-hidden rounded-[2.2rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.01),transparent_18%,rgba(8,10,14,0.16)_100%),linear-gradient(180deg,#0c0e12_0%,#08090d_36%,#05060a_100%)] px-5 py-14 sm:px-10 sm:py-18 lg:px-14 lg:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_center,rgba(139,160,255,0.08),transparent_62%)]" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } } }}
            className="relative z-10 flex max-w-4xl flex-col items-center"
          >
            <motion.p
              variants={item}
              className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]"
            >
              Student-only connection for events, communities, and new friendships.
            </motion.p>
            <motion.h1
              variants={item}
              className="mt-6 text-[4rem] font-bold leading-[0.9] tracking-[-0.085em] text-[var(--foreground)] sm:text-[5.2rem] lg:text-[6.5rem]"
            >
              Meet new people
              <br />
              before showing up alone.
            </motion.h1>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-12"
          >
            <MinimalOrb />
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.22 } } }}
            className="relative z-10 mt-10 flex max-w-3xl flex-col items-center"
          >
            <motion.p
              variants={item}
              className="max-w-2xl text-xl leading-9 text-[var(--muted-strong)]"
            >
              Meet! helps students discover people, communities, and campus events
              with less awkwardness, better visibility into who is going, and a
              safer student-only environment.
            </motion.p>
            <motion.div
              variants={item}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/how-it-works"
                className="accent-glow rounded-full bg-[var(--accent)] px-8 py-4 text-center text-lg font-semibold text-[#0d1018] transition duration-200 hover:brightness-105"
              >
                Explore the Product
              </Link>
              <Link
                href="/story"
                className="rounded-full border border-white/10 bg-white/[0.02] px-8 py-4 text-center text-lg font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)] hover:bg-white/[0.05]"
              >
                View Our Process
              </Link>
              <Link
                href="/team"
                className="rounded-full border border-white/10 bg-white/[0.02] px-8 py-4 text-center text-lg font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)] hover:bg-white/[0.05]"
              >
                Meet the Team
              </Link>
            </motion.div>
            <motion.p
              variants={item}
              className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)]"
            >
              Students often skip events when they do not know who else is going,
              discover opportunities too late, or feel uncomfortable starting a
              conversation from scratch. Meet! is designed to lower that friction
              without feeling like a dating app.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <ScrollFeatureRail />
    </>
  );
}
