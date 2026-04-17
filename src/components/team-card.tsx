import Image from "next/image";
import Link from "next/link";
import { TeamMember } from "@/lib/site-data";
import { SurfaceCard } from "@/components/shell";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <SurfaceCard className="flex h-full flex-col gap-6 rounded-[1.5rem] px-7 py-7">
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 overflow-hidden rounded-[1.25rem] border border-white/8 bg-white/[0.02]">
          <Image
            src={member.image}
            alt={`${member.name} headshot`}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="text-[1.9rem] font-medium tracking-[-0.05em] text-[var(--foreground)]">
            {member.name}
          </h3>
          <p className="text-base font-medium text-[var(--muted)]">{member.role}</p>
        </div>
      </div>
      <div className="h-px w-16 bg-[linear-gradient(90deg,var(--accent),transparent)]" />
      <p className="flex-1 text-base leading-8 text-[var(--muted)]">{member.bio}</p>
      <Link
        href={`/team/${member.slug}`}
        className="inline-flex w-fit rounded-full border border-white/10 bg-white/[0.02] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)] hover:bg-white/[0.05]"
      >
        About me
      </Link>
    </SurfaceCard>
  );
}
