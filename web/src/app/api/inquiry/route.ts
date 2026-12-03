const CMS = process.env.CMS_URL || "http://cms:1337";
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

const INTERESTS = ["products", "software", "network", "other"];
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "Too many requests" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  // Bots fill the hidden field. Pretend it worked so they do not retry.
  if (clip(body.website, 50)) return Response.json({ ok: true });

  const name = clip(body.name, 120);
  const phone = clip(body.phone, 40);
  const message = clip(body.message, 4000);
  const email = clip(body.email, 160);
  const interest = INTERESTS.includes(String(body.interest)) ? String(body.interest) : "other";
  if (!name || !message || phone.replace(/\D/g, "").length < 7) {
    return Response.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  const data: Record<string, string> = { name, phone, message, interest };
  if (email) data.email = email;
  const productName = clip(body.productName, 200);
  if (productName) data.productName = productName;

  try {
    const res = await fetch(`${CMS}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return Response.json({ error: "Could not save" }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Could not save" }, { status: 502 });
  }
}
