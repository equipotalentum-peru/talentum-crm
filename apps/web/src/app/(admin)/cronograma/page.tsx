"use client";

import { createPortal } from "react-dom";
import { useMemo, useRef, useState, useEffect } from "react";
import { CronogramaTabs } from "./cronograma-tabs";
import {
  CalendarDays,
  Search,
  Eye,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  UsersRound,
  Plus,
  Filter,
} from "lucide-react";

import { Migas } from "@/components/campanas/ui";
import { useToast } from "@/components/providers/toast-provider";

/* =========================================================
   TIPOS
========================================================= */

type Responsable = {
    id: number;
    nombre: string;
    cargo: string;
    correo: string;
    telefono: string;
    principal: boolean;
};

type EstadoSeleccion = "Terminado" | "En curso" | "Planificado";
type EstadoCapacitacion = "Finalizado" | "En curso" | "Programado";
type EstadoSeguimiento = "Por facturar" | "En proceso" | "Sin iniciar";
type Proceso = {
    id: number;
    codigo: string;
    semana: string;
    cliente: string;
    campana: string;
    puesto: string;
    responsables: Responsable[];
    modalidad: string;
    lugar: string;
    vacantes: number;
    metaLista: number;
    metaReal: number;
    fechaInicioSeleccion: string;
    fechaFinSeleccion: string;
    estadoSeleccion: EstadoSeleccion;
    fechaCharla: string;
    fechaInicioCapacitacion: string;
    fechaFinCapacitacion: string;
    estadoCapacitacion: EstadoCapacitacion;
    fechaInicioSeguimiento: string;
    fechaFinSeguimiento: string;
    estadoSeguimiento: EstadoSeguimiento;
};

type FiltroExcel = {
    cliente: string[] | null;
    campana: string[] | null;
    puesto: string[] | null;
};

/* =========================================================
   DATOS DE DEMOSTRACIÓN
========================================================= */

const equipoMaria: Responsable[] = [
    {
        id: 1,
        nombre: "María Torres",
        cargo: "Selector / Psicólogo",
        correo: "maria.torres@konecta.com",
        telefono: "987 654 321",
        principal: true,
    },
    {
        id: 2,
        nombre: "Juan Pérez",
        cargo: "Selector / Psicólogo",
        correo: "juan.perez@konecta.com",
        telefono: "955 444 222",
        principal: false,
    },
];

const equipoGloria: Responsable[] = [
    {
        id: 3,
        nombre: "Gloria Palacios",
        cargo: "Selector / Psicólogo",
        correo: "gloria.palacios@talentum.com",
        telefono: "987 321 654",
        principal: true,
    },
    {
        id: 4,
        nombre: "Ana Castillo",
        cargo: "Selector / Psicólogo",
        correo: "ana.castillo@talentum.com",
        telefono: "955 222 111",
        principal: false,
    },
];

const equipoAna: Responsable[] = [
    {
        id: 5,
        nombre: "Ana Castillo",
        cargo: "Selector / Psicólogo",
        correo: "ana.castillo@talentum.com",
        telefono: "955 222 111",
        principal: true,
    },
    {
        id: 6,
        nombre: "Luis Mendoza",
        cargo: "Selector / Psicólogo",
        correo: "luis.mendoza@talentum.com",
        telefono: "966 555 444",
        principal: false,
    },
];

const equipoJuan: Responsable[] = [
    {
        id: 7,
        nombre: "Juan Pérez",
        cargo: "Selector / Psicólogo",
        correo: "juan.perez@konecta.com",
        telefono: "955 444 222",
        principal: true,
    },
    {
        id: 8,
        nombre: "María Torres",
        cargo: "Selector / Psicólogo",
        correo: "maria.torres@konecta.com",
        telefono: "987 654 321",
        principal: false,
    },
];

const equipos = [ equipoMaria, equipoGloria, equipoAna, equipoJuan, ];

