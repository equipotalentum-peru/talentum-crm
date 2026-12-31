import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layers } from "lucide-react";
import { empresas } from "@/components/campanas/datos";
import { Encabezado, Migas } from "@/components/campanas/ui";
import { plantillasDe } from "@/components/plantillas/datos";
import EditorPlantilla from "@/components/plantillas/editor-plantilla";

type Props = { params: Promise<{ empresa: string; plantilla: string }> };

export const metadata: Metadata = { title: "Plantilla | Talentum CRM" };

export function generateStaticParams() {
  return empresas.flatMap((e) =>
    (plantillasDe(e.slug)?.plantillas ?? []).map((p) => ({
      empresa: e.slug,
      plantilla: p.slug,
    })),
  );
}

async function Contenido({ params }: Props) {
  const slugs = await params;
  const empresa = empresas.find((e) => e.slug === slugs.empresa);
  const plantilla = plantillasDe(slugs.empresa)?.plantillas.find(
    (p) => p.slug === slugs.plantilla,
  );
  if (!empresa || !plantilla) notFound();

  return (
    <>
      <Migas
        enlaces={[
          { texto: "Plantillas", href: "/plantillas" },
          { texto: empresa.marca, href: `/plantillas/${empresa.slug}` },
        ]}
        actual={plantilla.nombre}
      />
      <EditorPlantilla empresa={empresa} plantilla={plantilla} />
    </>
  );
}

export default function PlantillaPage({ params }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-6 p-5 lg:p-7">
        <Encabezado
          titulo="Plantillas"
          descripcion="Gestión de plantillas de columnas y estados por empresa."
          Icono={Layers}
        />

        <Suspense
          fallback={<p className="px-1 text-[#66728a]">Cargando plantilla...</p>}
        >
          <Contenido params={params} />
        </Suspense>
      </div>
    </div>
  );
}
