"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { normalizar } from "@/components/campanas/datos";
import { Buscador, EstadoBadge, Filtro, type CualquierEstado } from "@/components/campanas/ui";

type Elemento = { slug: string; nombre: string; estado: CualquierEstado };

type FiltroLista<T> = {
  etiqueta: string;
  todos: string;
  valoresDe: (elemento: T) => string[];
};

// Lista con buscador y filtros, donde cada fila abre su detalle.
// La usan Campañas y Plantillas.
export default function ListaFiltrable<T extends Elemento>({
  titulo,
  nombre,
  elementos,
  ruta,
  Icono,
  IconoFila,
  filtros,
  accion,
  etiquetaDe,
}: {
  titulo: string;
  nombre: { singular: string; plural: string };
  elementos: T[];
  ruta: string;
  Icono: LucideIcon;
  IconoFila: LucideIcon;
  filtros: FiltroLista<T>[];
  accion?: React.ReactNode;
  etiquetaDe?: (elemento: T) => string | undefined;
}) {
  const [busqueda, setBusqueda] = useState("");
  const [elegidos, setElegidos] = useState<Record<string, string>>({});

  const texto = normalizar(busqueda.trim());
  const visibles = elementos.filter(
    (e) =>
      normalizar(e.nombre).includes(texto) &&
      filtros.every(
        ({ etiqueta, valoresDe }) =>
          !elegidos[etiqueta] || valoresDe(e).includes(elegidos[etiqueta]),
      ),
  );
  const total = `${elementos.length} ${elementos.length === 1 ? nombre.singular : nombre.plural}`;

  return (
    <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4f3cc4] text-white">
            <Icono size={26} strokeWidth={1.75} aria-hidden />
          </span>
          <h2 className="text-[23px] font-bold text-[#14274a]">{titulo}</h2>
        </div>
        {accion}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="mr-auto w-full max-w-[460px]">
          <Buscador
            placeholder={`Buscar ${nombre.singular}...`}
            valor={busqueda}
            onChange={setBusqueda}
          />
        </div>
        {filtros.map(({ etiqueta, todos, valoresDe }) => (
          <Filtro
            key={etiqueta}
            etiqueta={`${etiqueta}:`}
            todos={todos}
            opciones={[...new Set(elementos.flatMap(valoresDe))]}
            valor={elegidos[etiqueta] ?? ""}
            onChange={(valor) => setElegidos((previos) => ({ ...previos, [etiqueta]: valor }))}
          />
        ))}
      </div>

      {visibles.length > 0 ? (
        <ul className="mt-6 space-y-3">
          {visibles.map((elemento) => {
            const etiqueta = etiquetaDe?.(elemento);
            return (
              <li key={elemento.slug}>
                <Link
                  href={`${ruta}/${elemento.slug}`}
                  className="flex min-h-[68px] items-center gap-4 rounded-2xl border border-[#eceefb] bg-white px-4 shadow-[0_2px_12px_rgba(69,69,245,0.08)] transition-colors hover:border-[#c5c9f5] hover:bg-[#fafaff]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ebecff] text-[#4a35e8]">
                    <IconoFila size={22} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[17px] font-bold text-[#14274a]">
                    {elemento.nombre}
                  </span>
                  {etiqueta && (
                    <span className="hidden shrink-0 border-r border-[#d5d8fa] py-1 pr-4 sm:block">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#ece8ff] px-3 py-1 text-xs font-bold text-[#4a2fd0]">
                        <IconoFila size={14} aria-hidden />
                        {etiqueta}
                      </span>
                    </span>
                  )}
                  <span className="shrink-0 sm:w-[170px]">
                    <EstadoBadge estado={elemento.estado} />
                  </span>
                  <ChevronRight size={22} className="shrink-0 text-[#14274a]" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-6 rounded-xl bg-[#f6f7ff] py-12 text-center text-[#66728a]">
          {elementos.length > 0
            ? `No se encontraron ${nombre.plural} con esos filtros.`
            : `Esta empresa todavía no tiene ${nombre.plural}.`}
        </p>
      )}

      <p className="mt-7 text-sm font-medium text-[#2c3c8f]" aria-live="polite">
        {visibles.length > 0
          ? `Mostrando 1 - ${visibles.length} de ${total}`
          : `Mostrando 0 de ${total}`}
      </p>
    </section>
  );
}
