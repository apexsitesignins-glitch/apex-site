import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/apex/PageHero";
import { Reveal } from "@/components/apex/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — APEX Holdings" },
      {
        name: "description",
        content:
          "APEX Holdings is a privately held group of operating companies built on disciplined ownership, long-term capital and uncompromising standards.",
      },
      { property: "og:title", content: "About — APEX Holdings" },
      {
        property: "og:description",
        content: "A privately held group built on disciplined ownership and long-term capital.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    n: "I",
    title: "Ownership, not speculation",
    copy: "Placeholder copy. We hold the businesses we build and measure results across decades, not quarters.",
  },
  {
    n: "II",
    title: "Operational discipline",
    copy: "Placeholder copy. Every division reports to a single standard of governance, reporting and execution.",
  },
  {
    n: "III",
    title: "Partnership first",
    copy: "Placeholder copy. We back operators, protect their independence and supply the capital and systems behind them.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A group built on"
        accent="standards"
        copy="Apex Holdings is a forward-thinking company built on ambition, innovation, and a commitment to excellence."
      />

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                Apex Holdings is a forward-thinking company built on ambition, innovation, and a commitment to excellence. We focus on creating value through strategic opportunities, strong partnerships, and high quality solutions.
              </p>
              <p>
                Our goal is simple: to operate at the highest level, build lasting relationships, and continuously pursue new opportunities for growth. With a professional approach and a vision for the future, Apex Holdings strives to set the standard in everything we do.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
