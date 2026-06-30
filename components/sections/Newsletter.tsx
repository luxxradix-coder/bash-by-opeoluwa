"use client";

import { useState, type FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/*
  Newsletter capture. Posts to the /api/subscribe route handler, which
  validates server-side and is where the real ESP (Klaviyo / Mailchimp)
  gets connected — see app/api/subscribe/route.ts.
*/
async function subscribe(email: string): Promise<string> {
  const res = await fetch("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    message?: string;
    error?: string;
  };
  if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data.message ?? "Thank you — you're on the list.";
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    try {
      const ok = await subscribe(email);
      setStatus("success");
      setMessage(ok);
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="newsletter" className="border-t border-line py-section">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow withRule className="justify-center">
              The List
            </Eyebrow>
            <h2 className="font-display mt-5 text-3xl font-light leading-[1.05] tracking-[-0.015em] text-ink sm:text-4xl">
              Early access, new arrivals, atelier notes.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone">
              Join our list for first looks at each collection and private
              client previews. No noise — just the work.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="mx-auto mt-9 max-w-md">
              <div className="flex items-stretch border-b border-ink/30 focus-within:border-clay">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  aria-invalid={status === "error"}
                  aria-describedby="newsletter-status"
                  className="w-full bg-transparent py-3 text-base text-ink placeholder:text-stone/70 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="shrink-0 px-2 text-eyebrow text-ink transition-colors hover:text-clay disabled:opacity-50"
                >
                  {status === "loading" ? "Joining…" : "Subscribe"}
                </button>
              </div>
              {/* Live region announces success/error to assistive tech */}
              <p
                id="newsletter-status"
                role="status"
                aria-live="polite"
                className={`mt-3 min-h-[1.25rem] text-sm ${
                  status === "error" ? "text-clay" : "text-stone"
                }`}
              >
                {message}
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