const datosBase = [
    {
        cliente: "Konecta",
        campana: "Portabilidad",
        puesto: "Asesor de portabilidad",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 12,
        metaLista: 20,
        metaReal: 12,
    },
    {
        cliente: "Atento",
        campana: "Asesoría",
        puesto: "Asesor telefónico",
        modalidad: "Presencial",
        lugar: "Lima",
        vacantes: 9,
        metaLista: 17,
        metaReal: 9,
    },
    {
        cliente: "Entel",
        campana: "Asesoría",
        puesto: "Asesor de chat",
        modalidad: "Presencial",
        lugar: "Lima",
        vacantes: 10,
        metaLista: 18,
        metaReal: 10,
    },
    {
        cliente: "Claro",
        campana: "Asesoría",
        puesto: "Asesor comercial",
        modalidad: "Presencial",
        lugar: "Lima",
        vacantes: 11,
        metaLista: 19,
        metaReal: 11,
    },
    {
        cliente: "Niubiz",
        campana: "Atención",
        puesto: "Ejecutivo de atención",
        modalidad: "Presencial",
        lugar: "Lima",
        vacantes: 12,
        metaLista: 20,
        metaReal: 17,
    },
    {
        cliente: "Mi Banco",
        campana: "Soporte",
        puesto: "Soporte al cliente",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 13,
        metaLista: 21,
        metaReal: 12,
    },
    {
        cliente: "Konecta",
        campana: "Analista",
        puesto: "Analista de operaciones",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 14,
        metaLista: 22,
        metaReal: 20,
    },
    {
        cliente: "Atento",
        campana: "Portabilidad",
        puesto: "Asesor de portabilidad",
        modalidad: "Presencial",
        lugar: "Lima",
        vacantes: 15,
        metaLista: 23,
        metaReal: 15,
    },
    {
        cliente: "Entel",
        campana: "Asesoría",
        puesto: "Asesor telefónico",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 16,
        metaLista: 24,
        metaReal: 16,
    },
    {
        cliente: "Claro",
        campana: "Asesoría",
        puesto: "Asesor de chat",
        modalidad: "Remoto",
        lugar: "Lima",
        vacantes: 17,
        metaLista: 25,
        metaReal: 13,
    },
    {
        cliente: "Niubiz",
        campana: "Asesoría",
        puesto: "Asesor comercial",
        modalidad: "Remoto",
        lugar: "Lima",
        vacantes: 18,
        metaLista: 26,
        metaReal: 18,
    },
    {
        cliente: "Mi Banco",
        campana: "Atención",
        puesto: "Ejecutivo de atención",
        modalidad: "Remoto",
        lugar: "Lima",
        vacantes: 8,
        metaLista: 27,
        metaReal: 18,
    },
    {
        cliente: "Konecta",
        campana: "Soporte",
        puesto: "Soporte al cliente",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 9,
        metaLista: 28,
        metaReal: 10,
    },
    {
        cliente: "Atento",
        campana: "Analista",
        puesto: "Analista de operaciones",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 10,
        metaLista: 16,
        metaReal: 10,
    },
    {
        cliente: "Entel",
        campana: "Portabilidad",
        puesto: "Asesor de portabilidad",
        modalidad: "Remoto",
        lugar: "Lima",
        vacantes: 11,
        metaLista: 17,
        metaReal: 16,
    },
    {
        cliente: "Claro",
        campana: "Asesoría",
        puesto: "Asesor telefónico",
        modalidad: "Presencial",
        lugar: "Lima",
        vacantes: 12,
        metaLista: 18,
        metaReal: 12,
    },
    {
        cliente: "Niubiz",
        campana: "Asesoría",
        puesto: "Asesor de chat",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 13,
        metaLista: 19,
        metaReal: 11,
    },
    {
        cliente: "Mi Banco",
        campana: "Atención",
        puesto: "Ejecutivo de atención",
        modalidad: "Presencial",
        lugar: "Arequipa",
        vacantes: 14,
        metaLista: 20,
        metaReal: 14,
    },
    {
        cliente: "Konecta",
        campana: "Atención",
        puesto: "Ejecutivo de atención",
        modalidad: "Presencial",
        lugar: "Lima",
        vacantes: 15,
        metaLista: 21,
        metaReal: 14,
    },
    {
        cliente: "Atento",
        campana: "Soporte",
        puesto: "Soporte al cliente",
        modalidad: "Remoto",
        lugar: "Zoom",
        vacantes: 16,
        metaLista: 22,
        metaReal: 15,
    },
];

