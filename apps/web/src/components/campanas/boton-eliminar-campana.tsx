"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { eliminarCampana } from "./eliminadas";
import { ModalEliminar } from "./modal";

export default function BotonEliminarCampana({
  empresa,
  campana,
  nombre,
}: {
  empresa: string;
  campana: string;
  nombre: string;
}) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirmando(true)}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#f3c3c8] bg-white px-4 text-[#d33b4b] transition-colors hover:bg-[#fff0f1] sm:ml-auto"
      >
        <Trash2 size={18} strokeWidth={1.8} aria-hidden />
        <b>Eliminar campaña</b>
      </button>

      {confirmando && (
        <ModalEliminar
          tipo="campaña"
          nombre={nombre}
          onCerrar={() => setConfirmando(false)}
          onEliminar={() => {
            eliminarCampana(empresa, campana);
            router.push(`/campanas/${empresa}`);
          }}
        />
      )}
    </>
  );
}
