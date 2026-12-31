"use client";

import Link from "next/link";
import { Building2, Megaphone, Plus } from "lucide-react";
import ListaFiltrable from "@/components/shared/lista-filtrable";
import type { Empresa } from "./datos";
import { useCampanas } from "./eliminadas";

export default function ListaCampanas({ empresa }: { empresa: Empresa }) {
  return (
    <ListaFiltrable
      titulo={`Campañas de ${empresa.marca}`}
      nombre={{ singular: "campaña", plural: "campañas" }}
      elementos={useCampanas(empresa)}
      ruta={`/campanas/${empresa.slug}`}
      Icono={Building2}
      IconoFila={Megaphone}
      filtros={[
        { etiqueta: "Estado", todos: "Todos", valoresDe: (c) => [c.estado] },
        { etiqueta: "Tipo de puesto", todos: "Todos", valoresDe: (c) => c.puestos.map((p) => p.tipo) },
      ]}
      accion={
        <Link
          href={`/campanas/${empresa.slug}/nueva`}
          className="flex h-13 items-center gap-3 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-5 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
        >
          <Plus size={22} aria-hidden />
          Nueva campaña
        </Link>
      }
    />
  );
}
