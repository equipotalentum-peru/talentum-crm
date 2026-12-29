"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

import {
  Building2,
  Check,
  Circle,
  Plus,
  Pencil,
  MoreVertical,
  FileText,
  Eye,
  Download,
  Trash2,
  Upload,
  X,
  ChevronDown,
  UserRound,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

/* =========================================================
   TIPOS
========================================================= */

type CompanyStatus = "Prospecto" | "Activa" | "Pausada" | "Inactiva";

type Contact = {
  id: number;
  name: string;
  role: string;
  email: string;
  phone: string;
  primary: boolean;
};

type CompanyDocument = {
  id: number;
  name: string;
  type: string;
  date: string;
  size: string;
  url: string;
};

type ContactDraft = Omit<Contact, "id">;

/* =========================================================
   ESTILOS
========================================================= */

const inputClass =
  "h-[38px] w-full min-w-0 rounded-md border border-[#dfe3ec] bg-white px-3 text-[12px] font-medium text-[#283750] outline-none transition placeholder:text-[#a0a9b7] focus:border-[#5141e5] focus:ring-2 focus:ring-[#5141e5]/10";

const labelClass =
  "mb-1.5 block text-[12px] font-semibold tracking-[-0.015em] text-[#24334e]";

const cardClass =
  "rounded-xl border border-[#e5e8f0] bg-white p-3 shadow-sm sm:p-4";

const sectionBarClass =
  "flex min-h-[36px] items-center gap-2 rounded-md bg-[#eeedff] px-3 py-1.5";

/* =========================================================
   COMPONENTES AUXILIARES
========================================================= */

function Field({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-[#dc5262]">*</span>}
      </label>
      {children}
    </div>
  );
}

function SelectField({
  value,
  onChange,
  options,
  placeholder = "Seleccionar",
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} appearance-none pr-9`}
      >
        {options.map((option, index) => (
            <option key={`${option}-${index}`} value={option}>
                {option}
            </option>
        ))}
      </select>

      <ChevronDown
        size={14}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#66758b]"
      />
    </div>
  );
}

function SectionHeading({
  number,
  title,
  completed,
}: {
  number: number;
  title: string;
  completed: boolean;
}) {
  return (
    <div className={sectionBarClass}>
      <div
        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full ${
          completed
            ? "bg-[#16bf79] text-white"
            : "bg-white text-[#5141e5]"
        }`}
      >
        {completed ? (
          <Check size={14} strokeWidth={3} />
        ) : (
          <span className="text-[11px] font-bold">{number}</span>
        )}
      </div>

      <h2 className="font-[var(--font-display)] text-[13px] font-semibold tracking-[-0.025em] text-[#1c304d]">
        {number}. {title}
      </h2>
    </div>
  );
}

