import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  BadgeCheck,
  Users,
  Heart,
  Quote,
  Sparkles,
  BookOpen,
  HandHeart,
} from "lucide-react";

export const metadata = {
  title: "Our Founder",
  description:
    "Meet Anne W. Mwaura — CPA, Financial Consultant, and founder of Palm & Pillar Initiative.",
};

const qualifications = [
  {
    degree: "Bachelor of Business Management (BBM: Finance & Banking)",
    institution: "Moi University",
  },
  {
    degree: "Master of Business Administration (Strategic Management)",
    institution: "The University of Nairobi",
  },
  {
    degree: "Certified Public Accountant (CPA)",
    institution: "Vision Institute of Professionals",
  },
];

const expertise = [
  "Financial Reporting",
  "Taxation",
  "Auditing",
  "Donor Reporting",
  "Risk Management",
  "Strategic Business Planning",
  "Insurance Activities",
  "Financial Consultancy",
];

const affiliations = [
  "Institute of Certified Public Accountants of Kenya (ICPAK)",
  "ICOPS Member & Humanitarian Volunteer",
  "Certified Humanitarian Diplomacy Volunteer",
  "Member of various boards and committees",
];

const community = [
  {
    icon: Heart,
    title: "Women's Wealth Creation Mentorship",
    description:
      "Excels in mentoring women on wealth creation across various forums and groups.",
  },
  {
    icon: Users,
    title: "Youth Guidance",
    description:
      "Offers guidance and instills hope in the youth — spiritually and economically.",
  },
  {
    icon: HandHeart,
    title: "Girls' Relief Project",
    description:
      "Convener of a girls' relief project reaching less fortunate Masai girls in Sultan Hamud, Mashuru area.",
  },
  {
    icon: BookOpen,
    title: "Leadership & Service",
    description:
      "Leader of Math's Club and Red Cross movement in High School; active in boards and committees.",
  },
];

export default function FounderPage() {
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
          <div className="grid gap-10 lg:grid-cols-5 lg:items-center">
            <div className="lg:col-span-3">
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Our Founder
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Anne W. Mwaura
              </h1>
              <p className="mt-3 text-lg font-medium text-brand-accent">
                CPA | Financial Consultant | Wealth Advisor
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
                A seasoned Financial Consultant with over a decade of experience
                in the finance industry — and a devout Christian passionate about
                spreading the Gospel and making a positive impact on the lives of
                women and youth.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary-dark shadow-lg transition-all duration-300 hover:bg-brand-accent-light"
                >
                  Support Her Vision
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                >
                  About P.P.I
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm">
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/15 text-4xl font-bold backdrop-blur-sm">
                    AM
                  </div>
                  <p className="mt-5 text-base font-semibold text-white">
                    Anne W. Mwaura
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    Founder, Palm &amp; Pillar Initiative
                  </p>
                  <div className="mt-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-accent">
                    10+ Years in Finance
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Background */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
              <Briefcase className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Professional Background
            </h2>
            <p className="mt-3 text-base leading-relaxed text-foreground/70">
              Over a decade of experience in the finance industry, with a track
              record of contributing to financial projects, ensuring timely
              audits, and maintaining compliance with legal requirements.
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-brand-border bg-card px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-brand-accent/50 hover:text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-card p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Advisory Services
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  Financial consultancy specializing in areas such as financial
                  reporting, taxation, auditing, and donor reporting — with
                  advisory extending to sound financial decisions and strategic
                  business planning.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border bg-card p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Communication &amp; Mentorship
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  Excels in written and verbal communication with strong
                  interpersonal skills — evident in her commitment to empowering
                  women and youth through professional talks and mentorship
                  programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Qualifications */}
      <section className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
              <GraduationCap className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Academic Qualifications
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {qualifications.map((q) => (
              <div
                key={q.degree}
                className="rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent/15">
                  <GraduationCap className="h-5 w-5 text-brand-accent" />
                </div>
                <h3 className="mt-4 text-base font-bold leading-snug text-foreground">
                  {q.degree}
                </h3>
                <p className="mt-2 text-sm text-foreground/70">
                  {q.institution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliations */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
              <BadgeCheck className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Professional Affiliations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-foreground/70">
              Active membership in professional bodies and humanitarian
              organizations that underscore her commitment to continuous
              professional development.
            </p>
          </div>

          <div className="lg:col-span-2">
            <ul className="space-y-3">
              {affiliations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-brand-border bg-card p-4"
                >
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                  <span className="text-sm font-medium text-foreground/85">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs italic text-foreground/50">
              Professional credentials will be verified before public
              publication.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership & Community */}
      <section className="bg-brand-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Leadership &amp; Community
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Serving communities with purpose
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {community.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-brand-accent/40 hover:bg-white/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent/20">
                  <item.icon className="h-5 w-5 text-brand-accent" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-brand-border bg-card p-8 sm:p-12">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Founder&apos;s Message
              </span>
            </div>
            <Quote className="mt-6 h-10 w-10 text-brand-accent/40" />
            <blockquote className="mt-4 space-y-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
              <p>
                I established the Palm &amp; Pillar Initiative because I believe
                every woman and young person deserves the opportunity to rise —
                with wisdom, courage, and dignity.
              </p>
              <p>
                The biblical figure of Deborah has always inspired my
                leadership philosophy. She was a prophetess and a judge who
                offered wise counsel under the Palm of Deborah — a safe shelter
                of clarity and peace. She stepped up when leadership was
                lacking, bringing peace and prosperity to her people.
              </p>
              <p>
                This is the inspiration I want to pass on to women and the next
                generation across Kenya. Together, we can build resilient
                individuals and sustainable communities that thrive across
                generations.
              </p>
            </blockquote>
            <div className="mt-8 flex items-center gap-3 border-t border-brand-border pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white">
                AM
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">
                  Anne W. Mwaura
                </div>
                <div className="text-xs text-foreground/60">
                  Founder, Palm &amp; Pillar Initiative
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}