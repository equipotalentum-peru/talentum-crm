import { ChevronDown, Megaphone, Search } from "lucide-react";
import type { Empresa, Estado } from "./datos";

export function Encabezado({
  titulo,
  descripcion,
}: {
  titulo: string;
  descripcion: string;
}) {
  return (
    <header className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-[#e8eaff] pr-5">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6a35f0] to-[#3f33e0] text-white">
        <Megaphone size={32} strokeWidth={1.75} aria-hidden />
      </span>
      <h1 className="text-[30px] font-bold leading-tight text-[#14274a]">
        {titulo}
      </h1>
      <p className="border-l-2 border-[#c5c9f5] py-2 pl-5 text-base text-[#2c3c8f]">
        {descripcion}
      </p>
    </header>
  );
}

const colores: Record<Estado, { fondo: string; punto: string }> = {
  Activa: { fondo: "bg-[#d9f5e1] text-[#0f7a35]", punto: "bg-[#12a046]" },
  "En preparación": { fondo: "bg-[#ffe7bd] text-[#a35200]", punto: "bg-[#f58a07]" },
  Pausada: { fondo: "bg-[#dfe4f5] text-[#34456f]", punto: "bg-[#5f75b5]" },
};

export function EstadoBadge({ estado }: { estado: Estado }) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${colores[estado].fondo}`}
    >
      <span className={`h-2 w-2 rounded-full ${colores[estado].punto}`} />
      {estado}
    </span>
  );
}

export function LogoEmpresa({ empresa }: { empresa: Empresa }) {
  if (!empresa.logo) {
    return (
      <span
        className="block truncate text-center text-[25px] font-bold tracking-tight"
        style={{ color: empresa.color }}
      >
        {empresa.marca}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={empresa.logo}
      alt={empresa.marca}
      className="mx-auto h-[72px] w-full max-w-[150px] object-contain"
    />
  );
}

export function Buscador({
  placeholder,
  valor,
  onChange,
}: {
  placeholder: string;
  valor: string;
  onChange: (valor: string) => void;
}) {
  return (
    <div className="relative w-full">
      <Search
        size={20}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#14274a]"
      />
      <input
        type="search"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder.replace("...", "")}
        className="h-11 w-full rounded-xl border border-[#dcdff5] bg-white pl-12 pr-4 text-sm outline-none placeholder:text-[#8490ad] focus:border-[#4545f5]"
      />
    </div>
  );
}

export function Filtro({
  etiqueta,
  todos,
  opciones,
  valor,
  onChange,
}: {
  etiqueta: string;
  todos: string;
  opciones: string[];
  valor: string;
  onChange: (valor: string) => void;
}) {
  return (
    <label className="flex items-center gap-3 text-sm font-bold text-[#14274a]">
      {etiqueta}
      <span className="relative">
        <select
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-[165px] cursor-pointer appearance-none truncate rounded-xl border border-[#dcdff5] bg-white pl-4 pr-10 font-medium text-[#33415c] outline-none focus:border-[#4545f5]"
        >
          <option value="">{todos}</option>
          {opciones.map((opcion) => (
            <option key={opcion}>{opcion}</option>
          ))}
        </select>
        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
        />
      </span>
    </label>
  );
}
