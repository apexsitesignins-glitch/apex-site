import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const QuoteSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(60).optional().default(""),
  division: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(4000),
});

const escape = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const sendQuoteRequest = createServerFn({ method: "POST" })
  .validator((input: unknown) => QuoteSchema.parse(input))
  .handler(async ({ data }) => {
    console.log(`[quote] incoming request for ${data.division}`);

    const resendKey = process.env["RESEND_API_KEY"];
    if (!resendKey) {
      console.error("[quote] RESEND_API_KEY is not set");
      return {
        ok: false as const,
        error:
          "We couldn't send your request right now. Please email apexsupport.info@gmail.com directly.",
      };
    }

    // Until apexholdings.site is verified in Resend, use Resend's shared sender
    // (it can only deliver to the email address the Resend account was created with).
    // Once verified, set QUOTE_FROM_EMAIL="APEX Holdings <quotes@apexholdings.site>".
    const from = process.env["QUOTE_FROM_EMAIL"] || "APEX Holdings <onboarding@resend.dev>";
    const to = process.env["QUOTE_TO_EMAIL"] || "apexsupport.info@gmail.com";

    const rows: Array<[string, string]> = [
      ["Division", data.division],
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone || "—"],
    ];

    const html = `<!doctype html><html><body style="background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#111111;padding:24px">
      <h2 style="margin:0 0 16px;font-size:18px;letter-spacing:.08em;text-transform:uppercase">New quote request</h2>
      <table cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.6">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:2px 16px 2px 0;color:#666666">${k}</td><td><strong>${escape(v)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:20px 0 6px;color:#666666;font-size:13px">Details</p>
      <p style="white-space:pre-wrap;font-size:14px;line-height:1.7;margin:0">${escape(data.message)}</p>
    </body></html>`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Quote request — ${data.division} — ${data.name}`,
        html,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error(`Resend request failed [${response.status}]: ${body}`);
      if (body.includes("not verified") || body.includes("your own email address")) {
        return {
          ok: false as const,
          error:
            "Sending is not active yet — the sender domain still needs to be verified. Please email apexsupport.info@gmail.com directly in the meantime.",
        };
      }
      return { ok: false as const, error: "We couldn't send your request. Please try again." };
    }


    return { ok: true as const };
  });
