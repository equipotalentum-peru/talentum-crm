"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ChevronDown, X } from "lucide-react";
import type { Puesto } from "./datos";
import { Etiqueta, Pasos, Seccion, Selector, estiloCampo, estiloCampoInvalido, } from "./formulario-ui";
import { useToast } from "@/components/providers/toast-provider";

const secciones = [
  { id: "informacion", titulo: "Información general" },
  { id: "perfil", titulo: "Perfil del puesto" },
  { id: "condiciones", titulo: "Condiciones laborales" },
];

// TODO: traer estas opciones desde la API
const opciones = {
  area: ["Atención al cliente", "Ventas", "Back office"],
  tipo: ["Operativo", "Administrativo"],
  experiencia: ["Sin experiencia", "3 meses", "6 meses", "1 año", "2 años o más"],
  estudios: ["Secundaria completa", "Técnico", "Universitario"],
  modalidad: ["Presencial", "Remoto", "Híbrido"],
  lugar: ["San Isidro", "Lima", "Remoto"],
  turno: ["Mañana", "Tarde", "Noche", "Rotativo"],
};

const competenciasDisponibles = [
  "Comunicación",
  "Orientación al cliente",
  "Negociación",
  "Trabajo en equipo",
  "Resolución de problemas",
  "Tolerancia a la presión",
];

const simbolos: Record<string, string> = { PEN: "S/", USD: "US$" };

function Bloqueado({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <Etiqueta texto={etiqueta}>
      <input
        readOnly
        value={valor}
        className="h-12 w-full rounded-xl border border-[#dcdff5] bg-[#e6e8f7] px-4 text-[#4b5876] outline-none"
      />
    </Etiqueta>
  );
}

