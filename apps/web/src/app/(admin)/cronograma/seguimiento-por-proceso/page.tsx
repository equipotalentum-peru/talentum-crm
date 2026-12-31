"use client";

import { useMemo, useState, type FormEvent } from "react";

import {
  CalendarDays,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Migas } from "@/components/campanas/ui";
import { CronogramaTabs } from "../cronograma-tabs";

/* =========================================================
   TIPOS
========================================================= */

type RegistroProceso = {
  id: number;
  codigo: string;
  psicologo: string;
  cliente: string;
  campana: string;
  puesto: string;
  fecha: string;
  convocados: number;
  metaAptos: number;
  resultadoAptos: number;
  asistenciaDia1: number;
  asistenciaDia5: number;
  ingresados: number;
  permanencia: (number | null)[];
};

type Filtros = {
  cliente: string;
  campana: string;
  puesto: string;
  psicologo: string;
};

type CampoFiltro = keyof Filtros;

/* =========================================================
   DATOS DE DEMOSTRACIÓN
========================================================= */

const datosBase = [
  {
    psicologo: "Victoria Salazar",
    cliente: "Konecta",
    campana: "Portabilidad",
    puesto: "Asesor de portabilidad",
    convocados: 24,
    meta: 20,
    aptos: 20,
    dia1: 18,
    dia5: 16,
    ingresos: 15,
    permanencia: [15, 14, 13, 12, null, 11],
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Asesoría",
    puesto: "Asesor telefónico",
    convocados: 24,
    meta: 21,
    aptos: 14,
    dia1: 12,
    dia5: 10,
    ingresos: 9,
    permanencia: [9, 8, 7, 6, null, 12],
  },
  {
    psicologo: "Luis Mendoza",
    cliente: "Entel",
    campana: "Asesoría",
    puesto: "Asesor de chat",
    convocados: 24,
    meta: 22,
    aptos: 17,
    dia1: 15,
    dia5: 13,
    ingresos: 12,
    permanencia: [12, 11, 10, 9, null, 12],
  },
  {
    psicologo: "Carlos Rivas",
    cliente: "Claro",
    campana: "Asesoría",
    puesto: "Asesor comercial",
    convocados: 24,
    meta: 23,
    aptos: 20,
    dia1: 18,
    dia5: 16,
    ingresos: 15,
    permanencia: [15, 14, 13, 12, null, 11],
  },
  {
    psicologo: "Lucía Pérez",
    cliente: "Niubiz",
    campana: "Atención",
    puesto: "Ejecutivo de atención",
    convocados: 27,
    meta: 24,
    aptos: 23,
    dia1: 21,
    dia5: 19,
    ingresos: 18,
    permanencia: [18, 17, 16, 15, null, 18],
  },
  {
    psicologo: "Jorge Medina",
    cliente: "Mi Banco",
    campana: "Soporte",
    puesto: "Soporte al cliente",
    convocados: 24,
    meta: 25,
    aptos: 17,
    dia1: 15,
    dia5: 13,
    ingresos: 12,
    permanencia: [12, 11, 10, 9, null, 8],
  },
  {
    psicologo: "Victoria Salazar",
    cliente: "Konecta",
    campana: "Analista",
    puesto: "Analista de operaciones",
    convocados: 24,
    meta: 26,
    aptos: 20,
    dia1: 18,
    dia5: 16,
    ingresos: 15,
    permanencia: [15, 14, 13, 12, null, 15],
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Portabilidad",
    puesto: "Asesor de portabilidad",
    convocados: 28,
    meta: 27,
    aptos: 26,
    dia1: 21,
    dia5: 22,
    ingresos: 21,
    permanencia: [21, 20, 19, 15, null, 21],
  },
  {
    psicologo: "Luis Mendoza",
    cliente: "Entel",
    campana: "Asesoría",
    puesto: "Asesor telefónico",
    convocados: 29,
    meta: 28,
    aptos: 26,
    dia1: 24,
    dia5: 22,
    ingresos: 21,
    permanencia: [21, 20, 19, null, null, 21],
  },
  {
    psicologo: "Carlos Rivas",
    cliente: "Claro",
    campana: "Asesoría",
    puesto: "Asesor de chat",
    convocados: 29,
    meta: 29,
    aptos: 29,
    dia1: 27,
    dia5: 25,
    ingresos: 24,
    permanencia: [24, 23, 22, null, null, 20],
  },
  {
    psicologo: "Lucía Pérez",
    cliente: "Niubiz",
    campana: "Atención",
    puesto: "Asesor comercial",
    convocados: 29,
    meta: 30,
    aptos: 23,
    dia1: 21,
    dia5: 19,
    ingresos: 18,
    permanencia: [18, 17, 16, null, null, 18],
  },
  {
    psicologo: "Jorge Medina",
    cliente: "Mi Banco",
    campana: "Soporte",
    puesto: "Ejecutivo de atención",
    convocados: 24,
    meta: 20,
    aptos: 15,
    dia1: 13,
    dia5: 11,
    ingresos: 10,
    permanencia: [10, 9, 8, null, null, 10],
  },
  {
    psicologo: "Victoria Salazar",
    cliente: "Konecta",
    campana: "Soporte",
    puesto: "Soporte al cliente",
    convocados: 22,
    meta: 21,
    aptos: 18,
    dia1: 16,
    dia5: 14,
    ingresos: 13,
    permanencia: [13, 12, 11, null, null, 9],
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Analista",
    puesto: "Analista de operaciones",
    convocados: 24,
    meta: 22,
    aptos: 21,
    dia1: 19,
    dia5: 17,
    ingresos: 16,
    permanencia: [16, 15, 14, null, null, 16],
  },
  {
    psicologo: "Luis Mendoza",
    cliente: "Entel",
    campana: "Portabilidad",
    puesto: "Asesor de portabilidad",
    convocados: 20,
    meta: 23,
    aptos: 15,
    dia1: 13,
    dia5: 11,
    ingresos: 10,
    permanencia: [10, 9, null, null, null, 10],
  },
  {
    psicologo: "Carlos Rivas",
    cliente: "Claro",
    campana: "Asesoría",
    puesto: "Asesor telefónico",
    convocados: 21,
    meta: 24,
    aptos: 18,
    dia1: 16,
    dia5: 14,
    ingresos: 13,
    permanencia: [13, 12, null, null, null, 13],
  },
  {
    psicologo: "Lucía Pérez",
    cliente: "Niubiz",
    campana: "Atención",
    puesto: "Ejecutivo de atención",
    convocados: 25,
    meta: 25,
    aptos: 24,
    dia1: 22,
    dia5: 20,
    ingresos: 19,
    permanencia: [19, 18, null, null, null, 12],
  },
  {
    psicologo: "Jorge Medina",
    cliente: "Mi Banco",
    campana: "Asesoría",
    puesto: "Asesor comercial",
    convocados: 28,
    meta: 26,
    aptos: 24,
    dia1: 22,
    dia5: 20,
    ingresos: 19,
    permanencia: [19, 18, null, null, null, 12],
  },
  {
    psicologo: "Victoria Salazar",
    cliente: "Konecta",
    campana: "Atención",
    puesto: "Ejecutivo de atención",
    convocados: 30,
    meta: 27,
    aptos: 27,
    dia1: 25,
    dia5: 23,
    ingresos: 22,
    permanencia: [22, 21, null, null, null, 10],
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Soporte",
    puesto: "Soporte al cliente",
    convocados: 25,
    meta: 28,
    aptos: 21,
    dia1: 19,
    dia5: 17,
    ingresos: 16,
    permanencia: [16, 15, null, null, null, 11],
  },
];

