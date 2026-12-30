"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Building2, Megaphone } from "lucide-react";
import { empresas, normalizar, type Empresa } from "@/components/campanas/datos";
import { useCampanas } from "@/components/campanas/eliminadas";
import {
  Buscador,
  Encabezado,
  EstadoBadge,
  Filtro,
  LogoEmpresa,
} from "@/components/campanas/ui";

const estados = [...new Set(empresas.map((e) => e.estado))];
const sectores = [...new Set(empresas.map((e) => e.sector))];

function TarjetaEmpresa({ empresa }: { empresa: Empresa }) {
  const total = useCampanas(empresa).length;

  return (
    <article className="rounded-2xl border border-[#eceefb] bg-white p-3 shadow-[0_2px_14px_rgba(69,69,245,0.09)]">
      <div className="flex min-h-[108px] items-center">
        <div className="w-[42%] shrink-0 px-2">
          <LogoEmpresa empresa={empresa} />
        </div>

        <div className="min-w-0 flex-1 border-l border-[#e2e5f3] py-2 pl-4">
          <h3 className="mb-2 text-[15px] leading-snug text-[#14274a]">
            {empresa.razonSocial}
          </h3>
          <EstadoBadge estado={empresa.estado} />
        </div>
      </div>

      <div className="mt-2 flex items-center gap-3 rounded-xl bg-[#ebecff] py-2 pl-4 pr-2 text-[15px] font-medium text-[#14274a]">
        <Megaphone size={20} className="text-[#4a35e8]" aria-hidden />
        <span className="flex-1">
          {total} {total === 1 ? "campaña" : "campañas"}
        </span>
        <Link
          href={`/campanas/${empresa.slug}`}
          aria-label={`Ver campañas de ${empresa.razonSocial}`}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5d8fa] bg-white text-[#4a35e8] transition-colors hover:bg-[#4545f5] hover:text-white"
        >
          <ArrowRight size={20} />
        </Link>
      </div>
    </article>
  );
}

export default function CampanasPage() {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("");
  const [sector, setSector] = useState("");

  const texto = normalizar(busqueda.trim());
  const visibles = empresas.filter(
    (e) =>
      normalizar(`${e.marca} ${e.razonSocial}`).includes(texto) &&
      (!estado || e.estado === estado) &&
      (!sector || e.sector === sector),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-7 p-5 lg:p-7">
        <Encabezado
          titulo="Campañas"
          descripcion="Seleccione una empresa para gestionar sus campañas."
        />

        <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-7">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="mr-auto flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4f3cc4] text-white">
                <Building2 size={26} strokeWidth={1.75} aria-hidden />
              </span>
              <h2 className="text-[23px] font-bold text-[#14274a]">
                Empresas / campañas
              </h2>
            </div>

            <div className="w-full max-w-[340px]">
              <Buscador placeholder="Buscar empresa..." valor={busqueda} onChange={setBusqueda} />
            </div>

            <Filtro etiqueta="Estado" todos="Todas" opciones={estados} valor={estado} onChange={setEstado} />
            <Filtro etiqueta="Sector" todos="Todos" opciones={sectores} valor={sector} onChange={setSector} />
          </div>

          {visibles.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibles.map((empresa) => (
                <TarjetaEmpresa key={empresa.slug} empresa={empresa} />
              ))}
            </div>
          ) : (
            <p className="mt-7 rounded-xl bg-[#f6f7ff] py-12 text-center text-[#66728a]">
              No se encontraron empresas con esos filtros.
            </p>
          )}

          <p className="mt-8 text-sm font-medium text-[#2c3c8f]" aria-live="polite">
            Mostrando {visibles.length}{" "}
            {visibles.length === 1 ? "empresa" : "empresas"}
          </p>
        </section>
      </div>
    </div>
  );
}
