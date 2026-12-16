import Link from "next/link";
import {
  ArrowRight,
  Camera,
  TrendingUp,
  Users,
  BookOpen,
  HandHeart,
  Quote,
  FileText,
} from "lucide-react";

export const metadata = {
  title: "Our Impact",
  description:
    "Discover the difference Palm & Pillar Initiative is making in the lives of women, youth, and communities across Kenya.",
};

const impactAreas = [
  {
    icon: HandHeart,
    label: "Community Outreach",
    description: "Activities that reach underserved populations directly.",
  },
  {
    icon: Users,
    label: "Women Mentored",
    description: "Women empowered through mentorship and financial literacy.",
  },
  {
    icon: TrendingUp,
    label: "Youth Reached",
    description: "Young people guided with hope, purpose, and practical skills.",
  },
  {
    icon: BookOpen,
    label: "Financial Literacy Sessions",
    description: "Workshops building responsible financial management.",
  },
  {
    icon: HandHeart,
    label: "Girls Supported",
    description: "Relief projects supporting less fortunate girls.",
  },
  {
    icon: Users,
    label: "Communities Engaged",
    description: "Communities strengthened through collective action.",
  },
];

export default function ImpactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary text-white">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, rgba(187,163,95,0.5) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(83,55,112,0.5) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Our Impact
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              What difference are we making?
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Real change is measured in lives transformed. Here we share the
              activities, stories, and outcomes that define our work.
            </p>
          </div>
        </div>
      </section>

      {/* Commitment to Honest Reporting */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5">
          <p className="text-sm leading-relaxed text-foreground/80">
            <span className="font-semibold text-foreground">
              Our commitment:
            </span>{" "}
            We do not invent statistics. Impact begins with actual documented
            activities, and we build measurable reporting over time.
          </p>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
            Areas of Impact
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Where we focus our efforts
          </h2>
          <p className="mt-4 text-base text-foreground/70">
            These are the areas we track and report on as our programs grow.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {impactAreas.map((area) => (
            <div
              key={area.label}
              className="rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
                <area.icon className="h-5 w-5 text-brand-primary dark:text-brand-accent" />
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {area.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stories & Testimonials */}
      <section className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
              Stories
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Voices from our community
            </h2>
            <p className="mt-4 text-base text-foreground/70">
              Testimonials from the women and youth whose lives are being
              transformed.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-brand-border bg-card p-6"
              >
                <Quote className="h-8 w-8 text-brand-accent/40" />
                <p className="mt-4 text-sm italic leading-relaxed text-foreground/60">
                  Testimonial coming soon. We are collecting stories from the
                  women and youth we serve.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10 text-sm font-bold text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
                    ?
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground/70">
                      Community Member
                    </div>
                    <div className="text-xs text-foreground/50">
                      Story coming soon
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery & Reports */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-border bg-card p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
              <Camera className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-foreground">
              Photo Gallery
            </h3>
            <p className="mt-3 text-base leading-relaxed text-foreground/70">
              Moments from our community outreach, mentorship sessions, and
              events will be shared here as our activities grow.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg border border-dashed border-brand-border bg-brand-light/50 dark:bg-[#1a1a1a]"
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-card p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-secondary/10">
              <FileText className="h-6 w-6 text-brand-secondary" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-foreground">
              Annual Impact Reports
            </h3>
            <p className="mt-3 text-base leading-relaxed text-foreground/70">
              As we grow, we will publish annual reports documenting our
              activities, outcomes, and financial stewardship.
            </p>
            <div className="mt-6 space-y-2">
              {["2025 Annual Report", "2024 Annual Report"].map((report) => (
                <div
                  key={report}
                  className="flex items-center justify-between rounded-lg border border-brand-border bg-brand-light/50 px-4 py-3 dark:bg-[#1a1a1a]"
                >
                  <span className="text-sm font-medium text-foreground/60">
                    {report}
                  </span>
                  <span className="rounded-full bg-brand-accent/15 px-2 py-0.5 text-xs font-semibold text-brand-accent">
                    Coming Soon
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-primary-light hover:shadow-md"
          >
            Help Us Grow Our Impact
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}