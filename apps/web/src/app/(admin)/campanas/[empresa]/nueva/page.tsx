import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Megaphone } from "lucide-react";
import { empresas } from "@/components/campanas/datos";
import FormularioCampana from "@/components/campanas/formulario-campana";

type Props = { params: Promise<{ empresa: string }> };

export const metadata: Metadata = { title: "Nueva campaña | Talentum CRM" };

export function generateStaticParams() {
  return empresas.map((e) => ({ empresa: e.slug }));
}

async function Contenido({ params }: Props) {
  const { empresa: slug } = await params;
  if (!empresas.some((e) => e.slug === slug)) notFound();

  return <FormularioCampana empresaInicial={slug} />;
}

export default function NuevaCampanaPage({ params }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[1800px] space-y-6 p-5 lg:p-7">
        <header className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#6a35f0] to-[#3f33e0] text-white">
            <Megaphone size={26} strokeWidth={1.75} aria-hidden />
          </span>
          <h1 className="text-[28px] leading-tight text-[#14274a]">
            Crear / Editar campaña
          </h1>
          <p className="border-l-2 border-[#c5c9f5] py-1 pl-4 text-base text-[#2c3c8f]">
            Registro y configuración de la campaña.
          </p>
        </header>

        <Suspense
          fallback={<p className="px-1 text-[#66728a]">Cargando formulario...</p>}
        >
          <Contenido params={params} />
        </Suspense>
      </div>
    </div>
  );
}
