import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BotonEliminarCampana from "@/components/campanas/boton-eliminar-campana";
import { empresas } from "@/components/campanas/datos";
import DetalleCampana from "@/components/campanas/detalle-campana";
import { Encabezado, EstadoBadge, LogoEmpresa, Migas } from "@/components/campanas/ui";

type Props = { params: Promise<{ empresa: string; campana: string }> };

async function buscar(params: Props["params"]) {
  const { empresa: slugEmpresa, campana: slugCampana } = await params;
  const empresa = empresas.find((e) => e.slug === slugEmpresa);
  const campana = empresa?.campanas.find((c) => c.slug === slugCampana);
  return { empresa, campana };
}

export function generateStaticParams() {
  return empresas.flatMap((e) =>
    e.campanas.map((c) => ({ empresa: e.slug, campana: c.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { campana } = await buscar(params);
  return { title: `${campana?.nombre ?? "Campaña"} | Talentum CRM` };
}

async function Contenido({ params }: Props) {
  const { empresa, campana } = await buscar(params);
  if (!empresa || !campana) notFound();

  return (
    <>
      <Migas
        enlaces={[
          { texto: "Empresas", href: "/campanas" },
          { texto: empresa.marca, href: `/campanas/${empresa.slug}` },
        ]}
        actual={campana.nombre}
      />

      <section className="flex flex-wrap items-center gap-y-4 rounded-2xl bg-white px-5 py-6 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:px-7">
        <div className="w-[200px] pr-6">
          <LogoEmpresa empresa={empresa} />
        </div>
        <div className="border-[#e2e5f3] sm:border-l sm:pl-8">
          <h2 className="text-xl font-bold text-[#14274a]">
            Campaña: {campana.nombre}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#14274a]">
            <span>Empresa: {empresa.razonSocial}</span>
            <span className="border-l border-[#c5c9f5] pl-4">
              Área: {campana.area}
            </span>
            <EstadoBadge estado={campana.estado} />
          </div>
        </div>
        <BotonEliminarCampana
          empresa={empresa.slug}
          campana={campana.slug}
          nombre={campana.nombre}
        />
      </section>

      <DetalleCampana campana={campana} razonSocial={empresa.razonSocial} />
    </>
  );
}

export default function PuestosCampanaPage({ params }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-6 p-5 lg:p-7">
        <Encabezado
          titulo="Puestos de la campaña"
          descripcion="Gestión de los puestos de trabajo de la campaña."
        />

        <Suspense
          fallback={<p className="px-1 text-[#66728a]">Cargando puestos...</p>}
        >
          <Contenido params={params} />
        </Suspense>
      </div>
    </div>
  );
}
