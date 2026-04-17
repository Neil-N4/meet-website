import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PageShell, SurfaceCard } from "@/components/shell";
import { teamMembers } from "@/lib/site-data";

type TeamMemberPageProps = {
  params: Promise<{ name: string }>;
};

export async function generateStaticParams() {
  return teamMembers.map((member) => ({ name: member.slug }));
}

export async function generateMetadata({ params }: TeamMemberPageProps) {
  const { name } = await params;
  const member = teamMembers.find((entry) => entry.slug === name);

  return {
    title: member ? member.name : "Team Member",
  };
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { name } = await params;
  const member = teamMembers.find((entry) => entry.slug === name);

  if (!member) {
    notFound();
  }

  return (
    <div className="pb-28 pt-18 sm:pb-32 sm:pt-24">
      <PageShell className="space-y-12">
        <Reveal>
          <Link
            href="/team"
            className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)] hover:bg-white/[0.05]"
          >
            Back to team
          </Link>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <SurfaceCard className="space-y-6 rounded-[2rem] px-8 py-8">
              <div className="relative h-28 w-28 overflow-hidden rounded-[2rem] border border-white/8 bg-[linear-gradient(180deg,rgba(124,156,255,0.12),rgba(124,156,255,0.05))]">
                <Image
                  src={member.image}
                  alt={`${member.name} headshot`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <h1 className="text-5xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                  {member.name}
                </h1>
                <p className="text-lg font-semibold text-[var(--accent)]">{member.role}</p>
              </div>
              <div className="space-y-4 text-base leading-8 text-[var(--muted)]">
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Background</p>
                  <p>{member.major}</p>
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Project context</p>
                  <p>{member.background}</p>
                </div>
              </div>
            </SurfaceCard>
          </Reveal>

          <div className="space-y-8">
            <SectionHeading
              eyebrow="About Me"
              title={`About ${member.name}`}
              description={member.fullBio}
            />

            <Reveal delay={90}>
              <SurfaceCard className="space-y-5 rounded-[2rem] px-8 py-8">
                <h2 className="text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                  Focus areas
                </h2>
                <div className="flex flex-wrap gap-3">
                  {member.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-[var(--foreground)]"
                    >
                      {area}
                    </div>
                  ))}
                </div>
              </SurfaceCard>
            </Reveal>

            <Reveal delay={120}>
              <SurfaceCard className="space-y-5 rounded-[2rem] px-8 py-8">
                <h2 className="text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                  Contributions to Meet!
                </h2>
                <div className="grid gap-3">
                  {member.contributions.map((item) => (
                    <div
                      key={item}
                      className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4 text-base leading-7 text-[var(--muted)]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </SurfaceCard>
            </Reveal>
          </div>
        </div>
      </PageShell>
    </div>
  );
}
