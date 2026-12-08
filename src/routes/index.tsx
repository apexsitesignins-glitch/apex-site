import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/apex/Hero";
import { Reveal } from "@/components/apex/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "APEX Holdings — Set the Standard" },
      {
        name: "description",
        content:
          "APEX Holdings is a privately held group of operating companies. Explore our divisions, our approach and how to reach the executive office.",
      },
      { property: "og:title", content: "APEX Holdings — Set the Standard" },
      {
        property: "og:description",
        content: "A privately held group of operating companies built on one standard of execution.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  {
    to: "/divisions",
    n: "01",
    title: "Divisions",
    copy: "The operating companies held by the group. Placeholder overview until the final list is confirmed.",
    cta: "View divisions",
  },
  {
    to: "/about",
    n: "02",
    title: "About",
    copy: "Who we are, how the group is governed and the principles behind every decision.",
    cta: "About the group",
  },
  {
    to: "/contact",
    n: "03",
    title: "Contact",
    copy: "Proposals, partnerships and mandates reviewed directly by the executive office.",
    cta: "Contact us",
  },
] as const;

const assurances = [
  {
    title: "Long-term ownership",
    copy: "Placeholder copy. We buy and build to hold, not to exit on a schedule.",
  },
  {
    title: "Disciplined governance",
    copy: "Placeholder copy. One reporting standard applied consistently across the group.",
  },
  {
    title: "Operator-led",
    copy: "Placeholder copy. Management teams keep control of the business they know best.",
  },
];

function Index() {
  return (
    <>
      <Hero />

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">The group</p>
            <h2 className="display-xl mt-6 max-w-3xl text-[clamp(1.9rem,5vw,3.25rem)] text-silver-sheen">
              A structured holding company, built for the long term
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.to} delay={i * 90}>
                <Link
                  to={p.to}
                  className="group flex h-full flex-col justify-between gap-10 bg-background p-8 transition-colors duration-500 hover:bg-accent sm:p-10"
                >
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-crimson">
                      {p.n}
                    </p>
                    <h3 className="display-xl mt-6 text-[clamp(1.5rem,3.5vw,2.1rem)] text-silver-sheen">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
                  </div>
                  <span className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-silver-dim transition-colors group-hover:text-foreground">
                    {p.cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-3">
          {assurances.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <div className="border-t border-crimson/70 pt-6">
                <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-foreground">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <Reveal>
            <h2 className="display-xl max-w-2xl text-[clamp(1.7rem,4.5vw,2.75rem)] text-silver-sheen">
              Enquiries are handled by the executive office
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <a
              href="mailto:apexsupport.info@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-8 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary-foreground transition-all duration-500 hover:shadow-[var(--shadow-crimson)] hover:brightness-110"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
