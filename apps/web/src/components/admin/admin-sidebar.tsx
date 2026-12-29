"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Building2,
  Flag,
  Layers3,
  CalendarDays,
  UsersRound,
  Clock3,
  FileText,
  Settings,
  ChevronDown,
} from "lucide-react";

const mainMenu = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Empresas",
    href: "/empresas",
    icon: Building2,
  },
  {
    label: "Campañas",
    href: "/campanas",
    icon: Flag,
  },
  {
    label: "Plantillas",
    href: "/plantillas",
    icon: Layers3,
  },
  {
    label: "Cronograma de procesos",
    href: "/cronograma",
    icon: CalendarDays,
  },
  {
    label: "Base de candidatos",
    href: "/candidatos",
    icon: UsersRound,
  },
  {
    label: "Seguimiento",
    href: "/seguimiento",
    icon: Clock3,
  },
  {
    label: "Facturación",
    href: "/facturacion",
    icon: FileText,
  },
];

const adminMenu = [
  {
    label: "Usuarios",
    href: "/usuarios",
    icon: UsersRound,
  },
  {
    label: "Configuración",
    href: "/configuracion",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex h-screen w-[262px] flex-col bg-[#10294b] text-white max-md:hidden">

      {/* Logo oficial */}
      <div className="shrink-0 px-6 pt-6">
        <Link href="/dashboard" className="inline-flex items-center">
          <Image
            src="/talentum-logo.webp"
            alt="Talentum"
            width={2048}
            height={682}
            priority
            className="h-[62px] w-[190px] object-contain object-left"
          />
        </Link>

        <p className="mt-3 text-[10px] font-bold tracking-[0.06em] text-[#9aabc4]">
          CRM DE RECLUTAMIENTO
        </p>
      </div>

      {/* Navegación */}
      <nav className="dashboard-scrollbar mt-9 flex-1 overflow-y-auto px-3 pb-4">

        <div className="space-y-2">
          {mainMenu.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-[54px] items-center gap-3 rounded-xl px-4 text-[13.5px] tracking-[-0.015em] transition-all duration-200 ${
                  active
                    ? "bg-[#4545f5] font-semibold text-white shadow-lg shadow-[#080e2c]/20"
                    : "font-medium text-[#c3cede] hover:bg-[#19385f] hover:text-white"
                }`}
              >
                <Icon size={20} strokeWidth={1.75} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Administración */}
        <div className="mb-5 mt-10 border-t border-[#314767] pt-7">
          <p className="mb-4 px-4 text-[10px] font-bold tracking-[0.08em] text-[#9aabc4]">
            ADMINISTRACIÓN
          </p>

          <div className="space-y-2">
            {adminMenu.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-[48px] items-center gap-3 rounded-xl px-4 text-[13.5px] transition-all duration-200 ${
                    active
                      ? "bg-[#4545f5] font-semibold text-white"
                      : "font-medium text-[#c3cede] hover:bg-[#19385f] hover:text-white"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.75} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Usuario */}
      <div className="shrink-0 p-5">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl border border-[#284365] bg-[#19385f] p-3 text-left transition-colors hover:bg-[#20436d]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#31567e] text-xs font-bold">
            AD
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold tracking-[-0.02em]">
              Administrador
            </p>

            <p className="mt-1 text-xs font-medium text-[#a8b8ce]">
              Acceso completo
            </p>
          </div>

          <ChevronDown size={16} className="text-[#a8b8ce]" />
        </button>
      </div>
    </aside>
  );
}