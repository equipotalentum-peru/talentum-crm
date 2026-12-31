"use client";

import { useRef, useState } from "react";
import { Layers, LockKeyhole, Monitor, Save, type LucideIcon } from "lucide-react";
import type { Empresa } from "@/components/campanas/datos";
import { ModalEliminar } from "@/components/campanas/modal";
import { useToast } from "@/components/providers/toast-provider";
import FichaEmpresa from "@/components/shared/ficha-empresa";
import Pestanas from "@/components/shared/pestanas";
import { totalColumnas, type Columna, type Plantilla } from "./datos";
import PanelColumna, { type ModoPanel } from "./panel-columna";
import TablaColumnas from "./tabla-columnas";
import VistaPrevia from "./vista-previa";

const pestanas = [
  { id: "columnas", texto: "Columnas", Icono: Layers },
  { id: "vista", texto: "Vista previa de bandeja", Icono: Monitor },
];

const desvincular = (columnas: Columna[], id: string) =>
  columnas.map((c) => (c.vinculadaA === id ? { ...c, vinculadaA: undefined } : c));

const estiloChip = "rounded-lg px-3 py-1.5 text-[13px] text-[#14274a]";

function Grupo({
  titulo,
  nota,
  Icono,
  children,
}: {
  titulo: string;
  nota: string;
  Icono: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)]">
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ebecff] text-[#4a35e8]">
          <Icono size={21} aria-hidden />
        </span>
        <h2 className="text-lg text-[#14274a]">{titulo}</h2>
        <p className="ml-auto text-[13px] text-[#66728a]">{nota}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </section>
  );
}

export default function EditorPlantilla({
  empresa,
  plantilla,
}: {
  empresa: Empresa;
  plantilla: Plantilla;
}) {
  const { showToast } = useToast();
  const [activa, setActiva] = useState("columnas");
  // TODO: guardar los cambios en la API; por ahora solo viven en esta pantalla
  const [especificas, setEspecificas] = useState(plantilla.especificas);
  const [panel, setPanel] = useState<{ columna: Columna; modo: ModoPanel } | null>(
    plantilla.especificas[0] ? { columna: plantilla.especificas[0], modo: "editar" } : null,
  );
  const [porEliminar, setPorEliminar] = useState<Columna | null>(null);
  const [apertura, setApertura] = useState(0);
  const contenedorPanel = useRef<HTMLDivElement>(null);

  const abrir = (columna: Columna, modo: ModoPanel) => {
    setPanel({ columna, modo });
    // Reinicia el panel aunque se abra la misma columna
    setApertura((previa) => previa + 1);
    requestAnimationFrame(() =>
      contenedorPanel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    );
  };

  const guardar = (columna: Columna) => {
    const actualizadas = especificas.some((c) => c.id === columna.id)
      ? especificas.map((c) => (c.id === columna.id ? columna : c))
      : [...especificas, columna];
    // Una fecha no puede vincularse a otra fecha
    setEspecificas(columna.tipo === "Fecha" ? desvincular(actualizadas, columna.id) : actualizadas);
    abrir(columna, "editar");
    showToast({
      type: "success",
      title: "Columna actualizada",
      description: `${columna.nombre} quedó lista en esta plantilla.`,
    });
  };

  const eliminar = (columna: Columna) => {
    const fechas = especificas.filter((c) => c.vinculadaA === columna.id);
    setEspecificas(desvincular(especificas.filter((c) => c.id !== columna.id), columna.id));
    if (panel && [columna, ...fechas].some((c) => c.id === panel.columna.id)) setPanel(null);
    if (fechas.length > 0) {
      showToast({
        type: "warning",
        title: "Hay fechas sin vincular",
        description: `${fechas.map((c) => c.nombre).join(", ")}: elige otra columna.`,
      });
    }
  };

  const nombresUsados = [
    ...plantilla.base,
    ...plantilla.comunes.map((c) => c.nombre),
    ...especificas.filter((c) => c.id !== panel?.columna.id).map((c) => c.nombre),
  ];

  return (
    <>
      <FichaEmpresa
        empresa={empresa}
        detalles={[
          `Plantilla: ${totalColumnas({ ...plantilla, especificas })} campos`,
          ...(plantilla.version ? [`Versión: ${plantilla.version}`] : []),
        ]}
        estado={plantilla.estado}
      />

      <Pestanas
        etiqueta="Secciones de la plantilla"
        pestanas={pestanas}
        activa={activa}
        onChange={setActiva}
      />

      {activa === "vista" && (
        <VistaPrevia columnas={[...plantilla.comunes, ...especificas]} />
      )}

      {activa === "columnas" && (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.75fr)_minmax(400px,1fr)]">
          <div className="min-w-0 space-y-6">
            <Grupo
              titulo={`Columnas para grabar base de ${plantilla.nombre}`}
              nota="No se pueden eliminar ni renombrar."
              Icono={Save}
            >
              {plantilla.base.map((nombre) => (
                <b key={nombre} className={`${estiloChip} bg-[#f1f0ff]`}>
                  {nombre}
                </b>
              ))}
            </Grupo>

            <Grupo
              titulo="Columnas comunes"
              nota="Solo puedes consultar qué opciones de desplegable tiene."
              Icono={LockKeyhole}
            >
              {plantilla.comunes.map((columna) => {
                const abierta = panel?.columna.id === columna.id;
                return (
                  <button
                    key={columna.id}
                    type="button"
                    aria-pressed={abierta}
                    onClick={() => abrir(columna, "ver")}
                    className={`${estiloChip} cursor-pointer transition-colors ${
                      abierta ? "bg-[#4a35e8] !text-white" : "bg-[#f1f0ff] hover:bg-[#dedbff]"
                    }`}
                  >
                    <b className="text-[13px]">{columna.nombre}</b>
                  </button>
                );
              })}
            </Grupo>

            <TablaColumnas
              nombrePlantilla={plantilla.nombre}
              columnas={especificas}
              seleccionada={panel?.columna.id}
              onAgregar={() =>
                abrir(
                  { id: crypto.randomUUID(), nombre: "", tipo: "Lista desplegable", opciones: [] },
                  "crear",
                )
              }
              onVer={(columna) => abrir(columna, "ver")}
              onEditar={(columna) => abrir(columna, "editar")}
              onEliminar={setPorEliminar}
            />
          </div>

          <div ref={contenedorPanel} className="min-w-0 scroll-my-6 xl:sticky xl:top-6">
            {panel ? (
              <PanelColumna
                key={apertura}
                columna={panel.columna}
                modo={panel.modo}
                nombresUsados={nombresUsados}
                vinculables={[...plantilla.comunes, ...especificas].filter(
                  (c) => c.id !== panel.columna.id && c.tipo !== "Fecha",
                )}
                onCancelar={() => setPanel(null)}
                onGuardar={guardar}
              />
            ) : (
              <p className="rounded-2xl bg-white px-6 py-14 text-center text-[#66728a] shadow-[0_4px_30px_rgba(69,69,245,0.07)]">
                Selecciona una columna para ver o editar sus opciones.
              </p>
            )}
          </div>
        </div>
      )}

      {porEliminar && (
        <ModalEliminar
          tipo="columna"
          nombre={porEliminar.nombre}
          onCerrar={() => setPorEliminar(null)}
          onEliminar={() => eliminar(porEliminar)}
        />
      )}
    </>
  );
}
