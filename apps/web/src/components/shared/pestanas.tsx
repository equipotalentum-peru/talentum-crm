import type { LucideIcon } from "lucide-react";

export default function Pestanas<T extends string>({
  etiqueta,
  pestanas,
  activa,
  onChange,
}: {
  etiqueta: string;
  pestanas: { id: T; texto: string; Icono: LucideIcon }[];
  activa: T;
  onChange: (id: T) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label={etiqueta}
      className="flex flex-wrap gap-x-4 border-b border-[#d5d9f0]"
    >
      {pestanas.map(({ id, texto, Icono }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={activa === id}
          onClick={() => onChange(id)}
          className={`-mb-px flex h-14 cursor-pointer items-center gap-3 rounded-t-xl border-b-[3px] px-5 text-base transition-colors ${
            activa === id
              ? "border-[#4a35e8] bg-[#e6e7ff] text-[#3a28d8]"
              : "border-transparent text-[#14274a] hover:bg-[#eff0ff]"
          }`}
        >
          <Icono size={22} strokeWidth={1.75} aria-hidden />
          <span className={activa === id ? "font-bold" : "font-medium"}>{texto}</span>
        </button>
      ))}
    </div>
  );
}
