"use client";
import { useState } from "react";

export default function Newsletter() {
  const [msg, setMsg] = useState<{ t: string; ok: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const v = String(new FormData(form).get("email") ?? "").trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

    if (!ok) {
      setMsg({ t: "Please enter a valid email address.", ok: false });
      return;
    }

    setLoading(true);
    setMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          email: v,
          _hp: "",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to subscribe. Please try again.");
      }

      setMsg({ t: data.message || "Thank you for subscribing!", ok: true });
      form.reset();
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Unable to subscribe. Please try again.";
      setMsg({ t: errorMsg, ok: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <label htmlFor="em" style={{ position: "absolute", left: -9999 }}>Email address</label>
      <input
        id="em"
        name="email"
        type="email"
        placeholder="you@email.com"
        autoComplete="email"
        aria-describedby="msg"
        disabled={loading}
      />
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Subscribing..." : "Subscribe"}
      </button>
      <p id="msg" role="status" aria-live="polite" style={{ color: msg?.ok ? "#C9CEB6" : "#f3b6a8" }}>
        {msg?.t}
      </p>
    </form>
  );
}
