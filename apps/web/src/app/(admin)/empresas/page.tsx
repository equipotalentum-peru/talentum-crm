"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Building2,
    Plus,
    Search,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Eye,
    Pencil,
    MoreVertical,
    Power,
    Trash2,
} from "lucide-react";

type Company = {
    id: number;
    commercialName: string;
    legalName: string;
    ruc: string;
    sector: string;
    contact: string;
    status: "Activa" | "Inactiva";
    logo: string;
    logoStyle: string;
};

const initialCompanies: Company[] = [
    {
        id: 1,
        commercialName: "Konecta",
        legalName: "Konecta Perú S.A.",
        ruc: "20123456789",
        sector: "BPO",
        contact: "María Torres",
        status: "Activa",
        logo: "Konecta",
        logoStyle: "text-[#2797c6] text-[17px] font-extrabold",
    },
    {
        id: 2,
        commercialName: "Claro",
        legalName: "América Móvil Perú S.A.C.",
        ruc: "20100036718",
        sector: "Telecomunicaciones",
        contact: "Lucía Pérez",
        status: "Activa",
        logo: "claro",
        logoStyle: "bg-[#e63236] text-white text-[10px] font-bold rounded-full h-9 w-9",
    },
    {
        id: 3,
        commercialName: "Covisian",
        legalName: "Covisian Perú S.A.C.",
        ruc: "20567891234",
        sector: "BPO",
        contact: "Juan Ramírez",
        status: "Activa",
        logo: "Covisian",
        logoStyle: "text-[#81394d] text-[17px] font-extrabold",
    },
    {
        id: 4,
        commercialName: "Pentafon",
        legalName: "Pentafon Perú S.A.C.",
        ruc: "20199887766",
        sector: "BPO",
        contact: "Carla Méndez",
        status: "Activa",
        logo: "P",
        logoStyle: "bg-[#f5f2f2] text-[#d74353] text-[25px] font-bold h-9 w-9",
    },
    {
        id: 5,
        commercialName: "Atento",
        legalName: "Atento Perú S.A.C.",
        ruc: "20543210987",
        sector: "BPO",
        contact: "Ana Castillo",
        status: "Activa",
        logo: "∞",
        logoStyle: "text-[#36a9c6] text-[30px] font-bold",
    },
    {
        id: 6,
        commercialName: "Teleperformance",
        legalName: "Teleperformance Perú S.A.C.",
        ruc: "20512345678",
        sector: "BPO",
        contact: "Carlos Vega",
        status: "Activa",
        logo: "TP",
        logoStyle: "text-[#5852d6] text-[19px] font-extrabold",
    },
    {
        id: 7,
        commercialName: "Manpower",
        legalName: "Manpower Professional Services S.A.",
        ruc: "20145678901",
        sector: "Recursos humanos",
        contact: "Sofía Morales",
        status: "Activa",
        logo: "M",
        logoStyle: "bg-[#eaf0ff] text-[#3159bc] text-[23px] font-bold h-9 w-9 rounded-lg",
    },
    {
        id: 8,
        commercialName: "Adecco",
        legalName: "Adecco Perú S.A.",
        ruc: "20156789012",
        sector: "Recursos humanos",
        contact: "Pedro Sánchez",
        status: "Activa",
        logo: "Adecco",
        logoStyle: "text-[#df394c] text-[17px] font-extrabold",
    },
    {
        id: 9,
        commercialName: "Overall",
        legalName: "Overall Strategy S.A.C.",
        ruc: "20567890123",
        sector: "Servicios",
        contact: "Andrea Flores",
        status: "Activa",
        logo: "OVERALL",
        logoStyle: "text-[#3266a5] text-[13px] font-extrabold",
    },
    {
        id: 10,
        commercialName: "Tawa",
        legalName: "Tawa Consulting S.A.C.",
        ruc: "20612345678",
        sector: "Recursos humanos",
        contact: "Jorge Ruiz",
        status: "Inactiva",
        logo: "T",
        logoStyle: "bg-[#eef0ff] text-[#5a4ee3] text-[23px] font-bold h-9 w-9 rounded-lg",
    },
    {
        id: 11,
        commercialName: "NGR",
        legalName: "NGR Holding S.A.C.",
        ruc: "20598765432",
        sector: "Servicios",
        contact: "Daniela Rojas",
        status: "Activa",
        logo: "NGR",
        logoStyle: "text-[#c44d47] text-[17px] font-extrabold",
    },
    {
        id: 12,
        commercialName: "Intercorp",
        legalName: "Intercorp Perú Ltd.",
        ruc: "20176543210",
        sector: "Otros",
        contact: "Miguel Castro",
        status: "Inactiva",
        logo: "I",
        logoStyle: "bg-[#edf3ff] text-[#3159bc] text-[23px] font-bold h-9 w-9 rounded-lg",
    },
];

