"use client";

import { useRef, useState } from "react";

import {
  AlertCircle,
  FileText,
  Upload,
  X,
  ChevronDown,
} from "lucide-react";

const tiposPorDefecto = [
  "Contrato",
  "Ficha comercial",
  "Orden de compra",
  "Otros documentos",
];

const formatosPorDefecto = [
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "jpg",
  "jpeg",
  "png",
];

export function DocumentModal({
  onClose,
  onUpload,
  title = "Subir documento",
  description = "Adjunta un documento comercial a la empresa.",
  documentTypes = tiposPorDefecto,
  multiple = true,
  accept = ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png",
  allowedExtensions = formatosPorDefecto,
  maxFileSizeMB = 10,
}: {
  onClose: () => void;
  onUpload: (files: File[], type: string) => void;
  title?: string;
  description?: string;
  documentTypes?: string[];
  multiple?: boolean;
  accept?: string;
  allowedExtensions?: string[];
  maxFileSizeMB?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [documentType, setDocumentType] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const [errors, setErrors] = useState({
    documentType: "",
    files: "",
  });

  const [dragging, setDragging] = useState(false);

  const inputClass = (invalid: boolean) =>
    `h-[44px] w-full appearance-none rounded-lg border bg-white px-3 pr-9 text-[12px] font-medium text-[#283750] outline-none transition ${
      invalid
        ? "border-[#dc3545] bg-[#fffafa] focus:border-[#dc3545] focus:ring-2 focus:ring-[#dc3545]/10"
        : "border-[#dfe3ec] focus:border-[#5743e8] focus:ring-2 focus:ring-[#5743e8]/10"
    }`;

  function addFiles(selectedFiles: FileList | File[]) {
    const incoming = Array.from(selectedFiles);

    if (incoming.length === 0) return;

    const invalidFormat = incoming.some((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();
      return !extension || !allowedExtensions.includes(extension);
    });

    const tooLarge = incoming.some(
      (file) => file.size > maxFileSizeMB * 1024 * 1024,
    );

    const validFiles = incoming.filter((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();

      return (
        Boolean(extension) &&
        allowedExtensions.includes(extension!) &&
        file.size <= maxFileSizeMB * 1024 * 1024
      );
    });

    setFiles((previous) => {
      if (!multiple) {
        return validFiles.length > 0
          ? [validFiles[0]]
          : previous;
      }

      const combined = [...previous];

      validFiles.forEach((file) => {
        const exists = combined.some(
          (item) =>
            item.name === file.name &&
            item.size === file.size &&
            item.lastModified === file.lastModified,
        );

        if (!exists) combined.push(file);
      });

      return combined;
    });

    let fileError = "";

    if (invalidFormat) {
      fileError = "El formato de uno o más archivos no está permitido.";
    } else if (tooLarge) {
      fileError = `Cada archivo debe pesar como máximo ${maxFileSizeMB} MB.`;
    }

    if (!multiple && incoming.length > 1) {
      fileError = "Solo puedes adjuntar un archivo.";
    }

    setErrors((previous) => ({
      ...previous,
      files: fileError,
    }));
  }

  function removeFile(index: number) {
    setFiles((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index),
    );

    setErrors((previous) => ({
      ...previous,
      files: "",
    }));
  }

  function formatSize(size: number) {
    return size >= 1024 * 1024
      ? `${(size / (1024 * 1024)).toFixed(1)} MB`
      : `${(size / 1024).toFixed(0)} KB`;
  }

  function extension(name: string) {
    return name.split(".").pop()?.toUpperCase() || "ARCHIVO";
  }

  function handleSubmit() {
    const nextErrors = {
      documentType: !documentType
        ? "Falta seleccionar el tipo de documento."
        : "",
      files:
        files.length === 0
          ? "Falta adjuntar al menos un archivo."
          : errors.files,
    };

    setErrors(nextErrors);

    if (nextErrors.documentType || nextErrors.files) return;

    onUpload(files, documentType);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0d1b31]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#e7e9f0] bg-white shadow-2xl">

        {/* Encabezado */}
        <div className="flex items-start justify-between border-b border-[#e8eaf0] px-7 py-5">
          <div>
            <h3 className="font-[var(--font-display)] text-[24px] font-bold tracking-[-0.04em] text-[#172b4c]">
              {title}
            </h3>

            <p className="mt-1 text-[14px] font-medium text-[#8791a0]">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5f6fa] text-[#788398] transition hover:bg-[#e9eaf1]"
          >
            <X size={21} />
          </button>
        </div>

        {/* Contenido */}
        <div className="space-y-5 px-7 py-5">

          {/* Tipo de documento */}
          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-[#24334e]">
              Tipo de documento
              <span className="ml-1 text-[#dc3545]">*</span>
            </label>

            <div className="relative">
              <select
                value={documentType}
                onChange={(event) => {
                  setDocumentType(event.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    documentType: "",
                  }));
                }}
                aria-invalid={Boolean(errors.documentType)}
                className={inputClass(Boolean(errors.documentType))}
              >
                <option value="">Seleccionar tipo de documento</option>

                {documentTypes.map((type, index) => (
                  <option key={`${type}-${index}`} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7b8799]"
              />
            </div>

            {errors.documentType && (
              <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#dc3545]">
                <AlertCircle size={12} />
                {errors.documentType}
              </p>
            )}
          </div>

          {/* Archivos */}
          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-[#24334e]">
              Archivo <span className="ml-1 text-[#dc3545]">*</span>
            </label>

            <input
              ref={inputRef}
              type="file"
              multiple={multiple}
              accept={accept}
              className="hidden"
              onChange={(event) => {
                if (event.target.files) {
                  addFiles(event.target.files);
                }

                event.target.value = "";
              }}
            />

            <div
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                setDragging(false);
              }}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                addFiles(event.dataTransfer.files);
              }}
              onClick={() => inputRef.current?.click()}
              className={`flex min-h-[135px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed transition ${
                errors.files
                  ? "border-[#dc3545] bg-[#fffafa]"
                  : dragging
                    ? "border-[#5743e8] bg-[#efedff]"
                    : "border-[#bcb9ed] bg-[#fafaff] hover:border-[#5743e8] hover:bg-[#f5f4ff]"
              }`}
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#eeedff] text-[#5145e7]">
                <Upload size={22} />
              </div>

              <p className="text-[14px] font-bold text-[#263750]">
                Arrastra el archivo aquí
              </p>

              <p className="mt-0.5 text-[14px] font-bold text-[#5145e7]">
                o selecciona un archivo
              </p>
            </div>

            {errors.files && (
              <p
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#dc3545]"
              >
                <AlertCircle size={12} />
                {errors.files}
              </p>
            )}
          </div>

          {/* Archivos seleccionados */}
          {files.map((file, index) => (
            <div
              key={`${file.name}-${file.lastModified}-${index}`}
              className="flex min-w-0 items-center gap-3 rounded-lg border border-[#e3e7ef] bg-white p-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f0efff] text-[#5743e8]">
                <FileText size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-bold text-[#263750]">
                  {file.name}
                </p>

                <p className="mt-0.5 text-[11px] font-medium text-[#8993a2]">
                  {extension(file.name)} · {formatSize(file.size)}
                </p>
              </div>

              <span className="shrink-0 rounded-md bg-[#ddf7e9] px-3 py-1.5 text-[11px] font-bold text-[#16834b]">
                Listo
              </span>

              <button
                type="button"
                onClick={() => removeFile(index)}
                title="Quitar archivo"
                aria-label={`Quitar ${file.name}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f5f6fa] text-[#7c8798] transition hover:bg-[#fff0f1] hover:text-[#d34b59]"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Pie */}
        <div className="flex items-center justify-end gap-3 border-t border-[#e8eaf0] px-7 py-4">
          <button
            type="button"
            onClick={onClose}
            className="h-[46px] rounded-lg border border-[#d9dee8] bg-white px-5 text-[13px] font-bold text-[#263750] transition hover:bg-[#f6f7fb]"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="h-[46px] rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-5 text-[13px] font-bold text-white shadow-sm transition hover:shadow-md"
          >
            Subir documento
          </button>
        </div>
      </div>
    </div>
  );
}