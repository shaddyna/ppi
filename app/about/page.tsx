import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Target,
  Heart,
  Shield,
  Scale,
  Users,
  BookOpen,
  Sparkles,
  HandHeart,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Palm & Pillar Initiative's history, mission, vision, values, and philosophy rooted in faith and community empowerment.",
};

const values = [
  {
    icon: Shield,
    title: "Faith & Integrity",
    description: "We ground our work in faith and uphold the highest ethical standards.",
  },
  {
    icon: Scale,
    title: "Wisdom & Stewardship",
    description: "We manage resources with wisdom, responsibility, and purpose.",
  },
  {
    icon: Heart,
    title: "Resilience & Diligence",
    description: "We persist through challenges and work diligently toward lasting change.",
  },
  {
    icon: HandHeart,
    title: "Compassion & Inclusion",
    description: "We serve all community members equitably, regardless of background.",
  },
  {
    icon: CheckCircle2,
    title: "Accountability & Transparency",
    description: "We are answerable to our communities, partners, and supporters.",
  },
  {
    icon: Users,
    title: "Ethical Leadership",
    description: "We model integrity and inspire ethical leadership at every level.",
  },
];

const philosophy = [
  {
    symbol: "Palm",
    icon: Sparkles,
    meaning: "Resilience, righteousness, and flourishing",
    description:
      "A safe, welcoming shelter where women and youth find clarity, peace, and steady guidance. Rooted in Psalm 92:12.",
  },
  {
    symbol: "Pillar",
    icon: Shield,
    meaning: "Strength, leadership, and stability",
    description:
      "The courage to stand firm, offer wise counsel, and inspire others to rise.",
  },
  {
    symbol: "Deborah",
    icon: BookOpen,
    meaning: "Courage, wisdom, mentorship, and decisive leadership",
    description:
      "A prophetess, judge, and mother in Israel who stepped up when leadership was lacking. (Judges 4–5)",
  },
];

const whoWeServe = [
  {
    title: "Women",
    description: "Empowering women through mentorship, financial literacy, and wealth creation.",
  },
  {
    title: "Young People",
    description: "Guiding youth with hope, purpose, and practical life skills.",
  },
  {
    title: "Underserved Households",
    description: "Supporting families with resources and pathways to self-sufficiency.",
  },
  {
    title: "Communities",
    description: "Strengthening communities through collective action and development.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary text-white">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(187,163,95,0.5) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(83,55,112,0.5) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
              About Us
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              An identity rooted in faith, built for community
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Learn who we are, what we stand for, and the philosophy that guides
              our mission to empower women and youth across Kenya.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
              Who We Are
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A Public Benefits Organization
            </h2>
          </div>
          <div className="lg:col-span-2">
            <p className="text-base leading-relaxed text-foreground/80">
              The Palm &amp; Pillar Initiative is a faith-inspired, non-profit,
              non-partisan Public Benefits Organization established to advance
              spiritual and socio-economic empowerment, financial stewardship,
              and ethical leadership among underserved populations — with a
              primary focus on women and youth across Kenya.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              Rooted in timeless biblical and moral principles of faith, wisdom,
              resilience, and diligent industry, the Initiative equips
              individuals and households with the spiritual grounding, practical
              stewardship tools, and leadership capacity required to build
              self-sustaining livelihoods and resilient communities.
            </p>
            <div className="mt-6 rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
              <p className="text-sm leading-relaxed text-foreground/80">
                <span className="font-semibold text-foreground">
                  While anchored in faith-based values,
                </span>{" "}
                the Initiative serves all community members equitably regardless
                of religious background.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-border bg-card p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
                <Eye className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
              </div>
              <h3 className="mt-5 text-2xl font-bold text-foreground">
                Our Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-foreground/70">
                Resilient individuals and sustainable communities where women
                and young people thrive with purpose, dignity, and economic
                independence.
              </p>
            </div>
            <div className="rounded-2xl border border-brand-border bg-card p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-secondary/10">
                <Target className="h-6 w-6 text-brand-secondary" />
              </div>
              <h3 className="mt-5 text-2xl font-bold text-foreground">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-foreground/70">
                To empower women and youth through spiritual grounding,
                financial stewardship, ethical leadership, and practical
                socio-economic development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
            Our Core Values
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The principles that guide us
          </h2>
          <p className="mt-4 text-base text-foreground/70">
            Six values shape our culture, decisions, and the way we serve
            communities.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <div
              key={value.title}
              className="group rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 transition-colors group-hover:bg-brand-accent/20 dark:bg-brand-accent/10">
                <value.icon className="h-5 w-5 text-brand-primary dark:text-brand-accent" />
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {value.description}
              </p>
              <span className="mt-4 block text-xs font-mono text-foreground/30">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-brand-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Our Philosophy
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              The meaning behind our name
            </h2>
            <p className="mt-4 text-base text-white/75">
              Our symbolism draws from scripture and the biblical figure of
              Deborah — a model of courage, wisdom, and leadership.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {philosophy.map((item) => (
              <div
                key={item.symbol}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-brand-accent/40 hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent/20">
                    <item.icon className="h-5 w-5 text-brand-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {item.symbol}
                  </h3>
                </div>
                <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-brand-accent">
                  {item.meaning}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-white/15 bg-white/5 p-6 text-center">
            <p className="text-sm text-white/70">
              Scriptural references:{" "}
              <span className="font-semibold text-brand-accent">
                Psalm 92:12
              </span>{" "}
              and{" "}
              <span className="font-semibold text-brand-accent">
                Judges 4–5
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
            Who We Serve
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Serving people, strengthening communities
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whoWeServe.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent/15">
                <Users className="h-5 w-5 text-brand-accent" />
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-primary-light hover:shadow-md"
          >
            Explore Our Programs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}