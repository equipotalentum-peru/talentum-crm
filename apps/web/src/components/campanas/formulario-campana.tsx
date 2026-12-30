"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Download, Eye, Info, Trash2, Upload } from "lucide-react";
import { abrirArchivo, fechaHoy } from "./archivos";
import { empresas, type Estado } from "./datos";
import { Etiqueta, Pasos, Seccion, Selector, estiloCampo, estiloCampoInvalido, } from "./formulario-ui";
import ModalDocumento from "./modal-documento";
import { IconoArchivo } from "./tabla-documentos";
import { EstadoBadge } from "./ui";
import { useToast } from "@/components/providers/toast-provider";

type Adjunto = {
  id: string;
  archivo: File;
  tipo: string;
  fecha: string;
};

// TODO: traer los contactos de cada empresa desde la API
const contactos = ["Juan Pérez"];
const estados: Estado[] = ["Activa", "En preparación", "Pausada"];

const secciones = [
  { id: "informacion", titulo: "Información general" },
  { id: "documentacion", titulo: "Documentación y acuerdos comerciales" },
  { id: "observaciones", titulo: "Observaciones" },
];

const estiloAccion =
  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#4a35e8] transition-colors hover:bg-[#ebecff]";

export default function FormularioCampana({ empresaInicial }: { empresaInicial: string }) {
  const [datos, setDatos] = useState({
    empresa: empresaInicial,
    nombre: "",
    area: "",
    contacto: "",
    estado: "En preparación",
    descripcion: "",
    observaciones: "",
  });
  const [adjuntos, setAdjuntos] = useState<Adjunto[]>([]);
  const [paso, setPaso] = useState(1);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [errores, setErrores] = useState<Partial<Record<keyof typeof datos, string>>>({});
  const { showToast } = useToast();

  const cambiar = (campo: keyof typeof datos) => (valor: string) => {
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

  /* Estado de las secciones */

  const completas = [
    [
      datos.empresa,
      datos.nombre,
      datos.area,
      datos.contacto,
      datos.estado,
    ].every((valor) => valor.trim() !== ""),

    adjuntos.length > 0,

    datos.observaciones.trim() !== "",
  ];

  const erroresSeccion = [
    Boolean(
      errores.empresa ||
      errores.nombre ||
      errores.area ||
      errores.contacto ||
      errores.estado
    ),
    false,
    false,
  ];

  /* Adjuntar documento */

  const agregarArchivo = (archivo: File, tipo: string) => {
    setAdjuntos((previos) => [
      ...previos,
      {
        id: crypto.randomUUID(),
        archivo,
        tipo,
        fecha: fechaHoy(),
      },
    ]);

    showToast({
      type: "success",
      title: "Documento adjuntado",
      description: "El documento se agregó a la campaña.",
    });
  };

  /* Validar formulario */

  function validarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const siguientesErrores: Partial<
      Record<keyof typeof datos, string>
    > = {};

    if (!datos.empresa.trim()) {
      siguientesErrores.empresa = "Selecciona la empresa cliente.";
    }

    if (!datos.nombre.trim()) {
      siguientesErrores.nombre = "Falta ingresar el nombre de la campaña.";
    }

    if (!datos.area.trim()) {
      siguientesErrores.area = "Falta ingresar el área o servicio.";
    }

    if (!datos.contacto.trim()) {
      siguientesErrores.contacto = "Selecciona el contacto del cliente.";
    }

    if (!datos.estado.trim()) {
      siguientesErrores.estado = "Selecciona el estado de la campaña.";
    }

    setErrores(siguientesErrores);

    const camposIncorrectos = Object.keys(siguientesErrores);

    if (camposIncorrectos.length > 0) {
      const primerCampo = camposIncorrectos[0];

      setPaso(1);

      showToast({
        type: "error",
        title: "No se pudo guardar la campaña",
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
    <>
      <form noValidate className="grid items-start gap-6 xl:grid-cols-[230px_minmax(0,1fr)]" onSubmit={validarFormulario}>
        <Pasos secciones={secciones} paso={paso} onChange={setPaso} completas={completas} errores={erroresSeccion}/>
        <div className="min-w-0 space-y-6">
          <Seccion numero={1} {...secciones[0]} completa={completas[0]} conErrores={erroresSeccion[0]} onFocus={() => setPaso(1)}>
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
              <label className="block">
                <span
                  title="El código se asigna al guardar la campaña"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-[#14274a]"
                >
                  Código de campaña
                  <Info size={16} className="text-[#4a35e8]" aria-hidden />
                </span>
                <input
                  readOnly
                  placeholder="Se genera al guardar"
                  className="h-12 w-full rounded-xl border border-[#dcdff5] bg-[#eef0ff] px-4 outline-none placeholder:text-[#66728a]"
                />
              </label>
              <Etiqueta texto="Empresa cliente" obligatorio id="campo-empresa" error={errores.empresa}>
                <Selector
                  valor={datos.empresa}
                  onChange={cambiar("empresa")}
                  invalido={Boolean(errores.empresa)}
                >
                  <option value="">Selecciona una empresa</option>

                  {empresas.map((empresa) => (
                    <option key={empresa.slug} value={empresa.slug}>
                      {empresa.marca}
                    </option>
                  ))}
                </Selector>
              </Etiqueta>
              <Etiqueta texto="Nombre de campaña" obligatorio id="campo-nombre" error={errores.nombre}>
                <input
                  value={datos.nombre}
                  onChange={(e) => cambiar("nombre")(e.target.value)}
                  placeholder="Ej. Portabilidad"
                  className={`${estiloCampo} h-12 ${
                    errores.nombre ? estiloCampoInvalido : ""
                  }`}
                  aria-invalid={Boolean(errores.nombre)}
                />
              </Etiqueta>
              <Etiqueta texto="Área / servicio" obligatorio id="campo-area" error={errores.area}>
                <input
                  value={datos.area}
                  onChange={(e) => cambiar("area")(e.target.value)}
                  placeholder="Ej. Atención al cliente"
                  className={`${estiloCampo} h-12 ${
                    errores.area ? estiloCampoInvalido : ""
                  }`}
                  aria-invalid={Boolean(errores.area)}
                />
              </Etiqueta>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              <Etiqueta texto="Contacto del cliente" obligatorio id="campo-contacto" error={errores.contacto}>
                <Selector
                  valor={datos.contacto}
                  onChange={cambiar("contacto")}
                  invalido={Boolean(errores.contacto)}
                >
                  <option value="">Selecciona un contacto</option>

                  {contactos.map((contacto) => (
                    <option key={contacto}>{contacto}</option>
                  ))}
                </Selector>
              </Etiqueta>
              <Etiqueta texto="Estado" obligatorio id="campo-estado" error={errores.estado}>
                <Selector
                  valor={datos.estado}
                  onChange={cambiar("estado")}
                  invalido={Boolean(errores.estado)}
                >
                  {estados.map((estado) => (
                    <option key={estado}>{estado}</option>
                  ))}
                </Selector>
              </Etiqueta>
            </div>

            <div className="mt-5">
              <Etiqueta texto="Descripción de la campaña">
                <textarea
                  rows={3}
                  value={datos.descripcion}
                  onChange={(e) => cambiar("descripcion")(e.target.value)}
                  placeholder="Describe el objetivo de la campaña"
                  className={`${estiloCampo} block resize-y py-3`}
                />
              </Etiqueta>
            </div>
          </Seccion>

          <Seccion numero={2} {...secciones[1]} completa={completas[1]} conErrores={erroresSeccion[1]} onFocus={() => setPaso(2)}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="min-w-0 flex-1 basis-[320px] text-sm text-[#2c3c8f]">
                Adjunta los documentos relacionados con la campaña (contratos,
                órdenes de servicio, órdenes de compra y otros acuerdos).
              </p>
              <button
                type="button"
                onClick={() => setModalAbierto(true)}
                className="flex h-12 cursor-pointer items-center gap-3 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-5 text-white transition-opacity hover:opacity-90"
              >
                <Upload size={20} aria-hidden />
                <b>Subir documento</b>
              </button>
            </div>

            <div className="dashboard-scrollbar mt-4 overflow-x-auto rounded-xl border border-[#dfe2f5]">
              <table className="w-full min-w-[860px] border-collapse text-center text-sm text-[#2b3a58]">
                <thead className="bg-[#e6e8ff] text-[#14274a]">
                  <tr>
                    {["Documento", "Tipo / referencia", "Fecha de carga", "Estado", "Acciones"].map(
                      (columna) => (
                        <th
                          key={columna}
                          scope="col"
                          className="border-r border-[#dfe2f5] px-4 py-3 font-bold last:border-r-0"
                        >
                          {columna}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {adjuntos.map(({ id, archivo, tipo, fecha }) => (
                    <tr
                      key={id}
                      className="border-t border-[#dfe2f5] [&>td]:border-r [&>td]:border-[#dfe2f5] [&>td]:px-4 [&>td]:py-2 [&>td:last-child]:border-r-0"
                    >
                      <td>
                        <div className="flex items-center gap-3 text-left text-[#14274a]">
                          <IconoArchivo nombre={archivo.name} />
                          <b className="break-all">{archivo.name}</b>
                        </div>
                      </td>
                      <td>
                        <span className="inline-block whitespace-nowrap rounded-full bg-[#e6e0ff] px-4 py-1 text-[#4a2fd0]">
                          <b>{tipo}</b>
                        </span>
                      </td>
                      <td>{fecha}</td>
                      <td>
                        <EstadoBadge estado="Vigente" />
                      </td>
                      <td>
                        <div className="flex items-center justify-center gap-1">
                          <button type="button" aria-label={`Ver ${archivo.name}`} onClick={() => abrirArchivo(archivo, false)} className={estiloAccion}>
                            <Eye size={20} strokeWidth={1.75} />
                          </button>
                          <button type="button" aria-label={`Descargar ${archivo.name}`} onClick={() => abrirArchivo(archivo, true)} className={estiloAccion}>
                            <Download size={20} strokeWidth={1.75} />
                          </button>
                          <button type="button" aria-label={`Quitar ${archivo.name}`} onClick={() => setAdjuntos((previos) => previos.filter((a) => a.id !== id))} className={estiloAccion}>
                            <Trash2 size={20} strokeWidth={1.75} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {adjuntos.length === 0 && (
                    <tr>
                      <td colSpan={5} className="border-t border-[#dfe2f5] py-8 text-[#66728a]">
                        Todavía no hay documentos adjuntos.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Seccion>

          <Seccion numero={3} {...secciones[2]} completa={completas[2]} conErrores={erroresSeccion[2]} onFocus={() => setPaso(3)}>
            <Etiqueta texto="Observaciones generales">
              <textarea
                rows={3}
                value={datos.observaciones}
                onChange={(e) => cambiar("observaciones")(e.target.value)}
                placeholder="Agrega información importante para el equipo"
                className={`${estiloCampo} block resize-y py-3`}
              />
            </Etiqueta>
          </Seccion>

          <div className="flex flex-wrap items-center justify-end gap-4">
            <Link
              href={`/campanas/${empresaInicial}`}
              className="flex h-12 items-center rounded-xl border border-[#d5d8fa] bg-white px-7 font-bold text-[#14274a] transition-colors hover:bg-[#f3f4ff]"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              className="h-12 cursor-pointer rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-6 text-white transition-opacity hover:opacity-90"
            >
              <b>Guardar campaña</b>
            </button>
          </div>
        </div>
      </form>

      {/* Fuera del formulario, porque el modal tiene el suyo */}
      {modalAbierto && (
        <ModalDocumento
          onCerrar={() => setModalAbierto(false)}
          onSubir={agregarArchivo}
        />
      )}
    </>
  );
}
