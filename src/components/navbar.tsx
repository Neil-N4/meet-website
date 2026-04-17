"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navLinks } from "@/lib/site-data";

function LogoMark() {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.2 }}
      className="accent-glow flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl"
    >
      <Image
        src="/meet-logo.png"
        alt="Meet! logo"
        width={80}
        height={80}
        className="h-20 w-20 scale-[1.38] object-contain"
        priority
      />
    </motion.div>
  );
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-white/6 bg-[#0f0f14]/58 backdrop-blur-2xl"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-5 sm:px-6 lg:gap-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-4">
          <LogoMark />
          <div className="hidden min-w-0 sm:block">
            <p className="font-display text-[2rem] font-bold leading-none tracking-[-0.06em] text-[var(--foreground)] transition group-hover:text-white">
              Meet!
            </p>
          </div>
        </Link>

        <div className="hidden min-w-0 flex-1 justify-center lg:flex">
          <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-2 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]">
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link key={link.href} href={link.href} className="relative rounded-full px-6 py-3">
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-[var(--accent-soft)] shadow-[inset_0_0_0_1px_rgba(124,156,255,0.18)]"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  ) : null}
                  <motion.span
                    whileHover={{ y: -1 }}
                    className={`relative z-10 text-sm font-medium transition ${
                      active ? "text-[var(--foreground)]" : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {link.label}
                  </motion.span>
                </Link>
              );
            })}
          </nav>
        </div>

        <motion.div whileHover={{ y: -1, scale: 1.01 }} transition={{ duration: 0.18 }} className="ml-auto shrink-0">
          <Link
            href="/how-it-works"
            className="accent-glow inline-flex whitespace-nowrap rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[#0d1018]"
          >
            Explore the Product
          </Link>
        </motion.div>
      </div>
    </motion.header>
  );
}
