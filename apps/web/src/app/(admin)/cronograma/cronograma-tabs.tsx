"use client";

import Link from "next/link";

const tabs = [
  { label: "Cronograma", href: "/cronograma", id: "cronograma" },
  {
    label: "Gestión diaria",
    href: "/cronograma/gestion-diaria",
    id: "diario",
  },
  {
    label: "Seguimiento por proceso",
    href: "/cronograma/seguimiento-por-proceso",
    id: "proceso",
  },
] as const;

type CronogramaTab = (typeof tabs)[number]["id"];

export function CronogramaTabs({
  active,
}: {
  active: CronogramaTab;
}) {
  return (
    <nav
      aria-label="Vistas de cronograma"
      className="flex min-h-[42px] flex-wrap items-center gap-2 rounded-xl bg-white p-2 shadow-[0_2px_12px_rgba(69,69,245,0.04)]"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;

        return (
          <Link
            key={tab.id}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-[32px] items-center rounded-lg px-4 text-[11px] transition-colors ${
              isActive
                ? "bg-[#e9eaff] font-bold text-[#4545df]"
                : "font-semibold text-[#617087] hover:bg-[#f2f3fb]"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}