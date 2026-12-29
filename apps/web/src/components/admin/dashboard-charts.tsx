"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import type { PieLabelRenderProps } from "recharts";

type ChartItem = {
  name: string;
  value: number;
  color: string;
};

const generalData: ChartItem[] = [
  { name: "Pendientes", value: 290, color: "#5724df" },
  { name: "Contacto efectivo", value: 182, color: "#147d49" },
  { name: "No contesta", value: 135, color: "#b66a00" },
  { name: "Celular apagado", value: 97, color: "#111111" },
  { name: "Número incorrecto", value: 120, color: "#c51e32" },
  { name: "Envío masivo", value: 67, color: "#3269d9" },
];

const contactData: ChartItem[] = [
  { name: "Interesado", value: 18, color: "#8b78d9" },
  { name: "No cumple con el perfil", value: 8, color: "#a77780" },
  { name: "Desiste", value: 10, color: "#f4ad45" },
  { name: "Apto", value: 6, color: "#48b889" },
  { name: "No apto – Black List", value: 3, color: "#e96f85" },
  { name: "Se encuentra laborando", value: 5, color: "#5594e5" },
  { name: "No apto – Oferta no atractiva", value: 5, color: "#a58ae6" },
];

const aptData: ChartItem[] = [
  { name: "Seleccionado", value: 18, color: "#5724df" },
  { name: "No apto – Por antecedente", value: 8, color: "#d65a78" },
  { name: "No apto – Entrevista cliente", value: 10, color: "#c51e32" },
  { name: "Desiste", value: 6, color: "#b66a00" },
  { name: "Ingreso", value: 3, color: "#147d49" },
  { name: "No apto por antecedentes", value: 5, color: "#e88c9b" },
];

const psychologistData = [
  { name: "Victoria Salazar", convocados: 120, meta: 110 },
  { name: "Ana Castillo", convocados: 94, meta: 100 },
  { name: "Luis Mendoza", convocados: 76, meta: 90 },
];

const clientData = [
  {
    name: "Konecta",
    convocados: 130,
    asistieron: 88,
    activos: 62,
    ingresos: 45,
  },
  {
    name: "Atento",
    convocados: 94,
    asistieron: 58,
    activos: 45,
    ingresos: 32,
  },
  {
    name: "Entel",
    convocados: 64,
    asistieron: 37,
    activos: 28,
    ingresos: 20,
  },
];

const tooltipStyle = {
  borderRadius: "9px",
  border: "1px solid #e5e9f1",
  backgroundColor: "#ffffff",
  boxShadow: "0 5px 20px rgba(20, 40, 75, 0.10)",
  padding: "7px 10px",
  fontSize: "10px",
  fontFamily: "Plus Jakarta Sans Variable, sans-serif",
};

const tooltipLabelStyle = {
  color: "#1b2e49",
  fontSize: "10px",
  fontWeight: 600,
  marginBottom: "3px",
};

const tooltipItemStyle = {
  color: "#536176",
  fontSize: "10px",
  padding: "1px 0",
};

/* Etiquetas numéricas de los gráficos circulares */

function renderPieValueLabel(props: PieLabelRenderProps) {
  const centerX = Number(props.cx);
  const centerY = Number(props.cy);
  const midAngle = Number(props.midAngle);
  const innerRadius = Number(props.innerRadius);
  const outerRadius = Number(props.outerRadius);

  if (
    ![
      centerX,
      centerY,
      midAngle,
      innerRadius,
      outerRadius,
    ].every(Number.isFinite)
  ) {
    return null;
  }

  const radius = innerRadius + (outerRadius - innerRadius) * 0.58;

  const angle = (-midAngle * Math.PI) / 180;

  const x = centerX + radius * Math.cos(angle);
  const y = centerY + radius * Math.sin(angle);

  return (
    <text
      x={x}
      y={y}
      fill="#ffffff"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={700}
    >
      {String(props.value ?? "")}
    </text>
  );
}

/* Tarjeta contenedora */

function ChartCard({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`min-w-0 overflow-hidden rounded-xl border border-[#e6e9f0] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md ${className}`}
    >
      <h3 className="text-[14px] font-bold tracking-[-0.035em] text-[#1c304d]">
        {title}
      </h3>

      <p className="mt-1 text-[11px] font-medium tracking-[-0.015em] text-[#8993a2]">
        {subtitle}
      </p>

      {children}
    </article>
  );
}

/* Gráficos circulares */

