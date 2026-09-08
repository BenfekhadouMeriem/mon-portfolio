import { createFileRoute } from "@tanstack/react-router";

type Body = { name?: string; email?: string; message?: string; company?: string; elapsedMs?: number };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_MS = 2000;

/** Returns a reason when the submission looks automated. */
function spamReason(b: Body): string | null {
  if (typeof b.company === "string" && b.company.trim() !== "") return "honeypot";
  if (typeof b.elapsedMs === "number" && b.elapsedMs >= 0 && b.elapsedMs < MIN_FILL_MS) return "too_fast";
  return null;
}

function validate(b: Body) {
  const errs: string[] = [];
  if (!b.name || b.name.trim().length < 2 || b.name.length > 100) errs.push("name");
  if (!b.email || !EMAIL_RE.test(b.email.trim()) || b.email.length > 255) errs.push("email");
  if (!b.message || b.message.trim().length < 10 || b.message.length > 2000) errs.push("message");
  return errs;
}


function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Body;
        try {
          body = (await request.json()) as Body;
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }
        const spam = spamReason(body);
        if (spam) {
          return Response.json(
            { error: "Submission blocked by spam protection.", code: "spam_blocked", reason: spam },
            { status: 422 }
          );
        }
        const errs = validate(body);
        if (errs.length) {
          return Response.json({ error: `Invalid fields: ${errs.join(", ")}` }, { status: 400 });
        }


        const RESEND_API_KEY = process.env.RESEND_API_KEY;
        // TO is fully configurable; defaults to the portfolio owner's inbox.
        const TO = process.env.CONTACT_TO_EMAIL || "benfekhadoumeriem@gmail.com";
        // FROM must be an address on a domain verified in Resend.
        const FROM = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

        // Dry-run seam used by automated tests: resolves the recipient without sending.
        if (new URL(request.url).searchParams.get("dry_run") === "1") {
          return Response.json({ ok: true, dryRun: true, to: TO, from: FROM });
        }

        if (!RESEND_API_KEY) {
          return Response.json(
            { error: "Email service is not configured yet. Please email me directly at benfekhadoumeriem@gmail.com.", code: "no_api_key" },
            { status: 503 }
          );
        }


        const name = body.name!.trim();
        const email = body.email!.trim();
        const message = body.message!.trim();

        const html = `
          <div style="font-family:Inter,Arial,sans-serif;background:#0C0112;color:#f3f3f3;padding:24px;border-radius:16px;">
            <h2 style="background:linear-gradient(90deg,#A020F0,#FA6D60);-webkit-background-clip:text;color:transparent;margin:0 0 12px;">New portfolio message</h2>
            <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
            <p style="white-space:pre-wrap;background:rgba(255,255,255,0.05);padding:12px;border-radius:12px;">${escapeHtml(message)}</p>
          </div>`;

        try {
          const r = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
              from: FROM,
              to: [TO],
              reply_to: email,
              subject: `Portfolio contact — ${name}`,
              html,
            }),
          });
          if (!r.ok) {
            const txt = await r.text().catch(() => "");
            return Response.json(
              { error: `Email provider error (${r.status}): ${txt.slice(0, 200)}`, providerStatus: r.status, code: "provider_error" },
              { status: 502 }
            );
          }
          const data = (await r.json().catch(() => ({}))) as { id?: string };
          return Response.json({ ok: true, id: data.id ?? null, from: FROM, to: TO });
        } catch (e) {
          return Response.json({ error: (e as Error).message || "Network error", code: "network_error" }, { status: 500 });
        }

      },
    },
  },
});
