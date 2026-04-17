import { PageShell, SurfaceCard } from "@/components/shell";
import { Reveal } from "@/components/reveal";
import { HomeHero } from "@/components/home-hero";
import { homeFeatures } from "@/lib/site-data";

const insightMetrics = [
  { label: "students screened positive for loneliness in the OSU source referenced by the team", value: "43.2%" },
  { label: "interview trend: many students said they would not attend events alone", value: "Top finding" },
  { label: "safety and matchmaking repeatedly emerged as the most important needs", value: "Priority" },
];

const homepageCallouts = [
  {
    title: "Carly persona",
    text: "Carly is a sophomore biology major at OSU who wants new friends, study buddies, and people to attend events with, but struggles with fragmented event discovery and awkward first interactions.",
  },
  {
    title: "Why Meet! is different",
    text: "Platforms like Bumble for Friends, Meetup, ZeeMee, MeetMe, Yubo, and BeFriend do not fully combine student verification, active communities, who's going visibility, and event-centered connection in one student-focused flow.",
  },
  {
    title: "Business and market framing",
    text: "The team scoped Meet! around university partnerships, local business promotions, and student-centered adoption, with TAM around 19M students / $285M, SAM around 10.5M / $161.8M, and SOM around 1.05M / $16.2M.",
  },
];

export default function HomePage() {
  return (
    <div className="pb-28">
      <PageShell className="pt-8 sm:pt-12">
        <HomeHero />
      </PageShell>

      <PageShell className="mt-24 sm:mt-28">
        <div className="grid gap-5 sm:grid-cols-3">
          {insightMetrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 80}>
              <SurfaceCard className="rounded-[1.5rem] px-8 py-7">
                <p className="text-5xl font-semibold tracking-[-0.06em] text-[var(--foreground)]">
                  {metric.value}
                </p>
                <p className="mt-3 text-base text-[var(--muted)]">{metric.label}</p>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>
      </PageShell>

      <PageShell className="mt-28 sm:mt-32">
        <Reveal>
          <div className="glass-card-strong rounded-[2rem] px-7 py-10 sm:px-10 sm:py-12">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Core product features
              </p>
              <h2 className="text-5xl font-bold leading-[0.96] tracking-[-0.07em] text-[var(--foreground)] sm:text-6xl">
                A project concept designed around how students actually decide to show up.
              </h2>
              <p className="max-w-3xl text-lg leading-8 text-[var(--muted)]">
                Meet! is not trying to become a dating app. It is a student-focused
                platform for discovering people, communities, and campus events in a
                way that feels safer, more intentional, and easier to act on.
              </p>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {homeFeatures.map((feature) => (
                <div key={feature.title} className="panel rounded-[1.5rem] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                    Feature
                  </p>
                  <p className="mt-3 text-2xl font-medium tracking-[-0.04em] text-[var(--foreground)]">
                    {feature.title}
                  </p>
                  <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </PageShell>

      <PageShell className="mt-28 sm:mt-32">
        <div className="grid gap-5 lg:grid-cols-3">
          {homepageCallouts.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <SurfaceCard className="rounded-[1.5rem] px-8 py-8">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                  {item.title}
                </p>
                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{item.text}</p>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>
      </PageShell>
    </div>
  );
}
