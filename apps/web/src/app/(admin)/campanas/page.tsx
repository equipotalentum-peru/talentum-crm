"use client";

import { Building2, Megaphone } from "lucide-react";
import type { Empresa } from "@/components/campanas/datos";
import { useCampanas } from "@/components/campanas/eliminadas";
import ListadoEmpresas from "@/components/shared/listado-empresas";

function TotalCampanas({ empresa }: { empresa: Empresa }) {
  const total = useCampanas(empresa).length;
  return `${total} ${total === 1 ? "campaña" : "campañas"}`;
}

export default function CampanasPage() {
  return (
    <ListadoEmpresas
      titulo="Campañas"
      descripcion="Seleccione una empresa para gestionar sus campañas."
      subtitulo="Empresas / campañas"
      Icono={Megaphone}
      IconoSubtitulo={Building2}
      ruta="/campanas"
      filtros={[
        { etiqueta: "Estado", todos: "Todas", valorDe: (e) => e.estado },
        { etiqueta: "Sector", todos: "Todos", valorDe: (e) => e.sector },
      ]}
      mostrarEstado
      resumen={(empresa) => <TotalCampanas empresa={empresa} />}
    />
  );
}
