"use client";

import { ChevronDown } from "lucide-react";

const inputClass =
  "mt-1 h-10 w-full min-w-0 rounded-lg border border-[#e2e6ed] bg-white px-3 text-[12px] font-medium text-[#26364d] outline-none transition focus:border-[#4545f5] focus:ring-2 focus:ring-[#4545f5]/10";

function FilterSelect({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="text-xs font-semibold text-[#748094]">
        {label}
      </span>

      <div className="relative">
        <select
          defaultValue={value}
          className={`${inputClass} appearance-none pr-9`}
        >
          <option>{value}</option>

          {label === "Cliente / empresa" && (
            <>
              <option>Konecta</option>
              <option>Atento</option>
              <option>Entel</option>
            </>
          )}

          {label === "Campaña" && (
            <>
              <option>Campaña Enero</option>
              <option>Campaña Febrero</option>
            </>
          )}

          {label === "Psicólogo" && (
            <>
              <option>Victoria Salazar</option>
              <option>Ana Castillo</option>
              <option>Luis Mendoza</option>
            </>
          )}
        </select>

        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#78859a]"
        />
      </div>
    </label>
  );
}

export default function DashboardFilters() {
  return (
    <section className="grid grid-cols-4 gap-4 rounded-xl border border-[#e6e9f0] bg-white p-5 shadow-sm max-lg:grid-cols-2 max-sm:grid-cols-1">

      {/* Periodo */}
      <div className="min-w-0">
        <span className="text-xs font-semibold text-[#748094]">
          Periodo
        </span>

        <div className="mt-1 grid grid-cols-2 gap-2">

          {/* Fecha inicial */}
          <label className="min-w-0">
            <span className="text-[10px] font-medium text-[#9099a8]">
              Desde
            </span>

            <input
              type="date"
              defaultValue="2026-10-01"
              aria-label="Fecha inicial del periodo"
              className={`${inputClass} px-2 text-[11px]`}
            />
          </label>

          {/* Fecha final */}
          <label className="min-w-0">
            <span className="text-[10px] font-medium text-[#9099a8]">
              Hasta
            </span>

            <input
              type="date"
              defaultValue="2026-10-31"
              aria-label="Fecha final del periodo"
              min="2026-10-01"
              className={`${inputClass} px-2 text-[11px]`}
            />
          </label>

        </div>
      </div>

      <FilterSelect
        label="Cliente / empresa"
        value="Todos los clientes"
      />

      <FilterSelect
        label="Campaña"
        value="Todas las campañas"
      />

      <FilterSelect
        label="Psicólogo"
        value="Todos los psicólogos"
      />

    </section>
  );
}