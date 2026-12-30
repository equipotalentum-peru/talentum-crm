"use client";

import { AlertCircle, Check, ChevronDown } from "lucide-react";

export const estiloCampo =
  "w-full rounded-xl border border-[#dcdff5] bg-white px-4 text-[#2b3a58] outline-none placeholder:text-[#8490ad] focus:border-[#4545f5]";

export const estiloCampoInvalido =
  "!border-[#dc3545] !bg-[#fffafa] focus:!border-[#dc3545] focus:!ring-2 focus:!ring-[#dc3545]/10";

export type SeccionFormulario = {
  id: string;
  titulo: string;
};

/* =========================================================
   INDICADORES LATERALES
========================================================= */

export function Pasos({
  secciones,
  paso,
  onChange,
  completas = [],
  errores = [],
}: {
  secciones: SeccionFormulario[];
  paso: number;
  onChange: (paso: number) => void;
  completas?: boolean[];
  errores?: boolean[];
}) {
  return (
    <nav
      aria-label="Pasos del formulario"
      className="xl:sticky xl:top-7"
    >
      <ol className="flex flex-wrap gap-x-6 gap-y-4 xl:flex-col">
        {secciones.map(({ id, titulo }, index) => {
          const numero = index + 1;
          const activo = paso === numero;
          const completo = Boolean(completas[index]);
          const tieneErrores = Boolean(errores[index]);

          const circulo = tieneErrores
            ? "bg-[#dc3545] text-white"
            : activo
              ? "bg-[#6548ed] text-white"
              : completo
                ? "bg-[#16b978] text-white"
                : "bg-[#e4e6f5] text-[#52617a]";

          const texto = tieneErrores
            ? "font-bold text-[#dc3545]"
            : activo
              ? "font-bold text-[#6548ed]"
              : completo
                ? "font-semibold text-[#16834b]"
                : "font-medium text-[#14274a]";

          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activo ? "step" : undefined}
                onClick={() => onChange(numero)}
                className={`flex items-start gap-3 rounded-lg py-2 pr-2 leading-snug transition-colors ${texto}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${circulo}`}
                >
                  {tieneErrores ? (
                    <AlertCircle size={17} />
                  ) : completo && !activo ? (
                    <Check size={17} strokeWidth={3} />
                  ) : (
                    <b className="text-[12px]">{numero}</b>
                  )}
                </span>

                <span className="pt-1.5 text-[12px]">
                  {titulo}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* =========================================================
   ETIQUETAS Y VALIDACIONES
========================================================= */

export function Etiqueta({
  texto,
  obligatorio = false,
  id,
  error,
  children,
}: {
  texto: string;
  obligatorio?: boolean;
  id?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="block min-w-0 scroll-mt-6">
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-[#14274a]">
          {texto}
          {obligatorio && (
            <span className="text-[#dc3535]"> *</span>
          )}
        </span>

        {children}
      </label>

      {error && (
        <p
          role="alert"
          className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#dc3545]"
        >
          <AlertCircle size={13} />
          {error}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   SELECTOR COMPARTIDO
========================================================= */

export function Selector({
  valor,
  onChange,
  obligatorio = true,
  invalido = false,
  children,
}: {
  valor: string;
  obligatorio?: boolean;
  invalido?: boolean;
  onChange: (valor: string) => void;
  children: React.ReactNode;
}) {
  return (
    <span className="relative block">
      <select
        required={obligatorio}
        aria-invalid={invalido}
        value={valor}
        onChange={(event) => onChange(event.target.value)}
        className={`${estiloCampo} h-12 cursor-pointer appearance-none truncate pr-10 ${
          invalido ? estiloCampoInvalido : ""
        }`}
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

/* =========================================================
   TARJETA DE SECCIÓN
========================================================= */

export function Seccion({
  numero,
  id,
  titulo,
  completa,
  conErrores = false,
  onFocus,
  children,
}: {
  numero: number;
  id: string;
  titulo: string;
  completa: boolean;
  conErrores?: boolean;
  onFocus: () => void;
  children: React.ReactNode;
}) {
  const indicador = conErrores
    ? "bg-[#dc3545] text-white"
    : completa
      ? "bg-[#12b266] text-white"
      : "bg-[#a9a4f2] text-white";

  const encabezado = conErrores
    ? "bg-[#fff0f1]"
    : "bg-[#e6e8ff]";

  return (
    <section
      id={id}
      onFocusCapture={onFocus}
      className="scroll-mt-6 rounded-2xl bg-white p-4 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:p-5"
    >
      <div
        className={`mb-5 flex items-center gap-3 rounded-xl px-3 py-2 ${encabezado}`}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${indicador}`}
        >
          {conErrores ? (
            <AlertCircle size={19} />
          ) : completa ? (
            <Check size={20} strokeWidth={3} />
          ) : (
            <b>{numero}</b>
          )}
        </span>

        <h2
          className={`text-[15px] font-bold ${
            conErrores ? "text-[#dc3545]" : "text-[#14274a]"
          }`}
        >
          {numero}. {titulo}
        </h2>
      </div>

      {children}
    </section>
  );
}