function SectionLink({
  number,
  title,
  active,
  completed,
  onClick,
}: {
  number: number;
  title: string;
  active: boolean;
  completed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-3 text-left transition ${
        active
          ? "bg-[#e9e7ff] text-[#6548ed]"
          : "text-[#243650] hover:bg-[#f0f1fa]"
      }`}
    >
      <span
        className={`flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
          completed
            ? "bg-[#16bf79] text-white"
            : active
              ? "bg-[#6949ed] text-white"
              : "bg-[#e8eaf2] text-[#243650]"
        }`}
      >
        {completed ? <Check size={14} strokeWidth={3} /> : number}
      </span>

      <span className="text-[12px] font-semibold tracking-[-0.02em]">
        {title}
      </span>
    </button>
  );
}

/* =========================================================
   MODAL DE CONTACTO
========================================================= */

function ContactModal({
  initialData,
  onClose,
  onSave,
}: {
  initialData: ContactDraft;
  onClose: () => void;
  onSave: (data: ContactDraft) => void;
}) {
  const [draft, setDraft] = useState(initialData);
  const isEditing = Boolean(initialData.name.trim());

  const update = (key: keyof ContactDraft, value: string | boolean) => {
    setDraft((previous) => ({ ...previous, [key]: value }));
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d1b31]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#e7e9f0] bg-white shadow-2xl">

        {/* Encabezado */}
        <div className="flex items-start justify-between border-b border-[#e8eaf0] px-7 py-5">
          <div>
            <h3 className="font-[var(--font-display)] text-[24px] font-bold tracking-[-0.04em] text-[#172b4c]">
              {isEditing ? "Editar contacto" : "Agregar contacto"}
            </h3>

            <p className="mt-1 text-[14px] font-medium text-[#8791a0]">
              {isEditing
                ? "Actualiza los datos de contacto de la empresa."
                : "Registra a una persona de contacto para la empresa."}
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

        {/* Formulario */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-4 px-7 py-5 max-sm:grid-cols-1">

          <Field label="Nombre completo" required>
            <input
              autoFocus
              className="h-[49px] w-full rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-medium text-[#263750] outline-none transition placeholder:text-[#9aa3b1] focus:border-[#5743e8] focus:ring-2 focus:ring-[#5743e8]/10"
              value={draft.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Ej. María Torres"
            />
          </Field>

          <Field label="Cargo">
            <input
              className="h-[49px] w-full rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-medium text-[#263750] outline-none transition placeholder:text-[#9aa3b1] focus:border-[#5743e8] focus:ring-2 focus:ring-[#5743e8]/10"
              value={draft.role}
              onChange={(e) => update("role", e.target.value)}
              placeholder="Ej. Gerente de Operaciones"
            />
          </Field>

          <Field label="Correo electrónico">
            <input
              type="email"
              className="h-[49px] w-full rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-medium text-[#263750] outline-none transition placeholder:text-[#9aa3b1] focus:border-[#5743e8] focus:ring-2 focus:ring-[#5743e8]/10"
              value={draft.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="nombre@empresa.com"
            />
          </Field>

          <Field label="Teléfono">
            <input
              type="tel"
              className="h-[49px] w-full rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-medium text-[#263750] outline-none transition placeholder:text-[#9aa3b1] focus:border-[#5743e8] focus:ring-2 focus:ring-[#5743e8]/10"
              value={draft.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="Ej. 987 654 321"
            />
          </Field>

          {/* Contacto principal */}
          <label className="col-span-2 flex cursor-pointer items-start gap-3 rounded-lg border border-[#e3e7ef] bg-[#f7f8fc] p-4 transition hover:bg-[#f1f2fa] max-sm:col-span-1">
            <input
              type="checkbox"
              checked={draft.primary}
              onChange={(e) => update("primary", e.target.checked)}
              className="mt-0.5 h-[21px] w-[21px] shrink-0 cursor-pointer rounded accent-[#5743e8]"
            />

            <span className="min-w-0">
              <span className="block text-[14px] font-bold text-[#21344f]">
                Contacto principal
              </span>

              <span className="mt-0.5 block text-[13px] font-medium leading-relaxed text-[#8791a0]">
                Al seleccionarlo, este contacto aparecerá como principal en la lista.
              </span>
            </span>
          </label>
        </div>

        {/* Pie */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eaf0] px-7 py-4">
          <p className="text-[13px] font-medium text-[#8993a2]">
            {isEditing ? "* Campo obligatorio" : ""}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-[46px] rounded-lg border border-[#d9dee8] bg-white px-5 text-[13px] font-bold text-[#263750] transition hover:bg-[#f6f7fb]"
            >
              Cancelar
            </button>

            <button
              type="button"
              disabled={!draft.name.trim()}
              onClick={() => onSave(draft)}
              className="h-[46px] rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-5 text-[13px] font-bold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isEditing ? "Guardar cambios" : "Agregar contacto"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DocumentModal({
  onClose,
  onUpload,
}: {
  onClose: () => void;
  onUpload: (files: File[], type: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [documentType, setDocumentType] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);

  function addFiles(selectedFiles: FileList | File[]) {
    const incoming = Array.from(selectedFiles);

    setFiles((previous) => {
      const combined = [...previous];

      incoming.forEach((file) => {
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
  }

  function removeFile(index: number) {
    setFiles((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index),
    );
  }

  function formatSize(size: number) {
    return size >= 1024 * 1024
      ? `${(size / (1024 * 1024)).toFixed(1)} MB`
      : `${(size / 1024).toFixed(0)} KB`;
  }

  function fileExtension(name: string) {
    return name.split(".").pop()?.toUpperCase() || "ARCHIVO";
  }

  function handleSubmit() {
    if (!documentType || files.length === 0) return;

    onUpload(files, documentType);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0d1b31]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#e7e9f0] bg-white shadow-2xl">

        {/* Encabezado */}
        <div className="flex items-start justify-between border-b border-[#e8eaf0] px-7 py-5">
          <div>
            <h3 className="font-[var(--font-display)] text-[24px] font-bold tracking-[-0.04em] text-[#172b4c]">
              Subir documento
            </h3>

            <p className="mt-1 text-[14px] font-medium text-[#8791a0]">
              Adjunta un documento comercial a la empresa.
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

          {/* Tipo */}
          <Field label="Tipo de documento" required>
            <SelectField
              value={documentType}
              onChange={setDocumentType}
              placeholder="Seleccionar tipo de documento"
              options={[
                "Contrato",
                "Ficha comercial",
                "Orden de compra",
                "Otros documentos",
              ]}
            />
          </Field>

          {/* Archivo */}
          <div>
            <span className={labelClass}>
              Archivo <span className="ml-1 text-[#dc5262]">*</span>
            </span>

            <input
              ref={inputRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(event) => {
                if (event.target.files) {
                  addFiles(event.target.files);
                }

                event.target.value = "";
              }}
            />

            {/* Zona de arrastre */}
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
                dragging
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
          </div>

          {/* Archivos seleccionados */}
          {files.length > 0 && (
            <div className="space-y-2">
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
                      {fileExtension(file.name)} · {formatSize(file.size)}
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
          )}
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
            disabled={!documentType || files.length === 0}
            onClick={handleSubmit}
            className="h-[46px] rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-5 text-[13px] font-bold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
          >
            Subir documento
          </button>
        </div>
      </div>
    </div>
  );
}

function ContactActionsMenu({
  contact,
  canChangePrimary,
  onTogglePrimary,
  onDelete,
}: {
  contact: Contact;
  canChangePrimary: boolean;
  onTogglePrimary: () => void;
  onDelete: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function scheduleClose() {
    clearCloseTimer();

    closeTimer.current = setTimeout(() => {
      setIsOpen(false);
    }, 180);
  }

  function toggleMenu() {
    clearCloseTimer();

    if (isOpen) {
      setIsOpen(false);
      return;
    }

    const rect = triggerRef.current?.getBoundingClientRect();

    if (!rect) return;

    const menuWidth = 215;
    const menuHeight = 105;

    let top = rect.bottom + 5;

    if (top + menuHeight > window.innerHeight - 8) {
      top = Math.max(8, rect.top - menuHeight - 5);
    }

    const left = Math.max(
      8,
      Math.min(
        rect.right - menuWidth,
        window.innerWidth - menuWidth - 8,
      ),
    );

    setPosition({ top, left });
    setIsOpen(true);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      const target = event.target as Node;

      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }

      setIsOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    function closeOnViewportChange() {
      setIsOpen(false);
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    window.addEventListener("scroll", closeOnViewportChange, true);
    window.addEventListener("resize", closeOnViewportChange);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);

      window.removeEventListener("scroll", closeOnViewportChange, true);
      window.removeEventListener("resize", closeOnViewportChange);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  return (
    <>
      {/* Botón de tres puntos */}
      <button
        ref={triggerRef}
        type="button"
        title="Más opciones"
        aria-label={`Opciones de ${contact.name}`}
        aria-expanded={isOpen}
        onClick={toggleMenu}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleClose}
        className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
          isOpen
            ? "bg-[#f0efff] text-[#5141e5]"
            : "text-[#5946e8] hover:bg-[#f0efff]"
        }`}
      >
        <MoreVertical size={19} />
      </button>

      {/* Menú flotante */}
      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
            }}
            className="z-[99999] w-[215px] overflow-hidden rounded-xl border border-[#e5e8f0] bg-white p-1.5 shadow-[0_12px_35px_rgba(23,39,69,0.18)]"
          >
            {/* Cambiar condición de contacto */}
            <button type="button" 
                disabled={!canChangePrimary}
                onClick={() => {
                    onTogglePrimary();
                    setIsOpen(false);
                }}
                title={
                    !canChangePrimary
                    ? "Debe existir al menos un contacto principal"
                    : undefined
                }
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-medium text-[#34445b] transition-colors hover:bg-[#f3f2ff] hover:text-[#5141e5] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#34445b]"
            >
                <CheckCircle2 size={16} strokeWidth={1.8} />

                {contact.primary
                    ? "Marcar como secundario"
                    : "Marcar como principal"}
            </button>

            {/* Eliminar */}
            <button
              type="button"
              onClick={() => {
                onDelete();
                setIsOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-medium text-[#d33b4b] transition-colors hover:bg-[#fff0f1]"
            >
              <Trash2 size={16} strokeWidth={1.8} />
              Eliminar contacto
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}

export default function NuevaEmpresaPage() {
  const router = useRouter();

  const logoInputRef = useRef<HTMLInputElement>(null);

  const sectionIds = [
    "general",
    "comercial",
    "contactos",
    "documentos",
    "observaciones",
  ];

  const [activeSection, setActiveSection] = useState("general");

  const [form, setForm] = useState({
    code: "EMP-0013",
    commercialName: "",
    legalName: "",
    ruc: "",
    sector: "",
    companyType: "",
    status: "Prospecto" as CompanyStatus,

    representative: "",
    address: "",
    permanence: "",
    permanenceCondition: "",
    paymentCondition: "",
    currency: "Soles (S/)",

    observations: "",
  });

  const [logoPreview, setLogoPreview] = useState("");
  const [logoName, setLogoName] = useState("");
  const [logoError, setLogoError] = useState("");

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactModal, setContactModal] = useState(false);
  const [editingContact, setEditingContact] = useState<number | null>(null);

  const [documents, setDocuments] = useState<CompanyDocument[]>([]);
  const [documentModalOpen, setDocumentModalOpen] = useState(false);
  const documentUrlsRef = useRef<string[]>([]);

  const [notification, setNotification] = useState("");
  const [notificationError, setNotificationError] = useState(false);

  const updateForm = (key: keyof typeof form, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  /* Detectar sección visible */

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  function goToSection(id: string) {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  /* Estado de avance */

  const generalCompleted = Boolean(
    form.commercialName.trim() &&
      form.legalName.trim() &&
      /^\d{11}$/.test(form.ruc) &&
      form.sector &&
      form.companyType,
  );

  const commercialCompleted = Boolean(
    form.representative &&
      form.address.trim() &&
      form.permanence &&
      form.permanenceCondition &&
      form.paymentCondition &&
      form.currency,
  );

  /* Logo */

  function handleLogoChange(file?: File) {
    if (!file) return;

    setLogoError("");

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setLogoError("Solo se permiten archivos PNG o JPG.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setLogoError("El logo no debe superar los 2 MB.");
      return;
    }

    if (logoPreview) URL.revokeObjectURL(logoPreview);

    setLogoPreview(URL.createObjectURL(file));
    setLogoName(file.name);
  }

  useEffect(() => {
    return () => {
      if (logoPreview.startsWith("blob:")) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

    /* =========================================================
    CONTACTOS
    ========================================================= */

    function openNewContact() {
        setEditingContact(null);
        setContactModal(true);
    }

    function openEditContact(contact: Contact) {
        setEditingContact(contact.id);
        setContactModal(true);
    }

    function saveContact(draft: ContactDraft) {
        if (editingContact !== null) {
            setContacts((previous) => {
            const existing = previous.find(
                (contact) => contact.id === editingContact,
            );

            if (!existing) return previous;

            const updated = previous.map((contact) =>
                contact.id === editingContact
                ? { ...contact, ...draft }
                : { ...contact },
            );

            // El contacto editado se convierte en principal.
            const editingExisting = contacts.find(
                (contact) => contact.id === editingContact,
            );

            if (draft.primary) {
                setForm((previous) => ({
                    ...previous,
                    representative: draft.name,
                }));
            } else if (editingExisting?.primary) {
                const replacement = contacts.find(
                    (contact) => contact.id !== editingContact,
                );

                setForm((previous) => ({
                    ...previous,
                    representative: replacement?.name ?? draft.name,
                }));
            } else if (editingContact === null && contacts.length === 0) {
                setForm((previous) => ({
                    ...previous,
                    representative: draft.name,
                }));
            }

            // Si era principal y se desmarca, otro lo reemplaza.
            if (existing.primary) {
                const replacement =
                updated.find((contact) => contact.id !== editingContact) ??
                updated[0];

                return updated.map((contact) => ({
                ...contact,
                primary: contact.id === replacement?.id,
                }));
            }

            // Garantizar que siempre exista un principal.
            if (!updated.some((contact) => contact.primary)) {
                return updated.map((contact, index) => ({
                ...contact,
                primary: index === 0,
                }));
            }

            return updated;
            });
        } else {
            setContacts((previous) => {
            const shouldBePrimary =
                previous.length === 0 ||
                draft.primary ||
                !previous.some((contact) => contact.primary);

            const newContact: Contact = {
                ...draft,
                id: Date.now() + Math.random(),
                primary: shouldBePrimary,
            };

            return [
                ...previous.map((contact) => ({
                ...contact,
                primary: shouldBePrimary ? false : contact.primary,
                })),
                newContact,
            ];
            });
        }

        // Mantener actualizado el representante comercial.
        if (draft.primary) {
            setForm((previous) => ({
            ...previous,
            representative: draft.name,
            }));
        }

        setContactModal(false);
        setEditingContact(null);
    }

    function toggleContactPrimary(id: number) {
        const selected = contacts.find(
            (contact) => contact.id === id,
        );

        if (!selected) return;

        // El único contacto debe permanecer como principal.
        if (selected.primary && contacts.length === 1) return;

        const nextPrimary = selected.primary
            ? contacts.find((contact) => contact.id !== id)
            : selected;

        if (!nextPrimary) return;

        setContacts((previous) =>
            previous.map((contact) => ({
            ...contact,
            primary: contact.id === nextPrimary.id,
            })),
        );

        setForm((previous) => ({
            ...previous,
            representative: nextPrimary.name,
        }));
    }

    function deleteContact(id: number) {
        const removed = contacts.find(
            (contact) => contact.id === id,
        );

        const remaining = contacts.filter(
            (contact) => contact.id !== id,
        );

        // Mantener un único contacto principal cuando quede alguno.
        const replacement =
            (removed?.primary ? remaining[0] : undefined) ??
            remaining.find((contact) => contact.primary) ??
            remaining[0];

        setContacts(
            remaining.map((contact) => ({
            ...contact,
            primary: contact.id === replacement?.id,
            })),
        );

        // Actualizar el representante si se eliminó el contacto seleccionado.
        if (removed && form.representative === removed.name) {
            setForm((previous) => ({
            ...previous,
            representative: replacement?.name ?? "",
            }));
        }
    }

  /* Documentos */

  function formatFileSize(size: number) {
    return size >= 1024 * 1024
      ? `${(size / (1024 * 1024)).toFixed(1)} MB`
      : `${(size / 1024).toFixed(0)} KB`;
  }

    function addDocuments(files: File[], type: string) {
        const added: CompanyDocument[] = files.map((file) => {
            const url = URL.createObjectURL(file);

            documentUrlsRef.current.push(url);

            return {
            id: Date.now() + Math.random(),
            name: file.name,
            type,
            date: new Date().toLocaleDateString("es-PE"),
            size: formatFileSize(file.size),
            url,
            };
        });
        setDocuments((previous) => [...previous, ...added]);
    }

    function removeDocument(id: number) {
        const document = documents.find((item) => item.id === id);

        if (document) {
            URL.revokeObjectURL(document.url);

            documentUrlsRef.current = documentUrlsRef.current.filter(
            (url) => url !== document.url,
            );
        }

        setDocuments((previous) =>
            previous.filter((item) => item.id !== id),
        );
    }

    useEffect(() => {
        return () => {
            documentUrlsRef.current.forEach((url) => {
            URL.revokeObjectURL(url);
            });
        };
    }, []);

  /* Guardar */

  function handleSave() {
    setNotification("");
    setNotificationError(false);

    if (
      !form.commercialName.trim() ||
      !form.legalName.trim() ||
      !/^\d{11}$/.test(form.ruc) ||
      !form.sector ||
      !form.companyType
    ) {
      setNotificationError(true);
      setNotification("Completa la información general obligatoria y verifica el RUC.");
      goToSection("general");
      return;
    }

    if (
      !form.representative ||
      !form.address.trim() ||
      !form.permanence ||
      !form.permanenceCondition ||
      !form.paymentCondition ||
      !form.currency
    ) {
      setNotificationError(true);
      setNotification("Completa todos los campos comerciales obligatorios.");
      goToSection("comercial");
      return;
    }

    setNotification(
      "Formulario validado correctamente. La conexión para guardar la empresa se implementará con el backend.",
    );
  }

  const currentContact = contacts.find(
    (contact) => contact.id === editingContact,
  );

  return (
    <div className="min-h-screen bg-[#f0f2ff] px-5 py-6 lg:px-7">

      {/* =====================================================
          ENCABEZADO
      ===================================================== */}

      <header className="mb-7 flex flex-wrap items-center gap-4 px-1">
        <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4d32d9] to-[#312293] text-white shadow-md">
          <Building2 size={30} strokeWidth={1.9} />
        </div>

        <h1 className="font-[var(--font-display)] text-[28px] font-bold tracking-[-0.05em] text-[#16294a] max-md:text-xl">
          Crear / Editar empresa
        </h1>

        <div className="h-12 w-[2px] bg-[#c6cce0] max-md:hidden" />

        <p className="text-[16px] font-medium tracking-[-0.025em] text-[#35425d] max-md:text-sm">
          Registra y completa la información del cliente.
        </p>
      </header>

      {/* =====================================================
          CUERPO Y NAVEGACIÓN INTERNA
      ===================================================== */}

      <div className="grid grid-cols-[190px_minmax(0,1fr)] items-start gap-7 max-lg:grid-cols-1">

        {/* Navegación de secciones */}
        <aside className="sticky top-5 self-start max-lg:relative max-lg:top-0">
          <nav className="space-y-1">
            {[
              {
                id: "general",
                title: "Información general",
                number: 1,
                completed: generalCompleted,
              },
              {
                id: "comercial",
                title: "Información comercial",
                number: 2,
                completed: commercialCompleted,
              },
              {
                id: "contactos",
                title: "Contactos",
                number: 3,
                completed: contacts.length > 0,
              },
              {
                id: "documentos",
                title: "Documentos",
                number: 4,
                completed: documents.length > 0,
              },
              {
                id: "observaciones",
                title: "Observaciones",
                number: 5,
                completed: Boolean(form.observations.trim()),
              },
            ].map((step) => (
              <SectionLink
                key={step.id}
                number={step.number}
                title={step.title}
                active={activeSection === step.id}
                completed={step.completed}
                onClick={() => goToSection(step.id)}
              />
            ))}
          </nav>
        </aside>

        {/* =================================================
            CONTENIDO DEL FORMULARIO
        ================================================= */}

        <main className="min-w-0 space-y-5 pb-4">

            {/* ===============================================
                1. INFORMACIÓN GENERAL
            =============================================== */}

            <section
                id="general"
                className={`${cardClass} scroll-mt-5`}
            >
                <SectionHeading
                number={1}
                title="Información general"
                completed={generalCompleted}
                />

                <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-[repeat(3,minmax(0,1fr))_165px]">

                <Field label="Código de empresa">
                    <input
                    className={`${inputClass} bg-[#f5f6fa] text-[#647086]`}
                    value={form.code}
                    readOnly
                    />
                </Field>

                <Field label="Nombre comercial" required>
                    <input
                    className={inputClass}
                    value={form.commercialName}
                    onChange={(e) =>
                        updateForm("commercialName", e.target.value)
                    }
                    placeholder="Nombre comercial"
                    />
                </Field>

                <Field label="Razón social" required>
                    <input
                    className={inputClass}
                    value={form.legalName}
                    onChange={(e) => updateForm("legalName", e.target.value)}
                    placeholder="Razón social"
                    />
                </Field>

                {/* Logo */}
                <div className="row-span-3 md:col-start-4 md:row-start-1">
                    <span className={labelClass}>Logo</span>

                    <div className="flex h-[83px] items-center justify-center overflow-hidden rounded-md border border-[#dfe3ec] bg-[#fafaff] p-3">
                    {logoPreview ? (
                        <img
                        src={logoPreview}
                        alt="Logo de empresa"
                        className="max-h-full max-w-full object-contain"
                        />
                    ) : (
                        <Building2 size={35} className="text-[#a2abc0]" />
                    )}
                    </div>

                    <input
                    ref={logoInputRef}
                    type="file"
                    accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                    className="hidden"
                    onChange={(e) =>
                        handleLogoChange(e.target.files?.[0])
                    }
                    />

                    <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="mt-2 flex h-[30px] w-full items-center justify-center gap-1.5 rounded-md border border-[#dfe3ec] text-[10px] font-semibold text-[#34445b] transition hover:bg-[#f3f2ff]"
                    >
                    <Upload size={13} />
                    Cambiar logo
                    </button>

                    <p className="mt-2 text-center text-[10px] text-[#8993a5]">
                    PNG, JPG hasta 2 MB
                    </p>

                    {logoName && (
                    <p className="mt-1 truncate text-center text-[10px] text-[#5946e8]">
                        {logoName}
                    </p>
                    )}

                    {logoError && (
                    <p className="mt-1 text-[10px] text-red-500">
                        {logoError}
                    </p>
                    )}
                </div>

                <Field label="RUC" required>
                    <input
                    className={inputClass}
                    value={form.ruc}
                    maxLength={11}
                    inputMode="numeric"
                    onChange={(e) =>
                        updateForm("ruc", e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="Ingrese RUC de 11 dígitos"
                    />
                </Field>

                <Field label="Sector" required>
                    <SelectField
                    value={form.sector}
                    onChange={(value) => updateForm("sector", value)}
                    options={[
                        "BPO",
                        "Telecomunicaciones",
                        "Recursos humanos",
                        "Servicios",
                        "Tecnología",
                        "Comercio",
                        "Otros",
                    ]}
                    />
                </Field>

                <Field label="Tipo de empresa" required>
                    <SelectField
                    value={form.companyType}
                    onChange={(value) => updateForm("companyType", value)}
                    options={[
                        "Privada",
                        "Pública",
                        "Mixta",
                    ]}
                    />
                </Field>

                {/* Estado */}
                <div className="md:col-span-3 md:row-start-3">
                    <span className={labelClass}>Estado</span>

                    <div className="flex flex-wrap gap-2">
                    {(
                        ["Prospecto", "Activa", "Pausada", "Inactiva"] as const
                    ).map((status) => {
                        const active = form.status === status;

                        const colors = {
                        Prospecto: "bg-[#e8efff] text-[#4771bb]",
                        Activa: "bg-[#ddf7e9] text-[#16834b]",
                        Pausada: "bg-[#fff1d9] text-[#b47a20]",
                        Inactiva: "bg-[#fce7ea] text-[#c04458]",
                        };

                        return (
                        <button
                            type="button"
                            key={status}
                            onClick={() => updateForm("status", status)}
                            className={`flex h-[31px] min-w-[124px] items-center justify-center gap-2 rounded-full border px-3 text-[11px] font-semibold transition ${
                            active
                                ? `${colors[status]} border-transparent`
                                : "border-[#e0e3eb] bg-white text-[#56647a] hover:bg-[#f8f8fc]"
                            }`}
                        >
                            {active ? (
                            <span className="h-[8px] w-[8px] rounded-full bg-current" />
                            ) : (
                            <Circle size={10} strokeWidth={1.5} />
                            )}
                            {status}
                        </button>
                        );
                    })}
                    </div>
                </div>
                </div>
            </section>

            {/* ===============================================
                2. INFORMACIÓN COMERCIAL
            =============================================== */}

            <section
                id="comercial"
                className={`${cardClass} scroll-mt-5`}
            >
                <SectionHeading
                number={2}
                title="Información comercial"
                completed={commercialCompleted}
                />

                <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 max-sm:grid-cols-1">

                <Field label="Representante / contacto" required>
                    <SelectField
                    value={form.representative}
                    onChange={(value) =>
                        updateForm("representative", value)
                    }
                    options={contacts.map((contact) => contact.name)}
                    placeholder="Seleccionar contacto principal"
                    />
                </Field>

                <Field label="Dirección comercial" required>
                    <input
                    className={inputClass}
                    value={form.address}
                    onChange={(e) => updateForm("address", e.target.value)}
                    placeholder="Dirección fiscal o comercial"
                    />
                </Field>

                <Field label="Permanencia" required>
                    <SelectField
                    value={form.permanence}
                    onChange={(value) => updateForm("permanence", value)}
                    options={[
                        "15 días",
                        "30 días",
                        "45 días",
                        "60 días",
                        "90 días",
                    ]}
                    />
                </Field>

                <Field label="Condición de permanencia" required>
                    <SelectField
                    value={form.permanenceCondition}
                    onChange={(value) =>
                        updateForm("permanenceCondition", value)
                    }
                    options={[
                        "Desde 1er día de firma de contrato",
                        "Desde la fecha de ingreso",
                        "Desde el primer día de trabajo",
                    ]}
                    />
                </Field>

                <Field label="Condición de pago" required>
                    <SelectField
                    value={form.paymentCondition}
                    onChange={(value) =>
                        updateForm("paymentCondition", value)
                    }
                    options={[
                        "Pago al contado",
                        "Pago al crédito 15 días",
                        "Pago al crédito 30 días",
                        "Pago al crédito 45 días",
                        "Pago al crédito 60 días",
                    ]}
                    />
                </Field>

                <Field label="Moneda" required>
                    <SelectField
                    value={form.currency}
                    onChange={(value) => updateForm("currency", value)}
                    options={[
                        "Soles (S/)",
                        "Dólares (USD)",
                    ]}
                    />
                </Field>
                </div>
            </section>

            {/* ===============================================
                3. CONTACTOS
            =============================================== */}

            <section id="contactos" className={`${cardClass} scroll-mt-5`}>
                <div className={sectionBarClass}>
                    <div className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-[#5141e5]">
                        <span className="text-[11px] font-bold">3</span>
                    </div>

                    <h2 className="flex-1 font-[var(--font-display)] text-[13px] font-semibold text-[#1c304d]">
                        Contactos
                    </h2>

                    <button type="button" onClick={openNewContact}
                        className="flex h-[34px] items-center gap-1.5 rounded-md bg-[#6045e8] px-3 text-[11px] font-bold text-white transition hover:bg-[#4932cc]"
                    >
                        <Plus size={15} />
                        Agregar contacto
                    </button>
                </div>

                <p className="my-3 text-[12px] text-[#7b8599]">
                Gestiona los contactos de la empresa. Puedes marcar un contacto como principal.
                </p>

                <div className="dashboard-scrollbar overflow-x-auto">
                <table className="w-full min-w-[850px] border-collapse text-left">
                    <thead>
                    <tr className="bg-[#f0effa] text-[11px] font-bold text-[#24334e]">
                        <th className="px-2 py-2">Nombre</th>
                        <th className="px-2 py-2">Cargo</th>
                        <th className="px-2 py-2">Correo</th>
                        <th className="px-2 py-2">Teléfono</th>
                        <th className="px-2 py-2">Principal</th>
                        <th className="px-2 py-2 text-center">Acciones</th>
                    </tr>
                    </thead>

                    <tbody>
                    {contacts.map((contact) => (
                        <tr
                        key={contact.id}
                        className="border-b border-[#e8eaf1] text-[11px] text-[#34445b] last:border-0"
                        >
                        <td className="px-2 py-2.5 font-medium">
                            <span className="flex items-center gap-2">
                            <UserRound size={14} />
                            {contact.name}
                            </span>
                        </td>

                        <td className="px-2 py-2.5">{contact.role || "—"}</td>

                        <td className="px-2 py-2.5">{contact.email}</td>

                        <td className="px-2 py-2.5">{contact.phone || "—"}</td>

                        <td className="px-2 py-2.5">
                            <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                                contact.primary
                                ? "bg-[#ddf7e9] text-[#16834b]"
                                : "bg-[#eef0f5] text-[#768195]"
                            }`}
                            >
                            {contact.primary ? "● Principal" : "● No"}
                            </span>
                        </td>

                        <td className="px-2 py-2.5">
                            <div className="flex items-center justify-center gap-1">

                                {/* Editar contacto */}
                                <button
                                type="button"
                                onClick={() => openEditContact(contact)}
                                title="Editar contacto"
                                aria-label="Editar contacto"
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6045e8] transition hover:bg-[#f0efff]"
                                >
                                <Pencil size={17} strokeWidth={1.8} />
                                </button>

                                {/* Opciones */}
                                <ContactActionsMenu
                                    contact={contact}
                                    canChangePrimary={!contact.primary || contacts.length > 1}
                                    onTogglePrimary={() => toggleContactPrimary(contact.id)}
                                    onDelete={() => deleteContact(contact.id)}
                                />

                            </div>
                        </td>
                        </tr>
                    ))}

                    {contacts.length === 0 && (
                        <tr>
                        <td
                            colSpan={6}
                            className="h-[65px] text-center text-[11px] font-medium text-[#9099aa]"
                        >
                            Todavía no se han agregado contactos.
                        </td>
                        </tr>
                    )}
                    </tbody>
                </table>
                </div>
            </section>

            {/* ===============================================
                4. DOCUMENTOS
                =============================================== */}

            <section id="documentos" className={`${cardClass} scroll-mt-5`}>
            <div className={sectionBarClass}>
                <div className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-[#5141e5]">
                <span className="text-[11px] font-bold">4</span>
                </div>

                <h2 className="flex-1 font-[var(--font-display)] text-[13px] font-semibold text-[#1c304d]">
                Documentos
                </h2>

                <button
                type="button"
                onClick={() => setDocumentModalOpen(true)}
                className="flex h-[34px] items-center gap-1.5 rounded-md bg-[#6045e8] px-3 text-[11px] font-bold text-white transition hover:bg-[#4932cc]"
                >
                <Plus size={15} />
                Subir documento
                </button>
            </div>

            <p className="my-3 text-[12px] text-[#7b8599]">
                Adjunta documentos relacionados con la empresa (contratos,
                fichas comerciales, órdenes de compra, etc.).
            </p>

            <div className="dashboard-scrollbar overflow-x-auto">
                <table className="w-full min-w-[650px] border-collapse text-left">
                <thead>
                    <tr className="bg-[#f0effa] text-[11px] font-bold text-[#24334e]">
                    <th className="px-3 py-2">Nombre del documento</th>
                    <th className="px-3 py-2">Tipo</th>
                    <th className="px-3 py-2">Fecha de carga</th>
                    <th className="px-3 py-2">Tamaño</th>
                    <th className="px-3 py-2 text-center">Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {documents.map((document) => (
                    <tr
                        key={document.id}
                        className="border-b border-[#e8eaf1] bg-[#fafaff] text-[11px] text-[#34445b] last:border-0"
                    >
                        <td className="max-w-[260px] px-3 py-2.5">
                        <span className="flex items-center gap-2 truncate font-medium text-[#6045e8]">
                            <FileText size={15} className="shrink-0" />
                            <span className="truncate">{document.name}</span>
                        </span>
                        </td>

                        <td className="px-3 py-2.5">{document.type}</td>
                        <td className="px-3 py-2.5">{document.date}</td>
                        <td className="px-3 py-2.5">{document.size}</td>

                        <td className="px-3 py-2.5">
                        <div className="flex justify-center gap-2">
                            <a
                            href={document.url}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-md p-1 text-[#6045e8] hover:bg-[#f0efff]"
                            title="Visualizar"
                            >
                            <Eye size={15} />
                            </a>

                            <a
                            href={document.url}
                            download={document.name}
                            className="rounded-md p-1 text-[#6045e8] hover:bg-[#f0efff]"
                            title="Descargar"
                            >
                            <Download size={15} />
                            </a>

                            <button
                            type="button"
                            onClick={() => removeDocument(document.id)}
                            className="rounded-md p-1 text-[#dc5262] hover:bg-red-50"
                            title="Eliminar documento"
                            >
                            <Trash2 size={15} />
                            </button>
                        </div>
                        </td>
                    </tr>
                    ))}

                    {documents.length === 0 && (
                    <tr>
                        <td
                        colSpan={5}
                        className="h-[65px] text-center text-[11px] font-medium text-[#9099aa]"
                        >
                        Todavía no se han adjuntado documentos.
                        </td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>
            </section>

          {/* ===============================================
              5. OBSERVACIONES
          =============================================== */}

          <section
            id="observaciones"
            className={`${cardClass} scroll-mt-5`}
          >
            <SectionHeading
              number={5}
              title="Observaciones"
              completed={Boolean(form.observations.trim())}
            />

            <textarea
              value={form.observations}
              onChange={(e) => updateForm("observations", e.target.value)}
              rows={4}
              placeholder="Escribe observaciones adicionales sobre la empresa..."
              className="mt-3 w-full resize-y rounded-md border border-[#dfe3ec] bg-white p-3 text-[12px] font-medium text-[#34445b] outline-none transition placeholder:text-[#9aa3b1] focus:border-[#5141e5] focus:ring-2 focus:ring-[#5141e5]/10"
            />
          </section>

          {/* ===============================================
              NOTIFICACIÓN
          =============================================== */}

          {notification && (
            <div
              className={`flex items-start gap-2 rounded-lg border p-3 text-[11px] font-medium ${
                notificationError
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-blue-200 bg-blue-50 text-blue-700"
              }`}
            >
              {notificationError ? (
                <AlertCircle size={16} className="shrink-0" />
              ) : (
                <CheckCircle2 size={16} className="shrink-0" />
              )}

              {notification}
            </div>
          )}

          {/* ===============================================
              BOTONES INFERIORES
          =============================================== */}

          <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-end gap-3 border-t border-[#e4e7ef] bg-[#f0f2ff]/95 py-4 backdrop-blur-md">
            <button
              type="button"
              onClick={() => router.push("/empresas")}
              className="h-[42px] rounded-md border border-[#dfe3ec] bg-white px-5 text-[12px] font-bold text-[#283750] transition hover:bg-[#f6f7fb]"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="flex h-[42px] items-center gap-2 rounded-md bg-[#6045e8] px-5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#4932cc]"
            >
              <Check size={16} strokeWidth={2.5} />
              Guardar empresa
            </button>
          </div>
        </main>
      </div>

      {/* =====================================================
          MODAL CONTACTO
      ===================================================== */}

      {contactModal && (
        <ContactModal
          initialData={
            currentContact
              ? {
                  name: currentContact.name,
                  role: currentContact.role,
                  email: currentContact.email,
                  phone: currentContact.phone,
                  primary: currentContact.primary,
                }
              : {
                  name: "",
                  role: "",
                  email: "",
                  phone: "",
                  primary: contacts.length === 0,
                }
          }
          onClose={() => {
            setContactModal(false);
            setEditingContact(null);
          }}
          onSave={saveContact}
        />
      )}

        {documentModalOpen && (
            <DocumentModal
                onClose={() => setDocumentModalOpen(false)}
                onUpload={addDocuments}
            />
        )}
    </div>
  );
}