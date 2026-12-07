import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/site";

// Basic in-memory rate limiting: 5 requests per 60 seconds per IP
const ipRequests = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 16 * 1024; // 16 KB

const ALLOWED_SERVICES = new Set([
  "Branding & Identity",
  "Web Design",
  "Digital Experiences",
  "Other",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (ipRequests.size > 1000) {
    for (const [key, entry] of ipRequests.entries()) {
      if (now > entry.resetTime) ipRequests.delete(key);
    }
  }

  const record = ipRequests.get(ip);
  if (!record || now > record.resetTime) {
    ipRequests.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }

  record.count += 1;
  return true;
}

/** Trim and strip ASCII control characters; optionally collapse newlines for single-line fields. */
function sanitizeString(value: unknown, singleLine = true): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
  if (!singleLine) return cleaned;
  return cleaned.replace(/[\r\n]+/g, " ");
}

function isSameOrigin(req: Request): boolean {
  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  const hostHeader = req.headers.get("host");

  const allowedOrigins = new Set<string>([SITE_URL]);
  if (hostHeader) {
    allowedOrigins.add(`https://${hostHeader}`);
    allowedOrigins.add(`http://${hostHeader}`);
  }

  const candidate = originHeader || refererHeader;
  if (!candidate) {
    // Allow requests without Origin/Referer (e.g. same-origin curl/server calls),
    // while rejecting any explicit cross-origin browser request.
    return true;
  }

  try {
    const parsed = new URL(candidate);
    return allowedOrigins.has(parsed.origin);
  } catch {
    return false;
  }
}

export interface ContactPayload {
  type?: "contact" | "newsletter";
  name?: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
  _hp?: string;
}

export async function POST(req: Request) {
  try {
    if (!isSameOrigin(req)) {
      return NextResponse.json(
        { error: "Forbidden request origin." },
        { status: 403 }
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip")?.trim() ||
      "127.0.0.1";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment before trying again." },
        { status: 429 }
      );
    }

    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
      const declaredLength = Number(contentLengthHeader);
      if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "Request payload is too large." },
          { status: 413 }
        );
      }
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const body = parsed as Record<string, unknown>;

    // Honeypot check: silent return 200 if filled
    if (body._hp !== undefined) {
      const hp = sanitizeString(body._hp);
      if (hp === null) {
        return NextResponse.json(
          { error: "Invalid request payload." },
          { status: 400 }
        );
      }
      if (hp.length > 0) {
        return NextResponse.json({ success: true });
      }
    }

    const type = body.type === undefined ? "contact" : body.type;
    if (type !== "contact" && type !== "newsletter") {
      return NextResponse.json(
        { error: "Invalid submission type." },
        { status: 400 }
      );
    }

    const email = sanitizeString(body.email);
    if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const isNewsletter = type === "newsletter";
    let cleanName = "";
    let cleanCompany = "N/A";
    let cleanService = "Other";
    let cleanBudget = "Unspecified";
    let cleanMessage = "";

    if (!isNewsletter) {
      const name = sanitizeString(body.name);
      if (!name || name.length < 2 || name.length > 120) {
        return NextResponse.json(
          { error: "Please enter a valid name (2–120 characters)." },
          { status: 400 }
        );
      }
      cleanName = name;

      if (body.company !== undefined) {
        const company = sanitizeString(body.company);
        if (company === null || company.length > 120) {
          return NextResponse.json(
            { error: "Company name must be 120 characters or fewer." },
            { status: 400 }
          );
        }
        if (company.length > 0) cleanCompany = company;
      }

      if (body.service !== undefined) {
        const service = sanitizeString(body.service);
        if (service === null || service.length > 80) {
          return NextResponse.json(
            { error: "Invalid service selection." },
            { status: 400 }
          );
        }
        cleanService = ALLOWED_SERVICES.has(service) ? service : "Other";
      }

      if (body.budget !== undefined) {
        const budget = sanitizeString(body.budget);
        if (budget === null || budget.length > 60) {
          return NextResponse.json(
            { error: "Invalid budget selection." },
            { status: 400 }
          );
        }
        if (budget.length > 0) cleanBudget = budget;
      }

      const message = sanitizeString(body.message, false);
      if (!message || message.length < 5 || message.length > 3000) {
        return NextResponse.json(
          { error: "Please enter a message (5–3000 characters)." },
          { status: 400 }
        );
      }
      cleanMessage = message;
    }

    const webhookUrl = process.env.LEADS_WEBHOOK_URL;
    const timestamp = new Date().toISOString();

    if (webhookUrl) {
      const webhookPayload = isNewsletter
        ? {
            type: "newsletter",
            timestamp,
            email,
          }
        : {
            type: "contact",
            timestamp,
            name: cleanName,
            email,
            company: cleanCompany,
            service: cleanService,
            budget: cleanBudget,
            message: cleanMessage,
          };

      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(webhookPayload),
      });

      if (!res.ok) {
        console.error("Contact webhook request failed with status", res.status);
        return NextResponse.json(
          { error: "Unable to process request at this time. Please try again later." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: isNewsletter
        ? "Thank you for subscribing!"
        : "Thank you for reaching out. We will get back to you shortly.",
    });
  } catch {
    console.error("API contact request failed");
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
