"use client";

import { useMemo, useState } from "react";
import AuthGate from "@/components/auth-gate";
import SiteShell from "@/components/site-shell";
import { formatCurrency, readWalletData, type Transaction } from "@/lib/wallet";

type FilterType = "all" | "credit" | "debit";

export default function TransactionsPage() {
  const [transactions] = useState<Transaction[]>(() => readWalletData().transactions);
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = useMemo(() => {
    if (filter === "all") {
      return transactions;
    }
    return transactions.filter((txn) => txn.type === filter);
  }, [transactions, filter]);

  return (
    <AuthGate>
      <SiteShell>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-slate-900">Transaction History</h1>
          <div className="flex gap-2">
            {(["all", "credit", "debit"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  filter === item ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {filtered.length === 0 && <p className="text-sm text-slate-600">No transactions found for this filter.</p>}
          {filtered.map((txn) => (
            <article key={txn.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
              <div>
                <p className="font-semibold text-slate-900">{txn.description}</p>
                <p className="text-xs text-slate-500">
                  {txn.id} . {txn.counterparty} . {new Date(txn.createdAt).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${txn.type === "credit" ? "text-emerald-600" : "text-rose-600"}`}>
                  {txn.type === "credit" ? "+" : "-"}
                  {formatCurrency(txn.amount)}
                </p>
                <p className="text-xs uppercase tracking-wide text-slate-500">{txn.status}</p>
              </div>
            </article>
          ))}
        </div>
        </section>
      </SiteShell>
    </AuthGate>
  );
}
