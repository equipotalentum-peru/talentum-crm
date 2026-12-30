import Link from "next/link";
import type { Puesto } from "./datos";
import Modal, { botonSecundario } from "./modal";
import { EstadoBadge } from "./ui";

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-4 rounded-lg bg-[#e6e8ff] px-4 py-2 text-[15px]">{titulo}</h3>
      <dl className="grid gap-x-6 gap-y-4 px-1 sm:grid-cols-3">{children}</dl>
    </section>
  );
}

function Dato({
  etiqueta,
  ancho = false,
  children,
}: {
  etiqueta: string;
  ancho?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={ancho ? "sm:col-span-3" : ""}>
      <dt className="text-[13px] text-[#66728a]">{etiqueta}</dt>
      <dd className="mt-0.5 font-bold">
        {children || <span className="font-medium text-[#8490ad]">Sin registrar</span>}
      </dd>
    </div>
  );
}

export default function ResumenPuesto({
  puesto,
  rutaEditar,
  onCerrar,
}: {
  puesto: Puesto;
  rutaEditar: string;
  onCerrar: () => void;
}) {
  const { perfil } = puesto;
  const sueldo =
    perfil?.sueldo &&
    new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: perfil.moneda,
    }).format(Number(perfil.sueldo));

  return (
    <Modal
      titulo={puesto.nombre}
      descripcion="Resumen del puesto de trabajo."
      ancho="max-w-[760px]"
      onCerrar={onCerrar}
    >
      <div className="dashboard-scrollbar max-h-[62vh] space-y-6 overflow-y-auto px-6 py-5">
        <Grupo titulo="Información general">
          <Dato etiqueta="Código">{perfil?.codigo}</Dato>
          <Dato etiqueta="Área">{puesto.area}</Dato>
          <Dato etiqueta="Tipo de puesto">{puesto.tipo}</Dato>
          <Dato etiqueta="Estado">
            <EstadoBadge estado={puesto.estado} />
          </Dato>
          <Dato etiqueta="Modalidad">{puesto.modalidad}</Dato>
          <Dato etiqueta="Lugar de trabajo">{puesto.lugar}</Dato>
        </Grupo>

        <Grupo titulo="Perfil del puesto">
          <Dato etiqueta="Experiencia mínima">{puesto.experiencia}</Dato>
          <Dato etiqueta="Nivel de estudios">{perfil?.estudios}</Dato>
          <Dato etiqueta="Conocimientos">{perfil?.conocimientos}</Dato>
          <Dato etiqueta="Competencias clave" ancho>
            {perfil && perfil.competencias.length > 0 && (
              <span className="mt-1 flex flex-wrap gap-2">
                {perfil.competencias.map((competencia) => (
                  <span
                    key={competencia}
                    className="rounded-full bg-[#e6e0ff] px-3 py-1 text-sm text-[#4a2fd0]"
                  >
                    {competencia}
                  </span>
                ))}
              </span>
            )}
          </Dato>
          <Dato etiqueta="Funciones del puesto" ancho>{perfil?.funciones}</Dato>
          <Dato etiqueta="Requisitos adicionales" ancho>{perfil?.requisitos}</Dato>
        </Grupo>

        <Grupo titulo="Condiciones laborales">
          <Dato etiqueta="Sueldo">{sueldo}</Dato>
          <Dato etiqueta="Horario">{perfil?.horario}</Dato>
          <Dato etiqueta="Turno">{perfil?.turno}</Dato>
          <Dato etiqueta="Otros beneficios" ancho>{perfil?.beneficios}</Dato>
        </Grupo>
      </div>

      <footer className="flex justify-end gap-3 border-t border-[#e6e9f0] px-6 py-4">
        <button type="button" onClick={onCerrar} className={botonSecundario}>
          <b>Cerrar</b>
        </button>
        <Link
          href={rutaEditar}
          onClick={onCerrar}
          className="flex h-11 items-center rounded-lg bg-[#5a3df5] px-5 font-bold text-white transition-opacity hover:opacity-90"
        >
          Editar puesto
        </Link>
      </footer>
    </Modal>
  );
}
