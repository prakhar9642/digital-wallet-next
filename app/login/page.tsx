"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SiteShell from "@/components/site-shell";
import { login } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    login(email || "demo@payflow.app");
    setMessage("Login successful. You can now access your wallet dashboard.");
    const next = new URLSearchParams(window.location.search).get("next");
    router.push(next || "/dashboard");
  }

  return (
    <SiteShell>
      <section className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-600">Log in to continue to PayFlow wallet.</p>
        <form className="mt-6 space-y-4" onSubmit={handleLogin}>
          <div>
            <label htmlFor="loginEmail" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              name="email"
              id="loginEmail"
              type="email"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="loginPassword" className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="loginPassword"
              type="password"
              minLength={6}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              placeholder="******"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Log In
          </button>
        </form>
        {message && <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
        <p className="mt-5 text-sm text-slate-600">
          New user?{" "}
          <Link href="/register" className="font-semibold text-blue-700 hover:text-blue-800">
            Create account
          </Link>
        </p>
      </section>
    </SiteShell>
  );
}
