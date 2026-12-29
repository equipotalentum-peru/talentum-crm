import DashboardFilters from "@/components/admin/dashboard-filters";
import {
  DashboardKpis,
  DashboardPercentages,
} from "@/components/admin/dashboard-metrics";
import {
  DistributionCharts,
  ResultsCharts,
} from "@/components/admin/dashboard-charts";

const productivity = [
  {
    name: "Victoria Salazar",
    compliance: "109,1 %",
    attendance: "69,2 %",
    active: "61",
    dayOne: "44",
    dayOneRate: "36,7 %",
    followups: "78",
    diagnosis: "Revisar calidad y permanencia",
  },
  {
    name: "Ana Castillo",
    compliance: "94,0 %",
    attendance: "60,6 %",
    active: "42",
    dayOne: "31",
    dayOneRate: "33,0 %",
    followups: "64",
    diagnosis: "Revisar cumplimiento",
  },
  {
    name: "Luis Mendoza",
    compliance: "84,4 %",
    attendance: "55,3 %",
    active: "32",
    dayOne: "22",
    dayOneRate: "28,9 %",
    followups: "52",
    diagnosis: "Revisar cumplimiento",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f0f2ff]">
      <div className="mx-auto max-w-[1800px] space-y-6 p-5 lg:p-7">
        {/* Encabezado */}
        <header>
          <h1 className="text-[30px] leading-tight font-bold tracking-tight text-[#192e4c] max-sm:text-2xl">
            Dashboard de productividad de selección
          </h1>

          <p className="mt-3 text-base text-[#818b9c]">
            Seguimiento de convocatorias, ingresos y permanencia del equipo
          </p>
        </header>

        {/* Filtros */}
        <DashboardFilters />

        {/* Indicadores */}
        <DashboardKpis />

        {/* Porcentajes */}
        <DashboardPercentages />

        {/* Distribución de bases */}
        <DistributionCharts />

        {/* Resultados */}
        <ResultsCharts />

        {/* Tabla de productividad */}
        <section className="overflow-hidden rounded-xl border border-[#e6e9f0] bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-[#1c304d]">
            Detalle de productividad por psicólogo
          </h2>

          <div className="dashboard-scrollbar mt-5 overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="bg-[#f0f3f7] text-[13px] font-semibold text-[#748094]">
                  <th className="px-4 py-4">Psicólogo</th>
                  <th className="px-4 py-4 text-center">Cumplimiento</th>
                  <th className="px-4 py-4 text-center">Asistencia</th>
                  <th className="px-4 py-4 text-center">Activos nuevos</th>
                  <th className="px-4 py-4 text-center">Día 1</th>
                  <th className="px-4 py-4 text-center">
                    Día 1 / convocados
                  </th>
                  <th className="px-4 py-4 text-center">Seguimientos</th>
                  <th className="px-4 py-4">Diagnóstico</th>
                </tr>
              </thead>

              <tbody>
                {productivity.map((person) => (
                  <tr
                    key={person.name}
                    className="border-b border-[#edf0f4] last:border-0 hover:bg-[#fafbff]"
                  >
                    <td className="whitespace-nowrap px-4 py-3 text-sm font-bold text-[#203450]">
                      {person.name}
                    </td>
                    <td className="px-4 py-3 text-center text-sm">
                      {person.compliance}
                    </td>
                    <td className="px-4 py-3 text-center text-sm">
                      {person.attendance}
                    </td>
                    <td className="px-4 py-3 text-center text-sm">
                      {person.active}
                    </td>
                    <td className="px-4 py-3 text-center text-sm">
                      {person.dayOne}
                    </td>
                    <td className="px-4 py-3 text-center text-sm">
                      {person.dayOneRate}
                    </td>
                    <td className="px-4 py-3 text-center text-sm">
                      {person.followups}
                    </td>
                    <td className="max-w-[180px] px-4 py-3 text-xs leading-relaxed text-[#34445b]">
                      {person.diagnosis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}