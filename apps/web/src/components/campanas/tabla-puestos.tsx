"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Eye,
  Layers,
  PencilLine,
  Plus,
  Power,
  Trash2,
} from "lucide-react";
import MenuAcciones from "@/components/admin/menu-acciones";
import { normalizar, type Puesto } from "./datos";
import { ModalEliminar } from "./modal";
import ResumenPuesto from "./resumen-puesto";
import { Buscador, EstadoBadge, Filtro, Paginacion } from "./ui";

const POR_PAGINA = 10;

const columnas = [
  "Puesto",
  "Área",
  "Tipo de puesto",
  "Experiencia mínima",
  "Modalidad",
  "Lugar de trabajo",
  "Estado",
  "Acciones",
];

const estiloAccion =
  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#4a35e8] transition-colors hover:bg-[#ebecff]";

export default function TablaPuestos({
  puestos,
  onAlternar,
  onEliminar,
}: {
  puestos: Puesto[];
  onAlternar: (id: string) => void;
  onEliminar: (id: string) => void;
}) {
  const ruta = usePathname();
  const [busqueda, setBusqueda] = useState("");
  const [area, setArea] = useState("");
  const [estado, setEstado] = useState("");
  const [pagina, setPagina] = useState(1);
  const [enResumen, setEnResumen] = useState<Puesto | null>(null);
  const [porEliminar, setPorEliminar] = useState<Puesto | null>(null);

  const texto = normalizar(busqueda.trim());
  const filtrados = puestos.filter(
    (p) =>
      normalizar(p.nombre).includes(texto) &&
      (!area || p.area === area) &&
      (!estado || p.estado === estado),
  );

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  // Si se eliminan filas, la página actual podría dejar de existir
  const actual = Math.min(pagina, totalPaginas);
  const inicio = (actual - 1) * POR_PAGINA;
  const visibles = filtrados.slice(inicio, inicio + POR_PAGINA);

  // Al cambiar un filtro se vuelve a la primera página
  const filtrar = (guardar: (valor: string) => void) => (valor: string) => {
    guardar(valor);
    setPagina(1);
  };

  return (
    <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#6a35f0] to-[#3f33e0] text-white">
            <Layers size={26} strokeWidth={1.75} aria-hidden />
          </span>
          <h2 className="text-[23px] font-bold text-[#14274a]">
            Puestos de trabajo
          </h2>
        </div>

        <Link
          href={`${ruta}/puestos/nuevo`}
          className="flex h-13 items-center gap-3 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-5 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
        >
          <Plus size={22} aria-hidden />
          Nuevo puesto
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="mr-auto w-full max-w-[460px]">
          <Buscador placeholder="Buscar puesto..." valor={busqueda} onChange={filtrar(setBusqueda)} />
        </div>
        <Filtro etiqueta="Área:" todos="Todas" opciones={[...new Set(puestos.map((p) => p.area))]} valor={area} onChange={filtrar(setArea)} />
        <Filtro etiqueta="Estado:" todos="Todos" opciones={["Activo", "Inactivo"]} valor={estado} onChange={filtrar(setEstado)} />
      </div>

      <div className="dashboard-scrollbar mt-6 overflow-x-auto rounded-xl border border-[#dfe2f5]">
        <table className="w-full min-w-[1080px] border-collapse text-left text-sm text-[#2b3a58]">
          <thead className="bg-[#eef0ff] text-[13px] text-[#14274a]">
            <tr>
              {columnas.map((columna) => (
                <th
                  key={columna}
                  scope="col"
                  className="whitespace-nowrap border-r border-[#dfe2f5] px-4 py-4 font-bold last:border-r-0"
                >
                  {columna}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibles.map((puesto) => (
              <tr
                key={puesto.id}
                className="border-t border-[#dfe2f5] hover:bg-[#fafaff] [&>td]:border-r [&>td]:border-[#dfe2f5] [&>td]:px-4 [&>td]:py-4 [&>td:last-child]:border-r-0"
              >
                <td className="font-bold text-[#14274a]">{puesto.nombre}</td>
                <td>{puesto.area}</td>
                <td>{puesto.tipo}</td>
                <td>{puesto.experiencia}</td>
                <td>{puesto.modalidad}</td>
                <td>{puesto.lugar}</td>
                <td>
                  <EstadoBadge estado={puesto.estado} />
                </td>
                <td>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Ver ${puesto.nombre}`}
                      onClick={() => setEnResumen(puesto)}
                      className={estiloAccion}
                    >
                      <Eye size={20} strokeWidth={1.75} />
                    </button>
                    <Link
                      href={`${ruta}/puestos/${puesto.id}`}
                      aria-label={`Editar ${puesto.nombre}`}
                      className={estiloAccion}
                    >
                      <PencilLine size={20} strokeWidth={1.75} />
                    </Link>
                    <MenuAcciones
                      etiqueta={`Más opciones de ${puesto.nombre}`}
                      acciones={[
                        {
                          texto: puesto.estado === "Activo" ? "Desactivar puesto" : "Activar puesto",
                          Icono: Power,
                          onSelect: () => onAlternar(puesto.id),
                        },
                        {
                          texto: "Eliminar puesto",
                          Icono: Trash2,
                          onSelect: () => setPorEliminar(puesto),
                          peligro: true,
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {visibles.length === 0 && (
              <tr>
                <td colSpan={columnas.length} className="py-12 text-center text-[#66728a]">
                  No se encontraron puestos con esos filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-medium text-[#2c3c8f]" aria-live="polite">
          {filtrados.length > 0
            ? `Mostrando ${inicio + 1} - ${inicio + visibles.length} de ${filtrados.length} ${filtrados.length === 1 ? "puesto" : "puestos"}`
            : "Mostrando 0 puestos"}
        </p>

        <Paginacion pagina={actual} total={totalPaginas} onChange={setPagina} />
      </div>

      {enResumen && (
        <ResumenPuesto
          puesto={enResumen}
          rutaEditar={`${ruta}/puestos/${enResumen.id}`}
          onCerrar={() => setEnResumen(null)}
        />
      )}
      {porEliminar && (
        <ModalEliminar
          tipo="puesto"
          nombre={porEliminar.nombre}
          onCerrar={() => setPorEliminar(null)}
          onEliminar={() => onEliminar(porEliminar.id)}
        />
      )}
    </section>
  );
}



