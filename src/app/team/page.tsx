import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PageShell } from "@/components/shell";
import { TeamCard } from "@/components/team-card";
import { teamMembers } from "@/lib/site-data";

export const metadata = {
  title: "Meet the Team",
};

export default function TeamPage() {
  return (
    <div className="pb-28 pt-18 sm:pb-32 sm:pt-24">
      <PageShell className="space-y-16">
        <SectionHeading
          eyebrow="Meet the Team"
          title="The FEH team behind Meet!"
          description="Meet! was developed by a four-person team balancing user research, concept development, prototype design, technical planning, and business analysis."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {teamMembers.map((member, index) => (
            <Reveal key={member.slug} delay={index * 80}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </PageShell>
    </div>
  );
}
