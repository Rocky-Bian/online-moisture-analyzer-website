import nodemailer from "nodemailer";

const fields = [
  "firstName", "lastName", "email", "company", "product", "productLine",
  "inquiryType", "country", "message", "sourcePage", "material", "moistureRange",
  "particleSizeRange", "processGeometry", "materialTemperature", "installationPoint",
  "communication", "currentMethod", "sampleVolume", "requiredTestTime", "dataRequirement",
  "liquidPhases", "pipeSize", "conditions",
];

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ saved: false }, { status });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return fail(403);
  if (Number(request.headers.get("content-length")) > 32768) return fail(413);
  const form = await request.formData().catch(() => null);
  if (!form || form.get("_honey")) return fail(400);
  const id = String(form.get("submissionId"));
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)) return fail(400);
  const details: Record<string, string> = {};
  for (const key of fields) {
    const value = form.get(key);
    if (value === null) continue;
    if (typeof value !== "string" || value.length > (key === "message" ? 8000 : 500)) return fail(400);
    if (value.trim()) details[key] = value.trim();
  }
  const { email, company, firstName, lastName, product = "General" } = details;
  if (!company || !firstName || !lastName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400);
  const url = process.env.ALZRO_SUPABASE_URL;
  const key = process.env.ALZRO_SUPABASE_SECRET_KEY;
  if (!url || !key) return fail(503);
  const table = url + "/rest/v1/alzro_inquiries";
  const headers = { apikey: key, "Content-Type": "application/json" };
  const saved = await fetch(table, {
    method: "POST", headers, signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ id, email, company, product, details }),
  }).catch(() => null);
  if (!saved?.ok) {
    if (saved?.status === 409 && (await saved.json()).code === "23505") {
      return Response.json({ saved: true });
    }
    console.error("Inquiry insert failed", saved?.status ?? "network");
    return fail(503);
  }

  // A notification failure must never ask a buyer to submit a stored lead again.
  let accepted = false;
  let code = 0;
  try {
    const pass = process.env.ALZRO_SMTP_AUTH_CODE?.trim();
    if (pass) {
      const user = "rocky@alzro.com";
      const smtp = nodemailer.createTransport({
        host: "hwsmtp.qiye.163.com", port: 465, secure: true,
        auth: { user, pass }, connectionTimeout: 6000, greetingTimeout: 5000,
        socketTimeout: 10000,
      });
      const result = await smtp.sendMail({
        from: user, to: user,
        replyTo: /^[a-z0-9._+%-]+@[a-z0-9.-]+$/i.test(email) ? email : undefined,
        subject: "New inquiry from ALZRO website",
        text: Object.entries({ ...details, product, reference: id })
          .map(([name, value]) => `${name}: ${value}`).join("\n"),
      });
      accepted = result.accepted.length === 1;
      code = Number.parseInt(result.response, 10) || 0;
    } else {
      const response = await fetch("https://formsubmit.co/ajax/rocky@alzro.com", {
        method: "POST", signal: AbortSignal.timeout(6500),
        headers: { "Content-Type": "application/json", Accept: "application/json", Referer: "https://www.alzro.com/contact" },
        body: JSON.stringify({ ...details, product, reference: id,
          _subject: "New inquiry from ALZRO website", _captcha: "false", _template: "table" }),
      });
      code = response.status;
      accepted = response.ok && String((await response.json()).success) === "true";
    }
  } catch (error) {
    if (error instanceof Error && "responseCode" in error && typeof error.responseCode === "number") {
      code = error.responseCode;
    }
  }
  if (!accepted) console.error("Inquiry notification failed", id, code);
  const updated = await fetch(table + "?id=eq." + id, {
    method: "PATCH", headers, signal: AbortSignal.timeout(3000),
    body: JSON.stringify({ notification: accepted ? "accepted" : "failed", notification_code: code }),
  }).catch(() => null);
  if (!updated?.ok) console.error("Inquiry notification status pending", id);
  return Response.json({ saved: true });
}
