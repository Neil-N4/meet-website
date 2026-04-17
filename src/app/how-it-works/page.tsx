import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PageShell, SurfaceCard } from "@/components/shell";

const steps = [
  {
    number: "01",
    title: "Create an account",
    description:
      "Students start with a lightweight account so the product can recognize their campus identity and save their discovery preferences.",
  },
  {
    number: "02",
    title: "Verify as a student",
    description:
      "University verification keeps the environment student-only and addresses one of the strongest safety requirements found during interviews.",
  },
  {
    number: "03",
    title: "Complete short onboarding",
    description:
      "Users add core interests and basic profile information so the product can personalize matching, communities, and events without a long setup process.",
  },
  {
    number: "04",
    title: "Discover people, communities, and events",
    description:
      "Meet! surfaces compatible students, relevant communities, and campus events in one flow rather than forcing students to search across disconnected channels.",
  },
  {
    number: "05",
    title: "See who's going",
    description:
      "Event pages show who plans to attend, helping students decide whether they feel comfortable going and giving them context before arriving.",
  },
  {
    number: "06",
    title: "Message before meeting",
    description:
      "In-app messaging gives students a lower-pressure way to introduce themselves before meeting in person at an event or through a shared community.",
  },
  {
    number: "07",
    title: "Attend and build connections",
    description:
      "The product is meant to move students toward real campus interaction, not just digital matching, by making the first step easier and more intentional.",
  },
];

const screenCards = [
  {
    title: "Onboarding",
    subtitle:
      "Students answer quick preference questions and complete a short setup flow before entering discovery.",
    image: "/onboarding.png",
  },
  {
    title: "Profile matching",
    subtitle:
      "The matching screen emphasizes shared interests and compatibility without using swipe-heavy dating-app patterns.",
    image: "/profile-matching.png",
  },
  {
    title: "Event and community discovery",
    subtitle:
      "The discover flow brings together events, attendance visibility, and relevant communities in one practical view.",
    image: "/discover.png",
  },
  {
    title: "Messaging flow",
    subtitle:
      "Students can message before meeting in person, making events and introductions feel safer and less awkward.",
    image: "/messaging.png",
  },
];

export const metadata = {
  title: "How It Works",
};

export default function HowItWorksPage() {
  return (
    <div className="pb-28 pt-18 sm:pb-32 sm:pt-24">
      <PageShell className="space-y-20">
        <SectionHeading
          eyebrow="How It Works"
          title="How Meet! works as a student-centered, event-centered product"
          description="This page functions as the product how-to-use overview. The flow below shows how a student moves from account creation into discovery, messaging, and real-world connection."
        />

        <section className="grid gap-5">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 70}>
              <SurfaceCard className="grid gap-5 rounded-[2rem] px-8 py-8 lg:grid-cols-[140px_1fr]">
                <div className="text-4xl font-extrabold tracking-[-0.05em] text-[var(--accent)]">
                  {step.number}
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                    {step.title}
                  </h2>
                  <p className="text-base leading-8 text-[var(--muted)]">{step.description}</p>
                </div>
              </SurfaceCard>
            </Reveal>
          ))}
        </section>

        <section>
          <Reveal>
            <div className="glass-card-strong overflow-hidden rounded-[2rem] p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--accent)]">
                    UX Flow Graphic
                  </p>
                  <h3 className="mt-2 text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                    Meet! user journey
                  </h3>
                </div>
                <p className="max-w-sm text-right text-sm leading-6 text-[var(--muted)]">
                  From onboarding into discovery, profile matching, activities, and messaging.
                </p>
              </div>
              <div className="overflow-hidden rounded-[1.5rem] border border-white/8 bg-[#07111d] p-3">
                <Image
                  src="/uxflow.png"
                  alt="Meet! UX flow diagram showing onboarding, discovery, activities, profile, and messaging pages."
                  width={1600}
                  height={900}
                  className="h-auto w-full rounded-[1rem] object-contain"
                />
              </div>
            </div>
          </Reveal>
        </section>

        <section className="space-y-10">
          <SectionHeading
            eyebrow="Screen Breakdown"
            title="Real prototype screens from the Meet! concept"
            description="These screens show the onboarding, matching, discovery, and messaging moments referenced throughout the user journey."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {screenCards.map((screen, index) => (
              <Reveal key={screen.title} delay={index * 70}>
                <SurfaceCard className="rounded-[1.7rem] px-5 py-5">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                      Product Screen
                    </p>
                    <h3 className="text-2xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                      {screen.title}
                    </h3>
                    <p className="min-h-24 text-sm leading-7 text-[var(--muted)]">
                      {screen.subtitle}
                    </p>
                  </div>
                  <div className="mt-5 overflow-hidden rounded-[1.4rem] border border-white/8 bg-white/[0.02] p-3">
                    <Image
                      src={screen.image}
                      alt={`${screen.title} screen from the Meet! prototype`}
                      width={540}
                      height={1160}
                      className="h-auto w-full rounded-[1rem] object-contain"
                    />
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
