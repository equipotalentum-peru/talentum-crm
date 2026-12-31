import { Eye, Layers, PencilLine, Plus, Trash2 } from "lucide-react";
import type { Columna } from "./datos";

const estiloAccion =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors";

export default function TablaColumnas({
  nombrePlantilla,
  columnas,
  seleccionada,
  onAgregar,
  onVer,
  onEditar,
  onEliminar,
}: {
  nombrePlantilla: string;
  columnas: Columna[];
  seleccionada?: string;
  onAgregar: () => void;
  onVer: (columna: Columna) => void;
  onEditar: (columna: Columna) => void;
  onEliminar: (columna: Columna) => void;
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-[0_4px_30px_rgba(69,69,245,0.07)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ebecff] text-[#4a35e8]">
            <Layers size={22} aria-hidden />
          </span>
          <h2 className="text-lg text-[#14274a]">
            Columnas específicas de {nombrePlantilla}
          </h2>
        </div>
        <button
          type="button"
          onClick={onAgregar}
          className="flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#5a35ee] to-[#4326e0] px-5 text-white transition-opacity hover:opacity-90"
        >
          <Plus size={20} aria-hidden />
          <b>Agregar columna</b>
        </button>
      </div>

      <div className="dashboard-scrollbar max-h-[560px] overflow-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm text-[#14274a]">
          <thead className="sticky top-0 z-10 bg-[#eef0ff] text-[13px]">
            <tr>
              <th scope="col" className="w-14 px-4 py-3 font-bold">#</th>
              <th scope="col" className="px-4 py-3 font-bold">Nombre de la columna</th>
              <th scope="col" className="w-[220px] px-4 py-3 font-bold">Tipo de dato</th>
              <th scope="col" className="w-[150px] px-4 py-3 text-center font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {columnas.map((columna, i) => (
              <tr
                key={columna.id}
                className={`border-b border-[#eceefb] ${
                  columna.id === seleccionada ? "bg-[#f3f2ff]" : "hover:bg-[#fafaff]"
                }`}
              >
                <td className="px-4 py-1.5 text-[#66728a]">{i + 1}</td>
                <td className="px-4 py-1.5 font-bold">{columna.nombre}</td>
                <td className="px-4 py-1.5">
                  <span className="flex h-9 items-center rounded-lg border border-[#dcdff5] bg-white px-3 text-[#2b3a58]">
                    {columna.tipo}
                  </span>
                </td>
                <td className="px-4 py-1.5">
                  <div className="flex justify-center gap-1">
                    <button
                      type="button"
                      aria-label={`Ver ${columna.nombre}`}
                      onClick={() => onVer(columna)}
                      className={`${estiloAccion} text-[#4a35e8] hover:bg-[#ebecff]`}
                    >
                      <Eye size={19} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Editar ${columna.nombre}`}
                      onClick={() => onEditar(columna)}
                      className={`${estiloAccion} text-[#4a35e8] hover:bg-[#ebecff]`}
                    >
                      <PencilLine size={18} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Eliminar ${columna.nombre}`}
                      onClick={() => onEliminar(columna)}
                      className={`${estiloAccion} text-[#d33b4b] hover:bg-[#fff0f1]`}
                    >
                      <Trash2 size={18} strokeWidth={1.75} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {columnas.length === 0 && (
              <tr>
                <td colSpan={4} className="py-10 text-center text-[#66728a]">
                  Esta plantilla todavía no tiene columnas específicas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
