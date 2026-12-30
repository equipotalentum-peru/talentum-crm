"use client";

import { useState } from "react";
import { FileText, Info, Layers } from "lucide-react";
import { fechaHoy, type DocumentoAdjunto } from "./archivos";
import type { Campana } from "./datos";
import InformacionCampana from "./informacion-campana";
import TablaDocumentos from "./tabla-documentos";
import TablaPuestos from "./tabla-puestos";

const pestanas = [
  { id: "puestos", texto: "Puestos de trabajo", Icono: Layers },
  { id: "documentos", texto: "Documentos de la campaña", Icono: FileText },
  { id: "detalles", texto: "Detalles de la campaña", Icono: Info },
];

export default function DetalleCampana({
  campana,
  razonSocial,
}: {
  campana: Campana;
  razonSocial: string;
}) {
  const [activa, setActiva] = useState("puestos");
  const [documentos, setDocumentos] = useState<DocumentoAdjunto[]>(campana.documentos);

  const [puestos, setPuestos] = useState(campana.puestos);

  // TODO: enviar estos cambios a la API; por ahora solo viven en esta pantalla
  const alternarPuesto = (id: string) =>
    setPuestos((previos) =>
      previos.map((p) =>
        p.id === id ? { ...p, estado: p.estado === "Activo" ? "Inactivo" : "Activo" } : p,
      ),
    );

  const eliminarPuesto = (id: string) =>
    setPuestos((previos) => previos.filter((p) => p.id !== id));

  const eliminarDocumento = (id: string) =>
    setDocumentos((previos) => previos.filter((d) => d.id !== id));

  const agregarDocumento = (archivo: File, tipo: string) =>
    setDocumentos((previos) => [
      ...previos,
      {
        id: crypto.randomUUID(),
        nombre: archivo.name,
        tipo,
        fecha: fechaHoy(),
        estado: "Vigente",
        registradoPor: "Administrador",
        archivo,
      },
    ]);

  return (
    <>
      <div
        role="tablist"
        aria-label="Secciones de la campaña"
        className="flex flex-wrap gap-x-4 border-b border-[#d5d9f0]"
      >
        {pestanas.map(({ id, texto, Icono }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activa === id}
            onClick={() => setActiva(id)}
            className={`-mb-px flex h-14 cursor-pointer items-center gap-3 rounded-t-xl border-b-[3px] px-5 text-base transition-colors ${
              activa === id
                ? "border-[#4a35e8] bg-[#e6e7ff] text-[#3a28d8]"
                : "border-transparent text-[#14274a] hover:bg-[#eff0ff]"
            }`}
          >
            <Icono size={22} strokeWidth={1.75} aria-hidden />
            <span className={activa === id ? "font-bold" : "font-medium"}>
              {texto}
            </span>
          </button>
        ))}
      </div>

      {activa === "puestos" && (
        <TablaPuestos
          puestos={puestos}
          onAlternar={alternarPuesto}
          onEliminar={eliminarPuesto}
        />
      )}
      {activa === "documentos" && (
        <TablaDocumentos
          documentos={documentos}
          onSubir={agregarDocumento}
          onEliminar={eliminarDocumento}
        />
      )}
      {activa === "detalles" && (
        <InformacionCampana campana={campana} razonSocial={razonSocial} />
      )}
    </>
  );
}



