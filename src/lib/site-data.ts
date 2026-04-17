export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  fullBio: string;
  major: string;
  background: string;
  focusAreas: string[];
  contributions: string[];
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/story", label: "Our Story" },
  { href: "/team", label: "Meet the Team" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/specs", label: "Product Specifications" },
];

export const homeFeatures = [
  {
    title: "Interest-based matchmaking",
    description:
      "Meet! helps students connect through shared interests, academic rhythms, and campus goals before they ever start a conversation.",
  },
  {
    title: "Community and event discovery",
    description:
      "The product pulls people, communities, and events into one student-centered flow instead of scattering discovery across flyers, group chats, and separate apps.",
  },
  {
    title: "In-app messaging",
    description:
      "Students can message before meeting in person, which reduces the awkwardness of showing up to an event without knowing anyone there.",
  },
  {
    title: "Student verification and safety",
    description:
      "University verification keeps the experience student-only and answers one of the strongest needs that came up during interviews.",
  },
  {
    title: "Who's going visibility",
    description:
      "Event pages show who plans to attend so students can decide with more confidence whether to go, invite a friend, or start a conversation first.",
  },
  {
    title: "Simple onboarding",
    description:
      "The setup flow stays short and practical: create an account, verify as a student, add interests, and start exploring.",
  },
];

export const teamMembers: TeamMember[] = [
  {
    slug: "kate-riegel",
    name: "Kate Riegel",
    role: "Chief Executive Officer (CEO)",
    image: "/team-kate.jpeg",
    bio: "Helped define the problem space, gather student feedback, and shape the project into a safer, more intentional social platform.",
    fullBio:
      "Kate worked on the front end of the project definition process by helping frame the team’s research questions, synthesize student pain points, and translate those insights into design priorities. Her work kept Meet! grounded in how students actually described loneliness, safety, and social friction on campus.",
    major: "FEH student project team member",
    background:
      "Focused on user research, early concept framing, and making sure the platform responded to real student concerns rather than generic social app assumptions.",
    focusAreas: [
      "student interviews",
      "problem definition",
      "concept screening",
    ],
    contributions: [
      "Helped identify loneliness, awkward first interactions, and fragmented event discovery as the central problem areas",
      "Synthesized interview feedback around safety, intentional connection, and the need for a student-only environment",
      "Contributed to concept evaluation and refinement as the team narrowed six early ideas into the final direction",
    ],
  },
  {
    slug: "aneesh-surapaneni",
    name: "Aneesh Surapaneni",
    role: "Chief Financial Officer (CFO)",
    image: "/team-aneesh.jpeg",
    bio: "Supported concept generation, market positioning, and the business framing needed to present Meet! as a viable campus product.",
    fullBio:
      "Aneesh focused on how Meet! should be positioned as both an engineering design project and a feasible student product. He helped compare the concept against adjacent platforms, organize market sizing, and make sure the final product direction balanced social value, practicality, and campus adoption potential.",
    major: "FEH student project team member",
    background:
      "Worked across concept selection, business model framing, and competitor analysis to strengthen the project’s entrepreneurship and product viability angle.",
    focusAreas: [
      "market sizing",
      "competitor analysis",
      "concept refinement",
    ],
    contributions: [
      "Helped evaluate six early concepts, including social, AI-integrated, gamified, and professional/community variations",
      "Supported TAM, SAM, and SOM analysis for the student market opportunity",
      "Framed university partnerships and local business promotions as realistic business model directions",
    ],
  },
  {
    slug: "ceyda-urcan",
    name: "Ceyda Urcan",
    role: "Head of Human Resource (HR)",
    image: "/team-ceyda.jpeg",
    bio: "Developed the product flow, visual structure, and interaction changes that made Meet! feel student-centered rather than dating-oriented.",
    fullBio:
      "Ceyda focused on the prototype experience and how users would move from account setup into discovery, events, and messaging. She helped translate research into cleaner flows, including the removal of swipe-based interaction, the addition of event attendance visibility, and a simpler onboarding path.",
    major: "FEH student project team member",
    background:
      "Worked on wireframes, interface decisions, and the prototype evolution that made the product clearer, more credible, and less likely to be mistaken for a dating app.",
    focusAreas: [
      "prototype iteration",
      "UI flow",
      "interaction design",
    ],
    contributions: [
      "Helped remove swipe-based interaction after users said it made the app feel too much like a dating app",
      "Integrated the who's going event feature into the product flow",
      "Simplified onboarding and discovery screens to reduce early friction",
    ],
  },
  {
    slug: "neil-nair",
    name: "Neil Nair",
    role: "Head of Marketing (Mktg)",
    image: "/team-neil.png",
    bio: "Built the project website and supported the technical framing for how Meet! would function across onboarding, matching, events, and messaging.",
    fullBio:
      "Neil handled the technical implementation of the website and helped translate the product concept into a clear system architecture. His work focused on how the app would be presented, how the feature set could be described in realistic technical terms, and how the final project materials could be communicated cleanly for an engineering and business audience.",
    major: "FEH student project team member",
    background:
      "Focused on technical development, implementation planning, and presenting the product in a polished, production-quality website format.",
    focusAreas: [
      "technical architecture",
      "web implementation",
      "specification writing",
    ],
    contributions: [
      "Mapped product features into realistic technical structures such as verification, matching, messaging, and cloud-backed data handling",
      "Built the project website and organized the content to satisfy the FEH rubric clearly",
      "Helped define verification targets, technical requirements, and system-level expectations for the prototype",
    ],
  },
];
