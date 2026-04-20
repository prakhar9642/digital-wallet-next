"use client";

import { FormEvent, useState } from "react";
import AuthGate from "@/components/auth-gate";
import SiteShell from "@/components/site-shell";
import { formatCurrency, makeTxnId, readWalletData, writeWalletData } from "@/lib/wallet";

export default function SendMoneyPage() {
  const [balance, setBalance] = useState(() => readWalletData().balance);
  const [message, setMessage] = useState("");

  function handleTransfer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const receiver = String(formData.get("receiver")).trim();
    const amount = Number(formData.get("amount"));
    const note = String(formData.get("note")).trim();

    if (!receiver) {
      setMessage("Enter a valid recipient mobile, UPI ID, or wallet ID.");
      return;
    }
    if (Number.isNaN(amount) || amount <= 0) {
      setMessage("Amount must be greater than zero.");
      return;
    }

    const data = readWalletData();
    if (amount > data.balance) {
      setMessage("Insufficient balance for this transfer.");
      return;
    }

    data.balance -= amount;
    data.profile.rewardsPoints += Math.max(1, Math.floor(amount / 100));
    data.transactions.unshift({
      id: makeTxnId(),
      type: "debit",
      amount,
      status: "success",
      description: note ? `Sent money - ${note}` : "Sent money",
      counterparty: receiver,
      createdAt: new Date().toISOString(),
    });
    writeWalletData(data);
    setBalance(data.balance);
    setMessage(`Transfer successful to ${receiver}. Remaining balance: ${formatCurrency(data.balance)}`);
    event.currentTarget.reset();
  }

  return (
    <AuthGate>
      <SiteShell>
        <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Send Money</h1>
        <p className="mt-2 text-sm text-slate-600">Available balance: {formatCurrency(balance)}</p>
        <form className="mt-6 space-y-4" onSubmit={handleTransfer}>
          <input
            name="receiver"
            required
            placeholder="Recipient mobile / UPI / wallet ID"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />
          <input
            name="amount"
            type="number"
            min={1}
            required
            placeholder="Amount"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />
          <input
            name="note"
            placeholder="Add note (optional)"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Confirm Transfer
          </button>
        </form>
        {message && <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-blue-700">{message}</p>}
        </section>
      </SiteShell>
    </AuthGate>
  );
}
