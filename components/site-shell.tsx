"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { logout, readAuthState } from "@/lib/auth";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/add-money", label: "Add Money" },
  { href: "/send-money", label: "Send Money" },
  { href: "/transactions", label: "Transactions" },
  { href: "/profile", label: "Profile" },
  { href: "/support", label: "Support" },
];

type SiteShellProps = {
  children: ReactNode;
};

export default function SiteShell({ children }: SiteShellProps) {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(() => readAuthState().isLoggedIn);

  function handleLogout() {
    logout();
    setIsLoggedIn(false);
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eff5ff] via-[#f8fbff] to-[#eef2ff]">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="text-lg font-semibold text-slate-900">
            PayFlow
          </Link>
          <nav className="hidden items-center gap-4 text-sm text-slate-600 md:flex">
            {(isLoggedIn ? links : links.filter((link) => link.href === "/")).map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-blue-700">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-500 hover:text-blue-700"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-500 hover:text-blue-700"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</main>
    </div>
  );
}
