const FORCED_SOURCE = "lgzarturo.com";
const DEFAULT_LOCALE = "es";

type SubscribeBody = {
  email?: unknown;
  locale?: unknown;
  source?: unknown;
  website?: unknown;
};

type NodeLikeRequest = {
  method?: string;
  body?: SubscribeBody;
};

type NodeLikeResponse = {
  status: (code: number) => NodeLikeResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function json(
  res: NodeLikeResponse,
  status: number,
  body: Record<string, unknown>,
): void {
  res.status(status);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.json(body);
}

export default async function handler(
  req: NodeLikeRequest,
  res: NodeLikeResponse,
): Promise<void> {
  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    json(res, 405, { error: "method_not_allowed" });
    return;
  }

  const body = req.body ?? {};

  // Honeypot: pretend success without calling the upstream API.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    json(res, 202, { status: "pending" });
    return;
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || !isValidEmail(email)) {
    json(res, 400, { error: "invalid_email" });
    return;
  }

  const locale =
    typeof body.locale === "string" && body.locale.trim()
      ? body.locale.trim()
      : DEFAULT_LOCALE;

  const baseUrl = process.env.NEWSLETTER_API_BASE_URL?.replace(/\/$/, "");
  const apiKey = process.env.NEWSLETTER_API_KEY;

  if (!baseUrl || !apiKey) {
    console.error("newsletter-subscribe: missing NEWSLETTER_API_* env vars");
    json(res, 500, { error: "server_misconfigured" });
    return;
  }

  try {
    const upstream = await fetch(`${baseUrl}/v1/newsletter/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        email,
        locale,
        source: FORCED_SOURCE,
      }),
    });

    if (upstream.ok || upstream.status === 202) {
      json(res, 202, { status: "pending" });
      return;
    }

    const detail = await upstream.text().catch(() => "");
    console.error(
      "newsletter-subscribe: upstream error",
      upstream.status,
      detail.slice(0, 200),
    );
    json(res, 502, { error: "upstream_error" });
  } catch (error) {
    console.error("newsletter-subscribe: fetch failed", error);
    json(res, 502, { error: "upstream_unreachable" });
  }
}
