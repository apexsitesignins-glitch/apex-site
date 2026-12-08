import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

const email = "apexsupport.info@gmail.com";
const phone = "(+27) 66 236 1308";
const phoneHref = "tel:+27662361308";

const details = [
  { label: "General enquiries", value: email },
  { label: "Telephone", value: phone },
];

export function Contact() {
  return (
    <section className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <dl className="divide-y divide-border border-y border-border">
            {details.map((d) => (
              <div key={d.label} className="py-6">
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-silver-dim">
                  {d.label}
                </dt>
                <dd className="mt-2 text-base text-foreground">{d.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={90}>
          <div className="border border-border p-8 sm:p-10">
            <h2 className="font-display text-xl font-exabold uppercase tracking-tight text-foreground">
              Speak with the executive office
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Placeholder copy. Acquisition proposals, partnership enquiries and supplier
              submissions are reviewed by the executive office. Final contact details and an
              enquiry form will be added once confirmed.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={`mailto:${email}`}
                className="group flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary-foreground transition-all duration-500 hover:shadow-[var(--shadow-crimson)] hover:brightness-110"
              >
                Email Us
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <a
                href={phoneHref}
                className="flex items-center justify-center rounded-full border border-silver-dim/50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-foreground transition-colors duration-500 hover:border-silver hover:bg-accent"
              >
                Call the Office
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Divisions", to: "/divisions" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        <div>
          <span className="font-display text-sm font-extrabold uppercase tracking-[0.4em] text-silver-sheen">
            Apex Holdings
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A privately held group of operating companies managed to one standard of
            governance and performance.
          </p>
        </div>

        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-silver-dim">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a
                href={`mailto:${email}`}
                className="transition-colors hover:text-foreground"
              >
                {email}
              </a>
            </li>
            <li>
              <a href={phoneHref} className="transition-colors hover:text-foreground">
                {phone}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-silver-dim">
            Navigate
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <p className="text-[0.65rem] uppercase tracking-[0.24em] text-silver-dim">
            © {new Date().getFullYear()} Apex Holdings — All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
