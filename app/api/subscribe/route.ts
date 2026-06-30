import { NextResponse } from "next/server";

/*
  POST /api/subscribe
  ──────────────────────────────────────────────────────────────
  Newsletter signup endpoint. Validates the email server-side and
  is the single place to connect a real ESP.

  CONNECT HERE (Klaviyo / Mailchimp): replace the marked block below
  with a call to your provider, reading the key from an env var
  (e.g. process.env.KLAVIYO_API_KEY). Never expose the key client-side.
  ──────────────────────────────────────────────────────────────
*/

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let email: unknown;
  try {
    const body = await request.json();
    email = body?.email;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  if (typeof email !== "string" || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  const normalized = email.trim().toLowerCase();

  try {
    // ── CONNECT HERE ──────────────────────────────────────────
    // Example (Klaviyo):
    //   const res = await fetch("https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/", {
    //     method: "POST",
    //     headers: {
    //       Authorization: `Klaviyo-API-Key ${process.env.KLAVIYO_API_KEY}`,
    //       "Content-Type": "application/json",
    //       revision: "2024-10-15",
    //     },
    //     body: JSON.stringify({ /* list id + profile with `normalized` */ }),
    //   });
    //   if (!res.ok) throw new Error("ESP error");
    //
    // Until then, log on the server so the integration point is observable.
    console.log(`[subscribe] queued ${normalized} (no ESP connected)`);
    // ──────────────────────────────────────────────────────────

    return NextResponse.json(
      { ok: true, message: "Thank you — you're on the list." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 502 }
    );
  }
}

// Reject other verbs cleanly.
export async function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
