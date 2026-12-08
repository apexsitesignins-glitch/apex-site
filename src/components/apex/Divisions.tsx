import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

const divisions = [
  {
    n: "01",
    name: "Apex Media",
    field: "Social media & content",
    copy: "Strategic social media management and content creation designed to strengthen brands and build a powerful digital presence.",
  },
  {
    n: "02",
    name: "Apex AI",
    field: "Websites & voice assistants",
    copy: "Advanced websites and AI powered voice assistants that streamline operations, enhance customer experiences, and help businesses scale.",
  },
  {
    n: "03",
    name: "Apex Marketing",
    field: "Advertising & campaigns",
    copy: "Results driven advertising and creative campaigns engineered to increase brand visibility, attract customers, and accelerate business growth.",
  },
];

export function Divisions() {
  return (
    <section className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {divisions.map((d, i) => (
            <Reveal key={d.name} delay={i * 70}>
              <article className="group relative flex h-full flex-col bg-background p-8 transition-colors duration-500 hover:bg-accent sm:p-10">
                <span className="absolute left-0 top-0 h-px w-0 bg-crimson transition-all duration-700 group-hover:w-full" />
                <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-crimson">
                  {d.n}
                </p>
                <h2 className="mt-8 font-display text-2xl font-extrabold uppercase tracking-tight text-foreground">
                  {d.name}
                </h2>
                <p className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-silver-dim">
                  {d.field}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{d.copy}</p>
                <div className="mt-8 flex-1" />
                <Link
                  to="/get-a-quote"
                  search={{ division: d.name }}
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-silver-dim/50 px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-foreground transition-colors duration-500 hover:border-crimson hover:bg-crimson hover:text-primary-foreground"
                >
                  Get a Quote
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
