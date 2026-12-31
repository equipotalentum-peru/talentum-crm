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

type RegistroDiario = {
  id: number;
  codigo: string;
  psicologo: string;
  cliente: string;
  campana: string;
  puesto: string;
  fecha: string;
  metas: number[];
  resultados: number[];
  observacion: string;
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
    meta: 3,
    resultados: [3, 3, 3, 3, 3],
    observacion: "Priorizar captación de candidatos",
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Asesoría",
    puesto: "Asesor telefónico",
    meta: 4,
    resultados: [3, 3, 3, 3, 3],
    observacion: "Meta diaria en seguimiento",
  },
  {
    psicologo: "Luis Mendoza",
    cliente: "Entel",
    campana: "Asesoría",
    puesto: "Asesor de chat",
    meta: 5,
    resultados: [3, 1, 3, 3, 1],
    observacion: "Reforzar convocatoria",
  },
  {
    psicologo: "Carlos Rivas",
    cliente: "Claro",
    campana: "Asesoría",
    puesto: "Asesor comercial",
    meta: 3,
    resultados: [3, 3, 3, 3, 3],
    observacion: "Priorizar captación de candidatos",
  },
  {
    psicologo: "Lucía Pérez",
    cliente: "Niubiz",
    campana: "Atención",
    puesto: "Ejecutivo de atención",
    meta: 4,
    resultados: [3, 4, 2, 3, 4],
    observacion: "Meta diaria en seguimiento",
  },
  {
    psicologo: "Jorge Medina",
    cliente: "Mi Banco",
    campana: "Soporte",
    puesto: "Soporte al cliente",
    meta: 5,
    resultados: [3, 1, 2, 3, 1],
    observacion: "Reforzar convocatoria",
  },
  {
    psicologo: "Victoria Salazar",
    cliente: "Konecta",
    campana: "Analista",
    puesto: "Analista de operaciones",
    meta: 3,
    resultados: [3, 3, 3, 3, 3],
    observacion: "Priorizar captación de candidatos",
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Portabilidad",
    puesto: "Asesor de portabilidad",
    meta: 4,
    resultados: [4, 4, 2, 3, 4],
    observacion: "Meta diaria en seguimiento",
  },
  {
    psicologo: "Luis Mendoza",
    cliente: "Entel",
    campana: "Asesoría",
    puesto: "Asesor telefónico",
    meta: 5,
    resultados: [3, 1, 2, 3, 1],
    observacion: "Reforzar convocatoria",
  },
  {
    psicologo: "Carlos Rivas",
    cliente: "Claro",
    campana: "Asesoría",
    puesto: "Asesor de chat",
    meta: 3,
    resultados: [2, 3, 3, 3, 3],
    observacion: "Priorizar captación de candidatos",
  },
  {
    psicologo: "Lucía Pérez",
    cliente: "Niubiz",
    campana: "Atención",
    puesto: "Asesor comercial",
    meta: 4,
    resultados: [4, 4, 2, 3, 4],
    observacion: "Meta diaria en seguimiento",
  },
  {
    psicologo: "Jorge Medina",
    cliente: "Mi Banco",
    campana: "Soporte",
    puesto: "Ejecutivo de atención",
    meta: 5,
    resultados: [3, 4, 4, 3, 4],
    observacion: "Revisar avance de la meta",
  },
  {
    psicologo: "Victoria Salazar",
    cliente: "Konecta",
    campana: "Soporte",
    puesto: "Soporte al cliente",
    meta: 3,
    resultados: [3, 3, 3, 3, 3],
    observacion: "Priorizar captación de candidatos",
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Analista",
    puesto: "Analista de operaciones",
    meta: 4,
    resultados: [3, 1, 2, 3, 1],
    observacion: "Meta diaria en seguimiento",
  },
  {
    psicologo: "Luis Mendoza",
    cliente: "Entel",
    campana: "Portabilidad",
    puesto: "Asesor de portabilidad",
    meta: 5,
    resultados: [3, 2, 2, 3, 2],
    observacion: "Reforzar convocatoria",
  },
  {
    psicologo: "Carlos Rivas",
    cliente: "Claro",
    campana: "Asesoría",
    puesto: "Asesor telefónico",
    meta: 3,
    resultados: [3, 3, 3, 3, 3],
    observacion: "Priorizar captación de candidatos",
  },
  {
    psicologo: "Lucía Pérez",
    cliente: "Niubiz",
    campana: "Atención",
    puesto: "Ejecutivo de atención",
    meta: 4,
    resultados: [3, 4, 2, 3, 4],
    observacion: "Meta diaria en seguimiento",
  },
  {
    psicologo: "Jorge Medina",
    cliente: "Mi Banco",
    campana: "Asesoría",
    puesto: "Asesor comercial",
    meta: 5,
    resultados: [2, 2, 2, 3, 2],
    observacion: "Revisar avance de la meta",
  },
  {
    psicologo: "Victoria Salazar",
    cliente: "Konecta",
    campana: "Atención",
    puesto: "Ejecutivo de atención",
    meta: 3,
    resultados: [3, 3, 3, 3, 3],
    observacion: "Priorizar captación de candidatos",
  },
  {
    psicologo: "Ana Castillo",
    cliente: "Atento",
    campana: "Soporte",
    puesto: "Soporte al cliente",
    meta: 4,
    resultados: [4, 4, 4, 3, 4],
    observacion: "Meta diaria en seguimiento",
  },
];

