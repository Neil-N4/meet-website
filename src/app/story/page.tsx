import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PageShell, SurfaceCard } from "@/components/shell";

const researchInsights = [
  "Students often said they would not attend events alone, even if the event itself sounded interesting.",
  "Users wanted to know who else was going before deciding to show up.",
  "Shared interests mattered because students wanted a reason to start a conversation naturally.",
  "Student verification was repeatedly described as essential for safety and trust.",
  "Students explicitly did not want the product to feel like a dating app.",
  "Simple onboarding mattered because users would drop off if setup felt too long or too personal.",
];

const earlyConcepts = [
  "social connection platform focused on meeting new people",
  "AI-integrated recommendation concept",
  "gamified connection experience",
  "professional and networking-oriented variation",
  "community-first discovery concept",
  "event-driven student social platform",
];

const timeline = [
  {
    phase: "Research",
    title: "Problem framing and student interviews",
    detail:
      "The team focused on loneliness, event avoidance, fragmented discovery, and the social friction students experience when they want to meet people outside their existing friend group.",
  },
  {
    phase: "Ideation",
    title: "Six concepts explored and screened",
    detail:
      "Multiple directions were considered, including social, AI-supported, gamified, and professional/community variations. This gave the team a broader starting point before narrowing toward the final concept.",
  },
  {
    phase: "Selection",
    title: "Scoring and concept narrowing",
    detail:
      "Concepts were compared through structured screening and scoring. Safety, active communities, interest-based matching, and a simple setup process consistently scored as priorities.",
  },
  {
    phase: "Refinement",
    title: "Feedback-driven prototype evolution",
    detail:
      "User feedback pushed the team to remove swipe-based interaction, add university verification, add a who's going event feature, and simplify onboarding so the experience felt more useful and less like a dating app.",
  },
];

export const metadata = {
  title: "Our Story",
};

export default function StoryPage() {
  return (
    <div className="pb-28 pt-18 sm:pb-32 sm:pt-24">
      <PageShell className="space-y-20">
        <SectionHeading
          eyebrow="Our Story"
          title="How Meet! developed from a campus social friction problem into a refined FEH product concept"
          description="The project followed a realistic engineering design process: identify the problem, learn from users, explore multiple concepts, and refine the final direction based on evidence."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <SurfaceCard className="space-y-4 rounded-[2rem] px-8 py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                The Problem
              </p>
              <h2 className="text-4xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                Students can be surrounded by people and still feel socially disconnected.
              </h2>
              <p className="text-base leading-8 text-[var(--muted)]">
                The team focused on a set of connected campus problems: loneliness,
                difficulty meeting people outside existing friend groups, awkward
                first interactions, and fragmented event discovery. Students may want
                to attend events, join communities, or meet new people, but often do
                not know who to go with, who else will be there, or how to begin.
              </p>
            </SurfaceCard>
          </Reveal>

          <Reveal delay={90}>
            <SurfaceCard className="space-y-4 rounded-[2rem] px-8 py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                User Research
              </p>
              <h2 className="text-4xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                Student interviews pointed to the same needs again and again.
              </h2>
              <p className="text-base leading-8 text-[var(--muted)]">
                The team interviewed students to understand how they currently learn
                about events, decide whether to attend, and form new connections. The
                repeated findings below directly shaped the final product direction.
              </p>
              <div className="space-y-3">
                {researchInsights.map((insight) => (
                  <div
                    key={insight}
                    className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4 text-base leading-7 text-[var(--muted)]"
                  >
                    {insight}
                  </div>
                ))}
              </div>
            </SurfaceCard>
          </Reveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <SurfaceCard className="space-y-4 rounded-[2rem] px-8 py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                Concept Development
              </p>
              <h2 className="text-4xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                Six early directions were explored before the team settled on Meet!.
              </h2>
              <p className="text-base leading-8 text-[var(--muted)]">
                The final concept did not appear immediately. The team intentionally
                explored multiple directions first so the project would be based on
                comparison and design reasoning rather than a single early idea.
              </p>
              <div className="grid gap-3">
                {earlyConcepts.map((concept) => (
                  <div
                    key={concept}
                    className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] px-4 py-3 text-base leading-7 text-[var(--muted)]"
                  >
                    {concept}
                  </div>
                ))}
              </div>
            </SurfaceCard>
          </Reveal>

          <Reveal delay={90}>
            <SurfaceCard className="space-y-4 rounded-[2rem] px-8 py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                Selection and Refinement
              </p>
              <h2 className="text-4xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                Screening and scoring narrowed the project toward a safer, simpler product.
              </h2>
              <p className="text-base leading-8 text-[var(--muted)]">
                As the concepts were screened, several priorities consistently stayed
                near the top: student verification, shared-interest matchmaking,
                active communities, event visibility, and a setup flow that did not
                ask too much too early. Those priorities became the core of Meet!.
              </p>
              <p className="text-base leading-8 text-[var(--muted)]">
                The most important design shift came during refinement: the team
                removed swipe-based interaction because users said it made the product
                feel too much like a dating app. In response, the experience became
                more event-centered, community-centered, and student-centered.
              </p>
            </SurfaceCard>
          </Reveal>
        </div>

        <section className="space-y-10">
          <SectionHeading
            eyebrow="Prototype Evolution"
            title="The final concept changed meaningfully because of feedback"
            description="Meet! became more credible and more useful as specific user concerns were converted into product decisions."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            {[
              "Swipe-based interaction was removed because students said it felt too similar to a dating app.",
              "University verification was added to create a safer, student-only environment.",
              "A who's going feature was added to help students decide whether they would be comfortable attending an event.",
              "Onboarding was simplified so users could reach discovery and matching more quickly.",
            ].map((item, index) => (
              <Reveal key={item} delay={index * 70}>
                <SurfaceCard className="rounded-[1.7rem] px-7 py-7 text-base leading-8 text-[var(--muted)]">
                  {item}
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <SectionHeading
            eyebrow="Design Process Timeline"
            title="A semester-style engineering design path"
            description="The timeline below captures the real progression from research to concept selection to refinement."
          />

          <div className="grid gap-5">
            {timeline.map((item, index) => (
              <Reveal key={item.phase} delay={index * 80}>
                <SurfaceCard className="grid gap-4 rounded-[2rem] px-8 py-8 lg:grid-cols-[180px_1fr] lg:items-start">
                  <div>
                    <span className="inline-flex rounded-full border border-white/10 bg-[var(--accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--foreground)]">
                      {item.phase}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="text-base leading-8 text-[var(--muted)]">{item.detail}</p>
                  </div>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </section>
      </PageShell>
    </div>
  );
}
