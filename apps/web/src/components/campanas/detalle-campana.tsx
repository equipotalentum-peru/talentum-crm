"use client";

import { useState } from "react";
import { FileText, Info, Layers } from "lucide-react";
import Pestanas from "@/components/shared/pestanas";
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
      <Pestanas
        etiqueta="Secciones de la campaña"
        pestanas={pestanas}
        activa={activa}
        onChange={setActiva}
      />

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
