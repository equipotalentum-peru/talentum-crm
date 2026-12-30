"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export const botonSecundario =
  "h-11 cursor-pointer rounded-lg border border-[#cfd5e6] bg-white px-5 transition-colors hover:bg-[#f3f4ff]";

export default function Modal({
  titulo,
  descripcion,
  ancho = "max-w-[620px]",
  onCerrar,
  children,
}: {
  titulo: string;
  descripcion: string;
  ancho?: string;
  onCerrar: () => void;
  children: React.ReactNode;
}) {
  const id = useId();
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elemento = dialogo.current;
    elemento?.showModal();
    return () => elemento?.close();
  }, []);

  return (
    <dialog
      ref={dialogo}
      aria-labelledby={id}
      onCancel={(e) => {
        // El selector de archivos también emite "cancel" al cerrarse
        if (e.target !== dialogo.current) return;
        e.preventDefault();
        onCerrar();
      }}
      className={`m-auto w-[calc(100%-2rem)] rounded-2xl bg-white text-left text-[#14274a] shadow-2xl backdrop:bg-[#0b1220]/45 ${ancho}`}
    >
      <header className="flex items-start justify-between gap-4 border-b border-[#e6e9f0] px-6 py-5">
        <div>
          <h2 id={id} className="text-2xl leading-tight">
            {titulo}
          </h2>
          <p className="mt-1 text-sm text-[#66728a]">{descripcion}</p>
        </div>
        <button
          type="button"
          aria-label="Cerrar"
          onClick={onCerrar}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#f1f3f9] text-[#4b5876] transition-colors hover:bg-[#e2e6f2]"
        >
          <X size={20} />
        </button>
      </header>
      {children}
    </dialog>
  );
}

export function ModalEliminar({
  tipo,
  nombre,
  onCerrar,
  onEliminar,
}: {
  tipo: string;
  nombre: string;
  onCerrar: () => void;
  onEliminar: () => void;
}) {
  return (
    <Modal
      titulo={`Eliminar ${tipo}`}
      descripcion="Esta acción no se puede deshacer."
      ancho="max-w-[480px]"
      onCerrar={onCerrar}
    >
      <p className="px-6 py-6 text-[15px]">
        ¿Seguro que quieres eliminar <b className="break-words">{nombre}</b>?
      </p>
      <footer className="flex justify-end gap-3 border-t border-[#e6e9f0] px-6 py-4">
        <button type="button" onClick={onCerrar} className={botonSecundario}>
          <b>Cancelar</b>
        </button>
        <button
          type="button"
          onClick={() => {
            onCerrar();
            onEliminar();
          }}
          className="h-11 cursor-pointer rounded-lg bg-[#d33b4b] px-5 text-white transition-colors hover:bg-[#b92f3e]"
        >
          <b>Eliminar</b>
        </button>
      </footer>
    </Modal>
  );
}
