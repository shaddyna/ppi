"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HandHeart,
  Users,
  Building2,
  Heart,
  CheckCircle2,
  Send,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const paths = [
  {
    id: "volunteer",
    icon: HandHeart,
    title: "Volunteer",
    description:
      "Contribute your skills, time, and expertise to empower women and youth.",
    action: "Express interest",
  },
  {
    id: "partner",
    icon: Building2,
    title: "Partner",
    description:
      "Collaborate with us on community initiatives and programs.",
    action: "Inquire about partnership",
  },
  {
    id: "donate",
    icon: Heart,
    title: "Donate",
    description:
      "Support approved programs and activities that transform lives.",
    action: "Support our work",
  },
  {
    id: "program",
    icon: Users,
    title: "Join a Program",
    description:
      "Express interest in participating in one of our programs.",
    action: "Register interest",
  },
];

export default function GetInvolvedPage() {
  const [formType, setFormType] = useState<"volunteer" | "partner" | "donate" | "program">("volunteer");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const formLabels: Record<string, { title: string; fields: string[] }> = {
    volunteer: {
      title: "Volunteer Application",
      fields: ["Full Name", "Email", "Phone", "Area of Expertise", "Availability"],
    },
    partner: {
      title: "Partnership Inquiry",
      fields: ["Organization Name", "Contact Person", "Email", "Partnership Type", "Message"],
    },
    donate: {
      title: "Donation Inquiry",
      fields: ["Full Name", "Email", "Phone", "Donation Amount (KES)", "Message"],
    },
    program: {
      title: "Program Registration Interest",
      fields: ["Full Name", "Email", "Phone", "Program of Interest", "Message"],
    },
  };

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
              Get Involved
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Be part of the transformation
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              There are many ways to support our mission. Whether you volunteer,
              partner, donate, or join a program — you can help women and youth
              rise with wisdom and courage.
            </p>
          </div>
        </div>
      </section>

      {/* Engagement Paths */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((path) => (
            <button
              key={path.id}
              id={path.id}
              onClick={() => {
                setFormType(path.id as typeof formType);
                document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group rounded-2xl border border-brand-border bg-card p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 transition-colors group-hover:bg-brand-accent/20 dark:bg-brand-accent/10">
                <path.icon className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {path.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {path.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary opacity-0 transition-opacity group-hover:opacity-100 dark:text-brand-accent">
                {path.action}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry-form" className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary dark:bg-brand-accent/10 dark:text-brand-accent">
              Get Started
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Tell us how you&apos;d like to help
            </h2>
            <p className="mt-4 text-base text-foreground/70">
              Fill out the form below and our team will get back to you.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-brand-border bg-card p-6 sm:p-8">
            {/* Form Type Tabs */}
            <div className="flex flex-wrap gap-2">
              {(["volunteer", "partner", "donate", "program"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFormType(type)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    formType === type
                      ? "bg-brand-primary text-white"
                      : "border border-brand-border bg-background text-foreground/70 hover:border-brand-accent/50"
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            <h3 className="mt-6 text-lg font-bold text-foreground">
              {formLabels[formType].title}
            </h3>

            {submitted ? (
              <div className="mt-6 flex flex-col items-center rounded-xl bg-brand-accent/10 p-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-brand-accent" />
                <h4 className="mt-4 text-lg font-bold text-foreground">
                  Thank you!
                </h4>
                <p className="mt-2 text-sm text-foreground/70">
                  Your inquiry has been received. We&apos;ll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                {formLabels[formType].fields.map((field) => {
                  const isMessage = field === "Message";
                  const inputId = `${formType}-${field.toLowerCase().replace(/\s+/g, "-")}`;
                  return (
                    <div key={field}>
                      <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-foreground/80"
                      >
                        {field}
                      </label>
                      {isMessage ? (
                        <textarea
                          id={inputId}
                          name={inputId}
                          rows={4}
                          required
                          className="mt-1.5 w-full rounded-xl border border-brand-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand-accent"
                          placeholder={`Enter your ${field.toLowerCase()}...`}
                        />
                      ) : (
                        <input
                          id={inputId}
                          name={inputId}
                          type={
                            field.includes("Email")
                              ? "email"
                              : field.includes("Phone")
                              ? "tel"
                              : "text"
                          }
                          required
                          className="mt-1.5 w-full rounded-xl border border-brand-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand-accent"
                          placeholder={`Enter your ${field.toLowerCase()}`}
                        />
                      )}
                    </div>
                  );
                })}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-primary-light hover:shadow-md sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Donation Info */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-secondary to-brand-primary p-8 sm:p-12">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, rgba(187,163,95,0.6) 0%, transparent 50%)",
            }}
          />
          <div className="relative max-w-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Heart className="h-6 w-6 text-brand-accent" />
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Support our initiatives
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Your generosity helps us empower women and youth through financial
              stewardship, leadership development, and community projects.
            </p>
            <p className="mt-4 text-sm text-white/70">
              For donation inquiries, please contact us directly or use the form
              above. Online donation integration (M-Pesa) is coming soon.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:amwauram@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary-dark shadow-lg transition-all duration-300 hover:bg-brand-accent-light"
              >
                <Sparkles className="h-4 w-4" />
                Contact Us to Donate
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
              >
                Other Ways to Connect
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}