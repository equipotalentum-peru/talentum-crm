"use client";

import { Suspense, useEffect, useMemo, useRef, useState, } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ContactModal, DocumentModal, type ContactDraft, } from "@/components/empresas/empresa-modals";
import { Migas } from "@/components/campanas/ui";
import { createPortal } from "react-dom";
import {
  Building2,
  FileText,
  Layers3,
  BriefcaseBusiness,
  UsersRound,
  Plus,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  MoreVertical,
  Upload,
  X,
  Trash2,
  Pencil,
  Check,
  UserRound,
  CalendarDays,
} from "lucide-react";

/* =========================================================
   TIPOS
========================================================= */

type CompanyStatus = "Activa" | "Inactiva";

type Company = {
  id: string;
  commercialName: string;
  legalName: string;
  ruc: string;
  sector: string;
  status: CompanyStatus;
};

type CompanyDocument = {
  id: number;
  name: string;
  type: string;
  date: string;
  size: string;
  status: "Vigente" | "Vencido" | "Pendiente";
  registeredBy: string;
  url: string;
};

type CompanyContact = ContactDraft & {
  id: number;
};

/* =========================================================
   DATOS DE DEMOSTRACIÓN
========================================================= */

const companyCatalog: Company[] = [
  {
    id: "1",
    commercialName: "Konecta",
    legalName: "Konecta Perú S.A.",
    ruc: "20123456789",
    sector: "BPO",
    status: "Activa",
  },
  {
    id: "2",
    commercialName: "Claro",
    legalName: "América Móvil Perú S.A.C.",
    ruc: "20100036718",
    sector: "Telecomunicaciones",
    status: "Activa",
  },
  {
    id: "3",
    commercialName: "Covisian",
    legalName: "Covisian Perú S.A.C.",
    ruc: "20567891234",
    sector: "BPO",
    status: "Activa",
  },
  {
    id: "4",
    commercialName: "Pentafon",
    legalName: "Pentafon Perú S.A.C.",
    ruc: "20199887766",
    sector: "BPO",
    status: "Activa",
  },
  {
    id: "5",
    commercialName: "Atento",
    legalName: "Atento Perú S.A.C.",
    ruc: "20543210987",
    sector: "BPO",
    status: "Activa",
  },
];

const initialDocuments: CompanyDocument[] = [
  {
    id: 1,
    name: "Contrato_Konecta.pdf",
    type: "Contrato",
    date: "01/01/2026",
    size: "2.4 MB",
    status: "Vigente",
    registeredBy: "Gloria Martínez",
    url: "",
  },
  {
    id: 2,
    name: "OS_Konecta.pdf",
    type: "Orden de servicio",
    date: "01/01/2026",
    size: "1.2 MB",
    status: "Vigente",
    registeredBy: "Gloria Martínez",
    url: "",
  },
  {
    id: 3,
    name: "OC_Konecta.pdf",
    type: "Orden de compra",
    date: "01/01/2026",
    size: "980 KB",
    status: "Vigente",
    registeredBy: "Gloria Martínez",
    url: "",
  },
  {
    id: 4,
    name: "Acuerdo_Comercial.docx",
    type: "Acuerdo",
    date: "02/01/2026",
    size: "640 KB",
    status: "Vigente",
    registeredBy: "Gloria Martínez",
    url: "",
  },
];

const initialContacts: CompanyContact[] = [
  {
    id: 1,
    name: "María Torres",
    role: "Gerente de Operaciones",
    email: "maria.torres@konecta.com",
    phone: "987 654 321",
    primary: true,
  },
  {
    id: 2,
    name: "Juan Pérez",
    role: "Jefe de Atracción de Talento",
    email: "juan.perez@konecta.com",
    phone: "955 444 222",
    primary: false,
  },
];

/* =========================================================
   COMPONENTES AUXILIARES
========================================================= */

