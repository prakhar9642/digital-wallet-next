"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { readAuthState } from "@/lib/auth";

type AuthGateProps = {
  children: ReactNode;
};

export default function AuthGate({ children }: AuthGateProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isLoggedIn = readAuthState().isLoggedIn;

  useEffect(() => {
    if (!isLoggedIn) {
      const nextParam = encodeURIComponent(pathname || "/dashboard");
      router.replace(`/login?next=${nextParam}`);
    }
  }, [isLoggedIn, pathname, router]);

  if (!isLoggedIn) {
    return <div className="py-10 text-sm text-slate-600">Checking secure access...</div>;
  }

  return <>{children}</>;
}
