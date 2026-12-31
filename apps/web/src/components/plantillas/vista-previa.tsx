"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, Eye } from "lucide-react";
import type { Columna } from "./datos";

// Candidatos ficticios, solo para mostrar cómo se verá la bandeja
const candidatos = [
  { dni: "74859321", nombre: "Ana Torres Pérez" },
  { dni: "73940268", nombre: "Luis Mendoza Rojas" },
  { dni: "76530921", nombre: "Carla Ruiz Salazar" },
  { dni: "75648230", nombre: "Elena Vásquez Díaz" },
  { dni: "74390125", nombre: "Marco Rivas León" },
  { dni: "76830947", nombre: "Sofía Benites Cruz" },
  { dni: "75482019", nombre: "Paolo Rivera Soto" },
  { dni: "77130598", nombre: "Lucía Moreno Ruiz" },
  { dni: "76021437", nombre: "Mateo Ortiz Flores" },
  { dni: "74860291", nombre: "Valeria Vega Díaz" },
];

// Cada fecha se muestra justo antes de la columna a la que está vinculada
function ordenar(columnas: Columna[]) {
  const vinculada = (c: Columna) =>
    c.tipo === "Fecha" && columnas.some((otra) => otra.id === c.vinculadaA);

  return columnas
    .filter((c) => !vinculada(c))
    .flatMap((c) => [...columnas.filter((f) => vinculada(f) && f.vinculadaA === c.id), c]);
}

// Reparte las opciones entre las filas y deja algunas celdas vacías
function valorInicial(columna: Columna, fila: number, posicion: number) {
  const indice = (fila + posicion) % (columna.opciones.length + 1);
  return columna.opciones[indice]?.nombre ?? "";
}

// Mantiene la tabla y la barra en la misma posición
function igualar(origen: HTMLElement, destino: HTMLElement | null) {
  if (destino && Math.abs(destino.scrollLeft - origen.scrollLeft) > 1) {
    destino.scrollLeft = origen.scrollLeft;
  }
}

