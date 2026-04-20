"use client";

import { FormEvent, useState } from "react";
import AuthGate from "@/components/auth-gate";
import SiteShell from "@/components/site-shell";
import { formatCurrency, makeTxnId, readWalletData, writeWalletData } from "@/lib/wallet";

export default function AddMoneyPage() {
  const [balance, setBalance] = useState(() => readWalletData().balance);
  const [message, setMessage] = useState("");

  function handleAddMoney(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const amount = Number(formData.get("amount"));
    const method = String(formData.get("method"));

    if (Number.isNaN(amount) || amount <= 0) {
      setMessage("Enter a valid amount greater than zero.");
      return;
    }

    const data = readWalletData();
    data.balance += amount;
    data.transactions.unshift({
      id: makeTxnId(),
      type: "credit",
      amount,
      status: "success",
      description: `Added money via ${method}`,
      counterparty: "Self Top-up",
      createdAt: new Date().toISOString(),
    });
    writeWalletData(data);
    setBalance(data.balance);
    setMessage(`Money added successfully. New balance: ${formatCurrency(data.balance)}`);
    event.currentTarget.reset();
  }

  return (
    <AuthGate>
      <SiteShell>
        <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Add Money</h1>
        <p className="mt-2 text-sm text-slate-600">Current balance: {formatCurrency(balance)}</p>
        <form className="mt-6 space-y-4" onSubmit={handleAddMoney}>
          <input
            name="amount"
            type="number"
            min={1}
            required
            placeholder="Enter amount"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />
          <select
            name="method"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          >
            <option>UPI</option>
            <option>Debit Card</option>
            <option>Net Banking</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Add to Wallet
          </button>
        </form>
        {message && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
        </section>
      </SiteShell>
    </AuthGate>
  );
}