function CompanyLogo({ name }: { name: string }) {
  const logoStyles: Record<string, string> = {
    Konecta: "text-[#2797c6] font-extrabold text-[29px]",
    Claro: "text-white text-[11px] font-bold",
    Covisian: "text-[#81394d] font-extrabold text-[25px]",
    Pentafon: "bg-[#f5f2f2] text-[#d74353] text-[27px] font-bold",
    Atento: "text-[#36a9c6] text-[35px] font-bold",
  };

  return (
    <div className="flex h-[72px] w-full items-center justify-center">
      <div
        className={`flex items-center justify-center ${
          logoStyles[name] ??
          "text-[#2797c6] font-bold text-[25px]"
        }`}
      >
        {name === "Claro" ? (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e63236] text-white">
            claro
          </span>
        ) : name === "Atento" ? (
          "∞"
        ) : name === "Pentafon" ? (
          <span className="flex h-10 w-10 items-center justify-center bg-[#f5f2f2]">
            P
          </span>
        ) : (
          name
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: CompanyStatus }) {
  const active = status === "Activa";

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
        active
          ? "bg-[#d9f5e1] text-[#0f7a35]"
          : "bg-[#dfe4f5] text-[#34456f]"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          active ? "bg-[#12a046]" : "bg-[#5f75b5]"
        }`}
      />
      {status}
    </span>
  );
}

function DocumentStatus({ status }: { status: CompanyDocument["status"] }) {
  const styles = {
    Vigente: "bg-[#e0f6eb] text-[#19834c]",
    Vencido: "bg-[#fce8eb] text-[#c34455]",
    Pendiente: "bg-[#fff3df] text-[#ad741b]",
  };

  return (
    <span
      className={`inline-flex rounded-md px-3 py-1.5 text-[12px] font-bold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

/* =========================================================
   MENÚ DE ACCIONES DE DOCUMENTOS
========================================================= */

function DocumentActionsMenu({
  documentItem,
  onDelete,
}: {
  documentItem: CompanyDocument;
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

    const menuWidth = 205;
    const menuHeight = 50;

    let top = rect.bottom + 6;

    if (top + menuHeight > window.innerHeight - 8) {
      top = Math.max(8, rect.top - menuHeight - 6);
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

    function handleViewportChange() {
      setIsOpen(false);
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    window.addEventListener("scroll", handleViewportChange, true);
    window.addEventListener("resize", handleViewportChange);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);

      window.removeEventListener("scroll", handleViewportChange, true);
      window.removeEventListener("resize", handleViewportChange);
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
        aria-label={`Más opciones de ${documentItem.name}`}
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
        <MoreVertical size={22} />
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
            className="z-[99999] w-[205px] overflow-hidden rounded-xl border border-[#e5e8f0] bg-white p-1.5 shadow-[0_12px_35px_rgba(23,39,69,0.18)]"
          >
            <button
              type="button"
              onClick={() => {
                onDelete();
                setIsOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-medium text-[#d33b4b] transition-colors hover:bg-[#fff0f1]"
            >
              <Trash2 size={16} strokeWidth={1.8} />
              Eliminar documento
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0">
      <p className="text-[13px] font-bold text-[#7b8799]">{label}</p>
      <p className="mt-1 text-[13px] font-bold leading-relaxed text-[#1c304d]">
        {value || "—"}
      </p>
    </div>
  );
}

function DetailCard({
  title,
  icon,
  action,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#e5e8f0] bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#e8eaf0] pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f0efff] text-[#5945e8]">
            {icon}
          </div>

          <h2 className="font-[var(--font-display)] text-[14px] font-bold tracking-[-0.025em] text-[#1b304f]">
            {title}
          </h2>
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

/* =========================================================
   PÁGINA DE DETALLES
========================================================= */

function EmpresaDetalleContent() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();

  const id = params.id;

  const queryCompany = useMemo<Company>(() => {
    const catalogCompany = companyCatalog.find(
      (company) => company.id === id,
    );

    return {
      id,
      commercialName:
        searchParams.get("name") ??
        catalogCompany?.commercialName ??
        "Empresa",
      legalName:
        searchParams.get("legalName") ??
        catalogCompany?.legalName ??
        "Razón social no registrada",
      ruc: searchParams.get("ruc") ?? catalogCompany?.ruc ?? "",
      sector: searchParams.get("sector") ?? catalogCompany?.sector ?? "",
      status:
        (searchParams.get("status") as CompanyStatus) ??
        catalogCompany?.status ??
        "Activa",
    };
  }, [id, searchParams]);

  const [company, setCompany] = useState(queryCompany);

  const [activeTab, setActiveTab] = useState<
    "documents" | "details"
  >("documents");

  const [documents, setDocuments] = useState(initialDocuments);
  const [contacts, setContacts] = useState(initialContacts);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("Todos");
  const [statusFilter, setStatusFilter] = useState("Todos");

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [previewDocument, setPreviewDocument] =
    useState<CompanyDocument | null>(null);

  const [openContactMenu, setOpenContactMenu] = useState<number | null>(null);

  const fileUrlsRef = useRef<string[]>([]);

  const [contactModal, setContactModal] = useState(false);

  const [contactDraft, setContactDraft] = useState<ContactDraft>({
    name: "",
    role: "",
    email: "",
    phone: "",
    primary: false,
  });

  const [editingContactId, setEditingContactId] = useState<number | null>(
    null,
  );

  /* Buscar y filtrar documentos */

  const filteredDocuments = useMemo(() => {
    const normalized = search.toLowerCase().trim();

    return documents.filter((document) => {
      const matchesSearch = document.name
        .toLowerCase()
        .includes(normalized);

      const matchesType =
        typeFilter === "Todos" || document.type === typeFilter;

      const matchesStatus =
        statusFilter === "Todos" || document.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [documents, search, typeFilter, statusFilter]);

    /* Subir documentos */

    function formatDocumentSize(size: number) {
        return size >= 1024 * 1024
            ? `${(size / (1024 * 1024)).toFixed(1)} MB`
            : `${(size / 1024).toFixed(0)} KB`;
    }

    function uploadDocuments(files: File[], type: string) {
        const addedDocuments: CompanyDocument[] = files.map((file) => {
            const url = URL.createObjectURL(file);

            fileUrlsRef.current.push(url);

            return {
            id: Date.now() + Math.random(),
            name: file.name,
            type,
            date: new Date().toLocaleDateString("es-PE"),
            size: formatDocumentSize(file.size),
            status: "Vigente",
            registeredBy: "Administrador",
            url,
            };
        });

        setDocuments((previous) => [
            ...previous,
            ...addedDocuments,
        ]);
    }

  function deleteDocument(documentId: number) {
    const selected = documents.find(
      (document) => document.id === documentId,
    );

    if (selected?.url) {
      URL.revokeObjectURL(selected.url);
      fileUrlsRef.current = fileUrlsRef.current.filter(
        (url) => url !== selected.url,
      );
    }

    setDocuments((previous) =>
      previous.filter((document) => document.id !== documentId),
    );
  }

    /* =========================================================
        CONTACTOS DE LA EMPRESA
    ========================================================= */

    function openAddContact() {
        setEditingContactId(null);

        setContactDraft({
            name: "",
            role: "",
            email: "",
            phone: "",
            primary: contacts.length === 0,
        });

        setContactModal(true);
    }

    function openEditContact(contact: CompanyContact) {
        setEditingContactId(contact.id);

        setContactDraft({
            name: contact.name,
            role: contact.role,
            email: contact.email,
            phone: contact.phone,
            primary: contact.primary,
        });

        setContactModal(true);
    }

    function saveContact(draft: ContactDraft) {
        const targetId = editingContactId ?? Date.now();

        setContacts((previous) => {
            const existing = previous.find((contact) => contact.id === targetId, );

            let updated: CompanyContact[];

            if (editingContactId !== null) {
                updated = previous.map((contact) =>
                    contact.id === targetId
                    ? { ...contact, ...draft }
                    : { ...contact },
                );
            } else {
                updated = [
                    ...previous,
                    {
                    ...draft,
                    id: targetId,
                    },
                ];
            }

            const currentPrimary = previous.find((contact) => contact.primary, );
            let nextPrimaryId = currentPrimary?.id ?? targetId;

            if (draft.primary || !currentPrimary) {
                nextPrimaryId = targetId;
            } else if (existing?.primary) {
                const replacement = updated.find(
                    (contact) => contact.id !== targetId,
                );

                nextPrimaryId = replacement?.id ?? targetId;
            }

            return updated.map((contact) => ({
                ...contact,
                primary: contact.id === nextPrimaryId,
            }));
        });

        setContactModal(false);
        setEditingContactId(null);
    }

  function setPrimaryContact(contactId: number) {
    setContacts((previous) =>
      previous.map((contact) => ({
        ...contact,
        primary: contact.id === contactId,
      })),
    );

    setOpenContactMenu(null);
  }

    function deleteContact(contactId: number) {
        setContacts((previous) => {
            const removed = previous.find(
            (contact) => contact.id === contactId,
            );

            const remaining = previous.filter(
            (contact) => contact.id !== contactId,
            );

            const currentPrimary = remaining.find(
            (contact) => contact.primary,
            );

            const replacement =
            currentPrimary ??
            (removed?.primary ? remaining[0] : undefined) ??
            remaining[0];

            return remaining.map((contact) => ({
            ...contact,
            primary: contact.id === replacement?.id,
            }));
        });

        setOpenContactMenu(null);
    }

    function goToEditCompany() {
        const primaryContact = contacts.find(
            (contact) => contact.primary,
        );

        const params = new URLSearchParams({
            mode: "edit",
            id: company.id,
            commercialName: company.commercialName,
            legalName: company.legalName,
            ruc: company.ruc,
            sector: company.sector,
            status: company.status === "Activa" ? "Activa" : "Prospecto",
            representative: primaryContact?.name ?? "",
            companyType: "Privada",
            permanence: "30 días",
            permanenceCondition: "Desde 1er día de firma de contrato",
            paymentCondition: "Pago al crédito 30 días",
            currency: "Soles (S/)",
        });

        router.push(`/empresas/nueva?${params.toString()}`);
    }

    /* Liberar archivos temporales */

    useEffect(() => {
        return () => {
            fileUrlsRef.current.forEach((url) => {
            URL.revokeObjectURL(url);
            });
        };
    }, []);

  /* =====================================================
     INTERFAZ
  ===================================================== */

  return (
    <div className="min-h-screen bg-[#f0f2ff] px-5 py-6 lg:px-7">

        {/* Encabezado del módulo */}
        <header className="mb-4 flex flex-wrap items-center gap-4 rounded-xl bg-[#ebeaff] px-4 py-3">
            <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6548ed] to-[#4030d0] text-white">
                <Building2 size={24} />
            </div>

            <h1 className="font-[var(--font-display)] text-[25px] font-bold tracking-[-0.04em] text-[#172b4c]">
                Empresas (Clientes)
            </h1>

            <div className="hidden h-9 w-px bg-[#c9c9df] sm:block" />

            <p className="text-[13px] font-medium text-[#5646be]">
                Gestión de empresas, documentos y datos comerciales.
            </p>
        </header>

        {/* Ruta de navegación */}
        <div className="mb-5">
          <Migas
            enlaces={[
              {
                texto: "Empresas",
                href: "/empresas",
              },
            ]}
            actual={company.commercialName}
          />
        </div>

        {/* Tarjeta de información de empresa */}
        <section className="flex flex-wrap items-center gap-y-4 rounded-2xl bg-white px-5 py-6 shadow-[0_4px_30px_rgba(69,69,245,0.07)] lg:px-7">

          {/* Logo de la empresa */}
          <div className="w-[200px] shrink-0 pr-6 max-sm:w-full max-sm:pr-0">
            <CompanyLogo name={company.commercialName} />
          </div>

          {/* Información de la empresa */}
          <div className="min-w-[260px] flex-1 border-[#e2e5f3] sm:border-l sm:pl-8">

            <h2 className="font-[var(--font-display)] text-xl font-bold tracking-[-0.035em] text-[#14274a]">
              {company.legalName}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#14274a]">

              <span>
                RUC {company.ruc}
              </span>

              <span className="border-l border-[#c5c9f5] pl-4">
                Sector {company.sector}
              </span>

              <StatusBadge status={company.status} />

            </div>
          </div>
        </section>

      {/* Pestañas de la empresa */}
      <div
        role="tablist"
        aria-label="Secciones de la empresa"
        className="mb-4 flex flex-wrap gap-x-4 border-b border-[#d5d9f0]"
      >
        {/* Documentos */}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "documents"}
          onClick={() => setActiveTab("documents")}
          className={`-mb-px flex h-14 cursor-pointer items-center gap-3 rounded-t-xl border-b-[3px] px-5 text-base transition-colors ${
            activeTab === "documents"
              ? "border-[#4a35e8] bg-[#e6e7ff] text-[#3a28d8]"
              : "border-transparent text-[#14274a] hover:bg-[#eff0ff]"
          }`}
        >
          <FileText
            size={22}
            strokeWidth={1.75}
            aria-hidden
          />

          <span
            className={
              activeTab === "documents"
                ? "font-bold"
                : "font-medium"
            }
          >
            Documentos de la empresa
          </span>
        </button>

        {/* Detalles */}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "details"}
          onClick={() => setActiveTab("details")}
          className={`-mb-px flex h-14 cursor-pointer items-center gap-3 rounded-t-xl border-b-[3px] px-5 text-base transition-colors ${
            activeTab === "details"
              ? "border-[#4a35e8] bg-[#e6e7ff] text-[#3a28d8]"
              : "border-transparent text-[#14274a] hover:bg-[#eff0ff]"
          }`}
        >
          <Layers3
            size={22}
            strokeWidth={1.75}
            aria-hidden
          />

          <span
            className={
              activeTab === "details"
                ? "font-bold"
                : "font-medium"
            }
          >
            Detalles de la empresa
          </span>
        </button>
      </div>

      {/* =================================================
          PESTAÑA DOCUMENTOS
      ================================================= */}

      {activeTab === "documents" && (
        <section className="rounded-xl border border-[#e5e8f0] bg-white p-5 shadow-sm">

          {/* Título y acción */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-[43px] w-[43px] items-center justify-center rounded-xl bg-gradient-to-br from-[#6548ed] to-[#4030d0] text-white">
                <FileText size={23} />
              </div>

              <div>
                <h2 className="font-[var(--font-display)] text-[14px] font-bold text-[#1b304f]">
                  Documentos de la empresa
                </h2>

                <p className="mt-1 text-[12px] text-[#8490a2]">
                  Contratos, órdenes de servicio, órdenes de compra y acuerdos comerciales.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setUploadModalOpen(true)}
              className="flex h-[44px] items-center gap-3 rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-4 text-[12px] font-bold text-white shadow-sm transition hover:shadow-md"
            >
              <Upload size={19} />
              Subir documento
            </button>
          </div>

          {/* Buscador y filtros */}
          <div className="mb-5 grid grid-cols-[minmax(230px,1.6fr)_minmax(150px,0.6fr)_minmax(170px,0.7fr)] items-end gap-5 max-lg:grid-cols-1">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#34445b]"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar documento..."
                className="h-[42px] w-full rounded-lg border border-[#dfe3ec] bg-white pl-10 pr-3 text-[12px] outline-none placeholder:text-[#8993a2] focus:border-[#5743e8]"
              />
            </div>

            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-[#738096]">
                Tipo
              </span>

              <div className="relative">
                <select
                  value={typeFilter}
                  onChange={(event) => setTypeFilter(event.target.value)}
                  className="h-[42px] w-full appearance-none rounded-lg border border-[#dfe3ec] bg-white px-3 pr-9 text-[12px] outline-none focus:border-[#5743e8]"
                >
                  <option>Todos</option>
                  <option>Contrato</option>
                  <option>Orden de servicio</option>
                  <option>Orden de compra</option>
                  <option>Acuerdo</option>
                  <option>Ficha comercial</option>
                  <option>Otros documentos</option>
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-[#738096]">
                Estado
              </span>

              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="h-[42px] w-full appearance-none rounded-lg border border-[#dfe3ec] bg-white px-3 pr-9 text-[12px] outline-none focus:border-[#5743e8]"
                >
                  <option>Todos</option>
                  <option>Vigente</option>
                  <option>Vencido</option>
                  <option>Pendiente</option>
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </label>
          </div>

          {/* Tabla de documentos */}
          <div className="dashboard-scrollbar overflow-x-auto">
            <table className="w-full min-w-[950px] border-collapse text-left">
              <thead>
                <tr className="h-[46px] bg-[#efedfc] text-[12px] font-bold text-[#1d304f]">
                  <th className="px-5">Documento</th>
                  <th className="px-4 text-center">Tipo</th>
                  <th className="px-4 text-center">Fecha de carga</th>
                  <th className="px-4 text-center">Estado</th>
                  <th className="px-4">Registrado por</th>
                  <th className="px-4 text-center">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {filteredDocuments.map((document) => (
                  <tr
                    key={document.id}
                    className="h-[73px] border-b border-[#e9ebf1] text-[12px] text-[#34445b] transition-colors even:bg-[#fafbff] hover:bg-[#f5f4ff]"
                  >
                    <td className="px-5">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-[29px] w-[24px] shrink-0 items-center justify-center rounded-[4px] text-[7px] font-bold text-white ${
                            document.name.endsWith(".pdf")
                              ? "bg-[#e83c3c]"
                              : "bg-[#327ac9]"
                          }`}
                        >
                          {document.name.endsWith(".pdf") ? "PDF" : "DOC"}
                        </div>

                        <span className="font-bold text-[#1b304f]">
                          {document.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 text-center">
                      <span className="inline-flex min-w-[145px] justify-center rounded-full bg-[#eae5ff] px-3 py-1.5 text-[11px] font-bold text-[#583bc4]">
                        {document.type}
                      </span>
                    </td>

                    <td className="px-4 text-center tabular-nums">
                      {document.date}
                    </td>

                    <td className="px-4 text-center">
                      <DocumentStatus status={document.status} />
                    </td>

                    <td className="px-4 font-medium">
                      {document.registeredBy}
                    </td>

                    <td className="px-4">
                      <div className="flex items-center justify-center gap-3">

                        {/* Visualizar */}
                        <button
                          type="button"
                          title="Visualizar documento"
                          onClick={() => setPreviewDocument(document)}
                          className="rounded-md p-1 text-[#5945e8] hover:bg-[#efedff]"
                        >
                          <Eye size={19} />
                        </button>

                        {/* Descargar */}
                        <a
                          href={document.url || undefined}
                          download={document.name}
                          onClick={(event) => {
                            if (!document.url) event.preventDefault();
                          }}
                          title="Descargar documento"
                          className={`rounded-md p-1 text-[#5945e8] hover:bg-[#efedff] ${
                            !document.url ? "cursor-not-allowed opacity-40" : ""
                          }`}
                        >
                          <Download size={19} />
                        </a>

                        {/* Más opciones */}
                        <DocumentActionsMenu
                          documentItem={document}
                          onDelete={() => deleteDocument(document.id)}
                        />

                      </div>
                    </td>
                  </tr>
                ))}

                {filteredDocuments.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="h-28 text-center text-[12px] font-medium text-[#8993a2]"
                    >
                      No se encontraron documentos.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[12px] font-medium text-[#626d8b]">
              Mostrando{" "}
              <strong>
                {filteredDocuments.length > 0 ? 1 : 0}–
                {filteredDocuments.length}
              </strong>{" "}
              de <strong>{filteredDocuments.length}</strong> documentos
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e0e3ec] text-[#7b8799] disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                className="h-10 w-10 rounded-lg border border-[#5945e8] bg-white text-[13px] font-bold text-[#5945e8]"
              >
                1
              </button>

              <button
                type="button"
                disabled
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e0e3ec] text-[#7b8799] disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =================================================
          PESTAÑA DETALLES
      ================================================= */}

      {activeTab === "details" && (
        <div className="space-y-5">

          {/* Información general */}
          <DetailCard
            title="Información general"
            icon={<Building2 size={20} />}
            action={
              <button
                type="button"
                onClick={goToEditCompany}
                className="flex h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-5 text-[12px] font-bold text-white hover:shadow-md"
              >
                <Pencil size={17} />
                Editar empresa
              </button>
            }
          >
            <div className="grid grid-cols-3 gap-x-8 gap-y-6 max-md:grid-cols-2 max-sm:grid-cols-1">
              <InfoItem
                label="Nombre comercial"
                value={company.commercialName}
              />

              <InfoItem
                label="Razón social"
                value={company.legalName}
              />

              <InfoItem label="RUC" value={company.ruc} />

              <InfoItem label="Sector" value={company.sector} />

              <InfoItem label="Tipo de empresa" value="Privada" />

              <InfoItem label="Estado" value={company.status} />

              <InfoItem
                label="Responsable Talentum"
                value="Victoria Salazar"
              />
            </div>
          </DetailCard>

          {/* Información comercial */}
          <DetailCard
            title="Información comercial"
            icon={<BriefcaseBusiness size={20} />}
          >
            <div className="grid grid-cols-3 gap-x-8 gap-y-6 max-md:grid-cols-2 max-sm:grid-cols-1">
              <InfoItem
                label="Tipo de contrato"
                value="Contrato de servicio"
              />

              <InfoItem
                label="Inicio de vigencia"
                value="01/01/2026"
              />

              <InfoItem
                label="Fin de vigencia"
                value="31/12/2026"
              />

              <InfoItem label="Moneda" value="Soles (S/)" />

              <InfoItem
                label="Condición de pago"
                value="30 días"
              />

              <InfoItem
                label="Contacto comercial"
                value="María Torres"
              />

              <InfoItem
                label="Correo comercial"
                value="maria.torres@konecta.com"
              />

              <InfoItem
                label="Teléfono comercial"
                value="987 654 321"
              />
            </div>
          </DetailCard>

          {/* Contactos */}
          <DetailCard
            title="Contactos de la empresa"
            icon={<UsersRound size={20} />}
            action={
              <button
                type="button"
                onClick={openAddContact}
                className="flex h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-5 text-[12px] font-bold text-white hover:shadow-md"
              >
                <Plus size={18} />
                Agregar contacto
              </button>
            }
          >
            <div className="dashboard-scrollbar overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse text-left">
                <thead>
                  <tr className="h-[43px] bg-[#f0effa] text-[12px] font-bold text-[#748094]">
                    <th className="px-4">Nombre</th>
                    <th className="px-4">Cargo</th>
                    <th className="px-4">Correo</th>
                    <th className="px-4">Teléfono</th>
                    <th className="px-4 text-center">Principal</th>
                    <th className="px-4 text-center">Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {contacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className="h-[52px] border-b border-[#e9ebf1] text-[12px] text-[#34445b] even:bg-[#fafbff]"
                    >
                      <td className="px-4">
                        <span className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f0efff] text-[11px] font-bold text-[#5945e8]">
                            {contact.name.charAt(0)}
                          </span>
                          {contact.name}
                        </span>
                      </td>

                      <td className="px-4">{contact.role}</td>
                      <td className="px-4">{contact.email}</td>
                      <td className="px-4">{contact.phone}</td>

                      <td className="px-4 text-center">
                        {contact.primary ? (
                          <span className="rounded-md bg-[#e0f6eb] px-3 py-1.5 text-[11px] font-bold text-[#19834c]">
                            Principal
                          </span>
                        ) : (
                          <span className="rounded-md bg-[#edf0f5] px-3 py-1.5 text-[11px] font-bold text-[#778195]">
                            No
                          </span>
                        )}
                      </td>

                      <td className="px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            title="Ver contacto"
                            className="rounded-md p-1 text-[#5945e8] hover:bg-[#efedff]"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            type="button"
                            title="Editar contacto"
                            onClick={() => openEditContact(contact)}
                            className="rounded-md p-1 text-[#5945e8] hover:bg-[#efedff]"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            title="Más opciones"
                            onClick={() =>
                              setOpenContactMenu(
                                openContactMenu === contact.id
                                  ? null
                                  : contact.id,
                              )
                            }
                            className="rounded-md p-1 text-[#5945e8] hover:bg-[#efedff]"
                          >
                            <MoreVertical size={17} />
                          </button>

                          {openContactMenu === contact.id && (
                            <div className="absolute z-30 mt-[90px] w-[200px] rounded-lg border border-[#e5e8f0] bg-white p-1.5 shadow-xl">
                              <button
                                type="button"
                                onClick={() =>
                                  setPrimaryContact(contact.id)
                                }
                                disabled={contact.primary}
                                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[11px] font-semibold text-[#34445b] hover:bg-[#f3f2ff] disabled:opacity-40"
                              >
                                <Check size={15} />
                                {contact.primary
                                  ? "Es contacto principal"
                                  : "Marcar como principal"}
                              </button>

                              <button
                                type="button"
                                onClick={() => deleteContact(contact.id)}
                                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[11px] font-semibold text-[#d33b4b] hover:bg-[#fff0f1]"
                              >
                                <Trash2 size={15} />
                                Eliminar contacto
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DetailCard>

          {/* Observaciones */}
          <DetailCard
            title="Observaciones generales"
            icon={<FileText size={19} />}
          >
            <p className="text-[13px] font-medium leading-relaxed text-[#34445b]">
              Cliente estratégico. Varias campañas a nivel nacional.
            </p>
          </DetailCard>
        </div>
      )}

      {/* =================================================
          MODAL SUBIR DOCUMENTO
      ================================================= */}

        {uploadModalOpen && (
        <DocumentModal
            onClose={() => setUploadModalOpen(false)}
            onUpload={uploadDocuments}
        />
        )}

      {/* =================================================
          MODAL PREVISUALIZAR DOCUMENTO
      ================================================= */}

      {previewDocument && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#0d1b31]/50 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewDocument(null);
            }
          }}
        >
          <div className="w-full max-w-[650px] overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e8eaf0] px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <FileText size={21} className="shrink-0 text-[#5945e8]" />
                <p className="truncate text-[13px] font-bold text-[#203450]">
                  {previewDocument.name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewDocument(null)}
                className="rounded-lg p-2 text-[#7b8799] hover:bg-[#f1f2f8]"
              >
                <X size={19} />
              </button>
            </div>

            <div className="flex min-h-[300px] items-center justify-center bg-[#f4f5fa] p-8">
              {previewDocument.url ? (
                previewDocument.name.toLowerCase().endsWith(".pdf") ? (
                  <iframe
                    src={previewDocument.url}
                    title={previewDocument.name}
                    className="h-[430px] w-full rounded-lg bg-white"
                  />
                ) : (
                  <div className="text-center">
                    <FileText
                      size={45}
                      className="mx-auto text-[#5945e8]"
                    />
                    <p className="mt-3 text-[13px] font-semibold text-[#34445b]">
                      Archivo seleccionado correctamente.
                    </p>
                    <p className="mt-1 text-[11px] text-[#8993a2]">
                      La vista previa no está disponible para este formato.
                    </p>
                  </div>
                )
              ) : (
                <div className="text-center">
                  <FileText
                    size={45}
                    className="mx-auto text-[#a3abc0]"
                  />
                  <p className="mt-3 text-[13px] font-semibold text-[#34445b]">
                    Vista previa de demostración
                  </p>
                  <p className="mt-1 text-[11px] text-[#8993a2]">
                    Este documento es un registro de muestra.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

        {/* MODAL COMPARTIDO DE CONTACTOS */}
        {contactModal && (
            <ContactModal
                key={editingContactId ?? "nuevo-contacto"}
                initialData={contactDraft}
                onClose={() => {
                setContactModal(false);
                setEditingContactId(null);
                }}
                onSave={saveContact}
            />
        )}
    </div>
  );
}

export default function EmpresaDetallePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center bg-[#f0f2ff]">
          <p className="text-[13px] font-medium text-[#7b8799]">
            Cargando información de la empresa...
          </p>
        </div>
      }
    >
      <EmpresaDetalleContent />
    </Suspense>
  );
}