import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/apex/Contact";
import { PageHero } from "@/components/apex/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — APEX Holdings" },
      {
        name: "description",
        content:
          "Contact the APEX Holdings executive office for acquisition proposals, partnership enquiries and supplier submissions.",
      },
      { property: "og:title", content: "Contact — APEX Holdings" },
      {
        property: "og:description",
        content: "Reach the APEX Holdings executive office directly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak with the"
        accent="group"
        copy="Placeholder details below. Once confirmed, this page will carry the full contact directory for the executive office and each division."
      />
      <Contact />
    </>
  );
}
