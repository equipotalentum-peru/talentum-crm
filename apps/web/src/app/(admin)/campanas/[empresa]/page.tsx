import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, House } from "lucide-react";
import { empresas } from "@/components/campanas/datos";
import ListaCampanas from "@/components/campanas/lista-campanas";
import { Encabezado, EstadoBadge, LogoEmpresa } from "@/components/campanas/ui";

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
      <nav
        aria-label="Ruta de navegación"
        className="flex items-center gap-3 px-1 text-[15px] text-[#2c3c8f]"
      >
        <Link href="/dashboard" aria-label="Inicio" className="hover:text-[#4545f5]">
          <House size={20} />
        </Link>
        <ChevronRight size={18} aria-hidden />
        <Link href="/campanas" className="font-medium hover:text-[#4545f5]">
          Empresas
        </Link>
        <span aria-hidden>/</span>
        <span aria-current="page" className="font-bold text-[#14274a]">
          {empresa.marca}
        </span>
      </nav>

      <section className="flex flex-wrap items-center gap-y-4 rounded-2xl bg-white px-5 py-6 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:px-7">
        <div className="w-[200px] pr-6">
          <LogoEmpresa empresa={empresa} />
        </div>
        <div className="border-[#e2e5f3] sm:border-l sm:pl-8">
          <h2 className="text-xl font-bold text-[#14274a]">
            {empresa.razonSocial}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#14274a]">
            <span>RUC: {empresa.ruc ?? "Por registrar"}</span>
            <span className="border-l border-[#c5c9f5] pl-4">
              Sector: {empresa.sector}
            </span>
            <EstadoBadge estado={empresa.estado} />
          </div>
        </div>
      </section>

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
