"use client";

import { useState } from "react";
import Link from "next/link";
import AuthGate from "@/components/auth-gate";
import SiteShell from "@/components/site-shell";
import { formatCurrency, readWalletData, type WalletData } from "@/lib/wallet";

export default function DashboardPage() {
  const [data] = useState<WalletData>(() => readWalletData());

  const recent = data.transactions.slice(0, 4);

  return (
    <AuthGate>
      <SiteShell>
        <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-700 p-6 text-white md:col-span-2">
          <p className="text-sm text-blue-100">Current Wallet Balance</p>
          <h1 className="mt-2 text-4xl font-bold">{formatCurrency(data.balance)}</h1>
          <p className="mt-3 text-sm text-blue-100">Your wallet is active and secured.</p>
        </article>
        <article className="glass-card rounded-3xl p-6">
          <p className="text-sm text-slate-500">Rewards Points</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">{data.profile.rewardsPoints}</h2>
          <p className="mt-2 text-sm text-slate-600">Earn more points by paying with wallet balance.</p>
        </article>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/add-money", label: "Add Money" },
          { href: "/send-money", label: "Send Money" },
          { href: "/transactions", label: "View Transactions" },
          { href: "/profile", label: "Manage Profile" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-center font-semibold text-slate-700 shadow-sm hover:border-blue-400 hover:text-blue-700"
          >
            {item.label}
          </Link>
        ))}
        </section>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Recent Transactions</h2>
        <div className="mt-4 space-y-3">
          {recent.map((txn) => (
            <div key={txn.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <div>
                <p className="font-medium text-slate-900">{txn.description}</p>
                <p className="text-xs text-slate-500">
                  {txn.counterparty} . {new Date(txn.createdAt).toLocaleString("en-IN")}
                </p>
              </div>
              <p className={`font-semibold ${txn.type === "credit" ? "text-emerald-600" : "text-rose-600"}`}>
                {txn.type === "credit" ? "+" : "-"}
                {formatCurrency(txn.amount)}
              </p>
            </div>
          ))}
        </div>
        </section>
      </SiteShell>
    </AuthGate>
  );
}
