import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { empresas } from "@/components/campanas/datos";
import ListaCampanas from "@/components/campanas/lista-campanas";
import { Encabezado, Migas } from "@/components/campanas/ui";
import FichaEmpresa from "@/components/shared/ficha-empresa";

type Props = { params: Promise<{ empresa: string }> };

export function generateStaticParams() {
  return empresas.map((e) => ({ empresa: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { empresa: slug } = await params;
  const empresa = empresas.find((e) => e.slug === slug);
  return { title: `${empresa?.marca ?? "Campañas"} | Talentum CRM` };
}

async function Contenido({ params }: Props) {
  const { empresa: slug } = await params;
  const empresa = empresas.find((e) => e.slug === slug);
  if (!empresa) notFound();

  return (
    <>
      <Migas
        enlaces={[{ texto: "Empresas", href: "/campanas" }]}
        actual={empresa.marca}
      />

      <FichaEmpresa empresa={empresa} />

      <ListaCampanas empresa={empresa} />
    </>
  );
}

export default function CampanasEmpresaPage({ params }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-6 p-5 lg:p-7">
        <Encabezado
          titulo="Campañas de la empresa"
          descripcion="Una empresa puede tener varias campañas."
        />

        <Suspense
          fallback={<p className="px-1 text-[#66728a]">Cargando campañas...</p>}
        >
          <Contenido params={params} />
        </Suspense>
      </div>
    </div>
  );
}

