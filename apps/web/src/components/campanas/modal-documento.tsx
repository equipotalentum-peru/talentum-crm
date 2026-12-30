"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import {
  esPermitido,
  formatearTamano,
  formatosPermitidos,
  tiposDocumento,
} from "./archivos";
import { Selector } from "./formulario-ui";

export default function ModalDocumento({
  onCerrar,
  onSubir,
}: {
  onCerrar: () => void;
  onSubir: (archivo: File, tipo: string) => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [tipo, setTipo] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [arrastrando, setArrastrando] = useState(false);

  useEffect(() => {
    const elemento = dialogo.current;
    elemento?.showModal();
    return () => elemento?.close();
  }, []);

  const elegir = (nuevo?: File) => {
    if (!nuevo) return;
    if (!esPermitido(nuevo)) {
      setError("Solo se permiten archivos PDF o Word.");
      return;
    }
    setArchivo(nuevo);
    setError("");
  };

  return (
    <dialog
      ref={dialogo}
      aria-labelledby="titulo-modal-documento"
      onCancel={(e) => {
        // El selector de archivos también emite "cancel" al cerrarse
        if (e.target !== dialogo.current) return;
        e.preventDefault();
        onCerrar();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[620px] rounded-2xl bg-white text-[#14274a] shadow-2xl backdrop:bg-[#0b1220]/45"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!archivo) {
            setError("Selecciona un archivo.");
            return;
          }
          onSubir(archivo, tipo);
          onCerrar();
        }}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#e6e9f0] px-6 py-5">
          <div>
            <h2 id="titulo-modal-documento" className="text-2xl leading-tight">
              Subir documento
            </h2>
            <p className="mt-1 text-sm text-[#66728a]">
              Adjunta un documento comercial a la empresa.
            </p>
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

        <div className="px-6 py-5">
          <label className="block">
            <span className="mb-2 block text-sm font-bold">Tipo de documento *</span>
            <Selector valor={tipo} onChange={setTipo}>
              <option value="">Selecciona un tipo</option>
              {tiposDocumento.map((opcion) => (
                <option key={opcion}>{opcion}</option>
              ))}
            </Selector>
          </label>

          <span className="mb-2 mt-5 block text-sm font-bold">Archivo *</span>
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setArrastrando(true);
            }}
            onDragLeave={() => setArrastrando(false)}
            onDrop={(e) => {
              e.preventDefault();
              setArrastrando(false);
              elegir(e.dataTransfer.files[0]);
            }}
            className={`flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-4 py-4 text-center transition-colors focus-within:border-[#4545f5] hover:bg-[#f0f1ff] ${
              arrastrando ? "border-[#4545f5] bg-[#ebecff]" : "border-[#b9bff0] bg-[#f8f9ff]"
            }`}
          >
            <input
              type="file"
              accept={formatosPermitidos.join(",")}
              aria-label="Archivo"
              className="sr-only"
              onChange={(e) => {
                elegir(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#e6e8ff] text-[#4545f5]">
              <Upload size={22} aria-hidden />
            </span>
            <span className="font-bold">Arrastra el archivo aquí</span>
            <span className="font-bold text-[#4545f5]">o selecciona un archivo</span>
          </label>

          <p role="alert" className="text-sm font-medium text-[#b42323]">
            {error && <span className="mt-2 block">{error}</span>}
          </p>

          {archivo && (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#e6e9f0] p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ebecff] text-[#4545f5]">
                <FileText size={20} aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{archivo.name}</p>
                <p className="text-sm text-[#66728a]">
                  {archivo.name.split(".").pop()?.toUpperCase()} · {formatearTamano(archivo.size)}
                </p>
              </div>
              <span className="rounded-md bg-[#e0f7e8] px-3 py-1 text-sm font-bold text-[#0f7a35]">
                Listo
              </span>
              <button
                type="button"
                aria-label={`Quitar ${archivo.name}`}
                onClick={() => setArchivo(null)}
                className="ml-4 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#f1f3f9] text-[#4b5876] transition-colors hover:bg-[#e2e6f2]"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        <footer className="flex justify-end gap-3 border-t border-[#e6e9f0] px-6 py-4">
          <button
            type="button"
            onClick={onCerrar}
            className="h-11 cursor-pointer rounded-lg border border-[#cfd5e6] bg-white px-5 transition-colors hover:bg-[#f3f4ff]"
          >
            <b>Cancelar</b>
          </button>
          <button
            type="submit"
            className="h-11 cursor-pointer rounded-lg bg-[#5a3df5] px-5 text-white transition-opacity hover:opacity-90"
          >
            <b>Subir documento</b>
          </button>
        </footer>
      </form>
    </dialog>
  );
}
