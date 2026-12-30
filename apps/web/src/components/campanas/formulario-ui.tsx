import { Check, ChevronDown } from "lucide-react";

export const estiloCampo =
  "w-full rounded-xl border border-[#dcdff5] bg-white px-4 text-[#2b3a58] outline-none placeholder:text-[#8490ad] focus:border-[#4545f5]";

export type SeccionFormulario = { id: string; titulo: string };

export function Pasos({
  secciones,
  paso,
  onChange,
}: {
  secciones: SeccionFormulario[];
  paso: number;
  onChange: (paso: number) => void;
}) {
  return (
    <nav aria-label="Pasos del formulario" className="xl:sticky xl:top-7">
      <ol className="flex flex-wrap gap-x-6 gap-y-4 xl:flex-col">
        {secciones.map(({ id, titulo }, i) => {
          const activo = paso === i + 1;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activo ? "step" : undefined}
                onClick={() => onChange(i + 1)}
                className={`flex items-start gap-3 leading-snug ${
                  activo ? "font-bold text-[#4326e0]" : "font-medium text-[#14274a]"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${
                    activo ? "bg-[#4326e0] text-white" : "bg-[#dfe3f8]"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="pt-1.5">{titulo}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Etiqueta({
  texto,
  obligatorio = false,
  children,
}: {
  texto: string;
  obligatorio?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-[#14274a]">
        {texto}
        {obligatorio && <span className="text-[#dc3535]"> *</span>}
      </span>
      {children}
    </label>
  );
}

export function Selector({
  valor,
  onChange,
  obligatorio = true,
  children,
}: {
  valor: string;
  obligatorio?: boolean;
  onChange: (valor: string) => void;
  children: React.ReactNode;
}) {
  return (
    <span className="relative block">
      <select
        required={obligatorio}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        className={`${estiloCampo} h-12 cursor-pointer appearance-none truncate pr-10`}
      >
        {children}
      </select>
      <ChevronDown
        size={18}
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#14274a]"
      />
    </span>
  );
}

export function Seccion({
  numero,
  id,
  titulo,
  completa,
  onFocus,
  children,
}: {
  numero: number;
  id: string;
  titulo: string;
  completa: boolean;
  onFocus: () => void;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      onFocusCapture={onFocus}
      className="scroll-mt-6 rounded-2xl bg-white p-4 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-5"
    >
      <div className="mb-5 flex items-center gap-3 rounded-xl bg-[#e6e8ff] px-3 py-2">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white ${
            completa ? "bg-[#12b266]" : "bg-[#a9a4f2]"
          }`}
        >
          {completa ? <Check size={20} strokeWidth={3} aria-label="Completa" /> : <b>{numero}</b>}
        </span>
        <h2 className="text-[17px] text-[#14274a]">
          {numero}. {titulo}
        </h2>
      </div>
      {children}
    </section>
  );
}
