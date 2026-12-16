import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  FileText,
  BookOpen,
  Sparkles,
  Users,
  TrendingUp,
  HandHeart,
  Clock,
} from "lucide-react";

export const metadata = {
  title: "News & Resources",
  description:
    "Stay updated with Palm & Pillar Initiative announcements, events, articles, and educational resources.",
};

const categories = [
  { icon: Sparkles, label: "Announcements" },
  { icon: Calendar, label: "Events" },
  { icon: TrendingUp, label: "Financial Literacy" },
  { icon: BookOpen, label: "Biblical Stewardship" },
  { icon: Users, label: "Women's Empowerment" },
  { icon: HandHeart, label: "Youth Mentorship" },
];

const resources = [
  {
    tag: "Financial Literacy",
    title: "Building a Budget That Works for Your Household",
    excerpt:
      "Practical steps to create a budget that supports your goals, tracks spending, and builds savings.",
    date: "Coming Soon",
    readTime: "5 min read",
  },
  {
    tag: "Biblical Stewardship",
    title: "The Principles of Faithful Stewardship",
    excerpt:
      "Understanding stewardship as managing God-given resources, talents, and opportunities with integrity and purpose.",
    date: "Coming Soon",
    readTime: "6 min read",
  },
  {
    tag: "Women's Empowerment",
    title: "Rising with Wisdom and Courage",
    excerpt:
      "Lessons from the biblical figure of Deborah for women leading in their homes, workplaces, and communities.",
    date: "Coming Soon",
    readTime: "4 min read",
  },
];

export default function NewsPage() {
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
              News &amp; Resources
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Updates, events &amp; educational content
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              A growing content platform for organizational announcements,
              financial literacy articles, biblical stewardship teachings, and
              community stories.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat.label}
              className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-card px-4 py-2 text-sm font-medium text-foreground/80"
            >
              <cat.icon className="h-4 w-4 text-brand-accent" />
              {cat.label}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Articles */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
            Featured Resources
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Learn, grow, and be inspired
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {resources.map((article, i) => (
            <article
              key={article.title}
              className="group flex flex-col rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-semibold text-brand-accent">
                  {article.tag}
                </span>
                <span className="text-xs font-mono text-foreground/30">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold leading-snug text-foreground">
                {article.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">
                {article.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-4 border-t border-brand-border pt-4 text-xs text-foreground/50">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>
              <button
                disabled
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary opacity-50 dark:text-brand-accent"
              >
                Read more (coming soon)
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
                Events
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Upcoming events &amp; activities
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/70">
                As our programs grow, we will announce upcoming events,
                workshops, and community gatherings here. Check back regularly
                or subscribe to stay informed.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-primary-light hover:shadow-md"
              >
                Stay Informed
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-2xl border border-brand-border bg-card p-5"
                >
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
                    <span className="text-xs font-semibold uppercase text-brand-primary dark:text-brand-accent">
                      Soon
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="h-4 w-3/4 rounded bg-brand-muted" />
                    <div className="mt-2 h-3 w-1/2 rounded bg-brand-muted/60" />
                  </div>
                  <Calendar className="h-5 w-5 text-brand-accent" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admin Note */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-brand-border bg-card p-6 text-center">
          <p className="text-sm text-foreground/60">
            This platform will grow into a full content hub managed through an
            admin dashboard — no developer needed to publish new articles.
          </p>
        </div>
      </section>
    </>
  );
}