import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { empresas } from "@/components/campanas/datos";
import FormularioPuesto from "@/components/campanas/formulario-puesto";
import { Encabezado } from "@/components/campanas/ui";

type Props = {
  params: Promise<{ empresa: string; campana: string; puesto: string }>;
};

export const metadata: Metadata = { title: "Puesto de trabajo | Talentum CRM" };

// /puestos/nuevo crea un puesto y /puestos/<id> edita uno existente
export function generateStaticParams() {
  return empresas.flatMap((e) =>
    e.campanas.flatMap((c) =>
      ["nuevo", ...c.puestos.map((p) => p.id)].map((puesto) => ({
        empresa: e.slug,
        campana: c.slug,
        puesto,
      })),
    ),
  );
}

async function Contenido({ params }: Props) {
  const slugs = await params;
  const empresa = empresas.find((e) => e.slug === slugs.empresa);
  const campana = empresa?.campanas.find((c) => c.slug === slugs.campana);
  const puesto = campana?.puestos.find((p) => p.id === slugs.puesto);
  if (!empresa || !campana || (!puesto && slugs.puesto !== "nuevo")) notFound();

  return (
    <FormularioPuesto
      razonSocial={empresa.razonSocial}
      campana={campana.nombre}
      puesto={puesto}
      volver={`/campanas/${empresa.slug}/${campana.slug}`}
    />
  );
}

export default function PuestoPage({ params }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-6 p-5 lg:p-7">
        <Encabezado
          titulo="Crear / Editar puesto de trabajo"
          descripcion="Registra y configura el puesto dentro de la campaña."
        />

        <Suspense
          fallback={<p className="px-1 text-[#66728a]">Cargando formulario...</p>}
        >
          <Contenido params={params} />
        </Suspense>
      </div>
    </div>
  );
}
