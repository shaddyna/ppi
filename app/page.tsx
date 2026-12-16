import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  BookOpen,
  Quote,
} from "lucide-react";

const pillars = [
  {
    icon: Sparkles,
    title: "Spiritual Empowerment",
    description:
      "Faith, values, purpose and personal development rooted in biblical principles.",
    color: "text-brand-secondary",
    bg: "bg-brand-secondary/10",
  },
  {
    icon: TrendingUp,
    title: "Financial Stewardship",
    description:
      "Financial literacy, responsibility and wealth creation for lasting independence.",
    color: "text-brand-accent",
    bg: "bg-brand-accent/10",
  },
  {
    icon: Users,
    title: "Leadership Development",
    description:
      "Mentorship, courage and ethical leadership that transforms communities.",
    color: "text-brand-primary",
    bg: "bg-brand-primary/10",
  },
  {
    icon: Shield,
    title: "Socio-economic Empowerment",
    description:
      "Livelihoods, resilience and community development for sustainable futures.",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

const programs = [
  {
    title: "Financial Stewardship & Wealth Creation",
    description:
      "Equipping women and youth with practical financial literacy, budgeting skills, and entrepreneurship mentorship.",
    tag: "Finances",
  },
  {
    title: "Leadership & Mentorship",
    description:
      "Developing confident, responsible, and ethical leaders through structured mentorship programs.",
    tag: "Leadership",
  },
  {
    title: "Spiritual Empowerment",
    description:
      "Biblical teachings, values-based guidance, fellowship, and personal development.",
    tag: "Faith",
  },
  {
    title: "Community & Livelihood Development",
    description:
      "Initiatives that address community needs, strengthen livelihoods, and create opportunities.",
    tag: "Community",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-primary-dark to-brand-secondary opacity-[0.97]" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, rgba(187,163,95,0.4) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(83,55,112,0.4) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-brand-accent" />
                Faith-Inspired • Community-Driven • Kenya
              </span>
            </div>

            <h1 className="animate-fade-in-up delay-100 mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Raising Resilient Individuals.
              <br />
              <span className="text-brand-accent">Building Sustainable</span>
              <br />
              Communities.
            </h1>

            <p className="animate-fade-in-up delay-200 mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              The Palm &amp; Pillar Initiative empowers women and youth across
              Kenya through spiritual grounding, financial stewardship, ethical
              leadership, and practical socio-economic development.
            </p>

            <div className="animate-fade-in-up delay-300 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/programs"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary-dark shadow-lg transition-all duration-300 hover:bg-brand-accent-light hover:shadow-xl"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/get-involved"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
              >
                <Heart className="h-4 w-4" />
                Get Involved
              </Link>
            </div>

            <div className="animate-fade-in-up delay-400 mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-8 sm:max-w-md">
              {[
                { label: "Women Empowered", value: "Focus" },
                { label: "Youth Mentored", value: "Growth" },
                { label: "Communities", value: "Resilience" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="text-lg font-bold text-brand-accent sm:text-xl">
                    {item.value}
                  </div>
                  <div className="text-xs text-white/60">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative bottom curve */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
              Who We Are
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Holistic empowerment for lasting change
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/70">
              The Palm &amp; Pillar Initiative is a faith-inspired,
              non-profit, non-partisan Public Benefits Organization established
              to advance spiritual and socio-economic empowerment, financial
              stewardship, and ethical leadership among underserved populations.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/70">
              With a primary focus on women and youth across Kenya, we equip
              individuals and households with the spiritual grounding, practical
              stewardship tools, and leadership capacity required to build
              self-sustaining livelihoods and resilient communities.
            </p>
            <p className="mt-4 text-sm italic text-foreground/60">
              While anchored in faith-based values, we serve all community
              members equitably regardless of religious background.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-primary-light dark:text-brand-accent dark:hover:text-brand-accent-light"
            >
              Learn more about us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: BookOpen, label: "Faith & Values", desc: "Spiritual grounding" },
                { icon: TrendingUp, label: "Stewardship", desc: "Financial wisdom" },
                { icon: Users, label: "Leadership", desc: "Ethical mentorship" },
                { icon: Heart, label: "Community", desc: "Shared prosperity" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border border-brand-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg ${
                    i % 2 === 1 ? "sm:translate-y-6" : ""
                  }`}
                >
                  <item.icon className="h-6 w-6 text-brand-accent" />
                  <h3 className="mt-3 text-sm font-bold text-foreground">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs text-foreground/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
              Our Pillars
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Four foundations for transformation
            </h2>
            <p className="mt-4 text-base text-foreground/70">
              Everything we do is built on these four interconnected pillars,
              each reinforcing the others to create holistic, sustainable impact.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.title}
                className="group relative overflow-hidden rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-accent/50 hover:shadow-xl"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${pillar.bg}`}
                >
                  <pillar.icon className={`h-6 w-6 ${pillar.color}`} />
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {pillar.description}
                </p>
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-brand-accent/5 transition-transform duration-500 group-hover:scale-150" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
              Our Programs
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Where mission meets action
            </h2>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-primary-light dark:text-brand-accent dark:hover:text-brand-accent-light"
          >
            View all programs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {programs.map((program, i) => (
            <div
              key={program.title}
              className="group rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-semibold text-brand-accent">
                  {program.tag}
                </span>
                <span className="text-xs font-mono text-foreground/40">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {program.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {program.description}
              </p>
              <Link
                href="/programs"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary opacity-0 transition-all duration-300 group-hover:opacity-100 dark:text-brand-accent"
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Inspiration - Deborah */}
      <section className="bg-brand-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Our Inspiration
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                The Palm &amp; The Pillar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Our name and philosophy are rooted in the biblical figure of
                Deborah — a prophetess, judge, and leader who offered wise
                counsel under the Palm of Deborah. She stepped up when
                leadership was lacking, bringing peace and prosperity to her
                people.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "The Palm",
                    desc: "Resilience, righteousness, and flourishing even in dry seasons — a safe, welcoming shelter (Psalm 92:12).",
                  },
                  {
                    title: "The Pillar",
                    desc: "Strength, leadership, and stability — the courage to stand firm and inspire others (Judges 4–5).",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/15 bg-white/5 p-4"
                  >
                    <h3 className="text-sm font-bold text-brand-accent">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/75">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-8 backdrop-blur-sm">
                <Quote className="h-8 w-8 text-brand-accent" />
                <blockquote className="mt-4 text-lg font-medium leading-relaxed text-white/90">
                  &ldquo;This is the kind of inspiration we hope to give women
                  and the next generation — to rise with wisdom and courage,
                  and to build communities that thrive across
                  generations.&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-brand-primary-dark">
                    PP
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Palm &amp; Pillar Initiative
                    </div>
                    <div className="text-xs text-white/60">
                      Our Commitment
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Founder */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-brand-border bg-gradient-to-br from-brand-primary to-brand-secondary">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center text-white">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/15 text-3xl font-bold backdrop-blur-sm">
                      AM
                    </div>
                    <p className="mt-4 text-sm font-medium text-white/80">
                      Anne W. Mwaura
                    </p>
                    <p className="text-xs text-white/60">
                      Founder &amp; Financial Consultant
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 hidden rounded-xl border border-brand-border bg-background p-4 shadow-lg sm:block">
                <div className="text-2xl font-bold text-brand-primary dark:text-brand-accent">
                  10+
                </div>
                <div className="text-xs text-foreground/60">
                  Years in Finance
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
              Meet Our Founder
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Anne W. Mwaura
            </h2>
            <p className="mt-2 text-base font-medium text-brand-accent">
              CPA | Financial Consultant | Wealth Advisor
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/70">
              A seasoned Financial Consultant with over a decade of experience in
              the finance industry, Anne is a devout Christian passionate about
              spreading the Gospel and making a positive impact on the lives of
              women and youth.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/70">
              Her leadership extends to various forums where she excels in
              mentoring women on wealth creation, offering guidance to the
              youth, and instilling hope in their spiritual and economic
              journeys.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["MBA, University of Nairobi", "BBM, Moi University", "ICPAK Member"].map(
                (cred) => (
                  <span
                    key={cred}
                    className="rounded-full border border-brand-border bg-brand-light px-3 py-1 text-xs font-medium text-foreground/70 dark:bg-[#1a1a1a]"
                  >
                    {cred}
                  </span>
                )
              )}
            </div>

            <Link
              href="/founder"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-primary-light hover:shadow-md"
            >
              Read Her Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-secondary to-brand-primary p-8 sm:p-12 lg:p-16">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, rgba(187,163,95,0.6) 0%, transparent 50%)",
            }}
          />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Be part of the transformation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Whether you volunteer your skills, partner with us on community
              initiatives, or support our programs, you can help women and youth
              rise with wisdom and courage.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/get-involved#volunteer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary-dark shadow-lg transition-all duration-300 hover:bg-brand-accent-light"
              >
                Become a Volunteer
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/get-involved#partner"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}