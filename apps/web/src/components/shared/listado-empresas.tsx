"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { empresas, normalizar, type Empresa } from "@/components/campanas/datos";
import {
  Buscador,
  Encabezado,
  EstadoBadge,
  Filtro,
  LogoEmpresa,
} from "@/components/campanas/ui";

type FiltroEmpresas = {
  etiqueta: string;
  todos: string;
  valorDe: (empresa: Empresa) => string;
};

// Pantalla con una tarjeta por empresa. La usan Campañas y Plantillas.
export default function ListadoEmpresas({
  titulo,
  descripcion,
  subtitulo,
  Icono,
  IconoSubtitulo = Icono,
  ruta,
  filtros,
  mostrarEstado = false,
  resumen,
}: {
  titulo: string;
  descripcion: string;
  subtitulo: string;
  Icono: LucideIcon;
  IconoSubtitulo?: LucideIcon;
  ruta: string;
  filtros: FiltroEmpresas[];
  mostrarEstado?: boolean;
  resumen: (empresa: Empresa) => React.ReactNode;
}) {
  const [busqueda, setBusqueda] = useState("");
  const [elegidos, setElegidos] = useState<Record<string, string>>({});

  const texto = normalizar(busqueda.trim());
  const visibles = empresas.filter(
    (e) =>
      normalizar(`${e.marca} ${e.razonSocial}`).includes(texto) &&
      filtros.every(
        ({ etiqueta, valorDe }) => !elegidos[etiqueta] || valorDe(e) === elegidos[etiqueta],
      ),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-7 p-5 lg:p-7">
        <Encabezado titulo={titulo} descripcion={descripcion} Icono={Icono} />

        <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-7">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="mr-auto flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4f3cc4] text-white">
                <IconoSubtitulo size={26} strokeWidth={1.75} aria-hidden />
              </span>
              <h2 className="text-[23px] font-bold text-[#14274a]">{subtitulo}</h2>
            </div>

            <div className="w-full max-w-[340px]">
              <Buscador placeholder="Buscar empresa..." valor={busqueda} onChange={setBusqueda} />
            </div>

            {filtros.map(({ etiqueta, todos, valorDe }) => (
              <Filtro
                key={etiqueta}
                etiqueta={etiqueta}
                todos={todos}
                opciones={[...new Set(empresas.map(valorDe))]}
                valor={elegidos[etiqueta] ?? ""}
                onChange={(valor) => setElegidos((previos) => ({ ...previos, [etiqueta]: valor }))}
              />
            ))}
          </div>

          {visibles.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibles.map((empresa) => (
                <article
                  key={empresa.slug}
                  className="rounded-2xl border border-[#eceefb] bg-white p-3 shadow-[0_2px_14px_rgba(69,69,245,0.09)]"
                >
                  <div className="flex min-h-[108px] items-center">
                    <div className="w-[42%] shrink-0 px-2">
                      <LogoEmpresa empresa={empresa} />
                    </div>
                    <div className="flex min-h-[72px] min-w-0 flex-1 flex-col items-start justify-center gap-2 border-l border-[#e2e5f3] py-2 pl-4">
                      <h3 className="text-[15px] leading-snug text-[#14274a]">
                        {empresa.razonSocial}
                      </h3>
                      {mostrarEstado && <EstadoBadge estado={empresa.estado} />}
                    </div>
                  </div>

                  <div className="mt-2 flex items-center gap-3 rounded-xl bg-[#ebecff] py-2 pl-4 pr-2 text-[15px] font-medium text-[#14274a]">
                    <Icono size={20} className="text-[#4a35e8]" aria-hidden />
                    <span className="flex-1">{resumen(empresa)}</span>
                    <Link
                      href={`${ruta}/${empresa.slug}`}
                      aria-label={`Ver ${titulo.toLowerCase()} de ${empresa.razonSocial}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5d8fa] bg-white text-[#4a35e8] transition-colors hover:bg-[#4545f5] hover:text-white"
                    >
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-7 rounded-xl bg-[#f6f7ff] py-12 text-center text-[#66728a]">
              No se encontraron empresas con esos filtros.
            </p>
          )}

          <p className="mt-8 text-sm font-medium text-[#2c3c8f]" aria-live="polite">
            Mostrando {visibles.length} {visibles.length === 1 ? "empresa" : "empresas"}
          </p>
        </section>
      </div>
    </div>
  );
}
