import type { Documento } from "./datos";

// Documento de la tabla; "archivo" solo existe si se subió en esta sesión
export type DocumentoAdjunto = Documento & { archivo?: File };

export const tiposDocumento = [
  "Contrato",
  "Orden de servicio",
  "Orden de compra",
  "Acuerdo",
];

export const formatosPermitidos = [".pdf", ".doc", ".docx"];

export const esPermitido = (archivo: File) =>
  formatosPermitidos.some((formato) => archivo.name.toLowerCase().endsWith(formato));

export const fechaHoy = () =>
  new Date().toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

export const formatearTamano = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export function abrirArchivo(archivo: File, descargar: boolean) {
  const url = URL.createObjectURL(archivo);
  const enlace = document.createElement("a");
  enlace.href = url;
  if (descargar) enlace.download = archivo.name;
  else enlace.target = "_blank";
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
