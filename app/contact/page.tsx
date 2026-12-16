"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  Clock,
} from "lucide-react";

import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "iconoir-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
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
              Contact Us
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              We&apos;d love to hear from you
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Reach out with questions, partnership ideas, or to learn more about
              our programs and how you can get involved.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Mail,
              label: "Email",
              value: "amwauram@gmail.com",
              href: "mailto:amwauram@gmail.com",
            },
            {
              icon: Phone,
              label: "Phone",
              value: "+254 722 446 126",
              href: "tel:+254722446126",
            },
            {
              icon: MessageCircle,
              label: "WhatsApp",
              value: "+254 722 446 126",
              href: "https://wa.me/254722446126",
            },
            {
              icon: MapPin,
              label: "Postal Address",
              value: "P.O Box 22173-00100, Nairobi",
              href: null,
            },
          ].map((item) => {
            const Icon = item.icon;
            const content = (
              <>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-accent/10">
                  <Icon className="h-5 w-5 text-brand-primary dark:text-brand-accent" />
                </div>
                <span className="mt-4 block text-xs font-semibold uppercase tracking-wider text-foreground/50">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm font-medium text-foreground">
                  {item.value}
                </span>
              </>
            );

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="rounded-2xl border border-brand-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-lg"
              >
                {content}
              </a>
            ) : (
              <div
                key={item.label}
                className="rounded-2xl border border-brand-border bg-card p-6"
              >
                {content}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="bg-brand-light dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-brand-border bg-card p-6 sm:p-8">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Send us a message
                </h2>
                <p className="mt-2 text-sm text-foreground/70">
                  Fill out the form and we&apos;ll get back to you as soon as
                  possible.
                </p>

                {submitted ? (
                  <div className="mt-6 flex flex-col items-center rounded-xl bg-brand-accent/10 p-8 text-center">
                    <CheckCircle2 className="h-12 w-12 text-brand-accent" />
                    <h3 className="mt-4 text-lg font-bold text-foreground">
                      Message sent!
                    </h3>
                    <p className="mt-2 text-sm text-foreground/70">
                      Thank you for reaching out. We&apos;ll be in touch soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-foreground/80"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          className="mt-1.5 w-full rounded-xl border border-brand-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand-accent"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-foreground/80"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          className="mt-1.5 w-full rounded-xl border border-brand-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand-accent"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-foreground/80"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        className="mt-1.5 w-full rounded-xl border border-brand-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand-accent"
                        placeholder="How can we help?"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-foreground/80"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        className="mt-1.5 w-full rounded-xl border border-brand-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand-accent"
                        placeholder="Write your message..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-primary-light hover:shadow-md sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-5 lg:col-span-2">
              <div className="rounded-2xl border border-brand-border bg-card p-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-brand-accent" />
                  <h3 className="text-base font-bold text-foreground">
                    Response Time
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  We typically respond within 1–2 business days. For urgent
                  matters, please call or WhatsApp us directly.
                </p>
              </div>

              <div className="rounded-2xl border border-brand-border bg-card p-6">
                <h3 className="text-base font-bold text-foreground">
                  Follow Us
                </h3>
                <p className="mt-2 text-sm text-foreground/70">
                  Stay connected on social media for updates and stories.
                </p>
                <div className="mt-4 flex gap-2">
                  {[
                    { icon: Facebook, label: "Facebook" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Instagram, label: "Instagram" },
                    { icon: Linkedin, label: "LinkedIn" },
                  ].map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-foreground/70 transition-colors hover:border-brand-accent hover:bg-brand-accent/10 hover:text-brand-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-6">
                <h3 className="text-base font-bold text-foreground">
                  Office Location
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  A physical office location and map will be added here once
                  confirmed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}