function fechaISO(dias: number) {
    const fecha = new Date(2026, 9, 5 + dias);

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function crearProcesos(): Proceso[] {
    return Array.from({ length: 60 }, (_, index) => {
        const baseIndex = index % datosBase.length;
        const base = datosBase[baseIndex];

        const estadoIndex = index % 3;

        const estadosSeleccion: EstadoSeleccion[] = [
            "Terminado",
            "En curso",
            "Planificado",
        ];

        const estadosCapacitacion: EstadoCapacitacion[] = [
            "Finalizado",
            "En curso",
            "Programado",
        ];

        const estadosSeguimiento: EstadoSeguimiento[] = [
            "Por facturar",
            "En proceso",
            "Sin iniciar",
        ];

        const responsable = equipos[baseIndex % equipos.length];
        const codigo = index === 0 ? "KONCT-POR02" : `PR-${String(index + 1).padStart(3, "0")}`;
        const offsetFecha = index * 2;

        return {
            id: index + 1,
            codigo,
            semana: `Sem. ${Math.floor(index / 6) + 1}`,
            ...base,
            responsables: responsable,
            fechaInicioSeleccion: fechaISO(offsetFecha),
            fechaFinSeleccion: fechaISO(offsetFecha + 4),
            estadoSeleccion: estadosSeleccion[estadoIndex],
            fechaCharla: fechaISO(offsetFecha + 2),
            fechaInicioCapacitacion: fechaISO(offsetFecha + 1),
            fechaFinCapacitacion: fechaISO(offsetFecha + 4),
            estadoCapacitacion: estadosCapacitacion[estadoIndex],
            fechaInicioSeguimiento: fechaISO(offsetFecha + 1),
            fechaFinSeguimiento: fechaISO(offsetFecha + 4),
            estadoSeguimiento: estadosSeguimiento[estadoIndex],
        };
    });
}

const procesosIniciales = crearProcesos();

/* =========================================================
   UTILIDADES
========================================================= */

function normalizar(valor: string) {
    return valor
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function mostrarFecha(fecha: string) {
    if (!fecha) return "—";

    const [anio, mes, dia] = fecha.split("-");

    return `${dia}/${mes}/${anio}`;
}

/* =========================================================
   FILTRO DE COLUMNA TIPO EXCEL
========================================================= */

function ExcelColumnFilter({ titulo, opciones, seleccionados, onChange, }: {
    titulo: string;
    opciones: string[];
    seleccionados: string[] | null;
    onChange: (valores: string[] | null) => void;
}) {
    const [abierto, setAbierto] = useState(false);

    const [posicion, setPosicion] = useState({
        top: 0,
        left: 0,
    });

    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    function abrirMenu() {
        if (abierto) {
            setAbierto(false);
            return;
        }

        const rect = buttonRef.current?.getBoundingClientRect();

        if (!rect) return;

        const width = 210;
        const height = Math.min(300, opciones.length * 32 + 70);

        let top = rect.bottom + 5;

        if (top + height > window.innerHeight - 10) {
            top = Math.max(10, rect.top - height - 5);
        }

        const left = Math.max(8, Math.min(rect.left - 50, window.innerWidth - width - 8), );

        setPosicion({ top, left });
        setAbierto(true);
    }

    function cambiarOpcion(opcion: string) {
        // Trabajar únicamente con las opciones disponibles actualmente.
        const actuales = seleccionados === null ? opciones : seleccionados.filter((valor) => opciones.includes(valor));
        const siguientes = actuales.includes(opcion) ? actuales.filter((valor) => valor !== opcion) : [...actuales, opcion];

        // Si todas las opciones disponibles están seleccionadas,
        // quitar la restricción de esta columna.
        const todasSeleccionadas = opciones.length > 0 && opciones.every((valor) => siguientes.includes(valor));

        onChange(todasSeleccionadas ? null : siguientes);
    }

    useEffect(() => {
        if (!abierto) return;

        function handleOutside(event: PointerEvent) {
            const target = event.target as Node;

            if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) {
                return;
            }

            setAbierto(false);
        }

        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape") setAbierto(false);
        }

        function handleViewport() {
            setAbierto(false);
        }

        document.addEventListener("pointerdown", handleOutside);
        document.addEventListener("keydown", handleKey);
        window.addEventListener("scroll", handleViewport, true);
        window.addEventListener("resize", handleViewport);

        return () => {
            document.removeEventListener("pointerdown", handleOutside);
            document.removeEventListener("keydown", handleKey);
            window.removeEventListener("scroll", handleViewport, true);
            window.removeEventListener("resize", handleViewport);
        };
    }, [abierto]);

    return (
        <>
        <button
            ref={buttonRef}
            type="button"
            aria-label={`Filtrar por ${titulo}`}
            aria-expanded={abierto}
            onClick={abrirMenu}
            className={`inline-flex items-center gap-1 rounded px-1 py-0.5 transition hover:bg-[#e2e5fa] ${
            seleccionados !== null
                ? "text-[#4535d6]"
                : "text-[#34445b]"
            }`}
        >
            <span>{titulo}</span>

            <ChevronDown size={12} className={ seleccionados !== null ? "text-[#4a35e8]" : "text-[#8290a4]" }/>

            {seleccionados !== null && (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4a35e8] px-1 text-[9px] text-white">
                    {seleccionados.length}
                </span>
            )}
        </button>

        {abierto &&
            typeof document !== "undefined" &&
            createPortal(
            <div ref={menuRef} style={{
                    position: "fixed",
                    top: posicion.top,
                    left: posicion.left,
                }}
                className="z-[99999] w-[210px] overflow-hidden rounded-xl border border-[#e2e5ef] bg-white p-2 shadow-[0_12px_35px_rgba(23,39,69,0.18)]"
            >
                <div className="flex items-center justify-between border-b border-[#edf0f6] px-2 pb-2">
                    <p className="text-[11px] font-bold text-[#203450]">
                        Filtrar por {titulo}
                    </p>

                    <button type="button" onClick={() => onChange(null)} className="text-[10px] font-semibold text-[#5743e8] hover:underline">
                        Limpiar
                    </button>
                </div>

                <div className="dashboard-scrollbar mt-2 max-h-[220px] overflow-y-auto">
                    {opciones.map((opcion) => {
                        const checked =
                        seleccionados === null ||
                        seleccionados.includes(opcion);

                        return (
                            <label key={opcion} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-[11px] font-medium text-[#34445b] transition hover:bg-[#f2f2ff]">
                                <input type="checkbox" checked={checked} onChange={() => cambiarOpcion(opcion)} className="h-3.5 w-3.5 accent-[#5141e5]"/>
                                <span className="truncate">{opcion}</span>
                            </label>
                        );
                    })}
                </div>
            </div>,
            document.body,
            )}
        </>
    );
}

/* =========================================================
   INSIGNIAS DE ESTADOS
========================================================= */

function EstadoSeleccionBadge({
  estado,
}: {
  estado: EstadoSeleccion;
}) {
  const colores = {
    Terminado: "bg-[#ddf4e8] text-[#16834b]",
    "En curso": "bg-[#fff0d8] text-[#a66b13]",
    Planificado: "bg-[#e9eaff] text-[#4b50b8]",
  };

  return (
    <span
      className={`inline-flex min-w-[68px] justify-center whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-bold ${colores[estado]}`}
    >
      {estado}
    </span>
  );
}

function EstadoCapacitacionBadge({
  estado,
}: {
  estado: EstadoCapacitacion;
}) {
  const colores = {
    Finalizado: "bg-[#ddf4e8] text-[#16834b]",
    "En curso": "bg-[#fff0d8] text-[#a66b13]",
    Programado: "bg-[#e9eaff] text-[#4b50b8]",
  };

  return (
    <span
      className={`inline-flex min-w-[68px] justify-center whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-bold ${colores[estado]}`}
    >
      {estado}
    </span>
  );
}

function EstadoSeguimientoBadge({
  estado,
}: {
  estado: EstadoSeguimiento;
}) {
  const colores = {
    "Por facturar": "bg-[#ddf4e8] text-[#16834b]",
    "En proceso": "bg-[#fff0d8] text-[#a66b13]",
    "Sin iniciar": "bg-[#e9eaff] text-[#4b50b8]",
  };

  return (
    <span
      className={`inline-flex min-w-[68px] justify-center whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-bold ${colores[estado]}`}
    >
      {estado}
    </span>
  );
}

/* =========================================================
   MODAL DE RESPONSABLES
========================================================= */

