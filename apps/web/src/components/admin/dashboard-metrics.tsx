import {
  UsersRound,
  SquareCheck,
  BriefcaseBusiness,
  Flag,
} from "lucide-react";

const indicators = [
  {
    label: "Convocados",
    value: "290",
    description: "Personas convocadas",
    icon: UsersRound,
  },
  {
    label: "Asistieron",
    value: "182",
    description: "Asistencias registradas",
    icon: SquareCheck,
  },
  {
    label: "Activos nuevos",
    value: "135",
    description: "Altas del periodo",
    icon: BriefcaseBusiness,
  },
  {
    label: "Ingresos Día 1",
    value: "97",
    description: "Ingresos al primer día",
    icon: Flag,
  },
];

const percentages = [
  {
    label: "Cumplimiento de meta",
    value: "96,7 %",
    description: "Convocados / meta",
  },
  {
    label: "Asistencia",
    value: "62,8 %",
    description: "Asistieron / convocados",
  },
  {
    label: "Activos / asistentes",
    value: "74,2 %",
    description: "Activos nuevos / asistieron",
  },
  {
    label: "Día 1 / convocados",
    value: "33,4 %",
    description: "Ingresos Día 1 / convocados",
  },
];

export function DashboardKpis() {
  return (
    <section className="grid grid-cols-4 gap-6 max-xl:grid-cols-2 max-sm:grid-cols-1">
      {indicators.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.label}
            className="rounded-xl border border-[#e6e9f0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold tracking-[-0.02em] text-[#778397]">
                {item.label}
              </p>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0f0ff] text-[#4545f5]">
                <Icon size={21} strokeWidth={1.7} />
              </div>
            </div>

            <p className="dashboard-number mt-2 text-[35px] leading-none text-[#172c49]">
              {item.value}
            </p>

            <p className="mt-4 text-[13px] font-medium text-[#8791a0]">
              {item.description}
            </p>
          </article>
        );
      })}
    </section>
  );
}

export function DashboardPercentages() {
  return (
    <section className="grid grid-cols-4 divide-x divide-[#e6e9f0] rounded-xl border border-[#e6e9f0] bg-white px-2 py-4 shadow-sm max-lg:grid-cols-2 max-lg:divide-x-0 max-lg:gap-y-5 max-sm:grid-cols-1">
      {percentages.map((item) => (
        <div key={item.label} className="px-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-bold tracking-[-0.025em] text-[#1c304d]">
              {item.label}
            </p>

            <span className="dashboard-number text-[21px] text-[#4545f5]">
              {item.value}
            </span>
          </div>

          <p className="mt-1 text-[12px] font-medium text-[#8992a0]">
            {item.description}
          </p>
        </div>
      ))}
    </section>
  );
}