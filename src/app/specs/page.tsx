import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PageShell, SurfaceCard } from "@/components/shell";

const languagesAndTools = [
  "React Native for the mobile product direction and screen architecture",
  "JavaScript for application logic and feature implementation",
  "JSON for structured data storage and configuration",
  "VS Code for development and collaborative implementation",
  "GitHub for version control, collaboration, and project tracking",
  "Azure for cloud service planning and supporting infrastructure",
  "Firebase for authentication, data storage, and cloud-backed prototype functionality",
];

const externalSoftwareUsage = [
  "GitHub was used to coordinate development, store project files, and manage collaboration across the team.",
  "VS Code served as the primary development environment for coding, debugging, and organizing the prototype implementation.",
  "Firebase supported account management, data handling, and prototype-ready cloud functionality such as user records and messaging data.",
  "Azure was evaluated as part of the broader cloud and deployment strategy for scalable support services.",
];

const codingStructures = [
  "Onboarding and setup logic to collect interests, basic profile information, and initial preferences",
  "Authentication and student verification flow to support a safer student-only environment",
  "Interest matching logic used to compare user interests and support compatibility scoring",
  "Community and event retrieval logic for showing relevant discovery results",
  "Messaging flow for in-app communication before students meet in person",
  "Profile data handling for storing user identity, interests, verification state, and engagement information",
  "Cloud-backed data usage to support prototype functionality across matching, communities, events, and messaging",
];

const primaryFunctions = [
  "UserSetup: short onboarding flow for account setup, interests, and profile completion",
  "Student verification and safety controls to confirm users belong to the campus community",
  "MatchFriends: compatibility logic based on interest overlap and profile similarity",
  "CommunityFinder: discovery flow for communities, groups, and event opportunities",
  "In-app messaging for low-pressure pre-event communication",
  "Who's going event visibility so students can see attendance before deciding to join",
];

const verificationPlan = [
  "Interest-based matchmaking will be checked through compatibility accuracy testing, with the team comparing suggested overlap against expected user similarity outcomes.",
  "Messaging and community/event flows will be evaluated for responsiveness and reliability during prototype walkthroughs and repeated use scenarios.",
  "Validation will include user walkthroughs, feedback forms, and direct observations of how students react to onboarding, discovery, and event decision-making.",
  "Prototype verification will focus on whether the experience feels safer, simpler, and more useful than current fragmented campus discovery methods.",
];

const designRequirements = [
  "Verification time: threshold under 2 minutes, goal under 1 minute",
  "Messaging latency: threshold under 300 ms, goal under 200 ms",
  "Matchmaking accuracy: threshold around 70%, goal around 80%",
  "Onboarding duration: threshold under 5 minutes, goal under 2 minutes",
  "Event loading time: threshold under 2 seconds, goal under 1 second",
];

export const metadata = {
  title: "Product Specifications",
};

export default function SpecsPage() {
  return (
    <div className="pb-28 pt-18 sm:pb-32 sm:pt-24">
      <PageShell className="space-y-16">
        <SectionHeading
          eyebrow="Product Specifications"
          title="Technical overview, system functions, and verification plan"
          description="This page presents the project in a more technical tone, covering the coding stack, external tools, key structures, main functions, and engineering validation targets."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {[
            { title: "Coding Languages and Tools", items: languagesAndTools },
            { title: "External Software Usage", items: externalSoftwareUsage },
            { title: "Key Coding Structures Utilized", items: codingStructures },
            { title: "Primary Functions", items: primaryFunctions },
            { title: "Unit Testing and Verification Plan", items: verificationPlan },
            { title: "Design Requirements", items: designRequirements },
          ].map((section, index) => (
            <Reveal key={section.title} delay={index * 80}>
              <SurfaceCard className="space-y-5 rounded-[2rem] px-8 py-8">
                <h2 className="text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)]">
                  {section.title}
                </h2>
                <div className="grid gap-3">
                  {section.items.map((item) => (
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
          ))}
        </div>
      </PageShell>
    </div>
  );
}
