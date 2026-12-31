"use client";

import { FileText, Layers } from "lucide-react";
import type { Empresa } from "@/components/campanas/datos";
import ListaFiltrable from "@/components/shared/lista-filtrable";
import { plantillasDe, totalColumnas } from "./datos";

export default function ListaPlantillas({ empresa }: { empresa: Empresa }) {
  return (
    <ListaFiltrable
      titulo={`Plantillas de ${empresa.marca}`}
      nombre={{ singular: "plantilla", plural: "plantillas" }}
      elementos={plantillasDe(empresa.slug)?.plantillas ?? []}
      ruta={`/plantillas/${empresa.slug}`}
      Icono={FileText}
      IconoFila={Layers}
      filtros={[
        { etiqueta: "Campaña", todos: "Todas", valoresDe: (p) => [p.campana] },
        { etiqueta: "Estado", todos: "Todos", valoresDe: (p) => [p.estado] },
      ]}
      etiquetaDe={(p) => (p.especificas.length ? `${totalColumnas(p)} columnas` : undefined)}
    />
  );
}
