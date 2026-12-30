"use client";

import { DocumentModal } from "@/components/shared/document-modal";

import {
  formatosPermitidos,
  tiposDocumento,
} from "./archivos";

export default function ModalDocumento({
  onCerrar,
  onSubir,
}: {
  onCerrar: () => void;
  onSubir: (archivo: File, tipo: string) => void;
}) {
  return (
    <DocumentModal
      title="Subir documento"
      description="Adjunta un documento comercial a la campaña."
      onClose={onCerrar}
      documentTypes={tiposDocumento}
      multiple={false}
      accept={formatosPermitidos.join(",")}
      allowedExtensions={formatosPermitidos.map((formato) =>
        formato.replace(".", ""),
      )}
      maxFileSizeMB={10}
      onUpload={(files, tipo) => {
        const archivo = files[0];

        if (archivo) {
          onSubir(archivo, tipo);
        }
      }}
    />
  );
}