function PieCard({
  title,
  subtitle,
  data,
}: {
  title: string;
  subtitle: string;
  data: ChartItem[];
}) {
  return (
    <ChartCard title={title} subtitle={subtitle}>
      <div className="mt-3 grid min-h-[255px] grid-cols-[minmax(0,1.25fr)_minmax(118px,0.9fr)] items-center gap-2 max-sm:grid-cols-1">

        {/* Gráfico circular */}
        <div className="h-[255px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={0}
                outerRadius="88%"
                paddingAngle={1}
                stroke="#ffffff"
                strokeWidth={1.5}
                labelLine={false}
                label={renderPieValueLabel}
                minAngle={2}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip
                contentStyle={tooltipStyle}
                labelStyle={tooltipLabelStyle}
                itemStyle={tooltipItemStyle}
                wrapperStyle={{ outline: "none" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Leyenda */}
        <div className="flex min-w-0 flex-col gap-[10px] max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4">
          {data.map((entry) => (
            <div
              key={entry.name}
              className="flex min-w-0 items-start gap-2"
            >
              <span
                className="mt-[3px] h-[9px] w-[9px] shrink-0 rounded-[3px]"
                style={{ backgroundColor: entry.color }}
              />

              <span className="text-[10px] font-medium leading-[1.4] tracking-[-0.015em] text-[#475469]">
                {entry.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}

/* Distribución de las bases */

export function DistributionCharts() {
  return (
    <section className="grid grid-cols-[1fr_1.25fr_1fr] gap-4 max-2xl:grid-cols-2 max-lg:grid-cols-1">
      <PieCard
        title="Base General"
        subtitle="Distribución por indicador · 891 registros"
        data={generalData}
      />

      <PieCard
        title="Base de Contacto Efectivo"
        subtitle="Distribución de la gestión · 55 candidatos"
        data={contactData}
      />

      <PieCard
        title="Base de Aptos"
        subtitle="Distribución por resultado · 50 registros"
        data={aptData}
      />
    </section>
  );
}

/* Resultados */

export function ResultsCharts() {
  return (
    <section className="grid grid-cols-2 gap-5 max-lg:grid-cols-1">

      {/* Resultados por psicólogo */}
      <ChartCard
        title="Resultados por psicólogo"
        subtitle="Convocados frente a la meta del periodo"
      >
        {/* Leyenda */}
        <div className="mt-5 flex flex-wrap gap-5 text-[11px] font-medium text-[#7c8798]">
          <span className="flex items-center gap-2">
            <span className="h-[10px] w-[10px] rounded-[3px] bg-[#4545f5]" />
            Cantidad de Convocados
          </span>

          <span className="flex items-center gap-2">
            <span className="h-[10px] w-[10px] rounded-[3px] bg-[#c5c8fa]" />
            Meta total
          </span>
        </div>

        {/* Barras horizontales */}
        <div className="mt-5 flex flex-col justify-center gap-5 py-2">
          {psychologistData.map((person) => (
            <div
              key={person.name}
              className="grid grid-cols-[minmax(100px,125px)_minmax(0,1fr)_65px] items-center gap-3"
            >
              {/* Nombre */}
              <span className="text-right text-[11px] font-medium text-[#34445b]">
                {person.name}
              </span>

              {/* Barras */}
              <div className="flex min-w-0 justify-start">
                <div className="flex w-full max-w-[330px] flex-col gap-[5px]">
                  <div
                    className="h-[12px] rounded-full bg-[#4545f5] transition-all duration-300"
                    style={{
                      width: `${(person.convocados / 120) * 100}%`,
                    }}
                  />

                  <div
                    className="h-[10px] rounded-full bg-[#c5c8fa] transition-all duration-300"
                    style={{
                      width: `${(person.meta / 120) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Valores */}
              <span className="whitespace-nowrap text-right text-[11px] font-bold tabular-nums text-[#1c304d]">
                {person.convocados} / {person.meta}
              </span>
            </div>
          ))}
        </div>
      </ChartCard>

      {/* Resultados por cliente */}
      <ChartCard
        title="Resultados por cliente"
        subtitle="Comparación de los cuatro indicadores"
      >
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-semibold text-[#7c8798]">
          {[
            ["Convocados", "#4545f5"],
            ["Asistieron", "#7777f5"],
            ["Activos nuevos", "#4c91a1"],
            ["Ingresos por mes", "#179879"],
          ].map(([label, color]) => (
            <span
              key={label}
              className="flex items-center gap-2"
            >
              <span
                className="h-[9px] w-[9px] rounded-sm"
                style={{ backgroundColor: color }}
              />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-3 h-[225px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={clientData}
              margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
              barGap={3}
            >
              <CartesianGrid stroke="#e8ebf1" vertical={false} />

              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#475469", fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fontSize: 10, fill: "#8993a2" }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={tooltipStyle}
                labelStyle={tooltipLabelStyle}
                itemStyle={tooltipItemStyle}
                wrapperStyle={{ outline: "none" }}
              />

              <Bar
                dataKey="convocados"
                name="Convocados"
                fill="#4545f5"
                radius={[3, 3, 0, 0]}
              />

              <Bar
                dataKey="asistieron"
                name="Asistieron"
                fill="#7777f5"
                radius={[3, 3, 0, 0]}
              />

              <Bar
                dataKey="activos"
                name="Activos nuevos"
                fill="#4c91a1"
                radius={[3, 3, 0, 0]}
              />

              <Bar
                dataKey="ingresos"
                name="Ingresos por mes"
                fill="#179879"
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </section>
  );
}