function ResponsablesModal({
  proceso,
  onClose,
}: {
  proceso: Proceso;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-[#0d1b31]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[760px] overflow-hidden rounded-xl border border-[#e5e8f0] bg-white shadow-2xl">

        {/* Encabezado */}
        <div className="flex items-start justify-between border-b border-[#edf0f5] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef0ff] text-[#5145e7]">
              <UsersRound size={20} />
            </span>

            <div>
              <h2 className="text-[16px] font-bold tracking-[-0.03em] text-[#182e4b]">
                Responsables del proceso
              </h2>

              <p className="mt-0.5 text-[11px] font-medium text-[#8490a2]">
                Consulta las personas asignadas a este proceso de selección.
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f4f5fa] text-[#7b8799] transition hover:bg-[#e8eaf3]"
          >
            <X size={17} />
          </button>
        </div>

        <div className="p-5">

          {/* Datos del proceso */}
          <div className="grid grid-cols-3 divide-x divide-[#e1e5ef] rounded-lg bg-[#f4f6ff] py-3 max-sm:grid-cols-1 max-sm:divide-x-0 max-sm:divide-y">
            <div className="px-3">
              <p className="text-[10px] font-medium text-[#8490a2]">
                Cliente / empresa
              </p>
              <p className="mt-0.5 text-[11px] font-bold text-[#243650]">
                {proceso.cliente}
              </p>
            </div>

            <div className="px-3">
              <p className="text-[10px] font-medium text-[#8490a2]">
                Campaña
              </p>
              <p className="mt-0.5 text-[11px] font-bold text-[#243650]">
                {proceso.campana}
              </p>
            </div>

            <div className="px-3">
              <p className="text-[10px] font-medium text-[#8490a2]">
                Puesto
              </p>
              <p className="mt-0.5 text-[11px] font-bold text-[#243650]">
                {proceso.puesto}
              </p>
            </div>
          </div>

          {/* Equipo asignado */}
          <div className="mb-2 mt-5 flex items-center justify-between">
            <h3 className="text-[12px] font-bold text-[#243650]">
              Equipo asignado
            </h3>

            <span className="text-[10px] font-medium text-[#8993a2]">
              {proceso.responsables.length} responsables
            </span>
          </div>

          <div className="dashboard-scrollbar overflow-x-auto rounded-lg border border-[#e7eaf1]">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="h-9 bg-[#f0f2f9] text-[10px] font-bold text-[#738096]">
                  <th className="px-3">Nombre</th>
                  <th className="px-3">Cargo / rol</th>
                  <th className="px-3">Correo</th>
                  <th className="px-3">Teléfono</th>
                  <th className="px-3 text-center">Principal</th>
                </tr>
              </thead>

              <tbody>
                {proceso.responsables.map((responsable) => (
                  <tr
                    key={responsable.id}
                    className="h-10 border-b border-[#edf0f5] text-[10px] text-[#34445b] last:border-0 even:bg-[#fafbff]"
                  >
                    <td className="px-3">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eef0ff] text-[9px] font-bold text-[#5145e7]">
                          {responsable.nombre.charAt(0)}
                        </span>

                        <span className="font-medium">
                          {responsable.nombre}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 whitespace-nowrap">
                      {responsable.cargo}
                    </td>

                    <td className="px-3 whitespace-nowrap">
                      {responsable.correo}
                    </td>

                    <td className="px-3 whitespace-nowrap">
                      {responsable.telefono}
                    </td>

                    <td className="px-3 text-center">
                      {responsable.principal ? (
                        <span className="inline-flex rounded-md bg-[#ddf4e8] px-2.5 py-1 text-[9px] font-bold text-[#16834b]">
                          Principal
                        </span>
                      ) : (
                        <span className="inline-flex rounded-md bg-[#edf0f5] px-2.5 py-1 text-[9px] font-bold text-[#778195]">
                          No
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pie */}
        <div className="flex items-center justify-between gap-3 border-t border-[#edf0f5] px-5 py-3">
          <p className="text-[10px] font-medium text-[#8a95a5]">
            Personas vinculadas a este proceso.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg bg-[#4545f5] px-5 text-[11px] font-bold text-white transition hover:bg-[#3939dc]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   COMPONENTE DE ESTADO DE FILTROS
========================================================= */

function FiltroEstado({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[10px] font-semibold text-[#69758b]">
        {label}
      </span>

      <span className="relative block">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-[38px] w-full appearance-none rounded-lg border border-[#e1e4ef] bg-white px-3 pr-8 text-[11px] font-medium text-[#34445b] outline-none transition focus:border-[#5145e7]"
        >
          <option value="">Todos los estados</option>

          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={13}
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7b8799]"
        />
      </span>
    </label>
  );
}

/* =========================================================
   PÁGINA CRONOGRAMA
========================================================= */

export default function CronogramaPage() {
  const { showToast } = useToast();

  const [procesos] = useState<Proceso[]>(procesosIniciales);

  /* Búsqueda */
  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");

  /* Periodo */
  const [periodoInicio, setPeriodoInicio] = useState("");
  const [periodoFin, setPeriodoFin] = useState("");

  const [periodoAplicado, setPeriodoAplicado] = useState({
    inicio: "",
    fin: "",
  });

  /* Estados */
  const [estadoSeleccion, setEstadoSeleccion] = useState("");
  const [estadoCapacitacion, setEstadoCapacitacion] = useState("");
  const [estadoSeguimiento, setEstadoSeguimiento] = useState("");

  const [estadosAplicados, setEstadosAplicados] = useState({
    seleccion: "",
    capacitacion: "",
    seguimiento: "",
  });

  /* Filtros de encabezado */
  const [filtrosExcel, setFiltrosExcel] = useState<FiltroExcel>({
    cliente: null,
    campana: null,
    puesto: null,
  });

  /* Paginación */
  const [pagina, setPagina] = useState(1);
  const [porPagina, setPorPagina] = useState(20);

  /* Modal de responsables */
  const [procesoSeleccionado, setProcesoSeleccionado] =
    useState<Proceso | null>(null);

  /* =====================================================
     APLICAR FILTROS GENERALES
  ===================================================== */

  function buscarProcesos(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setBusquedaAplicada(busqueda.trim());

    setPeriodoAplicado({
      inicio: periodoInicio,
      fin: periodoFin,
    });

    setEstadosAplicados({
      seleccion: estadoSeleccion,
      capacitacion: estadoCapacitacion,
      seguimiento: estadoSeguimiento,
    });

    setPagina(1);
  }

  /* =====================================================
     LIMPIAR FILTROS
  ===================================================== */

  function limpiarFiltros() {
    setBusqueda("");
    setBusquedaAplicada("");

    setPeriodoInicio("");
    setPeriodoFin("");

    setPeriodoAplicado({
      inicio: "",
      fin: "",
    });

    setEstadoSeleccion("");
    setEstadoCapacitacion("");
    setEstadoSeguimiento("");

    setEstadosAplicados({
      seleccion: "",
      capacitacion: "",
      seguimiento: "",
    });

    setFiltrosExcel({
      cliente: null,
      campana: null,
      puesto: null,
    });

    setPagina(1);
  }

    /* =====================================================
        FILTROS GENERALES
        Búsqueda, periodo y estados.
    ===================================================== */

    const registrosBase = useMemo(() => {
        const texto = normalizar(busquedaAplicada);

        return procesos.filter((proceso) => {
            // Búsqueda general
            const coincideBusqueda =
            !texto ||
            normalizar(
                [
                proceso.codigo,
                proceso.semana,
                proceso.cliente,
                proceso.campana,
                proceso.puesto,
                proceso.modalidad,
                proceso.lugar,
                ...proceso.responsables.map(
                    (responsable) =>
                    `${responsable.nombre} ${responsable.cargo} ${responsable.correo}`,
                ),
                ].join(" "),
            ).includes(texto);

            // Periodo de selección
            const mesInicio = proceso.fechaInicioSeleccion.slice(0, 7);

            const coincidePeriodo =
            (!periodoAplicado.inicio ||
                mesInicio >= periodoAplicado.inicio) &&
            (!periodoAplicado.fin ||
                mesInicio <= periodoAplicado.fin);

            // Estados
            const coincideSeleccion =
            !estadosAplicados.seleccion ||
            proceso.estadoSeleccion === estadosAplicados.seleccion;

            const coincideCapacitacion =
            !estadosAplicados.capacitacion ||
            proceso.estadoCapacitacion === estadosAplicados.capacitacion;

            const coincideSeguimiento =
            !estadosAplicados.seguimiento ||
            proceso.estadoSeguimiento === estadosAplicados.seguimiento;

            return (
            coincideBusqueda &&
            coincidePeriodo &&
            coincideSeleccion &&
            coincideCapacitacion &&
            coincideSeguimiento
            );
        });
        }, [
        procesos,
        busquedaAplicada,
        periodoAplicado,
        estadosAplicados,
    ]);

    /* =====================================================
    OPCIONES DINÁMICAS DE FILTROS CRUZADOS
    ===================================================== */

    const opcionesDisponibles = useMemo(() => {
        const columnas: (keyof FiltroExcel)[] = [
            "cliente",
            "campana",
            "puesto",
        ];

        function obtenerOpcionesCompatibles(
            campo: keyof FiltroExcel,
        ): string[] {
            // Se consideran las restricciones de las otras dos columnas.
            const compatibles = registrosBase.filter((proceso) => {
            return columnas.every((otraColumna) => {
                // No aplicar el filtro de la propia columna.
                if (otraColumna === campo) return true;

                const seleccion = filtrosExcel[otraColumna];

                // Sin selección: no restringe los resultados.
                if (seleccion === null) return true;

                // Respetar las selecciones de las otras columnas.
                return seleccion.includes(proceso[otraColumna]);
            });
            });

            return Array.from(
            new Set(compatibles.map((proceso) => proceso[campo])),
            ).sort((a, b) => a.localeCompare(b, "es"));
        }

        return {
            cliente: obtenerOpcionesCompatibles("cliente"),
            campana: obtenerOpcionesCompatibles("campana"),
            puesto: obtenerOpcionesCompatibles("puesto"),
        };
    }, [registrosBase, filtrosExcel]);

    /* =====================================================
    RESULTADO FINAL DE LOS TRES FILTROS
    ===================================================== */

    const registrosFiltrados = useMemo(() => {
    return registrosBase.filter((proceso) => {
        const coincideCliente =
        filtrosExcel.cliente === null ||
        filtrosExcel.cliente.includes(proceso.cliente);

        const coincideCampana =
        filtrosExcel.campana === null ||
        filtrosExcel.campana.includes(proceso.campana);

        const coincidePuesto =
        filtrosExcel.puesto === null ||
        filtrosExcel.puesto.includes(proceso.puesto);

        return (
        coincideCliente &&
        coincideCampana &&
        coincidePuesto
        );
    });
    }, [registrosBase, filtrosExcel]);

  /* =====================================================
     PAGINACIÓN
  ===================================================== */

  const totalPaginas = Math.max(
    1,
    Math.ceil(registrosFiltrados.length / porPagina),
  );

  const paginaActual = Math.min(pagina, totalPaginas);

  const inicio = (paginaActual - 1) * porPagina;

  const registrosVisibles = registrosFiltrados.slice(
    inicio,
    inicio + porPagina,
  );

  function cambiarFiltroExcel(
    campo: keyof FiltroExcel,
    valores: string[] | null,
  ) {
    setFiltrosExcel((previous) => ({
      ...previous,
      [campo]: valores,
    }));

    setPagina(1);
  }

  /* =====================================================
     RESPONSABLES QUE COINCIDEN CON LA BÚSQUEDA
  ===================================================== */

  function responsablesCoincidentes(proceso: Proceso) {
    const texto = normalizar(busquedaAplicada);

    if (!texto) return [];

    return proceso.responsables.filter((responsable) =>
      normalizar(
        `${responsable.nombre} ${responsable.cargo} ${responsable.correo}`,
      ).includes(texto),
    );
  }

  /* =====================================================
     INTERFAZ
  ===================================================== */

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[2100px] space-y-3 p-4 lg:p-6">

        {/* =================================================
            ENCABEZADO
        ================================================= */}

        <div>
          <Migas
            enlaces={[
              {
                texto: "Cronograma de procesos",
                href: "/cronograma",
              },
            ]}
            actual="Cronograma"
          />

          <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-[var(--font-display)] text-[25px] font-bold leading-tight tracking-[-0.045em] text-[#14274a]">
                Cronograma de procesos
              </h1>

              <p className="mt-1 text-[12px] font-medium text-[#8490a2]">
                Consulta y organiza la planificación de los procesos de selección.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                showToast({
                  type: "info",
                  title: "Nuevo proceso",
                  description:
                    "El formulario de creación de procesos se desarrollará en la siguiente etapa.",
                })
              }
              className="flex h-[40px] items-center gap-2 rounded-lg bg-[#4545f5] px-4 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#3636d9]"
            >
              <Plus size={16} />
              Nuevo proceso
            </button>
          </div>
        </div>

        {/* Navegación entre las tres vistas */}
        <CronogramaTabs active="cronograma" />

        {/* =================================================
            FILTROS GENERALES
        ================================================= */}

        <form
          onSubmit={buscarProcesos}
          className="rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(69,69,245,0.04)]"
        >
          <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(190px,1.2fr)_minmax(225px,1fr)_minmax(150px,.75fr)_minmax(150px,.75fr)_minmax(150px,.75fr)_110px]">

            {/* Buscar */}
            <label className="block min-w-0">
              <span className="mb-1.5 block text-[10px] font-semibold text-[#69758b]">
                Buscar
              </span>

              <input
                type="search"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                placeholder="Nombre, apellidos, ID"
                className="h-[38px] w-full rounded-lg border border-[#e1e4ef] bg-white px-3 text-[11px] font-medium text-[#34445b] outline-none transition placeholder:text-[#8993a2] focus:border-[#5145e7]"
              />
            </label>

            {/* Periodo */}
            <div className="min-w-0">
              <span className="mb-1.5 block text-[10px] font-semibold text-[#69758b]">
                Periodo
              </span>

              <div className="flex h-[38px] items-center gap-1 rounded-lg border border-[#e1e4ef] bg-white px-2">
                <input
                  type="month"
                  aria-label="Mes inicial"
                  value={periodoInicio}
                  max={periodoFin || undefined}
                  onChange={(event) =>
                    setPeriodoInicio(event.target.value)
                  }
                  className="min-w-0 w-full bg-transparent text-[10px] text-[#34445b] outline-none"
                />

                <span className="text-[10px] text-[#8490a2]">–</span>

                <input
                  type="month"
                  aria-label="Mes final"
                  value={periodoFin}
                  min={periodoInicio || undefined}
                  onChange={(event) =>
                    setPeriodoFin(event.target.value)
                  }
                  className="min-w-0 w-full bg-transparent text-[10px] text-[#34445b] outline-none"
                />
              </div>
            </div>

            {/* Estado selección */}
            <FiltroEstado
              label="Estado de selección"
              value={estadoSeleccion}
              options={[
                "Terminado",
                "En curso",
                "Planificado",
              ]}
              onChange={setEstadoSeleccion}
            />

            {/* Estado capacitación */}
            <FiltroEstado
              label="Estado de capacitación"
              value={estadoCapacitacion}
              options={[
                "Finalizado",
                "En curso",
                "Programado",
              ]}
              onChange={setEstadoCapacitacion}
            />

            {/* Estado seguimiento */}
            <FiltroEstado
              label="Estado de seguimiento"
              value={estadoSeguimiento}
              options={[
                "Por facturar",
                "En proceso",
                "Sin iniciar",
              ]}
              onChange={setEstadoSeguimiento}
            />

            {/* Buscar */}
            <button
              type="submit"
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg bg-[#4545f5] px-4 text-[11px] font-bold text-white transition hover:bg-[#3636d9]"
            >
              <Search size={17} />
              Buscar
            </button>
          </div>

          {/* Filtros activos */}
          {(busquedaAplicada ||
            periodoAplicado.inicio ||
            periodoAplicado.fin ||
            estadosAplicados.seleccion ||
            estadosAplicados.capacitacion ||
            estadosAplicados.seguimiento ||
            filtrosExcel.cliente !== null ||
            filtrosExcel.campana !== null ||
            filtrosExcel.puesto !== null) && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#edf0f5] pt-3">
              <p className="text-[10px] font-medium text-[#8490a2]">
                Filtros aplicados: {registrosFiltrados.length} procesos encontrados
              </p>

              <button
                type="button"
                onClick={limpiarFiltros}
                className="flex items-center gap-1.5 text-[10px] font-bold text-[#5743e8] hover:underline"
              >
                <X size={12} />
                Limpiar filtros
              </button>
            </div>
          )}
        </form>

        {/* =================================================
            TABLA DE PROCESOS
        ================================================= */}

        <section className="rounded-xl bg-white p-3 shadow-[0_4px_30px_rgba(69,69,245,0.06)] lg:p-4">

          {/* Título */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[13px] font-bold tracking-[-0.025em] text-[#14274a]">
              Planificación de procesos
            </h2>

            <div className="flex items-center gap-2 text-[10px] text-[#8490a2]">
              <Filter size={12} />
              <span>Filtra por Cliente, Campaña o Puesto desde los encabezados.</span>
            </div>
          </div>

          {/* Contenedor horizontal */}
          <div className="dashboard-scrollbar overflow-x-auto rounded-lg">
            <table className="w-full min-w-[2450px] border-collapse text-left text-[10px] text-[#34445b]">

              {/* Cabecera */}
              <thead className="sticky top-0 z-10 bg-[#eef0fa] text-[#34445b]">
                <tr className="h-[36px]">
                  <th className="w-[130px] whitespace-nowrap px-2 text-center font-bold">
                    Código
                  </th>

                  <th className="w-[85px] whitespace-nowrap px-2 text-center font-bold">
                    Semana
                  </th>

                  <th className="w-[140px] px-2 text-center font-bold">
                    <div className="flex justify-center">
                      <ExcelColumnFilter
                        titulo="Cliente"
                        opciones={opcionesDisponibles.cliente}
                        seleccionados={filtrosExcel.cliente}
                        onChange={(values) =>
                          cambiarFiltroExcel("cliente", values)
                        }
                      />
                    </div>
                  </th>

                  <th className="w-[150px] px-2 text-center font-bold">
                    <div className="flex justify-center">
                      <ExcelColumnFilter
                        titulo="Campaña"
                        opciones={opcionesDisponibles.campana}
                        seleccionados={filtrosExcel.campana}
                        onChange={(values) =>
                          cambiarFiltroExcel("campana", values)
                        }
                      />
                    </div>
                  </th>

                  <th className="w-[185px] px-2 text-center font-bold">
                    <div className="flex justify-center">
                      <ExcelColumnFilter
                        titulo="Puesto"
                        opciones={opcionesDisponibles.puesto}
                        seleccionados={filtrosExcel.puesto}
                        onChange={(values) =>
                          cambiarFiltroExcel("puesto", values)
                        }
                      />
                    </div>
                  </th>

                  <th className="w-[115px] whitespace-nowrap px-2 text-center font-bold">
                    Responsable
                  </th>

                  <th className="w-[95px] whitespace-nowrap px-2 text-center font-bold">
                    Modalidad
                  </th>

                  <th className="w-[90px] whitespace-nowrap px-2 text-center font-bold">
                    Lugar
                  </th>

                  <th className="w-[65px] whitespace-nowrap px-2 text-center font-bold">
                    Vacantes
                  </th>

                  <th className="w-[80px] whitespace-nowrap px-2 text-center font-bold">
                    Meta lista
                  </th>

                  <th className="w-[80px] whitespace-nowrap px-2 text-center font-bold">
                    Meta real
                  </th>

                  <th className="w-[115px] px-2 text-center font-bold">
                    <span className="block leading-tight">
                      Fecha Inicio
                      <br />
                      Selección
                    </span>
                  </th>

                  <th className="w-[115px] px-2 text-center font-bold">
                    <span className="block leading-tight">
                      Fecha Fin
                      <br />
                      Selección
                    </span>
                  </th>

                  <th className="w-[120px] px-2 text-center font-bold">
                    Estado de selección
                  </th>

                  <th className="w-[105px] px-2 text-center font-bold">
                    Fecha charla
                  </th>

                  <th className="w-[120px] px-2 text-center font-bold">
                    <span className="block leading-tight">
                      Fecha inicio
                      <br />
                      capacitación
                    </span>
                  </th>

                  <th className="w-[120px] px-2 text-center font-bold">
                    <span className="block leading-tight">
                      Fecha fin
                      <br />
                      capacitación
                    </span>
                  </th>

                  <th className="w-[130px] px-2 text-center font-bold">
                    Estado de capacitación
                  </th>

                  <th className="w-[120px] px-2 text-center font-bold">
                    <span className="block leading-tight">
                      Fecha inicio
                      <br />
                      seguimiento
                    </span>
                  </th>

                  <th className="w-[120px] px-2 text-center font-bold">
                    <span className="block leading-tight">
                      Fecha fin
                      <br />
                      seguimiento
                    </span>
                  </th>

                  <th className="w-[125px] px-2 text-center font-bold">
                    Estado de seguimiento
                  </th>
                </tr>
              </thead>

              {/* Filas */}
              <tbody>
                {registrosVisibles.map((proceso) => {
                  const responsablesCoinciden =
                    responsablesCoincidentes(proceso);

                  return (
                    <tr
                      key={proceso.id}
                      className="h-[34px] border-b border-[#edf0f5] transition-colors even:bg-[#fafbff] hover:bg-[#f1f2ff]"
                    >
                      {/* Código */}
                      <td className="whitespace-nowrap px-2 text-center font-bold text-[#343bcc]">
                        {proceso.codigo}
                      </td>

                      {/* Semana */}
                      <td className="whitespace-nowrap px-2 text-center">
                        {proceso.semana}
                      </td>

                      {/* Cliente */}
                      <td className="whitespace-nowrap px-2">
                        {proceso.cliente}
                      </td>

                      {/* Campaña */}
                      <td className="whitespace-nowrap px-2">
                        {proceso.campana}
                      </td>

                      {/* Puesto */}
                      <td className="whitespace-nowrap px-2">
                        {proceso.puesto}
                      </td>

                      {/* Responsable */}
                      <td className="px-2 text-center">
                        {busquedaAplicada &&
                        responsablesCoinciden.length > 0 ? (
                          <div className="space-y-0.5">
                            {responsablesCoinciden.map((responsable) => (
                              <p
                                key={responsable.id}
                                className="whitespace-nowrap font-medium text-[#34445b]"
                              >
                                {responsable.nombre}
                              </p>
                            ))}
                          </div>
                        ) : (
                          <button
                            type="button"
                            title="Ver responsables del proceso"
                            aria-label={`Ver responsables de ${proceso.codigo}`}
                            onClick={() =>
                              setProcesoSeleccionado(proceso)
                            }
                            className="inline-flex h-7 w-8 items-center justify-center rounded-md text-[#26364d] transition hover:bg-[#e8eaff] hover:text-[#5145e7]"
                          >
                            <Eye size={16} strokeWidth={2} />
                          </button>
                        )}
                      </td>

                      {/* Modalidad */}
                      <td className="whitespace-nowrap px-2 text-center">
                        {proceso.modalidad}
                      </td>

                      {/* Lugar */}
                      <td className="whitespace-nowrap px-2 text-center">
                        {proceso.lugar}
                      </td>

                      {/* Vacantes */}
                      <td className="px-2 text-center tabular-nums">
                        {proceso.vacantes}
                      </td>

                      {/* Meta lista */}
                      <td className="px-2 text-center tabular-nums">
                        {proceso.metaLista}
                      </td>

                      {/* Meta real */}
                      <td className="px-2 text-center tabular-nums">
                        {proceso.metaReal}
                      </td>

                      {/* Fecha inicio selección */}
                      <td className="whitespace-nowrap px-2 text-center tabular-nums">
                        {mostrarFecha(proceso.fechaInicioSeleccion)}
                      </td>

                      {/* Fecha fin selección */}
                      <td className="whitespace-nowrap px-2 text-center tabular-nums">
                        {mostrarFecha(proceso.fechaFinSeleccion)}
                      </td>

                      {/* Estado selección */}
                      <td className="px-2 text-center">
                        <EstadoSeleccionBadge
                          estado={proceso.estadoSeleccion}
                        />
                      </td>

                      {/* Fecha charla */}
                      <td className="whitespace-nowrap px-2 text-center tabular-nums">
                        {mostrarFecha(proceso.fechaCharla)}
                      </td>

                      {/* Inicio capacitación */}
                      <td className="whitespace-nowrap px-2 text-center tabular-nums">
                        {mostrarFecha(proceso.fechaInicioCapacitacion)}
                      </td>

                      {/* Fin capacitación */}
                      <td className="whitespace-nowrap px-2 text-center tabular-nums">
                        {mostrarFecha(proceso.fechaFinCapacitacion)}
                      </td>

                      {/* Estado capacitación */}
                      <td className="px-2 text-center">
                        <EstadoCapacitacionBadge
                          estado={proceso.estadoCapacitacion}
                        />
                      </td>

                      {/* Inicio seguimiento */}
                      <td className="whitespace-nowrap px-2 text-center tabular-nums">
                        {mostrarFecha(proceso.fechaInicioSeguimiento)}
                      </td>

                      {/* Fin seguimiento */}
                      <td className="whitespace-nowrap px-2 text-center tabular-nums">
                        {mostrarFecha(proceso.fechaFinSeguimiento)}
                      </td>

                      {/* Estado seguimiento */}
                      <td className="px-2 text-center">
                        <EstadoSeguimientoBadge
                          estado={proceso.estadoSeguimiento}
                        />
                      </td>
                    </tr>
                  );
                })}

                {registrosVisibles.length === 0 && (
                  <tr>
                    <td
                      colSpan={21}
                      className="h-28 text-center text-[12px] font-medium text-[#8993a2]"
                    >
                      No se encontraron procesos con los filtros seleccionados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* =================================================
              PIE Y PAGINACIÓN
          ================================================= */}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">

            {/* Contador */}
            <p className="text-[10px] font-medium text-[#66728b]" aria-live="polite">
              {registrosFiltrados.length > 0 ? (
                <>
                  Mostrando{" "}
                  <strong>{inicio + 1}–{inicio + registrosVisibles.length}</strong>{" "}
                  de <strong>{registrosFiltrados.length}</strong> registros
                </>
              ) : (
                "Mostrando 0 registros"
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4">

              {/* Filas por página */}
              <label className="flex items-center gap-2 text-[10px] font-medium text-[#8490a2]">
                Filas por página

                <select
                  value={porPagina}
                  onChange={(event) => {
                    setPorPagina(Number(event.target.value));
                    setPagina(1);
                  }}
                  className="h-8 rounded-lg border border-[#e0e4ef] bg-white px-2 text-[10px] font-semibold text-[#34445b] outline-none focus:border-[#5145e7]"
                >
                  <option value={20}>20</option>
                  <option value={40}>40</option>
                  <option value={60}>60</option>
                </select>
              </label>

              {/* Paginación */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Página anterior"
                  disabled={paginaActual <= 1}
                  onClick={() => setPagina((previous) => previous - 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e0e4ef] bg-white text-[#536176] transition hover:bg-[#eef0ff] disabled:opacity-35"
                >
                  <ChevronLeft size={15} />
                </button>

                {Array.from(
                  { length: totalPaginas },
                  (_, index) => index + 1,
                )
                  .filter(
                    (number) =>
                      number === 1 ||
                      number === totalPaginas ||
                      Math.abs(number - paginaActual) <= 1,
                  )
                  .map((number, index, array) => (
                    <span key={number} className="contents">
                      {index > 0 && array[index - 1] !== number - 1 && (
                        <span className="px-1 text-[10px] text-[#8993a2]">
                          …
                        </span>
                      )}

                      <button
                        type="button"
                        aria-label={`Ir a página ${number}`}
                        aria-current={
                          number === paginaActual ? "page" : undefined
                        }
                        onClick={() => setPagina(number)}
                        className={`flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-[10px] font-bold transition ${
                          number === paginaActual
                            ? "border-[#5145e7] bg-[#e9eaff] text-[#4545df]"
                            : "border-[#e0e4ef] bg-white text-[#536176] hover:bg-[#eef0ff]"
                        }`}
                      >
                        {number}
                      </button>
                    </span>
                  ))}

                <button
                  type="button"
                  aria-label="Página siguiente"
                  disabled={paginaActual >= totalPaginas}
                  onClick={() => setPagina((previous) => previous + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e0e4ef] bg-white text-[#536176] transition hover:bg-[#eef0ff] disabled:opacity-35"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =================================================
          MODAL RESPONSABLES
      ================================================= */}

      {procesoSeleccionado && (
        <ResponsablesModal
          proceso={procesoSeleccionado}
          onClose={() => setProcesoSeleccionado(null)}
        />
      )}
    </div>
  );
}