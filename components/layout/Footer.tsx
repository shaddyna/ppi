import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Facebook, Twitter, Instagram, Linkedin } from "iconoir-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Our Programs" },
  { href: "/impact", label: "Our Impact" },
  { href: "/founder", label: "Our Founder" },
];

const engageLinks = [
  { href: "/get-involved", label: "Volunteer" },
  { href: "/get-involved#partner", label: "Partner With Us" },
  { href: "/get-involved#donate", label: "Donate" },
  { href: "/contact", label: "Contact Us" },
];

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-light dark:bg-[#0f0f0f]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-white">
                PP
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm font-bold tracking-tight text-foreground">
                  Palm &amp; Pillar
                </span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-brand-gray">
                  Initiative
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/70">
              A faith-inspired organization empowering women and youth through
              spiritual grounding, financial stewardship, and ethical leadership.
            </p>
            <div className="mt-5 flex gap-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-foreground/70 transition-colors hover:border-brand-accent hover:bg-brand-accent/10 hover:text-brand-primary"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 transition-colors hover:text-brand-primary dark:hover:text-brand-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              Get Involved
            </h3>
            <ul className="mt-4 space-y-2.5">
              {engageLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 transition-colors hover:text-brand-primary dark:hover:text-brand-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-foreground/70">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                <a
                  href="mailto:amwauram@gmail.com"
                  className="hover:text-brand-primary dark:hover:text-brand-accent"
                >
                  amwauram@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-foreground/70">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                <a
                  href="tel:+254722446126"
                  className="hover:text-brand-primary dark:hover:text-brand-accent"
                >
                  +254 722 446 126
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                <span>P.O Box 22173-00100, Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-brand-border pt-6 sm:flex-row">
          <p className="text-xs text-foreground/60">
            © {new Date().getFullYear()} Palm &amp; Pillar Initiative. All
            rights reserved.
          </p>
          <p className="text-xs text-foreground/60">
            A faith-inspired Public Benefits Organization in Kenya.
          </p>
        </div>
      </div>
    </footer>
  );
}