const PAGE_SIZE = 5;

function CompanyLogo({ company }: { company: Company }) {
    const isCircle = company.commercialName === "Claro";

    return (
        <div className="flex h-10 w-full items-center justify-center">
        <div
            className={`flex items-center justify-center ${company.logoStyle} ${
            isCircle ? "leading-none" : ""
            }`}
        >
            {company.logo}
        </div>
        </div>
    );
}

function StatusBadge({ status }: { status: Company["status"] }) {
    const active = status === "Activa";

    return (
        <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-[7px] text-[12px] font-bold ${
            active
            ? "bg-[#ddf7e9] text-[#18834c]"
            : "bg-[#fff0dc] text-[#b56b13]"
        }`}
        >
        <span
            className={`h-[9px] w-[9px] rounded-full ${
            active ? "bg-[#20a65b]" : "bg-[#d99132]"
            }`}
        />
        {status}
        </span>
    );
}

function CompanyActionsMenu({ company, onToggleStatus, onDelete, }: { company: Company; onToggleStatus: () => void; onDelete: () => void; }) {
    const [isOpen, setIsOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0, });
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
        const menuHeight = 100;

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
            aria-label={`Más opciones de ${company.commercialName}`}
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
        {isOpen && typeof document !== "undefined" && createPortal(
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
                {/* Activar / Desactivar */}
                <button
                type="button"
                onClick={() => {
                    onToggleStatus();
                    setIsOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-medium text-[#34445b] transition-colors hover:bg-[#f3f2ff] hover:text-[#5141e5]"
                >
                <Power size={16} strokeWidth={1.8} />

                {company.status === "Activa"
                    ? "Desactivar empresa"
                    : "Activar empresa"}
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

                Eliminar empresa
                </button>
            </div>,
            document.body,
            )}
        </>
    );
}

export default function EmpresasPage() {
    const router = useRouter();
    const [companies, setCompanies] = useState(initialCompanies);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("Todos");
    const [sectorFilter, setSectorFilter] = useState("Todos");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredCompanies = useMemo(() => {
        const normalizedSearch = search.toLowerCase().trim();

        return companies.filter((company) => {
            const matchesSearch =
                company.commercialName.toLowerCase().includes(normalizedSearch) ||
                company.legalName.toLowerCase().includes(normalizedSearch) ||
                company.ruc.includes(normalizedSearch) ||
                company.contact.toLowerCase().includes(normalizedSearch);

            const matchesStatus = statusFilter === "Todos" || company.status === statusFilter;

            const matchesSector = sectorFilter === "Todos" || company.sector === sectorFilter;

            return matchesSearch && matchesStatus && matchesSector;
        });
    }, [companies, search, statusFilter, sectorFilter]);

    const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / PAGE_SIZE), );
    const safePage = Math.min(currentPage, totalPages);
    const paginatedCompanies = filteredCompanies.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE, );
    const startRecord = filteredCompanies.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
    const endRecord = Math.min(safePage * PAGE_SIZE, filteredCompanies.length, );

    function updateFilters() {
        setCurrentPage(1);
    }

    function toggleStatus(id: number) {
        setCompanies((previous) =>
        previous.map((company) =>
            company.id === id
            ? {
                ...company,
                status:
                    company.status === "Activa" ? "Inactiva" : "Activa",
                }
            : company,
        ),
        );
    }

    function deleteCompany(id: number) {
        setCompanies((previous) =>
            previous.filter((company) => company.id !== id),
        );

        setCurrentPage(1);
    }

    function goToPage(page: number) {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    }

    return (
        <div className="min-h-screen bg-[#f0f2ff] px-6 py-7 lg:px-7">
            {/* Encabezado de sección */}
            <header className="mb-7 flex flex-wrap items-center gap-4 px-2">
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6651f5] to-[#4632d9] text-white shadow-lg shadow-[#5142da]/15">
                    <Building2 size={26} strokeWidth={1.9} />
                </div>

                <h1 className="font-[var(--font-display)] text-[29px] font-bold tracking-[-0.045em] text-[#142746] max-md:text-2xl">
                    Empresas (Clientes)
                </h1>

                <div className="h-11 w-[2px] bg-[#c2c8dc] max-md:hidden" />

                <p className="text-[17px] font-medium tracking-[-0.025em] text-[#34415c] max-md:text-sm">
                    Listado de todas las empresas con las que trabaja la consultora
                </p>
            </header>

            {/* Directorio */}
            <section className="overflow-visible rounded-2xl border border-[#e6e9f0] bg-white p-5 shadow-sm lg:p-6">

                {/* Título y botón */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="font-[var(--font-display)] text-[29px] font-semibold tracking-[-0.045em] text-[#16294a] max-md:text-xl">
                        Directorio de empresas
                    </h2>

                    <Link 
                        href="/empresas/nueva"
                        className="inline-flex h-[46px] items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-5 text-[13px] font-bold text-white shadow-md shadow-[#5142da]/15 transition-all hover:-translate-y-[1px] hover:shadow-lg"
                    >
                        <Plus size={20} strokeWidth={2.5}/>
                        Nueva empresa
                    </Link>
                </div>

                {/* Buscador y filtros */}
                <div className="mb-5 grid grid-cols-[minmax(250px,1.5fr)_minmax(230px,0.8fr)_minmax(270px,0.9fr)] items-center gap-5 max-xl:grid-cols-1">

                    {/* Buscador */}
                    <div className="relative min-w-0">
                        <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#203a60]"/>

                        <input type="text" value={search} onChange={(event) => {
                            setSearch(event.target.value);
                            updateFilters();
                        }}
                        placeholder="Buscar por nombre, RUC o contacto..."
                        className="h-[44px] w-full rounded-lg border border-[#dfe3ec] bg-white pl-10 pr-3 text-[12px] font-medium text-[#243753] outline-none transition placeholder:text-[#8993a5] focus:border-[#5143e5] focus:ring-2 focus:ring-[#5143e5]/10"
                        />
                    </div>

                    {/* Estado */}
                    <div className="flex min-w-0 items-center gap-3">
                        <label htmlFor="status-filter" className="shrink-0 text-[12px] font-semibold text-[#34445b]">
                        Estado
                        </label>

                        <div className="relative min-w-0 flex-1">
                        <select
                            id="status-filter"
                            value={statusFilter}
                            onChange={(event) => {
                            setStatusFilter(event.target.value);
                            updateFilters();
                            }}
                            className="h-[44px] w-full appearance-none rounded-lg border border-[#dfe3ec] bg-white px-3 pr-9 text-[12px] font-medium text-[#647086] outline-none focus:border-[#5143e5] focus:ring-2 focus:ring-[#5143e5]/10"
                        >
                            <option value="Todos">Todos</option>
                            <option value="Activa">Activa</option>
                            <option value="Inactiva">Inactiva</option>
                        </select>

                        <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#203a60]"/>
                        </div>
                    </div>

                    {/* Sector */}
                    <div className="flex min-w-0 items-center gap-3">
                        <label htmlFor="sector-filter" className="shrink-0 text-[12px] font-semibold text-[#34445b]">
                        Sector
                        </label>

                        <div className="relative min-w-0 flex-1">
                        <select
                            id="sector-filter"
                            value={sectorFilter}
                            onChange={(event) => {
                            setSectorFilter(event.target.value);
                            updateFilters();
                            }}
                            className="h-[44px] w-full appearance-none rounded-lg border border-[#dfe3ec] bg-white px-3 pr-9 text-[12px] font-medium text-[#647086] outline-none focus:border-[#5143e5] focus:ring-2 focus:ring-[#5143e5]/10"
                        >
                            <option value="Todos">Todos</option>
                            <option value="BPO">BPO</option>
                            <option value="Telecomunicaciones">Telecomunicaciones</option>
                            <option value="Recursos humanos">Recursos humanos</option>
                            <option value="Servicios">Servicios</option>
                            <option value="Otros">Otros</option>
                        </select>

                        <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#203a60]"/>
                        </div>
                    </div>
                </div>

                {/* Tabla */}
                <div className="dashboard-scrollbar overflow-x-auto rounded-xl border border-[#e8eaf0]">
                    <table className="w-full min-w-[1150px] border-collapse text-left">

                        <thead>
                        <tr className="h-[51px] bg-[#f0effa] text-[12px] font-bold tracking-[-0.015em] text-[#172b4c]">
                            <th className="w-[100px] border-r border-[#e0e2ec] px-4 text-center">Logo</th>
                            <th className="w-[170px] border-r border-[#e0e2ec] px-4">Nombre comercial</th>
                            <th className="w-[205px] border-r border-[#e0e2ec] px-4">Razón social</th>
                            <th className="w-[145px] border-r border-[#e0e2ec] px-4">RUC</th>
                            <th className="w-[185px] border-r border-[#e0e2ec] px-4">Sector</th>
                            <th className="w-[175px] border-r border-[#e0e2ec] px-4">Contacto principal</th>
                            <th className="w-[145px] border-r border-[#e0e2ec] px-4 text-center">Estado</th>
                            <th className="w-[150px] px-4 text-center">Acciones</th>
                        </tr>
                        </thead>

                        <tbody>
                        {paginatedCompanies.map((company) => (
                            <tr key={company.id}
                                className="h-[62px] border-b border-[#eceef3] text-[13px] text-[#273750] transition-colors last:border-0 hover:bg-[#fafaff]"
                                >
                                <td className="border-r border-[#eceef3] px-3 text-center">
                                    <CompanyLogo company={company} />
                                </td>

                                <td className="border-r border-[#eceef3] px-4">
                                    <span className="font-[var(--font-display)] text-[13px] font-semibold tracking-[-0.025em] text-[#172b4c]">
                                    {company.commercialName}
                                    </span>
                                </td>

                                <td className="border-r border-[#eceef3] px-4">
                                    <span className="font-medium leading-relaxed">
                                    {company.legalName}
                                    </span>
                                </td>

                                <td className="border-r border-[#eceef3] px-4 font-medium tabular-nums">
                                    {company.ruc}
                                </td>

                                <td className="border-r border-[#eceef3] px-4 font-medium">
                                    {company.sector}
                                </td>

                                <td className="border-r border-[#eceef3] px-4 font-medium">
                                    {company.contact}
                                </td>

                                <td className="border-r border-[#eceef3] px-3 text-center">
                                    <StatusBadge status={company.status} />
                                </td>

                                {/* Acciones */}
                                <td className="px-3">
                                    <div className="flex items-center justify-center gap-2">

                                        {/* Ver empresa */}
                                        <button type="button" title="Ver empresa" aria-label="Ver empresa" onClick={() => {
                                            const params = new URLSearchParams({
                                                name: company.commercialName,
                                                legalName: company.legalName,
                                                ruc: company.ruc,
                                                sector: company.sector,
                                                status: company.status,
                                            });

                                            router.push(`/empresas/${company.id}?${params.toString()}`);
                                        }}
                                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#5946e8] transition hover:bg-[#f0efff]"
                                        >
                                            <Eye size={20} strokeWidth={1.8} />
                                        </button>

                                        {/* Editar empresa */}
                                        <button type="button" title="Editar empresa" aria-label="Editar empresa" onClick={() => {
                                            const params = new URLSearchParams({
                                                mode: "edit",
                                                id: String(company.id),
                                                commercialName: company.commercialName,
                                                legalName: company.legalName,
                                                ruc: company.ruc,
                                                sector: company.sector,
                                                status: company.status,
                                                representative: company.contact,
                                            });

                                            router.push(`/empresas/nueva?${params.toString()}`);
                                        }}
                                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#5946e8] transition hover:bg-[#f0efff]"
                                        >
                                        <Pencil size={20} strokeWidth={1.8} />
                                        </button>

                                        {/* Menú de acciones */}
                                        <CompanyActionsMenu company={company} onToggleStatus={() => toggleStatus(company.id)} onDelete={() => deleteCompany(company.id)}/>

                                    </div>
                                    </td>
                            </tr>
                        ))}

                        {paginatedCompanies.length === 0 && (
                            <tr>
                                <td colSpan={8} className="h-40 text-center text-sm font-medium text-[#8993a5]">
                                    No se encontraron empresas con los filtros seleccionados.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>

                {/* Paginación */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-[13px] font-medium text-[#626d8b]">
                        Mostrando{" "}
                        <span className="font-bold text-[#34445b]">
                        {startRecord} - {endRecord}
                        </span>{" "}
                        de{" "}
                        <span className="font-bold text-[#34445b]">
                        {filteredCompanies.length}
                        </span>{" "}
                        empresas
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                        type="button"
                        disabled={safePage === 1}
                        onClick={() => goToPage(safePage - 1)}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e0e3ec] bg-white text-[#263751] transition hover:border-[#5845e9] hover:text-[#5845e9] disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Página anterior"
                        >
                        <ChevronLeft size={21} />
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                        (page) => (
                            <button
                            key={page}
                            type="button"
                            onClick={() => goToPage(page)}
                            className={`h-11 w-11 rounded-xl border text-[16px] font-bold transition ${
                                safePage === page
                                ? "border-[#5945e8] bg-white text-[#5945e8] shadow-sm"
                                : "border-[#e0e3ec] bg-white text-[#273750] hover:border-[#5945e8] hover:text-[#5945e8]"
                            }`}
                            >
                            {page}
                            </button>
                        ),
                        )}

                        <button
                        type="button"
                        disabled={safePage === totalPages}
                        onClick={() => goToPage(safePage + 1)}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e0e3ec] bg-white text-[#263751] transition hover:border-[#5845e9] hover:text-[#5845e9] disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Página siguiente"
                        >
                        <ChevronRight size={21} />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}