"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ContactModal, DocumentModal, type ContactDraft, } from "@/components/empresas/empresa-modals";
import { useToast } from "@/components/providers/toast-provider";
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

type CompanyStatus = "Prospecto" | "Activa";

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

/* =========================================================
   ESTILOS
========================================================= */

const inputClass = "h-[38px] w-full min-w-0 rounded-md border border-[#dfe3ec] bg-white px-3 text-[12px] font-medium text-[#283750] outline-none transition placeholder:text-[#a0a9b7] focus:border-[#5141e5] focus:ring-2 focus:ring-[#5141e5]/10";
const labelClass = "mb-1.5 block text-[12px] font-semibold tracking-[-0.015em] text-[#24334e]";
const cardClass = "rounded-xl border border-[#e5e8f0] bg-white p-3 shadow-sm sm:p-4";
const sectionBarClass = "flex min-h-[36px] items-center gap-2 rounded-md bg-[#eeedff] px-3 py-1.5";

/* =========================================================
   COMPONENTES AUXILIARES
========================================================= */

function Field({
  id,
  label,
  required = false,
  error,
  children,
}: {
  id?: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-[#dc5262]">*</span>}
      </label>

      {children}

      {error && (
        <p
          role="alert"
          className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#dc3545]"
        >
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  value,
  onChange,
  options,
  placeholder = "Seleccionar",
  invalid = false,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  invalid?: boolean;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={invalid}
        className={`h-[38px] w-full min-w-0 appearance-none rounded-md border bg-white px-3 pr-9 text-[12px] font-medium text-[#283750] outline-none transition ${
          invalid
            ? "border-[#dc3545] bg-[#fffafa] focus:border-[#dc3545] focus:ring-2 focus:ring-[#dc3545]/10"
            : "border-[#dfe3ec] focus:border-[#5141e5] focus:ring-2 focus:ring-[#5141e5]/10"
        }`}
      >
        <option value="">{placeholder}</option>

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

  const [isEditing, setIsEditing] = useState(false);
  const [editingCompanyId, setEditingCompanyId] = useState<string | null>(
    null,
  );

  const editQueryRef = useRef("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("mode") !== "edit") return;

    const companyId = params.get("id");

    if (!companyId) return;

    setIsEditing(true);
    setEditingCompanyId(companyId);
    editQueryRef.current = params.toString();

    setForm((previous) => ({
      ...previous,

      code: `EMP-${companyId.padStart(4, "0")}`,

      commercialName:
        params.get("commercialName") ??
        previous.commercialName,

      legalName:
        params.get("legalName") ??
        previous.legalName,

      ruc:
        params.get("ruc") ??
        previous.ruc,

      sector:
        params.get("sector") ??
        previous.sector,

      status:
        params.get("status") === "Activa"
          ? "Activa"
          : "Prospecto",

      representative:
        params.get("representative") ??
        previous.representative,

      companyType:
        params.get("companyType") ??
        previous.companyType,

      address:
        params.get("address") ??
        previous.address,

      permanence:
        params.get("permanence") ??
        previous.permanence,

      permanenceCondition:
        params.get("permanenceCondition") ??
        previous.permanenceCondition,

      paymentCondition:
        params.get("paymentCondition") ??
        previous.paymentCondition,

      currency:
        params.get("currency") ??
        previous.currency,

      observations:
        params.get("observations") ??
        previous.observations,
    }));
  }, []);

  const [logoPreview, setLogoPreview] = useState("");
  const [logoName, setLogoName] = useState("");
  const [logoError, setLogoError] = useState("");

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactModal, setContactModal] = useState(false);
  const [editingContact, setEditingContact] = useState<number | null>(null);

  const [documents, setDocuments] = useState<CompanyDocument[]>([]);
  const [documentModalOpen, setDocumentModalOpen] = useState(false);
  const documentUrlsRef = useRef<string[]>([]);

  const { showToast } = useToast();
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const updateForm = (key: keyof typeof form, value: string) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setFormErrors((previous) => {
      const updated = { ...previous };
      delete updated[key];
      return updated;
    });
  };

  const getFormInputClass = (field: string) => `${inputClass} ${
    formErrors[field]
      ? "border-[#dc3545] bg-[#fffafa] focus:border-[#dc3545] focus:ring-2 focus:ring-[#dc3545]/10"
      : ""
  }`;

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

  /* =========================================================
    SECCIONES DINÁMICAS
  ========================================================= */

  const hasDocuments = form.status === "Activa";

  const navigationSections = [
    {
      id: "general",
      title: "Información general",
      completed: generalCompleted,
    },
    {
      id: "comercial",
      title: "Información comercial",
      completed: commercialCompleted,
    },
    {
      id: "contactos",
      title: "Contactos",
      completed: contacts.length > 0,
    },
    ...(hasDocuments
      ? [
          {
            id: "documentos",
            title: "Documentos",
            completed: documents.length > 0,
          },
        ]
      : []),
    {
      id: "observaciones",
      title: "Observaciones",
      completed: Boolean(form.observations.trim()),
    },
  ].map((section, index) => ({
    ...section,
    number: index + 1,
  }));

  useEffect(() => {
    const sectionIds = hasDocuments
      ? [
          "general",
          "comercial",
          "contactos",
          "documentos",
          "observaciones",
        ]
      : [
          "general",
          "comercial",
          "contactos",
          "observaciones",
        ];

    function updateActiveSection() {
      let currentSection = sectionIds[0];

      const activationLine = 180;

      for (const id of sectionIds) {
        const element = document.getElementById(id);

        if (
          element &&
          element.getBoundingClientRect().top <= activationLine
        ) {
          currentSection = id;
        }
      }

      setActiveSection(currentSection);
    }

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [hasDocuments]);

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
      const isEditing = editingContact !== null;
      const existingContact = contacts.find(
        (contact) => contact.id === editingContact,
      );

      const targetId = isEditing
        ? editingContact!
        : Date.now() + Math.random();

      const currentPrimary = contacts.find(
        (contact) => contact.primary,
      );

      let nextPrimaryId = currentPrimary?.id ?? targetId;

      if (draft.primary || (!isEditing && !currentPrimary)) {
        nextPrimaryId = targetId;
      } else if (isEditing && existingContact?.primary) {
        const replacement = contacts.find(
          (contact) => contact.id !== editingContact,
        );

        nextPrimaryId = replacement?.id ?? targetId;
      }

      setContacts((previous) => {
        const updated = isEditing
          ? previous.map((contact) =>
              contact.id === targetId
                ? { ...contact, ...draft }
                : contact,
            )
          : [
              ...previous,
              {
                ...draft,
                id: targetId,
              },
            ];

        return updated.map((contact) => ({
          ...contact,
          primary: contact.id === nextPrimaryId,
        }));
      });

      const nextPrimaryName =
        nextPrimaryId === targetId
          ? draft.name
          : contacts.find((contact) => contact.id === nextPrimaryId)?.name ?? "";

      setForm((previous) => ({
        ...previous,
        representative: nextPrimaryName,
      }));

      setContactModal(false);
      setEditingContact(null);

      showToast({
        type: "success",
        title: isEditing ? "Contacto actualizado" : "Contacto agregado",
        description: isEditing
          ? "Los datos del contacto se actualizaron correctamente."
          : "El contacto se agregó correctamente a la empresa.",
      });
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
      const removed = contacts.find((contact) => contact.id === id, );
      const remaining = contacts.filter((contact) => contact.id !== id, );
      // Mantener un único contacto principal cuando quede alguno.
      const replacement = (removed?.primary ? remaining[0] : undefined) ?? remaining.find((contact) => contact.primary) ?? remaining[0];

      setContacts(remaining.map((contact) => ({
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

      if (removed) {
        showToast({
          type: "success",
          title: "Contacto eliminado",
          description: "El contacto se eliminó correctamente.",
        });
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
      showToast({
        type: "success",
        title: "Documentos agregados",
        description:
          files.length === 1
            ? "El documento se agregó correctamente."
            : `Se agregaron ${files.length} documentos correctamente.`,
      });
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

      showToast({
        type: "success",
        title: "Documento eliminado",
        description: "El documento se quitó de la lista.",
      });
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
    const errors: Record<string, string> = {};

    /* Información general */

    if (!form.commercialName.trim()) {
      errors.commercialName = "Falta ingresar el nombre comercial.";
    }

    if (!form.legalName.trim()) {
      errors.legalName = "Falta ingresar la razón social.";
    }

    if (!form.ruc.trim()) {
      errors.ruc = "Falta ingresar el RUC.";
    } else if (!/^\d+$/.test(form.ruc)) {
      errors.ruc = "El RUC solo debe contener números.";
    } else if (form.ruc.length !== 11) {
      errors.ruc = "El RUC debe contener exactamente 11 dígitos.";
    }

    if (!form.sector) {
      errors.sector = "Selecciona el sector de la empresa.";
    }

    if (!form.companyType) {
      errors.companyType = "Selecciona el tipo de empresa.";
    }

    /* Información comercial */

    if (!form.representative.trim()) {
      errors.representative = "Falta ingresar el representante o contacto.";
    }

    if (!form.address.trim()) {
      errors.address = "Falta ingresar la dirección comercial.";
    }

    if (!form.permanence) {
      errors.permanence = "Selecciona la permanencia.";
    }

    if (!form.permanenceCondition) {
      errors.permanenceCondition = "Selecciona la condición de permanencia.";
    }

    if (!form.paymentCondition) {
      errors.paymentCondition = "Selecciona la condición de pago.";
    }

    if (!form.currency) {
      errors.currency = "Selecciona la moneda.";
    }

    setFormErrors(errors);

    const errorFields = Object.keys(errors);

    if (errorFields.length > 0) {
      showToast({
        type: "error",
        title: "No se pudo guardar la empresa",
        description:
          "Revisa los campos obligatorios marcados en rojo. Hay información pendiente en el formulario.",
        duration: 5500,
      });

      // Desplazarse al primer campo incorrecto.
      const firstError = errorFields[0];

      const firstElement = document.getElementById(firstError);

      if (firstElement) {
        firstElement.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        setTimeout(() => {
          const input = firstElement.querySelector<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
          >("input, select, textarea");

          input?.focus({ preventScroll: true });
        }, 450);
      }

      return;
    }

    // En esta etapa todavía no se persiste en el backend.
    showToast({
      type: "info",
      title: isEditing
        ? "Validación de cambios completada"
        : "Validación completada",
      description: isEditing
        ? "Los datos de la empresa están completos. El guardado definitivo se habilitará al conectar el backend."
        : "La información está completa. El registro definitivo se habilitará al conectar el backend.",
    });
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
            {navigationSections.map((step) => (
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

                <Field id="commercialName" label="Nombre comercial" required error={formErrors.commercialName}>
                  <input
                    className={getFormInputClass("commercialName")}
                    value={form.commercialName}
                    onChange={(e) => updateForm("commercialName", e.target.value)}
                    placeholder="Nombre comercial"
                    aria-invalid={Boolean(formErrors.commercialName)}
                  />
                </Field>

                <Field id="legalName" label="Razón social" required error={formErrors.legalName}>
                  <input
                    className={getFormInputClass("legalName")}
                    value={form.legalName}
                    onChange={(e) => updateForm("legalName", e.target.value)}
                    placeholder="Razón social"
                    aria-invalid={Boolean(formErrors.legalName)}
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

                <Field id="ruc" label="RUC" required error={formErrors.ruc}>
                  <input
                    className={getFormInputClass("ruc")}
                    value={form.ruc}
                    maxLength={11}
                    inputMode="numeric"
                    onChange={(e) => updateForm("ruc", e.target.value)}
                    placeholder="Ingrese RUC de 11 dígitos"
                    aria-invalid={Boolean(formErrors.ruc)}
                  />
                </Field>

                <Field id="sector" label="Sector" required error={formErrors.sector}>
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
                    invalid={Boolean(formErrors.sector)}
                  />
                </Field>

                <Field id="companyType" label="Tipo de empresa" required error={formErrors.companyType}>
                  <SelectField
                    value={form.companyType}
                    onChange={(value) => updateForm("companyType", value)}
                    options={["Privada", "Pública", "Mixta"]}
                    invalid={Boolean(formErrors.companyType)}
                  />
                </Field>

                {/* Estado */}
                <div className="md:col-span-3 md:row-start-3">
                  <span className={labelClass}>Estado</span>

                  <div className="flex flex-wrap gap-2">
                    {(["Prospecto", "Activa"] as const).map((status) => {
                      const active = form.status === status;

                      return (
                        <button
                          type="button"
                          key={status}
                          onClick={() => updateForm("status", status)}
                          className={`flex h-[32px] min-w-[135px] items-center justify-center gap-2 rounded-full border px-4 text-[11px] font-semibold transition ${
                            active
                              ? status === "Activa"
                                ? "border-transparent bg-[#ddf7e9] text-[#16834b]"
                                : "border-transparent bg-[#e8efff] text-[#4771bb]"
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

            <section id="comercial" className={`${cardClass} scroll-mt-5`}>
              <SectionHeading number={2} title="Información comercial" completed={commercialCompleted}/>
              <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 max-sm:grid-cols-1">
                <Field id="representative" label="Representante / contacto" required error={formErrors.representative}>
                  <input
                    type="text"
                    className={getFormInputClass("representative")}
                    value={form.representative}
                    onChange={(e) => updateForm("representative", e.target.value)}
                    placeholder="Nombre del representante o contacto"
                    aria-invalid={Boolean(formErrors.representative)}
                  />
                </Field>

                <Field id="address" label="Dirección comercial" required error={formErrors.address}>
                  <input
                    className={getFormInputClass("address")}
                    value={form.address}
                    onChange={(e) => updateForm("address", e.target.value)}
                    placeholder="Dirección fiscal o comercial"
                    aria-invalid={Boolean(formErrors.address)}
                  />
                </Field>

                <Field id="permanence" label="Permanencia" required error={formErrors.permanence}>
                  <SelectField
                    value={form.permanence}
                    onChange={(value) => updateForm("permanence", value)}
                    options={["15 días", "30 días", "45 días", "60 días", "90 días"]}
                    invalid={Boolean(formErrors.permanence)}
                  />
                </Field>

                <Field id="permanenceCondition" label="Condición de permanencia" required error={formErrors.permanenceCondition}>
                  <SelectField
                    value={form.permanenceCondition}
                    onChange={(value) => updateForm("permanenceCondition", value)}
                    options={[
                      "Desde 1er día de firma de contrato",
                      "Desde la fecha de ingreso",
                      "Desde el primer día de trabajo",
                    ]}
                    invalid={Boolean(formErrors.permanenceCondition)}
                  />
                </Field>

                <Field id="paymentCondition" label="Condición de pago" required error={formErrors.paymentCondition}>
                  <SelectField
                    value={form.paymentCondition}
                    onChange={(value) => updateForm("paymentCondition", value)}
                    options={[
                      "Pago al contado",
                      "Pago al crédito 15 días",
                      "Pago al crédito 30 días",
                      "Pago al crédito 45 días",
                      "Pago al crédito 60 días",
                    ]}
                    invalid={Boolean(formErrors.paymentCondition)}
                  />
                </Field>

                <Field id="currency" label="Moneda" required error={formErrors.currency}>
                  <SelectField
                    value={form.currency}
                    onChange={(value) => updateForm("currency", value)}
                    options={["Soles (S/)", "Dólares (USD)"]}
                    invalid={Boolean(formErrors.currency)}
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

            {hasDocuments && (
              <section
                id="documentos"
                className={`${cardClass} scroll-mt-5`}
              >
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
            )}

          {/* ===============================================
              5. OBSERVACIONES
          =============================================== */}

          <section
            id="observaciones"
            className={`${cardClass} scroll-mt-5`}
          >
            <SectionHeading
              number={hasDocuments ? 5 : 4}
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
              BOTONES INFERIORES
          =============================================== */}

          <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-end gap-3 bg-[#f0f2ff] py-4">
            <button
              type="button"
              onClick={() => {
                if (isEditing && editingCompanyId) {
                  const editParams = new URLSearchParams(editQueryRef.current);

                  const detailParams = new URLSearchParams({
                    name: editParams.get("commercialName") ?? "",
                    legalName: editParams.get("legalName") ?? "",
                    ruc: editParams.get("ruc") ?? "",
                    sector: editParams.get("sector") ?? "",
                    status: editParams.get("status") ?? "Activa",
                  });

                  router.push(
                    `/empresas/${editingCompanyId}?${detailParams.toString()}`,
                  );
                } else {
                  router.push("/empresas");
                }
              }}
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
              {isEditing ? "Guardar cambios" : "Guardar empresa"}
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