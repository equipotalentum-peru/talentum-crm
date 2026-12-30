"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EllipsisVertical, type LucideIcon } from "lucide-react";

// Menú de tres puntos, basado en el de la pantalla de Empresas

export type Accion = {
  texto: string;
  Icono: LucideIcon;
  onSelect: () => void;
  peligro?: boolean;
};

const ANCHO = 205;

export default function MenuAcciones({
  etiqueta,
  acciones,
}: {
  etiqueta: string;
  acciones: Accion[];
}) {
  const [abierto, setAbierto] = useState(false);
  const [posicion, setPosicion] = useState({ top: 0, left: 0 });
  const boton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const cierre = useRef<ReturnType<typeof setTimeout>>(undefined);

  const cancelarCierre = () => clearTimeout(cierre.current);

  const programarCierre = () => {
    cancelarCierre();
    cierre.current = setTimeout(() => setAbierto(false), 180);
  };

  const alternar = () => {
    cancelarCierre();
    const caja = boton.current?.getBoundingClientRect();
    if (abierto || !caja) {
      setAbierto(false);
      return;
    }

    // Si no entra abajo, se abre hacia arriba
    const alto = acciones.length * 42 + 14;
    const abajo = caja.bottom + 6;
    setPosicion({
      top: abajo + alto > window.innerHeight - 8 ? Math.max(8, caja.top - alto - 6) : abajo,
      left: Math.max(8, Math.min(caja.right - ANCHO, window.innerWidth - ANCHO - 8)),
    });
    setAbierto(true);
  };

  useEffect(() => {
    if (!abierto) return;

    const cerrar = () => setAbierto(false);
    const alPresionar = (e: PointerEvent) => {
      const destino = e.target as Node;
      if (!boton.current?.contains(destino) && !menu.current?.contains(destino)) cerrar();
    };
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };

    document.addEventListener("pointerdown", alPresionar);
    document.addEventListener("keydown", alTeclear);
    window.addEventListener("scroll", cerrar, true);
    window.addEventListener("resize", cerrar);
    return () => {
      document.removeEventListener("pointerdown", alPresionar);
      document.removeEventListener("keydown", alTeclear);
      window.removeEventListener("scroll", cerrar, true);
      window.removeEventListener("resize", cerrar);
    };
  }, [abierto]);

  useEffect(() => () => clearTimeout(cierre.current), []);

  return (
    <>
      <button
        ref={boton}
        type="button"
        title="Más opciones"
        aria-label={etiqueta}
        aria-expanded={abierto}
        onClick={alternar}
        onMouseEnter={cancelarCierre}
        onMouseLeave={programarCierre}
        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#4a35e8] transition-colors hover:bg-[#ebecff] ${
          abierto ? "bg-[#ebecff]" : ""
        }`}
      >
        <EllipsisVertical size={20} strokeWidth={1.75} />
      </button>

      {abierto &&
        createPortal(
          <div
            ref={menu}
            onMouseEnter={cancelarCierre}
            onMouseLeave={programarCierre}
            style={{ position: "fixed", width: ANCHO, ...posicion }}
            className="z-50 overflow-hidden rounded-xl border border-[#e5e8f0] bg-white p-1.5 shadow-[0_12px_35px_rgba(23,39,69,0.18)]"
          >
            {acciones.map(({ texto, Icono, onSelect, peligro }) => (
              <button
                key={texto}
                type="button"
                onClick={() => {
                  setAbierto(false);
                  onSelect();
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  peligro
                    ? "text-[#d33b4b] hover:bg-[#fff0f1]"
                    : "text-[#34445b] hover:bg-[#f3f2ff] hover:text-[#5141e5]"
                }`}
              >
                <Icono size={16} strokeWidth={1.8} aria-hidden />
                <span className="text-[13px] font-medium">{texto}</span>
              </button>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
