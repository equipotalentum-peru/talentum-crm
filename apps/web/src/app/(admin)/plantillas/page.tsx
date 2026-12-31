"use client";

import { Layers } from "lucide-react";
import { plantillasDe } from "@/components/plantillas/datos";
import ListadoEmpresas from "@/components/shared/listado-empresas";

export default function PlantillasPage() {
  return (
    <ListadoEmpresas
      titulo="Plantillas"
      descripcion="Gestiona las plantillas de columnas y estados por empresa."
      subtitulo="Plantillas de empresas"
      Icono={Layers}
      ruta="/plantillas"
      filtros={[
        {
          etiqueta: "Estado",
          todos: "Todos",
          valorDe: (e) => (plantillasDe(e.slug) ? "Configurada" : "Pendiente"),
        },
      ]}
      resumen={(empresa) => {
        const datos = plantillasDe(empresa.slug);
        return datos ? `Plantilla · ${datos.campos} campos` : "Pendiente de creación";
      }}
    />
  );
}
