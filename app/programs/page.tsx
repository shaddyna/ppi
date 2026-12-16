import Link from "next/link";
import {
  TrendingUp,
  Users,
  Sparkles,
  Home,
  ArrowRight,
  Target,
  CheckCircle2,
  MapPin,
  HandHeart,
} from "lucide-react";

export const metadata = {
  title: "Our Programs",
  description:
    "Explore Palm & Pillar Initiative's four program areas: Financial Stewardship, Leadership & Mentorship, Spiritual Empowerment, and Community Development.",
};

const programs = [
  {
    icon: TrendingUp,
    tag: "Finances",
    title: "Financial Stewardship & Wealth Creation",
    intro:
      "Equipping women and youth with the knowledge and tools to manage resources wisely and build lasting financial independence.",
    problem:
      "Many underserved households lack access to financial literacy, leading to cycles of debt, poor savings habits, and limited economic opportunity.",
    objectives: [
      "Build foundational financial literacy",
      "Promote budgeting, savings, and responsible money management",
      "Foster entrepreneurship and wealth creation",
      "Guide households toward financial independence",
    ],
    beneficiaries: "Women, youth, and underserved households",
    activities: [
      "Financial literacy workshops",
      "Budgeting and savings clinics",
      "Entrepreneurship mentorship",
      "One-on-one financial advisory sessions",
    ],
    color: "text-brand-accent",
    bg: "bg-brand-accent/10",
  },
  {
    icon: Users,
    tag: "Leadership",
    title: "Leadership & Mentorship",
    intro:
      "Developing confident, responsible, and ethical leaders among women and youth through structured mentorship.",
    problem:
      "Young people and women often lack mentors and role models to guide them through personal, professional, and leadership challenges.",
    objectives: [
      "Cultivate ethical leadership skills",
      "Provide sustained mentorship relationships",
      "Build confidence and decision-making capacity",
      "Inspire community-oriented leadership",
    ],
    beneficiaries: "Women and youth across Kenya",
    activities: [
      "Mentorship programs",
      "Leadership workshops",
      "Professional talks and forums",
      "Peer support networks",
    ],
    color: "text-brand-primary",
    bg: "bg-brand-primary/10",
  },
  {
    icon: Sparkles,
    tag: "Faith",
    title: "Spiritual Empowerment",
    intro:
      "Nurturing spiritual grounding, values, and purpose through biblical teachings, fellowship, and personal development.",
    problem:
      "Many individuals seek spiritual grounding and values-based guidance to navigate life's challenges with hope and purpose.",
    objectives: [
      "Deepen spiritual grounding and purpose",
      "Promote values-based decision making",
      "Foster fellowship and community",
      "Encourage personal development",
    ],
    beneficiaries: "All community members, regardless of background",
    activities: [
      "Biblical teachings and studies",
      "Fellowship gatherings",
      "Values-based guidance sessions",
      "Personal development workshops",
    ],
    color: "text-brand-secondary",
    bg: "bg-brand-secondary/10",
  },
  {
    icon: Home,
    tag: "Community",
    title: "Community & Livelihood Development",
    intro:
      "Initiatives that address community needs, strengthen livelihoods, and create opportunities for underserved populations.",
    problem:
      "Underserved communities face barriers to sustainable livelihoods, basic needs, and access to opportunity.",
    objectives: [
      "Strengthen sustainable livelihoods",
      "Address pressing community needs",
      "Create pathways to opportunity",
      "Build resilient, self-sustaining communities",
    ],
    beneficiaries: "Underserved populations and communities",
    activities: [
      "Livelihood support initiatives",
      "Girls' relief projects (e.g., Sultan Hamud & Mashuru)",
      "Community needs assessments",
      "Collaborative development projects",
    ],
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary text-white">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 20%, rgba(187,163,95,0.5) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(83,55,112,0.5) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Our Programs
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Where mission meets action
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Four interconnected thematic areas that translate our mission into
              practical, community-centered activities.
            </p>
          </div>
        </div>
      </section>

      {/* Notice */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
          <p className="text-sm leading-relaxed text-foreground/80">
            <span className="font-semibold text-foreground">Please note:</span>{" "}
            These are proposed program categories. Specific activities and
            outcomes will be documented and updated as programs are implemented.
          </p>
        </div>
      </section>

      {/* Program Details */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {programs.map((program, idx) => (
            <div
              key={program.title}
              className={`grid gap-8 lg:grid-cols-2 lg:items-start ${
                idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Left: Overview */}
              <div>
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${program.bg}`}
                  >
                    <program.icon className={`h-6 w-6 ${program.color}`} />
                  </div>
                  <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-foreground/70 dark:bg-[#1a1a1a]">
                    {program.tag}
                  </span>
                  <span className="ml-auto text-xs font-mono text-foreground/30">
                    0{idx + 1}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {program.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-foreground/80">
                  {program.intro}
                </p>

                <div className="mt-6 rounded-xl border border-brand-border bg-card p-5">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-brand-accent" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                      The Problem We Address
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {program.problem}
                  </p>
                </div>
              </div>

              {/* Right: Details */}
              <div className="space-y-5">
                <div className="rounded-xl border border-brand-border bg-card p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Objectives
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {program.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2 text-sm text-foreground/75"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-brand-border bg-card p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Activities
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {program.activities.map((act) => (
                      <span
                        key={act}
                        className="rounded-full bg-brand-light px-3 py-1.5 text-xs font-medium text-foreground/75 dark:bg-[#1a1a1a]"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-brand-border bg-card p-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-brand-primary dark:text-brand-accent" />
                      <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Beneficiaries
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-foreground/70">
                      {program.beneficiaries}
                    </p>
                  </div>
                  <div className="rounded-xl border border-brand-border bg-card p-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-brand-primary dark:text-brand-accent" />
                      <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Locations
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-foreground/70">
                      Across Kenya — to be confirmed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Participate CTA */}
      <section className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary to-brand-secondary p-8 sm:p-12">
            <div className="relative max-w-2xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <HandHeart className="h-6 w-6 text-brand-accent" />
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Support a program
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Every program grows through the participation of volunteers,
                partners, and supporters. Find out how you can help.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/get-involved"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary-dark shadow-lg transition-all duration-300 hover:bg-brand-accent-light"
                >
                  Get Involved
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}