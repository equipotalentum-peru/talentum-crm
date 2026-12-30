"use client";

import { useState } from "react";
import {
  Download,
  Eye,
  FileText,
  Plus,
  Trash2,
} from "lucide-react";
import MenuAcciones from "@/components/admin/menu-acciones";
import { abrirArchivo, type DocumentoAdjunto } from "./archivos";
import { normalizar } from "./datos";
import { ModalEliminar } from "./modal";
import ModalDocumento from "./modal-documento";
import { Buscador, EstadoBadge, Filtro, Paginacion } from "./ui";

const POR_PAGINA = 10;

const columnas = [
  "Documento",
  "Tipo",
  "Fecha de carga",
  "Estado",
  "Registrado por",
  "Acciones",
];

const estiloAccion =
  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#4a35e8] transition-colors hover:bg-[#ebecff]";

export function IconoArchivo({ nombre }: { nombre: string }) {
  const extension = nombre.split(".").pop()?.toUpperCase() ?? "";

  return (
    <span
      aria-hidden
      className={`flex h-8 w-7 shrink-0 items-end justify-center rounded rounded-tr-lg pb-1 text-[8px] leading-none tracking-normal text-white ${
        extension === "PDF" ? "bg-[#e02f2f]" : "bg-[#2468cf]"
      }`}
    >
      <b>{extension}</b>
    </span>
  );
}

export default function TablaDocumentos({
  documentos,
  onSubir,
  onEliminar,
}: {
  documentos: DocumentoAdjunto[];
  onSubir: (archivo: File, tipo: string) => void;
  onEliminar: (id: string) => void;
}) {
  const [busqueda, setBusqueda] = useState("");
  const [tipo, setTipo] = useState("");
  const [estado, setEstado] = useState("");
  const [pagina, setPagina] = useState(1);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [porEliminar, setPorEliminar] = useState<DocumentoAdjunto | null>(null);

  const texto = normalizar(busqueda.trim());
  const filtrados = documentos.filter(
    (d) =>
      normalizar(d.nombre).includes(texto) &&
      (!tipo || d.tipo === tipo) &&
      (!estado || d.estado === estado),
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
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6a35f0] to-[#3f33e0] text-white">
            <FileText size={26} strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <h2 className="text-[23px] font-bold leading-tight text-[#14274a]">
              Documentos de la campaña
            </h2>
            <p className="mt-1 text-sm text-[#2c3c8f]">
              Consulta y administra los archivos registrados para esta campaña.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setModalAbierto(true)}
          className="flex h-13 cursor-pointer items-center gap-3 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-5 text-white transition-opacity hover:opacity-90"
        >
          <Plus size={22} aria-hidden />
          <span className="text-[15px] font-bold">Subir documento</span>
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="mr-auto w-full max-w-[460px]">
          <Buscador placeholder="Buscar documento..." valor={busqueda} onChange={filtrar(setBusqueda)} />
        </div>
        <Filtro etiqueta="Tipo:" todos="Todos" opciones={[...new Set(documentos.map((d) => d.tipo))]} valor={tipo} onChange={filtrar(setTipo)} />
        <Filtro etiqueta="Estado:" todos="Todos" opciones={["Vigente", "Vencido"]} valor={estado} onChange={filtrar(setEstado)} />
      </div>

      <div className="dashboard-scrollbar mt-6 overflow-x-auto rounded-xl border border-[#dfe2f5]">
        <table className="w-full min-w-[1080px] border-collapse text-left text-sm text-[#2b3a58]">
          <thead className="bg-[#eef0ff] text-[13px] text-[#14274a]">
            <tr>
              {columnas.map((columna) => (
                <th
                  key={columna}
                  scope="col"
                  className="whitespace-nowrap border-r border-[#dfe2f5] px-4 py-4 text-center font-bold last:border-r-0"
                >
                  {columna}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibles.map((documento) => (
              <tr
                key={documento.id}
                className="border-t border-[#dfe2f5] hover:bg-[#fafaff] [&>td]:border-r [&>td]:border-[#dfe2f5] [&>td]:px-4 [&>td]:py-3 [&>td:last-child]:border-r-0"
              >
                <td>
                  <div className="flex items-center gap-3 text-[#14274a]">
                    <IconoArchivo nombre={documento.nombre} />
                    <b>{documento.nombre}</b>
                  </div>
                </td>
                <td className="text-center">
                  <span className="inline-block min-w-[150px] whitespace-nowrap rounded-full bg-[#e6e0ff] px-4 py-1 text-[#4a2fd0]">
                    <b>{documento.tipo}</b>
                  </span>
                </td>
                <td className="text-center">{documento.fecha}</td>
                <td className="text-center">
                  <EstadoBadge estado={documento.estado} />
                </td>
                <td className="text-center">{documento.registradoPor}</td>
                <td>
                  <div className="flex items-center justify-center gap-1">
                    {/* TODO: abrir desde la API los que no se subieron aquí */}
                    <button
                      type="button"
                      aria-label={`Ver ${documento.nombre}`}
                      onClick={() => documento.archivo && abrirArchivo(documento.archivo, false)}
                      className={estiloAccion}
                    >
                      <Eye size={20} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Descargar ${documento.nombre}`}
                      onClick={() => documento.archivo && abrirArchivo(documento.archivo, true)}
                      className={estiloAccion}
                    >
                      <Download size={20} strokeWidth={1.75} />
                    </button>
                    <MenuAcciones
                      etiqueta={`Más opciones de ${documento.nombre}`}
                      acciones={[
                        {
                          texto: "Eliminar documento",
                          Icono: Trash2,
                          onSelect: () => setPorEliminar(documento),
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
                  No se encontraron documentos con esos filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-medium text-[#2c3c8f]" aria-live="polite">
          {filtrados.length > 0
            ? `Mostrando ${inicio + 1} - ${inicio + visibles.length} de ${filtrados.length} ${filtrados.length === 1 ? "documento" : "documentos"}`
            : "Mostrando 0 documentos"}
        </p>

        <Paginacion pagina={actual} total={totalPaginas} onChange={setPagina} />
      </div>

      {modalAbierto && (
        <ModalDocumento onCerrar={() => setModalAbierto(false)} onSubir={onSubir} />
      )}
      {porEliminar && (
        <ModalEliminar
          tipo="documento"
          nombre={porEliminar.nombre}
          onCerrar={() => setPorEliminar(null)}
          onEliminar={() => onEliminar(porEliminar.id)}
        />
      )}
    </section>
  );
}

