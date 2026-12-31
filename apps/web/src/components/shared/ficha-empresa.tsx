import type { Empresa } from "@/components/campanas/datos";
import { EstadoBadge, LogoEmpresa, type CualquierEstado } from "@/components/campanas/ui";

export default function FichaEmpresa({
  empresa,
  detalles = [`Sector: ${empresa.sector}`],
  estado = empresa.estado,
}: {
  empresa: Empresa;
  detalles?: string[];
  estado?: CualquierEstado;
}) {
  return (
    <section className="flex flex-wrap items-center gap-y-4 rounded-2xl bg-white px-5 py-6 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:px-7">
      <div className="w-[200px] pr-6">
        <LogoEmpresa empresa={empresa} />
      </div>
      <div className="border-[#e2e5f3] sm:border-l sm:pl-8">
        <h2 className="text-xl font-bold text-[#14274a]">{empresa.razonSocial}</h2>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#14274a]">
          <span>RUC: {empresa.ruc ?? "Por registrar"}</span>
          {detalles.map((detalle) => (
            <span key={detalle} className="border-l border-[#c5c9f5] pl-4">
              {detalle}
            </span>
          ))}
          <EstadoBadge estado={estado} />
        </div>
      </div>
    </section>
  );
}
