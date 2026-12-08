import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { PageHero } from "@/components/apex/PageHero";
import { Reveal } from "@/components/apex/Reveal";
import { sendQuoteRequest } from "@/lib/quote.functions";


const email = "apexsupport.info@gmail.com";

const divisionOptions = [
  "Apex Media",
  "Apex AI",
  "Apex Marketing",
] as const;

export const Route = createFileRoute("/get-a-quote")({
  validateSearch: (search: Record<string, unknown>) => ({
    division: typeof search["division"] === "string" ? (search["division"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Get a Quote — APEX Holdings" },
      {
        name: "description",
        content:
          "Request a quote from an APEX Holdings division. Share your details and our team will respond with a tailored proposal.",
      },
      { property: "og:title", content: "Get a Quote — APEX Holdings" },
      {
        property: "og:description",
        content: "Request a tailored quote from an APEX Holdings division.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: QuotePage,
});

const inputClass =
  "mt-2 w-full rounded-full border border-border bg-transparent px-5 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-silver-dim/70 focus:border-crimson";

const labelClass =
  "text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-silver-dim";

function QuotePage() {
  const { division } = Route.useSearch();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    division: division && divisionOptions.includes(division as never) ? division : divisionOptions[0],
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const send = useServerFn(sendQuoteRequest);

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setError(null);
    setStatus("sending");
    try {
      const result = await send({ data: form });
      if (result.ok) {
        setStatus("sent");
      } else {
        setError(result.error);
        setStatus("idle");
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  };


  return (
    <>
      <PageHero
        eyebrow="Get a Quote"
        title="Request a"
        accent="proposal"
        copy="Tell us which division you need and a little about the work. Send your details and our team will respond with a tailored quote."
      />

      <section className="relative border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="animate-rise border border-border p-10 text-center sm:p-14"
              >
                <span className="animate-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-crimson">
                  <Check className="h-7 w-7 text-primary-foreground" />
                </span>
                <h2 className="mt-8 font-display text-2xl font-extrabold uppercase tracking-tight text-foreground sm:text-3xl">
                  Request sent
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Thank you, {form.name.split(" ")[0] || "there"}. Your {form.division} enquiry has
                  reached our team and you will receive a response within 72 hours.
                </p>
                <span className="animate-line mt-8 block h-px w-full bg-crimson" />
              </div>
            ) : (
              <form onSubmit={onSubmit} className="border border-border p-8 sm:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>Full name</span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => set("name")(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Email</span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => set("email")(e.target.value)}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Phone</span>
                    <input
                      value={form.phone}
                      onChange={(e) => set("phone")(e.target.value)}
                      placeholder="(+27) 00 000 0000"
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Division</span>
                    <select
                      value={form.division}
                      onChange={(e) => set("division")(e.target.value)}
                      className={inputClass}
                    >
                      {divisionOptions.map((d) => (
                        <option key={d} value={d} className="bg-background">
                          {d}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="mt-6 block">
                  <span className={labelClass}>What do you need?</span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    placeholder="Describe the work, timeline and any specifics."
                    className="mt-2 w-full rounded-3xl border border-border bg-transparent px-5 py-4 text-sm text-foreground outline-none transition-colors placeholder:text-silver-dim/70 focus:border-crimson"
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary-foreground transition-all duration-500 hover:shadow-[var(--shadow-crimson)] hover:brightness-110 disabled:opacity-70 sm:w-auto"
                >
                  {status === "sending" ? "Sending" : "Send"}
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  )}
                </button>
                {error ? (
                  <p className="mt-4 text-[0.75rem] font-semibold text-crimson">{error}</p>
                ) : null}
                <p className="mt-4 text-[0.7rem] uppercase tracking-[0.2em] text-silver-dim">
                  Sent securely to our team — response within 72 hours
                </p>
              </form>
            )}
          </Reveal>

        </div>
      </section>
    </>
  );
}