function CeldaLista({
  columna,
  valor,
  etiqueta,
  onChange,
}: {
  columna: Columna;
  valor: string;
  etiqueta: string;
  onChange: (valor: string) => void;
}) {
  const color = columna.opciones.find((o) => o.nombre === valor)?.color ?? "#a8b0c4";

  return (
    <span
      className="relative inline-block rounded-lg"
      style={{
        backgroundColor: `color-mix(in srgb, ${color} 18%, white)`,
        color: `color-mix(in srgb, ${color} 45%, #14274a)`,
      }}
    >
      <select
        value={valor}
        aria-label={etiqueta}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 cursor-pointer appearance-none rounded-lg bg-transparent pl-3 pr-8 !text-[13px] !font-bold outline-none focus-visible:ring-2 focus-visible:ring-[#4545f5]"
      >
        <option value="">—</option>
        {columna.opciones.map(({ nombre }) => (
          <option key={nombre} className="bg-white text-[#14274a]">
            {nombre}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        aria-hidden
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
      />
    </span>
  );
}

export default function VistaPrevia({ columnas }: { columnas: Columna[] }) {
  const tabla = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  const [ancho, setAncho] = useState(0);
  const [cambios, setCambios] = useState<Record<string, string>>({});
  const [orden, setOrden] = useState<1 | -1 | 0>(0);

  const visibles = ordenar(columnas);
  const ordenable = visibles.find((c) => c.tipo === "Lista desplegable");

  const valorDe = (columna: Columna, fila: number) => {
    const guardado = cambios[`${fila}/${columna.id}`];
    return guardado ?? valorInicial(columna, fila, visibles.indexOf(columna));
  };

  const filas = candidatos.map((candidato, fila) => ({ ...candidato, fila }));
  if (orden && ordenable) {
    filas.sort(
      (a, b) =>
        orden * valorDe(ordenable, a.fila).localeCompare(valorDe(ordenable, b.fila), "es"),
    );
  }

  // La barra de abajo mide lo mismo que la tabla para moverse a la par
  useEffect(() => {
    const contenido = tabla.current?.firstElementChild;
    if (!contenido) return;
    const observador = new ResizeObserver(() => {
      if (!tabla.current || !barra.current) return;
      setAncho(
        barra.current.clientWidth + tabla.current.scrollWidth - tabla.current.clientWidth,
      );
    });
    observador.observe(contenido);
    observador.observe(tabla.current!);
    return () => observador.disconnect();
  }, []);

  const mover = (sentido: 1 | -1) =>
    tabla.current?.scrollBy({ left: sentido * 480 });

  const estiloFlecha =
    "flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#14274a] transition-colors hover:bg-[#ebecff]";

  return (
    <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-7">
      <div className="mb-6 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ebecff] text-[#4a35e8]">
          <Eye size={25} aria-hidden />
        </span>
        <div>
          <h2 className="text-[22px] leading-tight text-[#14274a]">Vista previa de bandeja</h2>
          <p className="mt-1 max-w-[720px] text-sm text-[#66728a]">
            Así se visualizarán las columnas y sus opciones en la bandeja de gestión del
            Selector, según la configuración de la plantilla.
          </p>
        </div>
      </div>

      <div
        ref={tabla}
        onScroll={(e) => {
          igualar(e.currentTarget, barra.current);
        }}
        className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <table className="min-w-full border-collapse whitespace-nowrap text-left text-sm text-[#14274a]">
          <thead className="bg-[#e8e6ff] text-[13px]">
            <tr>
              <th scope="col" className="rounded-l-xl px-4 py-4 font-bold">DNI</th>
              <th scope="col" className="px-4 py-4 font-bold">Nombre y apellidos</th>
              {visibles.map((columna) => (
                <th
                  key={columna.id}
                  scope="col"
                  aria-sort={
                    columna !== ordenable || !orden
                      ? undefined
                      : orden === 1
                        ? "ascending"
                        : "descending"
                  }
                  className="px-4 py-4 font-bold last:rounded-r-xl"
                >
                  {columna === ordenable ? (
                    <button
                      type="button"
                      title={`Ordenar por ${columna.nombre}`}
                      onClick={() => setOrden(orden === 1 ? -1 : 1)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3"
                    >
                      <b>{columna.nombre}</b>
                      <ChevronsUpDown size={16} aria-hidden />
                    </button>
                  ) : (
                    columna.nombre
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map(({ dni, nombre, fila }) => (
              <tr key={dni} className="border-b border-[#eceefb] even:bg-[#fafaff]">
                <td className="px-4 py-2 tabular-nums">{dni}</td>
                <td className="px-4 py-2">{nombre}</td>
                {visibles.map((columna) => (
                  <td key={columna.id} className="px-4 py-2">
                    {columna.tipo === "Lista desplegable" && (
                      <CeldaLista
                        columna={columna}
                        valor={valorDe(columna, fila)}
                        etiqueta={`${columna.nombre} de ${nombre}`}
                        onChange={(valor) =>
                          setCambios((previos) => ({ ...previos, [`${fila}/${columna.id}`]: valor }))
                        }
                      />
                    )}
                    {columna.tipo === "Fecha" && (
                      <span className="tabular-nums">
                        {String(fila + 11).padStart(2, "0")}/01/2027
                      </span>
                    )}
                    {columna.tipo === "Dato escrito" && (
                      <span className="text-[#66728a]">Texto</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex items-center gap-2">
        <button type="button" aria-label="Mover a la izquierda" onClick={() => mover(-1)} className={estiloFlecha}>
          <ChevronLeft size={20} />
        </button>
        <div
          ref={barra}
          aria-hidden
          onScroll={(e) => {
            igualar(e.currentTarget, tabla.current);
          }}
          className="min-w-0 flex-1 overflow-x-scroll [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#a99bfb] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#e8eaf6] [&::-webkit-scrollbar]:h-3"
        >
          <div style={{ width: ancho }} className="h-px" />
        </div>
        <button type="button" aria-label="Mover a la derecha" onClick={() => mover(1)} className={estiloFlecha}>
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
