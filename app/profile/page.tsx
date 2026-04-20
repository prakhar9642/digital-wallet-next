"use client";

import { FormEvent, useState } from "react";
import AuthGate from "@/components/auth-gate";
import SiteShell from "@/components/site-shell";
import { readWalletData, writeWalletData, type WalletProfile } from "@/lib/wallet";

export default function ProfilePage() {
  const [profile, setProfile] = useState<WalletProfile>(() => readWalletData().profile);
  const [message, setMessage] = useState("");

  function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const updatedProfile: WalletProfile = {
      fullName: String(formData.get("fullName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      kycStatus: String(formData.get("kycStatus")) as WalletProfile["kycStatus"],
      rewardsPoints: profile.rewardsPoints,
    };

    const data = readWalletData();
    data.profile = updatedProfile;
    writeWalletData(data);
    setProfile(updatedProfile);
    setMessage("Profile and KYC preferences updated.");
  }

  return (
    <AuthGate>
      <SiteShell>
        <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Profile & KYC</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage personal details and verification status for transaction limits.
        </p>
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleUpdate}>
          <input
            name="fullName"
            required
            defaultValue={profile.fullName}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 sm:col-span-2"
            placeholder="Full name"
          />
          <input
            name="email"
            type="email"
            required
            defaultValue={profile.email}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            placeholder="Email"
          />
          <input
            name="phone"
            required
            defaultValue={profile.phone}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
            placeholder="Phone"
          />
          <select
            name="kycStatus"
            defaultValue={profile.kycStatus}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 sm:col-span-2"
          >
            <option>Not Verified</option>
            <option>Pending</option>
            <option>Verified</option>
          </select>
          <button
            type="submit"
            className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 sm:col-span-2"
          >
            Save Changes
          </button>
        </form>
        {message && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
        </section>
      </SiteShell>
    </AuthGate>
  );
}
