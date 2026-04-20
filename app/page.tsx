import Link from "next/link";
import SiteShell from "@/components/site-shell";

export default function Home() {
  return (
    <SiteShell>
      <section className="grid items-center gap-10 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-blue-100/40 md:grid-cols-2 md:p-12">
        <div>
          <p className="mb-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
            TRUSTED DIGITAL WALLET
          </p>
          <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Send Money Instantly. Earn Rewards Daily.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">
            PayFlow helps you top up, transfer, and track every rupee with modern security and smooth
            wallet experiences across devices.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Create Your Wallet
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-700"
            >
              Explore Dashboard
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#dbeafe] via-[#eff6ff] to-[#e0e7ff] p-8">
          <div className="hero-orb -left-8 -top-8 h-28 w-28 bg-blue-300" />
          <div className="hero-orb -right-6 bottom-4 h-24 w-24 bg-indigo-300" />
          <div className="glass-card relative mx-auto w-56 rounded-3xl p-5 shadow-xl">
            <p className="text-xs font-semibold text-slate-500">Available Balance</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">Rs 12,980</p>
            <div className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
              +Rs 2,000 received from Riya
            </div>
            <div className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
              Cashback Earned: Rs 120
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-4">
        {[
          {
            title: "Instant Transfers",
            desc: "Move money to any wallet or UPI ID in seconds.",
          },
          {
            title: "Cashback Rewards",
            desc: "Earn points and cashback on daily payments.",
          },
          {
            title: "Bank-grade Security",
            desc: "Protected with OTP simulation and safe flows.",
          },
          {
            title: "Smart Insights",
            desc: "Track all debit and credit activity clearly.",
          },
        ].map((item) => (
          <article key={item.title} className="glass-card rounded-2xl p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
