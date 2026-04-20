"use client";

import { FormEvent, useState } from "react";
import AuthGate from "@/components/auth-gate";
import SiteShell from "@/components/site-shell";

export default function SupportPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Support request submitted. Our team will contact you shortly.");
    event.currentTarget.reset();
  }

  return (
    <AuthGate>
      <SiteShell>
        <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Help & Support</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Need help with transfers, failed payments, or account security? Send us your issue and we will
            guide you.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            <li>Refund timeline: 3-5 business days</li>
            <li>24x7 wallet monitoring and alerts</li>
            <li>KYC assistance for higher limits</li>
          </ul>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              required
              placeholder="Your name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            />
            <input
              type="email"
              required
              placeholder="Email"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            />
            <textarea
              required
              rows={5}
              placeholder="Describe your issue..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Submit Ticket
            </button>
          </form>
          {message && <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-blue-700">{message}</p>}
        </article>
        </section>
      </SiteShell>
    </AuthGate>
  );
}
