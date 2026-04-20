"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SiteShell from "@/components/site-shell";
import { login } from "@/lib/auth";
import { readWalletData, writeWalletData } from "@/lib/wallet";

export default function RegisterPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    const data = readWalletData();
    data.profile.fullName = fullName || data.profile.fullName;
    data.profile.email = email || data.profile.email;
    data.profile.phone = phone || data.profile.phone;
    writeWalletData(data);
    login(email || "demo@payflow.app");
    setMessage("Account created and profile initialized successfully.");
    event.currentTarget.reset();
    router.push("/dashboard");
  }

  return (
    <SiteShell>
      <section className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-900">Create your wallet</h1>
        <p className="mt-2 text-sm text-slate-600">Set up your PayFlow account in under a minute.</p>
        <form className="mt-6 space-y-4" onSubmit={handleRegister}>
          <input
            name="fullName"
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            placeholder="Full name"
          />
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            placeholder="Email address"
          />
          <input
            name="phone"
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            placeholder="Mobile number"
          />
          <input
            type="password"
            minLength={6}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            placeholder="Password"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Create Account
          </button>
        </form>
        {message && <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
        <p className="mt-5 text-sm text-slate-600">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-800">
            Login
          </Link>
        </p>
      </section>
    </SiteShell>
  );
}