/* =========================================================
   GENERAR 60 REGISTROS DE EJEMPLO
========================================================= */

function generarRegistros(): RegistroDiario[] {
  return Array.from({ length: 60 }, (_, index) => {
    const base = datosBase[index % datosBase.length];
    const bloque = Math.floor(index / datosBase.length);

    const resultados = base.resultados.map((valor, dia) => {
      if (bloque === 0) return valor;
      if (bloque === 1) return Math.max(0, valor - (dia === 1 ? 1 : 0));
      return Math.max(0, valor - (dia % 2 === 0 ? 0 : 1));
    });

    const fecha = new Date(2026, 9, 5 + index * 2);

    return {
      id: index + 1,
      codigo: `PR-${String(index + 1).padStart(3, "0")}`,
      psicologo: base.psicologo,
      cliente: base.cliente,
      campana: base.campana,
      puesto: base.puesto,
      fecha: fecha.toISOString().slice(0, 10),
      metas: [base.meta, base.meta, base.meta, base.meta, base.meta],
      resultados,
      observacion: base.observacion,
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

function porcentaje(resultado: number, meta: number) {
  if (meta <= 0) return 0;
  return Math.round((resultado / meta) * 100);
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
   INDICADOR DE CUMPLIMIENTO
========================================================= */

function CumplimientoBadge({
  resultado,
  meta,
}: {
  resultado: number;
  meta: number;
}) {
  const value = porcentaje(resultado, meta);

  return (
    <span
      className={`inline-flex min-w-[48px] justify-center rounded px-2 py-1 text-[9px] font-bold ${colorPorcentaje(value)}`}
    >
      {value}%
    </span>
  );
}

/* =========================================================
   PÁGINA
========================================================= */

export default function SeguimientoDiarioPage() {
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

      // Si una combinación deja de existir, se limpian
      // solamente las selecciones incompatibles.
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
     APLICAR BÚSQUEDA Y FILTROS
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
     RESULTADOS FILTRADOS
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
            actual="Gestion diaria"
          />

          <h1 className="mt-1 font-[var(--font-display)] text-[25px] font-bold leading-tight tracking-[-0.045em] text-[#14274a]">
            Cronograma de procesos
          </h1>

          <p className="mt-1 text-[12px] font-medium text-[#8490a2]">
            Consulta los resultados del equipo y sus metas por proceso de selección.
          </p>
        </div>

        <CronogramaTabs active="diario" />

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
              label="Cliente"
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
                : "Vista general de productividad diaria"}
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

        {/* Tabla de productividad */}
        <section className="overflow-hidden rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(69,69,245,0.04)]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[12px] font-bold text-[#243650]">
              Productividad diaria
            </h2>

            <span className="text-[10px] text-[#8993a2]">
              Datos de ejemplo · 24 columnas
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[2300px] border-separate border-spacing-0 text-left">

              <thead className="text-[9px] font-bold text-[#65738a]">
                <tr className="h-8">
                  <th
                    colSpan={5}
                    className="border-r border-[#dfe4f0] bg-[#eef0fb] px-3 text-center text-[#243650]"
                  >
                    Datos del proceso
                  </th>

                  {[1, 2, 3, 4, 5].map((dia) => (
                    <th
                      key={dia}
                      colSpan={3}
                      className="border-r border-[#dfe4f0] bg-[#eef0fb] text-center text-[#243650]"
                    >
                      Día {dia}
                    </th>
                  ))}

                  <th
                    colSpan={3}
                    className="bg-[#eef0fb] text-center text-[#243650]"
                  >
                    Totales del periodo
                  </th>

                  <th className="bg-[#eef0fb] px-3 text-center text-[#243650]">
                    Observaciones
                  </th>
                </tr>

                <tr className="h-10 bg-[#f5f6fc]">
                  {[
                    "Código de proceso",
                    "Psicólogo",
                    "Cliente",
                    "Campaña",
                    "Puesto",
                  ].map((titulo) => (
                    <th
                      key={titulo}
                      className="border-b border-r border-[#e7eaf2] px-3"
                    >
                      {titulo}
                    </th>
                  ))}

                  {[1, 2, 3, 4, 5].flatMap((dia) =>
                    [
                      `Meta Aptos Día ${dia}`,
                      `Resultado Aptos Día ${dia}`,
                      `Cumplimiento Día ${dia}`,
                    ].map((titulo) => (
                      <th
                        key={titulo}
                        className="min-w-[115px] border-b border-r border-[#e7eaf2] px-3 text-center"
                      >
                        {titulo}
                      </th>
                    )),
                  )}

                  {[
                    "Meta Aptos",
                    "Resultado Aptos",
                    "Cumplimiento total",
                    "Observaciones",
                  ].map((titulo) => (
                    <th
                      key={titulo}
                      className="min-w-[110px] border-b border-[#e7eaf2] px-3 text-center"
                    >
                      {titulo}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {registrosVisibles.map((registro) => {
                  const metaTotal = registro.metas.reduce(
                    (total, valor) => total + valor,
                    0,
                  );

                  const resultadoTotal = registro.resultados.reduce(
                    (total, valor) => total + valor,
                    0,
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

                      {registro.metas.flatMap((meta, index) => {
                        const resultado = registro.resultados[index];

                        return [
                          <td
                            key={`meta-${index}`}
                            className="border-b border-[#edf0f5] px-3 text-center"
                          >
                            {meta}
                          </td>,

                          <td
                            key={`resultado-${index}`}
                            className="border-b border-[#edf0f5] px-3 text-center"
                          >
                            {resultado}
                          </td>,

                          <td
                            key={`cumplimiento-${index}`}
                            className="border-b border-[#edf0f5] px-3 text-center"
                          >
                            <CumplimientoBadge
                              resultado={resultado}
                              meta={meta}
                            />
                          </td>,
                        ];
                      })}

                      <td className="border-b border-[#edf0f5] px-3 text-center font-semibold">
                        {metaTotal}
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center font-semibold">
                        {resultadoTotal}
                      </td>

                      <td className="border-b border-[#edf0f5] px-3 text-center">
                        <CumplimientoBadge
                          resultado={resultadoTotal}
                          meta={metaTotal}
                        />
                      </td>

                      <td className="min-w-[210px] border-b border-[#edf0f5] px-3">
                        {registro.observacion}
                      </td>
                    </tr>
                  );
                })}

                {registrosVisibles.length === 0 && (
                  <tr>
                    <td
                      colSpan={24}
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