/* =========================================================
   GENERAR 60 REGISTROS DE EJEMPLO
========================================================= */

function generarRegistros(): RegistroProceso[] {
  return Array.from({ length: 60 }, (_, index) => {
    const base = datosBase[index % datosBase.length];

    const bloque = Math.floor(index / datosBase.length);

    const variacion = bloque * 2;

    const fecha = new Date(2026, 9, 5 + index * 2);

    return {
      id: index + 1,
      codigo: `PR-${String(index + 1).padStart(3, "0")}`,
      psicologo: base.psicologo,
      cliente: base.cliente,
      campana: base.campana,
      puesto: base.puesto,
      fecha: fecha.toISOString().slice(0, 10),
      convocados: base.convocados + variacion,
      metaAptos: base.meta,
      resultadoAptos: Math.max(0, base.aptos - bloque),
      asistenciaDia1: Math.max(0, base.dia1 - bloque),
      asistenciaDia5: Math.max(0, base.dia5 - bloque),
      ingresados: Math.max(0, base.ingresos - bloque),
      permanencia: base.permanencia.map((valor) =>
        valor === null ? null : Math.max(0, valor - bloque),
      ),
    };
  });
}

const registros = generarRegistros();

/* =========================================================
   UTILIDADES
========================================================= */

function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function porcentaje(valor: number, total: number) {
  if (total <= 0) return 0;
  return Math.round((valor / total) * 100);
}

