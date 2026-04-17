import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/site-data";
import { Reveal } from "@/components/reveal";

export function Footer() {
  return (
    <footer className="mt-28 border-t border-white/6 bg-[#0c0d12]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <Reveal className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="accent-glow flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl">
              <Image
                src="/meet-logo.png"
                alt="Meet! logo"
                width={80}
                height={80}
                className="h-20 w-20 scale-[1.38] object-contain"
              />
            </div>
            <div>
              <p className="font-display text-2xl font-bold tracking-[-0.05em] text-[var(--foreground)]">
                Meet!
              </p>
              <p className="text-base text-[var(--muted)]">
                An FEH project focused on helping students connect more naturally on campus.
              </p>
            </div>
          </div>
          <p className="max-w-xl text-base leading-8 text-[var(--muted)]">
            Designed as a university engineering and business project with user
            research, concept development, prototype refinement, and technical
            planning centered on student safety and social connection.
          </p>
        </Reveal>

        <Reveal delay={120} className="grid gap-3 sm:grid-cols-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-2xl border border-transparent px-4 py-3 text-base text-[var(--muted)] transition hover:border-white/8 hover:bg-white/[0.02] hover:text-[var(--foreground)]"
            >
              {link.label}
            </Link>
          ))}
        </Reveal>
      </div>
    </footer>
  );
}
