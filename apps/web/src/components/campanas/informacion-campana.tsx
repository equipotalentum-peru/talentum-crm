import { useId } from "react";
import { UserRound } from "lucide-react";
import type { Campana } from "./datos";
import { EstadoBadge } from "./ui";

const estiloCampo =
  "w-full rounded-xl border border-[#dcdff5] px-4 text-[15px] text-[#2b3a58] outline-none placeholder:text-[#8490ad] focus:border-[#4545f5]";

const estiloEtiqueta = "mb-2 block text-[15px] font-bold text-[#14274a]";

// TODO: quitar readOnly cuando se pueda editar la campaña
function Campo({
  etiqueta,
  valor = "",
  destacado = false,
  conIcono = false,
}: {
  etiqueta: string;
  valor?: string;
  destacado?: boolean;
  conIcono?: boolean;
}) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className={estiloEtiqueta}>
        {etiqueta}
      </label>
      <div className="relative">
        {conIcono && (
          <UserRound
            size={19}
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#4a35e8]"
          />
        )}
        <input
          id={id}
          value={valor}
          placeholder="Sin registrar"
          readOnly
          className={`${estiloCampo} h-12 ${destacado ? "bg-[#eef0ff]" : "bg-white"} ${
            conIcono ? "pl-12" : ""
          }`}
        />
      </div>
    </div>
  );
}

function AreaTexto({
  etiqueta,
  valor = "",
}: {
  etiqueta: string;
  valor?: string;
}) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className={estiloEtiqueta}>
        {etiqueta}
      </label>
      <textarea
        id={id}
        value={valor}
        placeholder="Sin registrar"
        readOnly
        rows={6}
        className={`${estiloCampo} block resize-none bg-white py-3 leading-relaxed`}
      />
    </div>
  );
}

function Seccion({
  numero,
  titulo,
  children,
}: {
  numero: number;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-6">
      <div className="mb-6 flex items-center gap-4 rounded-xl bg-[#e6e8ff] px-4 py-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8f88f5] text-white">
          <b>{numero}</b>
        </span>
        <h2 className="text-lg text-[#14274a]">{titulo}</h2>
      </div>
      {children}
    </section>
  );
}

export default function InformacionCampana({
  campana,
  razonSocial,
}: {
  campana: Campana;
  razonSocial: string;
}) {
  const { detalles } = campana;

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Seccion numero={1} titulo="Información general">
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <div className="space-y-5">
            <Campo etiqueta="Código de campaña" valor={detalles?.codigo} destacado />
            <Campo etiqueta="Nombre de campaña" valor={campana.nombre} />
            <Campo etiqueta="Empresa cliente" valor={razonSocial} />
            <Campo etiqueta="Área / servicio" valor={campana.area} />
            <Campo etiqueta="Contacto del cliente" valor={detalles?.contacto} conIcono />
          </div>
          <div className="space-y-5">
            <div className="flex items-center gap-5 sm:h-[79px]">
              <span className="text-[15px] font-bold text-[#14274a]">Estado</span>
              <EstadoBadge estado={campana.estado} />
            </div>
            <AreaTexto etiqueta="Descripción de la campaña" valor={detalles?.descripcion} />
          </div>
        </div>
      </Seccion>

      <Seccion numero={2} titulo="Observaciones">
        <div className="space-y-6">
          <AreaTexto etiqueta="Observaciones generales" valor={detalles?.observaciones} />
          <AreaTexto etiqueta="Consideraciones operativas" valor={detalles?.consideraciones} />
        </div>
      </Seccion>
    </div>
  );
}
