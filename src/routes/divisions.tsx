import { createFileRoute } from "@tanstack/react-router";
import { Divisions } from "@/components/apex/Divisions";
import { PageHero } from "@/components/apex/PageHero";

export const Route = createFileRoute("/divisions")({
  head: () => ({
    meta: [
      { title: "Divisions — APEX Holdings" },
      {
        name: "description",
        content:
          "The operating divisions held by APEX Holdings. Placeholder listings until the final portfolio is confirmed.",
      },
      { property: "og:title", content: "Divisions — APEX Holdings" },
      {
        property: "og:description",
        content: "The operating companies held and managed by APEX Holdings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DivisionsPage,
});

function DivisionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Divisions"
        title="What we"
        accent="do"
        copy="Placeholder listings below. Each division will carry its own name, sector and description once the final portfolio is confirmed."
      />
      <Divisions />
    </>
  );
}
