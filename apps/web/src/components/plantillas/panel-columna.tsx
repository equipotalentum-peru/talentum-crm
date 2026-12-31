"use client";

import { useState } from "react";
import { Check, Eye, Layers, PencilLine, Plus, Trash2 } from "lucide-react";
import {
  Etiqueta,
  Selector,
  estiloCampo,
  estiloCampoInvalido,
} from "@/components/shared/formulario-ui";
import { tiposDato, type Columna, type TipoDato } from "./datos";

export type ModoPanel = "ver" | "editar" | "crear";

export default function PanelColumna({
  columna,
  modo,
  nombresUsados,
  vinculables,
  onCancelar,
  onGuardar,
}: {
  columna: Columna;
  modo: ModoPanel;
  nombresUsados: string[];
  vinculables: Columna[];
  onCancelar: () => void;
  onGuardar: (columna: Columna) => void;
}) {
  const [nombre, setNombre] = useState(columna.nombre);
  const [tipo, setTipo] = useState<TipoDato>(columna.tipo);
  const [opciones, setOpciones] = useState(columna.opciones);
  const [vinculadaA, setVinculadaA] = useState(columna.vinculadaA ?? "");
  const [nueva, setNueva] = useState("");
  const [color, setColor] = useState("#6b35f0");
  const [error, setError] = useState("");
  const [errorOpcion, setErrorOpcion] = useState("");
  const [errorVinculo, setErrorVinculo] = useState("");

  const soloLectura = modo === "ver";
  const esLista = tipo === "Lista desplegable";
  const esFecha = tipo === "Fecha";
  const Icono = soloLectura ? Eye : PencilLine;
  const igual = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

  const agregarOpcion = () => {
    const texto = nueva.trim();
    if (!texto) {
      setErrorOpcion("Escribe el nombre de la opción.");
      return;
    }
    if (opciones.some((o) => igual(o.nombre, texto))) {
      setErrorOpcion("Esa opción ya existe.");
      return;
    }
    setOpciones([...opciones, { nombre: texto, color }]);
    setNueva("");
    setErrorOpcion("");
  };

  const guardar = () => {
    if (!nombre.trim()) {
      setError("Escribe el nombre de la columna.");
      return;
    }
    if (nombresUsados.some((usado) => igual(usado, nombre))) {
      setError("Ya existe una columna con ese nombre.");
      return;
    }
    if (esLista && opciones.length === 0) {
      setErrorOpcion("Agrega al menos una opción.");
      return;
    }
    if (esFecha && !vinculadaA) {
      setErrorVinculo("Elige a qué columna pertenece esta fecha.");
      return;
    }
    onGuardar({
      ...columna,
      nombre: nombre.trim(),
      tipo,
      opciones: esLista ? opciones : [],
      vinculadaA: esFecha ? vinculadaA : undefined,
    });
  };

  return (
    <form
      noValidate
      aria-label="Columna"
      onSubmit={(e) => {
        e.preventDefault();
        guardar();
      }}
      className="rounded-2xl bg-white p-5 text-[#14274a] shadow-[0_4px_30px_rgba(69,69,245,0.07)]"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ebecff] text-[#4a35e8]">
          <Icono size={21} aria-hidden />
        </span>
        <h2 className="text-xl">{modo === "crear" ? "Nueva columna" : "Columna"}</h2>
        {soloLectura && (
          <span className="ml-auto rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#4b5876]">
            Solo consulta
          </span>
        )}
      </div>

      <fieldset disabled={soloLectura} className="min-w-0 space-y-4">
        <Etiqueta texto="Nombre de la columna" obligatorio error={error}>
          <input
            value={nombre}
            aria-invalid={!!error}
            onChange={(e) => {
              setNombre(e.target.value);
              setError("");
            }}
            placeholder="Ej. Resultado EMO"
            className={`${estiloCampo} h-12 disabled:bg-[#f6f7ff] ${error ? estiloCampoInvalido : ""}`}
          />
        </Etiqueta>

        <div className="max-w-[260px]">
          <Etiqueta texto="Tipo de dato" obligatorio>
            <Selector valor={tipo} onChange={(valor) => setTipo(valor as TipoDato)}>
              {tiposDato.map((opcion) => (
                <option key={opcion}>{opcion}</option>
              ))}
            </Selector>
          </Etiqueta>
        </div>

        {esFecha && (
          <div>
            <Etiqueta texto="Vincular a columna" obligatorio error={errorVinculo}>
              <Selector
                valor={vinculadaA}
                invalido={!!errorVinculo}
                onChange={(valor) => {
                  setVinculadaA(valor);
                  setErrorVinculo("");
                }}
              >
                <option value="">Selecciona una columna</option>
                {vinculables.map(({ id, nombre: opcion }) => (
                  <option key={id} value={id}>
                    {opcion}
                  </option>
                ))}
              </Selector>
            </Etiqueta>
            <p className="mt-2 text-[13px] text-[#66728a]">
              La fecha quedará asociada a esa columna. Ej. Fecha prueba de manejo con
              Resultado prueba de manejo.
            </p>
          </div>
        )}

        {esLista && !soloLectura && (
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                value={nueva}
                aria-label="Nueva opción"
                onChange={(e) => {
                  setNueva(e.target.value);
                  setErrorOpcion("");
                }}
                onKeyDown={(e) => {
                  // Enter agrega la opción en vez de guardar la columna
                  if (e.key !== "Enter") return;
                  e.preventDefault();
                  agregarOpcion();
                }}
                placeholder="Nueva opción..."
                className={`${estiloCampo} h-11 !w-auto min-w-[130px] flex-1`}
              />
              <label
                title="Elegir color"
                className="relative flex h-11 w-12 cursor-pointer items-center justify-center rounded-xl border border-[#dcdff5] focus-within:border-[#4545f5]"
              >
                <span className="h-5 w-5 rounded-full" style={{ backgroundColor: color }} />
                <input
                  type="color"
                  value={color}
                  aria-label="Color de la opción"
                  onChange={(e) => setColor(e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>
              <button
                type="button"
                onClick={agregarOpcion}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-4 text-white transition-opacity hover:opacity-90"
              >
                <Plus size={18} aria-hidden />
                <b>Agregar opción</b>
              </button>
            </div>
            {errorOpcion && (
              <p role="alert" className="mt-2 text-xs font-bold text-[#dc3545]">
                {errorOpcion}
              </p>
            )}
          </div>
        )}

        {esLista && (
          <div className="overflow-hidden rounded-xl border border-[#e2e5f3]">
            <h3 className="flex items-center gap-3 bg-[#ebecff] px-4 py-2.5 text-[15px]">
              <Layers size={20} className="text-[#4a35e8]" aria-hidden />
              Opciones del desplegable
            </h3>
            <ul className="divide-y divide-[#eceefb]">
              {opciones.map((opcion) => (
                <li key={opcion.nombre} className="flex min-h-10 items-center gap-3 px-4 py-1 text-sm">
                  <span
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 rounded-full"
                    style={{ backgroundColor: opcion.color }}
                  />
                  <span className="min-w-0 flex-1 break-words font-bold">{opcion.nombre}</span>
                  {!soloLectura && (
                    <button
                      type="button"
                      aria-label={`Quitar opción ${opcion.nombre}`}
                      onClick={() => setOpciones(opciones.filter((o) => o !== opcion))}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#d33b4b] transition-colors hover:bg-[#fff0f1]"
                    >
                      <Trash2 size={17} strokeWidth={1.75} />
                    </button>
                  )}
                </li>
              ))}
              {opciones.length === 0 && (
                <li className="px-4 py-5 text-center text-sm text-[#66728a]">
                  Todavía no hay opciones.
                </li>
              )}
            </ul>
          </div>
        )}
      </fieldset>

      {!soloLectura && (
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onCancelar}
            className="h-12 cursor-pointer rounded-xl border border-[#d5d8fa] bg-white px-6 transition-colors hover:bg-[#f3f4ff]"
          >
            <b>Cancelar</b>
          </button>
          <button
            type="submit"
            className="flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-6 text-white transition-opacity hover:opacity-90"
          >
            <Check size={20} aria-hidden />
            <b>Guardar cambios</b>
          </button>
        </div>
      )}
    </form>
  );
}
