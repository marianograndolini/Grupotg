"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { company } from "@/data/catalog";
import type { SessionUser } from "@/lib/auth";
import { LogoSlot } from "./LogoSlot";

export function AppShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const tabs = [
    { href: "/presupuestar", label: "Presupuesto" },
    { href: "/datos", label: "Datos" },
  ];

  return (
    <div className="min-h-screen">
      <header className="no-print border-b border-[var(--line)] bg-[var(--paper)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <LogoSlot compact />
            <div>
              <p className="font-serif text-3xl leading-none">{company.name}</p>
              <p className="text-sm text-[var(--muted)]">Presupuestador de venta</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-[var(--muted)]">
              {user.firstName} {user.lastName}
            </span>
            <button type="button" onClick={logout} className="text-[var(--bronze-dark)]">
              Salir
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-2 px-4 pb-3">
          {tabs.map((tab) => {
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rounded-full px-4 py-2 text-sm ${
                  active ? "bg-[var(--ink)] text-white" : "bg-[var(--stone-deep)] text-[var(--ink)]"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
    </div>
  );
}