export default function FormularioPuesto({
  razonSocial,
  campana,
  puesto,
  volver,
}: {
  razonSocial: string;
  campana: string;
  puesto?: Puesto;
  volver: string;
}) {
  const perfil = puesto?.perfil;
  const [datos, setDatos] = useState({
    nombre: puesto?.nombre ?? "",
    area: puesto?.area ?? "",
    tipo: puesto?.tipo ?? "",
    experiencia: puesto?.experiencia ?? "",
    estudios: perfil?.estudios ?? "",
    conocimientos: perfil?.conocimientos ?? "",
    modalidad: puesto?.modalidad ?? "",
    lugar: puesto?.lugar ?? "",
    funciones: perfil?.funciones ?? "",
    requisitos: perfil?.requisitos ?? "",
    sueldo: perfil?.sueldo ?? "",
    moneda: perfil?.moneda ?? "PEN",
    horario: perfil?.horario ?? "",
    turno: perfil?.turno ?? "",
    beneficios: perfil?.beneficios ?? "",
  });
  const [competencias, setCompetencias] = useState(perfil?.competencias ?? []);
  const [paso, setPaso] = useState(1);

  type Campo = keyof typeof datos;

  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
  const { showToast } = useToast();

  const cambiar = (campo: Campo) => (valor: string) => {
    setDatos((previos) => ({
      ...previos,
      [campo]: valor,
    }));

    setErrores((previos) => {
      const siguientes = { ...previos };
      delete siguientes[campo];
      return siguientes;
    });
  };

  const completo = (...campos: Campo[]) =>
    campos.every((campo) => datos[campo].trim() !== "");

  /* Inputs de texto */

  const texto = (campo: Campo, placeholder: string, obligatorio = false, ) => (
    <input
      required={obligatorio}
      value={datos[campo]}
      onChange={(e) => cambiar(campo)(e.target.value)}
      placeholder={placeholder}
      aria-invalid={Boolean(errores[campo])}
      className={`${estiloCampo} h-12 ${
        errores[campo] ? estiloCampoInvalido : ""
      }`}
    />
  );

  /* Áreas de texto */

  const area = (campo: Campo, placeholder: string) => (
    <textarea
      rows={2}
      value={datos[campo]}
      onChange={(e) => cambiar(campo)(e.target.value)}
      placeholder={placeholder}
      className={`${estiloCampo} block resize-y py-3`}
    />
  );

  /* Selectores */

  const lista = (campo: keyof typeof opciones, obligatorio = false, ) => (
    <Selector
      valor={datos[campo]}
      onChange={cambiar(campo)}
      obligatorio={obligatorio}
      invalido={Boolean(errores[campo])}
    >
      <option value="">Selecciona</option>

      {opciones[campo].map((opcion) => (
        <option key={opcion}>{opcion}</option>
      ))}
    </Selector>
  );

  const completas = [
    completo("nombre", "area", "tipo"),
    completo("experiencia", "modalidad", "lugar"),
    completo("sueldo", "horario", "turno"),
  ];

  const erroresSeccion = [
    Boolean(errores.nombre || errores.area || errores.tipo),

    Boolean(
      errores.experiencia ||
      errores.modalidad ||
      errores.lugar
    ),

    false,
  ];

  function validarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const siguientesErrores: Partial<
      Record<Campo, string>
    > = {};

    /* 1. Información general */

    if (!datos.nombre.trim()) {
      siguientesErrores.nombre =
        "Falta ingresar el nombre del puesto.";
    }

    if (!datos.area.trim()) {
      siguientesErrores.area =
        "Selecciona el área del puesto.";
    }

    if (!datos.tipo.trim()) {
      siguientesErrores.tipo =
        "Selecciona el tipo de puesto.";
    }

    /* 2. Perfil del puesto */

    if (!datos.experiencia.trim()) {
      siguientesErrores.experiencia =
        "Selecciona la experiencia mínima.";
    }

    if (!datos.modalidad.trim()) {
      siguientesErrores.modalidad =
        "Selecciona la modalidad de trabajo.";
    }

    if (!datos.lugar.trim()) {
      siguientesErrores.lugar =
        "Selecciona el lugar de trabajo.";
    }

    setErrores(siguientesErrores);

    const camposIncorrectos = Object.keys(siguientesErrores);

    if (camposIncorrectos.length > 0) {
      const primerCampo = camposIncorrectos[0] as Campo;

      const camposPrimeraSeccion: Campo[] = [
        "nombre",
        "area",
        "tipo",
      ];

      setPaso(
        camposPrimeraSeccion.includes(primerCampo)
          ? 1
          : 2,
      );

      showToast({
        type: "error",
        title: "No se pudo guardar el puesto",
        description:
          "Revisa los campos obligatorios marcados en rojo. Hay información pendiente.",
      });

      requestAnimationFrame(() => {
        document
          .getElementById(`campo-${primerCampo}`)
          ?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
      });

      return;
    }

    showToast({
      type: "info",
      title: "Validación completada",
      description:
        "Los datos están completos. El registro definitivo se habilitará al conectar el backend.",
    });
  }

  return (
    <form noValidate className="grid items-start gap-6 xl:grid-cols-[230px_minmax(0,1fr)]" onSubmit={validarFormulario}>
      <Pasos secciones={secciones} paso={paso} onChange={setPaso} completas={completas} errores={erroresSeccion}/>

      <div className="min-w-0 space-y-6">
        <Seccion numero={1} {...secciones[0]} completa={completas[0]} conErrores={erroresSeccion[0]} onFocus={() => setPaso(1)}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Bloqueado etiqueta="Código del puesto" valor={perfil?.codigo ?? (puesto ? "Sin registrar" : "Se genera al guardar")} />
            <Bloqueado etiqueta="Empresa cliente" valor={razonSocial} />
            <Bloqueado etiqueta="Campaña" valor={campana} />
            <Etiqueta texto="Nombre del puesto" obligatorio id="campo-nombre" error={errores.nombre}>
              {texto("nombre", "Ej. Asesor de ventas", true)}
            </Etiqueta>
            <Etiqueta texto="Área" obligatorio id="campo-area" error={errores.area}>
              {lista("area", true)}
            </Etiqueta>
            <Etiqueta texto="Tipo de puesto" obligatorio id="campo-tipo" error={errores.tipo}>
              {lista("tipo", true)}
            </Etiqueta>
          </div>
        </Seccion>

        <Seccion numero={2} {...secciones[1]} completa={completas[1]} conErrores={erroresSeccion[1]} onFocus={() => setPaso(2)}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr]">
            <Etiqueta texto="Experiencia mínima" obligatorio id="campo-experiencia" error={errores.experiencia}>
              {lista("experiencia", true)}
            </Etiqueta>
            <Etiqueta texto="Nivel de estudios">{lista("estudios")}</Etiqueta>
            <Etiqueta texto="Conocimientos">
              {texto("conocimientos", "Ej. Técnicas de venta")}
            </Etiqueta>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <span className="mb-2 block text-sm font-bold text-[#14274a]">
                Competencias clave
              </span>
              <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-xl border border-[#dcdff5] bg-white px-3 py-2 focus-within:border-[#4545f5]">
                {competencias.map((competencia) => (
                  <span
                    key={competencia}
                    className="flex items-center gap-2 rounded-full bg-[#e6e0ff] py-1 pl-3 pr-2 text-sm font-medium text-[#4a2fd0]"
                  >
                    {competencia}
                    <button
                      type="button"
                      aria-label={`Quitar ${competencia}`}
                      onClick={() => setCompetencias(competencias.filter((c) => c !== competencia))}
                      className="cursor-pointer rounded-full p-0.5 hover:bg-[#cfc4ff]"
                    >
                      <X size={14} strokeWidth={2.5} />
                    </button>
                  </span>
                ))}
                <span className="relative min-w-[90px] flex-1">
                  <select
                    value=""
                    aria-label="Agregar competencia"
                    onChange={(e) => setCompetencias([...competencias, e.target.value])}
                    className="h-8 w-full cursor-pointer appearance-none bg-transparent pl-1 pr-7 text-[#66728a] outline-none"
                  >
                    <option value="" disabled>
                      Agregar
                    </option>
                    {competenciasDisponibles
                      .filter((c) => !competencias.includes(c))
                      .map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                  </select>
                  <ChevronDown
                    size={18}
                    aria-hidden
                    className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#14274a]"
                  />
                </span>
              </div>
            </div>
            <Etiqueta texto="Modalidad" obligatorio id="campo-modalidad" error={errores.modalidad}>
              {lista("modalidad", true)}
            </Etiqueta>
            <Etiqueta texto="Lugar de trabajo" obligatorio id="campo-lugar" error={errores.lugar}>
              {lista("lugar", true)}
            </Etiqueta>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <Etiqueta texto="Funciones del puesto">
              {area("funciones", "Describe las funciones principales")}
            </Etiqueta>
            <Etiqueta texto="Requisitos adicionales">
              {area("requisitos", "Ej. Disponibilidad para horarios rotativos")}
            </Etiqueta>
          </div>
        </Seccion>

        <Seccion numero={3} {...secciones[2]} completa={completas[2]} conErrores={erroresSeccion[2]} onFocus={() => setPaso(3)}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Etiqueta texto="Sueldo">
              <span className="flex h-12 items-center gap-2 rounded-xl border border-[#dcdff5] bg-white px-4 text-[#2b3a58] focus-within:border-[#4545f5]">
                {simbolos[datos.moneda]}
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={datos.sueldo}
                  onChange={(e) => cambiar("sueldo")(e.target.value)}
                  placeholder="0"
                  className="w-full bg-transparent outline-none placeholder:text-[#8490ad]"
                />
              </span>
            </Etiqueta>
            <Etiqueta texto="Moneda">
              <Selector valor={datos.moneda} onChange={cambiar("moneda")}>
                <option value="PEN">Soles (S/)</option>
                <option value="USD">Dólares (US$)</option>
              </Selector>
            </Etiqueta>
            <Etiqueta texto="Horario">
              {texto("horario", "Ej. Lun–Sáb · 09:00 a 18:00")}
            </Etiqueta>
            <Etiqueta texto="Turnos">{lista("turno")}</Etiqueta>
          </div>
          <div className="mt-5">
            <Etiqueta texto="Otros beneficios">
              {area("beneficios", "Ej. Comisiones según resultados")}
            </Etiqueta>
          </div>
        </Seccion>

        <div className="flex flex-wrap items-center justify-end gap-4">
          <Link
            href={volver}
            className="flex h-12 items-center rounded-xl border border-[#d5d8fa] bg-white px-7 font-bold text-[#14274a] transition-colors hover:bg-[#f3f4ff]"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            className="h-12 cursor-pointer rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-6 text-white transition-opacity hover:opacity-90"
          >
            <b>Guardar puesto</b>
          </button>
        </div>
      </div>
    </form>
  );
}
