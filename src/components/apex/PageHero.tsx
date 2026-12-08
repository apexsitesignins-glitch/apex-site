import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  accent,
  copy,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  copy: string;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-44 sm:pb-24">
      <div
        className="absolute inset-0 -z-10 opacity-70"
        style={{ background: "var(--gradient-veil)" }}
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-xl mt-6 max-w-4xl text-[clamp(2.5rem,9vw,6rem)]">
            <span className="text-silver-sheen">{title}</span>
            {accent ? <span className="text-crimson"> {accent}</span> : null}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {copy}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
