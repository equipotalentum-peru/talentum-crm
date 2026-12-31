import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layers } from "lucide-react";
import { empresas } from "@/components/campanas/datos";
import { Encabezado, Migas } from "@/components/campanas/ui";
import ListaPlantillas from "@/components/plantillas/lista-plantillas";
import FichaEmpresa from "@/components/shared/ficha-empresa";

type Props = { params: Promise<{ empresa: string }> };

export function generateStaticParams() {
  return empresas.map((e) => ({ empresa: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { empresa: slug } = await params;
  const empresa = empresas.find((e) => e.slug === slug);
  return { title: `Plantillas de ${empresa?.marca ?? "empresas"} | Talentum CRM` };
}

async function Contenido({ params }: Props) {
  const { empresa: slug } = await params;
  const empresa = empresas.find((e) => e.slug === slug);
  if (!empresa) notFound();

  return (
    <>
      <Migas
        enlaces={[{ texto: "Plantillas", href: "/plantillas" }]}
        actual={empresa.marca}
      />

      <FichaEmpresa empresa={empresa} />

      <ListaPlantillas empresa={empresa} />
    </>
  );
}

export default function PlantillasEmpresaPage({ params }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-6 p-5 lg:p-7">
        <Encabezado
          titulo="Plantillas de empresas"
          descripcion="Administración de plantillas por empresa."
          Icono={Layers}
        />

        <Suspense
          fallback={<p className="px-1 text-[#66728a]">Cargando plantillas...</p>}
        >
          <Contenido params={params} />
        </Suspense>
      </div>
    </div>
  );
}

