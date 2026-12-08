import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import hero from "@/assets/hero-tower.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[92svh] overflow-hidden">
      <img
        src={hero}
        alt="Black glass tower rising into the night"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-veil)" }}
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-36 sm:px-8 sm:pb-28">
        <p className="eyebrow animate-rise" style={{ animationDelay: "120ms" }}>
          Apex Holdings — Established Group of Companies
        </p>

        <h1 className="display-xl mt-6 text-[clamp(2.5rem,10vw,8rem)]">
          <span
            className="animate-rise block text-silver-sheen"
            style={{ animationDelay: "220ms" }}
          >
            Set{" "}
          </span>
          <span className="animate-rise block" style={{ animationDelay: "360ms" }}>
            The Standard<span className="text-crimson">.</span>
          </span>
        </h1>

        <div
          className="animate-line hairline mt-10 h-px w-full"
          style={{ animationDelay: "520ms" }}
        />

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p
            className="animate-rise max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "620ms" }}
          >
            A privately held group of operating companies, managed to a single standard of
            governance, discipline and long-term performance.
          </p>

          <div
            className="animate-rise flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "720ms" }}
          >
            <Link
              to="/divisions"
              className="group flex items-center justify-center gap-2 rounded-full border border-silver-dim/60 px-8 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-foreground transition-colors duration-500 hover:border-silver hover:bg-accent"
            >
              Our Divisions
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <a
              href="mailto:apexsupport.info@gmail.com"
              className="flex items-center justify-center rounded-full bg-crimson px-8 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary-foreground transition-all duration-500 hover:shadow-[var(--shadow-crimson)] hover:brightness-110"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
