// TODO: reemplazar por los datos de la API

export type Estado = "Activa" | "En preparación" | "Pausada";

export type Campana = {
  slug: string;
  nombre: string;
  estado: Estado;
  tipoPuesto: string;
};

export type Empresa = {
  slug: string;
  marca: string;
  color: string;
  logo?: string;
  razonSocial: string;
  ruc?: string;
  estado: Estado;
  sector: string;
  campanas: Campana[];
};

// Campañas de relleno mientras no haya datos reales
const ejemplo = (cantidad: number, estado: Estado): Campana[] =>
  Array.from({ length: cantidad }, (_, i) => ({
    slug: `campana-${i + 1}`,
    nombre: `Campaña de ejemplo ${i + 1}`,
    estado,
    tipoPuesto: "Atención al cliente",
  }));

export const empresas: Empresa[] = [
  {
    slug: "konecta",
    marca: "Konecta",
    color: "#12355b",
    razonSocial: "Konecta Perú S.A.",
    ruc: "20123456789",
    estado: "Activa",
    sector: "BPO",
    campanas: [
      { slug: "portabilidad", nombre: "Portabilidad", estado: "Activa", tipoPuesto: "Ventas" },
      { slug: "niubiz", nombre: "Niubiz", estado: "Activa", tipoPuesto: "Atención al cliente" },
      { slug: "mi-banco", nombre: "Mi Banco", estado: "En preparación", tipoPuesto: "Atención al cliente" },
      { slug: "back-office", nombre: "Back Office", estado: "Pausada", tipoPuesto: "Back office" },
    ],
  },
  { slug: "covisian", marca: "Covisian", color: "#7a1f1f", razonSocial: "Covisian Perú S.A.C.", estado: "Activa", sector: "BPO", campanas: ejemplo(3, "Activa") },
  { slug: "claro", marca: "Claro", color: "#d71920", logo: "/empresas/claro.webp", razonSocial: "Claro Perú S.A.C.", estado: "Activa", sector: "Telecomunicaciones", campanas: ejemplo(2, "Activa") },
  { slug: "atento", marca: "Atento", color: "#0b4f9e", razonSocial: "Atento Perú S.A.C.", estado: "Activa", sector: "BPO", campanas: ejemplo(3, "Activa") },
  { slug: "entel", marca: "Entel", color: "#0a6fc2", logo: "/empresas/entel.webp", razonSocial: "Entel Perú S.A.", estado: "En preparación", sector: "Telecomunicaciones", campanas: ejemplo(2, "En preparación") },
];

// Permite buscar sin importar tildes ni mayúsculas
export const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