function colorPorcentaje(valor: number) {
  if (valor >= 90) {
    return "bg-[#ddf4e8] text-[#16834b]";
  }

  if (valor >= 60) {
    return "bg-[#fff0d8] text-[#a66b13]";
  }

  return "bg-[#f8dada] text-[#b83b3b]";
}

function opcionesDe(
  campo: CampoFiltro,
  filtros: Filtros,
) {
  const otrosCampos = (
    Object.keys(filtros) as CampoFiltro[]
  ).filter((otro) => otro !== campo);

  const compatibles = registros.filter((registro) =>
    otrosCampos.every((otro) => {
      const seleccionado = filtros[otro];

      return (
        !seleccionado ||
        registro[otro] === seleccionado
      );
    }),
  );

  return [
    ...new Set(compatibles.map((registro) => registro[campo])),
  ].sort((a, b) => a.localeCompare(b, "es"));
}

/* =========================================================
   SELECTOR DE FILTROS
========================================================= */

function FiltroSelect({
  label,
  value,
  options,
  allLabel,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  allLabel: string;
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
          <option value="">{allLabel}</option>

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
   BADGE DE PORCENTAJE
========================================================= */

function PorcentajeBadge({ valor }: { valor: number }) {
  return (
    <span
      className={`inline-flex min-w-[45px] justify-center rounded px-2 py-1 text-[9px] font-bold ${colorPorcentaje(valor)}`}
    >
      {valor}%
    </span>
  );
}

/* =========================================================
   PÁGINA
========================================================= */

export default function SeguimientoPorProcesoPage() {
  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");

  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const [filtros, setFiltros] = useState<Filtros>({
    cliente: "",
    campana: "",
    puesto: "",
    psicologo: "",
  });

  const [filtrosAplicados, setFiltrosAplicados] = useState<Filtros>({
    cliente: "",
    campana: "",
    puesto: "",
    psicologo: "",
  });

  const [periodoAplicado, setPeriodoAplicado] = useState({
    inicio: "",
    fin: "",
  });

  const [pagina, setPagina] = useState(1);
  const [filasPorPagina, setFilasPorPagina] = useState(20);

  /* =====================================================
     FILTROS DEPENDIENTES
  ===================================================== */

  const opciones = useMemo(
    () => ({
      cliente: opcionesDe("cliente", filtros),
      campana: opcionesDe("campana", filtros),
      puesto: opcionesDe("puesto", filtros),
      psicologo: opcionesDe("psicologo", filtros),
    }),
    [filtros],
  );

  function cambiarFiltro(campo: CampoFiltro, valor: string) {
    setFiltros((anteriores) => {
      const siguientes = {
        ...anteriores,
        [campo]: valor,
      };

      const campos = Object.keys(siguientes) as CampoFiltro[];

      const existeCoincidencia = () =>
        registros.some((registro) =>
          campos.every((key) => {
            return (
              !siguientes[key] ||
              registro[key] === siguientes[key]
            );
          }),
        );

      for (const otro of campos) {
        if (otro === campo || !siguientes[otro]) continue;

        if (!existeCoincidencia()) {
          siguientes[otro] = "";
        }
      }

      return siguientes;
    });
  }

  /* =====================================================
     APLICAR BÚSQUEDA
  ===================================================== */

  function buscar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setBusquedaAplicada(busqueda.trim());
    setFiltrosAplicados({ ...filtros });

    setPeriodoAplicado({
      inicio: fechaInicio,
      fin: fechaFin,
    });

    setPagina(1);
  }

  function limpiarFiltros() {
    setBusqueda("");
    setBusquedaAplicada("");

    setFechaInicio("");
    setFechaFin("");

    setFiltros({
      cliente: "",
      campana: "",
      puesto: "",
      psicologo: "",
    });

    setFiltrosAplicados({
      cliente: "",
      campana: "",
      puesto: "",
      psicologo: "",
    });

    setPeriodoAplicado({
      inicio: "",
      fin: "",
    });

    setPagina(1);
  }

  /* =====================================================
     RESULTADOS
  ===================================================== */

  const resultadosFiltrados = useMemo(() => {
    const texto = normalizar(busquedaAplicada);

    return registros.filter((registro) => {
      const coincideBusqueda =
        !texto ||
        normalizar(
          [
            registro.codigo,
            registro.psicologo,
            registro.cliente,
            registro.campana,
            registro.puesto,
          ].join(" "),
        ).includes(texto);

      const coincideFiltros = (
        Object.keys(filtrosAplicados) as CampoFiltro[]
      ).every((campo) => {
        return (
          !filtrosAplicados[campo] ||
          registro[campo] === filtrosAplicados[campo]
        );
      });

      const coincideFecha =
        (!periodoAplicado.inicio ||
          registro.fecha >= periodoAplicado.inicio) &&
        (!periodoAplicado.fin ||
          registro.fecha <= periodoAplicado.fin);

      return (
        coincideBusqueda &&
        coincideFiltros &&
        coincideFecha
      );
    });
  }, [busquedaAplicada, filtrosAplicados, periodoAplicado]);

  /* =====================================================
     PAGINACIÓN
  ===================================================== */

  const totalPaginas = Math.max(
    1,
    Math.ceil(resultadosFiltrados.length / filasPorPagina),
  );

  const paginaActual = Math.min(pagina, totalPaginas);

  const inicio = (paginaActual - 1) * filasPorPagina;

  const registrosVisibles = resultadosFiltrados.slice(
    inicio,
    inicio + filasPorPagina,
  );

  /* =====================================================
     TABLA
  ===================================================== */

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9ff] to-[#eceffe]">
      <div className="mx-auto max-w-[2100px] space-y-3 p-4 lg:p-6">

        {/* Encabezado */}
        <div>
          <Migas
            enlaces={[
              {
                texto: "Cronograma de procesos",
                href: "/cronograma",
              },
            ]}
            actual="Seguimiento por proceso"
          />

          <h1 className="mt-1 font-[var(--font-display)] text-[25px] font-bold leading-tight tracking-[-0.045em] text-[#14274a]">
            Cronograma de procesos
          </h1>

          <p className="mt-1 text-[12px] font-medium text-[#8490a2]">
            Consulta los resultados del equipo y sus metas por proceso de selección.
          </p>
        </div>

        <CronogramaTabs active="proceso" />

        {/* Filtros */}
        <form
          onSubmit={buscar}
          className="rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(69,69,245,0.04)]"
        >
          <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(190px,1.2fr)_minmax(210px,1fr)_repeat(4,minmax(135px,.8fr))_90px]">

            <label className="block min-w-0">
              <span className="mb-1.5 block text-[10px] font-semibold text-[#69758b]">
                Buscar
              </span>

              <input
                type="search"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                placeholder="Código, puesto o cliente..."
                className="h-[38px] w-full rounded-lg border border-[#e1e4ef] px-3 text-[11px] outline-none focus:border-[#5145e7]"
              />
            </label>

            <div className="min-w-0">
              <span className="mb-1.5 block text-[10px] font-semibold text-[#69758b]">
                Periodo
              </span>

              <div className="flex h-[38px] items-center gap-1 rounded-lg border border-[#e1e4ef] px-2">
                <CalendarDays size={14} className="shrink-0 text-[#8792a4]" />

                <input
                  type="date"
                  aria-label="Fecha inicial"
                  value={fechaInicio}
                  max={fechaFin || undefined}
                  onChange={(event) => setFechaInicio(event.target.value)}
                  className="min-w-0 w-1/2 text-[10px] outline-none"
                />

                <span className="text-[10px] text-[#8792a4]">–</span>

                <input
                  type="date"
                  aria-label="Fecha final"
                  value={fechaFin}
                  min={fechaInicio || undefined}
                  onChange={(event) => setFechaFin(event.target.value)}
                  className="min-w-0 w-1/2 text-[10px] outline-none"
                />
              </div>
            </div>

            <FiltroSelect
              label="Cliente / empresa"
              value={filtros.cliente}
              options={opciones.cliente}
              onChange={(value) => cambiarFiltro("cliente", value)}
              allLabel="Todos los clientes"
            />

            <FiltroSelect
              label="Campaña"
              value={filtros.campana}
              options={opciones.campana}
              onChange={(value) => cambiarFiltro("campana", value)}
              allLabel="Todas las campañas"
            />

            <FiltroSelect
              label="Puesto"
              value={filtros.puesto}
              options={opciones.puesto}
              onChange={(value) => cambiarFiltro("puesto", value)}
              allLabel="Todos los puestos"
            />

            <FiltroSelect
              label="Psicólogo"
              value={filtros.psicologo}
              options={opciones.psicologo}
              onChange={(value) => cambiarFiltro("psicologo", value)}
              allLabel="Todos los psicólogos"
            />

            <button
              type="submit"
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg bg-[#4545f5] px-3 text-[11px] font-bold text-white transition hover:bg-[#3636d9]"
            >
              <Search size={15} />
              Buscar
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#f0f1f6] pt-3 text-[10px] text-[#8993a2]">
            <span>
              {busquedaAplicada ||
              Object.values(filtrosAplicados).some(Boolean) ||
              periodoAplicado.inicio ||
              periodoAplicado.fin
                ? `Filtros aplicados: ${resultadosFiltrados.length} procesos encontrados`
                : "Vista general de resultados por proceso"}
            </span>

            <button
              type="button"
              onClick={limpiarFiltros}
              className="font-semibold text-[#5743e8] hover:underline"
            >
              × Limpiar filtros
            </button>
          </div>
        </form>

        {/* Tabla */}
        <section className="overflow-hidden rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(69,69,245,0.04)]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[12px] font-bold text-[#243650]">
              Resultados por proceso
            </h2>

            <span className="text-[10px] text-[#8993a2]">
              Datos de ejemplo · 21 columnas
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[2400px] border-separate border-spacing-0 text-left">

              <thead className="text-[9px] font-bold text-[#65738a]">
                <tr className="h-8">
                  <th
                    colSpan={5}
                    className="border-r border-[#dfe4f0] bg-[#eef0fb] text-center text-[#243650]"
                  >
                    Datos del proceso
                  </th>

                  <th
                    colSpan={2}
                    className="border-r border-[#dfe4f0] bg-[#eef0fb] text-center text-[#243650]"
                  >
                    Aptos
                  </th>

                  <th
                    colSpan={2}
                    className="border-r border-[#dfe4f0] bg-[#eef0fb] text-center text-[#243650]"
                  >
                    Asistencia
                  </th>

                  <th className="border-r border-[#dfe4f0] bg-[#eef0fb] text-center text-[#243650]">
                    Ingresos
                  </th>

                  <th
                    colSpan={6}
                    className="border-r border-[#dfe4f0] bg-[#eef0fb] text-center text-[#243650]"
                  >
                    Permanencia — Pendiente de confirmar
                  </th>

                  <th
                    colSpan={5}
                    className="bg-[#eef0fb] text-center text-[#243650]"
                  >
                    Cumplimiento y conversión
                  </th>
                </tr>

                <tr className="h-10 bg-[#f5f6fc]">
                  {[
                    "Código de proceso",
                    "Psicólogo",
                    "Cliente / empresa",
                    "Campaña",
                    "Puesto",
                    "Meta Aptos",
                    "Resultado Aptos",
                    "Asist. Día 1",
                    "Asist. Día 5",
                    "Ingresaron / Contrato",
                    "Permanencia D3",
                    "Permanencia D5",
                    "Permanencia D10",
                    "Permanencia D20",
                    "Permanencia D30",
                    "Permanencia Final",
                    "Cumplimiento meta (%)",
                    "Brecha vs meta",
                    "Asistencia / convocados (%)",
                    "Activos / asistentes (%)",
                    "Día 1 / convocados (%)",
                  ].map((titulo) => (
                    <th
                      key={titulo}
                      className="min-w-[110px] border-b border-r border-[#e7eaf2] px-3 text-center"
                    >
                      {titulo}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {registrosVisibles.map((registro) => {
                  const cumplimiento = porcentaje(
                    registro.resultadoAptos,
                    registro.metaAptos,
                  );

                  const brecha =
                    registro.resultadoAptos - registro.metaAptos;

                  const asistencia = porcentaje(
                    registro.asistenciaDia1,
                    registro.convocados,
                  );

                  const activos = porcentaje(
                    registro.ingresados,
                    registro.asistenciaDia1,
                  );

                  const dia1 = porcentaje(
                    registro.ingresados,
                    registro.convocados,
                  );

                  return (
                    <tr
                      key={registro.id}
                      className="h-9 text-[10px] text-[#34445b] odd:bg-white even:bg-[#fafbff]"
                    >
                      {[
                        registro.codigo,
                        registro.psicologo,
                        registro.cliente,
                        registro.campana,
                        registro.puesto,
                      ].map((valor, index) => (
                        <td
                          key={index}
                          className={`whitespace-nowrap border-b border-[#edf0f5] px-3 ${
                            index === 0
                              ? "font-bold text-[#4545df]"
                              : ""
                          }`}
                        >
                          {valor}
                        </td>
                      ))}

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        {registro.metaAptos}
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        {registro.resultadoAptos}
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        {registro.asistenciaDia1}
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        {registro.asistenciaDia5}
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        {registro.ingresados}
                      </td>

                      {registro.permanencia.map((valor, index) => (
                        <td
                          key={index}
                          className="border-b border-[#edf0f5] px-3 text-center"
                        >
                          {valor === null ? "—" : valor}
                        </td>
                      ))}

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        <PorcentajeBadge valor={cumplimiento} />
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        {brecha > 0 ? `+${brecha}` : brecha}
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        <PorcentajeBadge valor={asistencia} />
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        <PorcentajeBadge valor={activos} />
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        <PorcentajeBadge valor={dia1} />
                      </td>
                    </tr>
                  );
                })}

                {registrosVisibles.length === 0 && (
                  <tr>
                    <td
                      colSpan={21}
                      className="h-24 text-center text-[12px] text-[#8993a2]"
                    >
                      No se encontraron procesos con los filtros seleccionados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[10px] text-[#8993a2]">
            <span>
              Mostrando{" "}
              {resultadosFiltrados.length ? inicio + 1 : 0}–
              {Math.min(
                inicio + filasPorPagina,
                resultadosFiltrados.length,
              )}{" "}
              de {resultadosFiltrados.length} registros
            </span>

            <div className="flex items-center gap-2">
              <span>Filas por página</span>

              <select
                value={filasPorPagina}
                onChange={(event) => {
                  setFilasPorPagina(Number(event.target.value));
                  setPagina(1);
                }}
                className="h-8 rounded-lg border border-[#e1e4ef] bg-white px-2"
              >
                <option value={20}>20</option>
                <option value={40}>40</option>
                <option value={60}>60</option>
              </select>

              <button
                type="button"
                disabled={paginaActual <= 1}
                onClick={() => setPagina((previo) => previo - 1)}
                className="rounded-lg border border-[#e1e4ef] p-2 disabled:opacity-40"
              >
                <ChevronLeft size={13} />
              </button>

              <span className="rounded-lg border border-[#5145e7] bg-[#f1f0ff] px-3 py-2 font-bold text-[#5145e7]">
                {paginaActual}
              </span>

              <button
                type="button"
                disabled={paginaActual >= totalPaginas}
                onClick={() => setPagina((previo) => previo + 1)}
                className="rounded-lg border border-[#e1e4ef] p-2 disabled:opacity-40"
              >
                <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}