"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, ChevronRight, Megaphone, Plus } from "lucide-react";
import { normalizar, type Empresa } from "./datos";
import { useCampanas } from "./eliminadas";
import { Buscador, EstadoBadge, Filtro } from "./ui";

export default function ListaCampanas({ empresa }: { empresa: Empresa }) {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("");
  const [tipo, setTipo] = useState("");

  const campanas = useCampanas(empresa);
  const estados = [...new Set(campanas.map((c) => c.estado))];
  const tipos = [...new Set(campanas.flatMap((c) => c.puestos.map((p) => p.tipo)))];

  const texto = normalizar(busqueda.trim());
  const visibles = campanas.filter(
    (c) =>
      normalizar(c.nombre).includes(texto) &&
      (!estado || c.estado === estado) &&
      (!tipo || c.puestos.some((p) => p.tipo === tipo)),
  );

  return (
    <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4f3cc4] text-white">
            <Building2 size={26} strokeWidth={1.75} aria-hidden />
          </span>
          <h2 className="text-[23px] font-bold text-[#14274a]">
            Campañas de {empresa.marca}
          </h2>
        </div>

        <Link
          href={`/campanas/${empresa.slug}/nueva`}
          className="flex h-13 items-center gap-3 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-5 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
        >
          <Plus size={22} aria-hidden />
          Nueva campaña
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="mr-auto w-full max-w-[460px]">
          <Buscador placeholder="Buscar campaña..." valor={busqueda} onChange={setBusqueda} />
        </div>
        <Filtro etiqueta="Estado:" todos="Todos" opciones={estados} valor={estado} onChange={setEstado} />
        <Filtro etiqueta="Tipo de puesto:" todos="Todos" opciones={tipos} valor={tipo} onChange={setTipo} />
      </div>

      {visibles.length > 0 ? (
        <ul className="mt-6 space-y-3">
          {visibles.map((campana) => (
            <li key={campana.slug}>
              <Link
                href={`/campanas/${empresa.slug}/${campana.slug}`}
                className="flex min-h-[68px] items-center gap-4 rounded-2xl border border-[#eceefb] bg-white px-4 shadow-[0_2px_12px_rgba(69,69,245,0.08)] transition-colors hover:border-[#c5c9f5] hover:bg-[#fafaff]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ebecff] text-[#4a35e8]">
                  <Megaphone size={22} aria-hidden />
                </span>
                <span className="min-w-0 flex-1 truncate text-[17px] font-bold text-[#14274a]">
                  {campana.nombre}
                </span>
                <span className="shrink-0 sm:w-[210px]">
                  <EstadoBadge estado={campana.estado} />
                </span>
                <ChevronRight size={22} className="shrink-0 text-[#14274a]" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-xl bg-[#f6f7ff] py-12 text-center text-[#66728a]">
          No se encontraron campañas con esos filtros.
        </p>
      )}

      <p className="mt-7 text-sm font-medium text-[#2c3c8f]" aria-live="polite">
        {visibles.length > 0
          ? `Mostrando 1 - ${visibles.length} de ${campanas.length} campañas`
          : `Mostrando 0 de ${campanas.length} campañas`}
      </p>
    </section>
  );
}

