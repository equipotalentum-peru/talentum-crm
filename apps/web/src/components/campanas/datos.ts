// TODO: reemplazar por los datos de la API

export type Estado = "Activa" | "En preparación" | "Pausada";

export type EstadoPuesto = "Activo" | "Inactivo";

export type PerfilPuesto = {
  codigo: string;
  estudios: string;
  conocimientos: string;
  competencias: string[];
  funciones: string;
  requisitos: string;
  sueldo: string;
  moneda: string;
  horario: string;
  turno: string;
  beneficios: string;
};

export type Puesto = {
  id: string;
  nombre: string;
  area: string;
  tipo: string;
  experiencia: string;
  modalidad: string;
  lugar: string;
  estado: EstadoPuesto;
  perfil?: PerfilPuesto;
};

export type EstadoDocumento = "Vigente" | "Vencido";

export type Documento = {
  id: string;
  nombre: string;
  tipo: string;
  fecha: string;
  estado: EstadoDocumento;
  registradoPor: string;
};

export type DetallesCampana = {
  codigo: string;
  contacto: string;
  descripcion: string;
  observaciones: string;
  consideraciones: string;
};

export type Campana = {
  slug: string;
  nombre: string;
  area: string;
  estado: Estado;
  puestos: Puesto[];
  documentos: Documento[];
  detalles?: DetallesCampana;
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

const puestosEjemplo: Puesto[] = [
  { id: "atencion-cliente", nombre: "Asesor de atención al cliente", area: "Atención al cliente", tipo: "Operativo", experiencia: "3 meses", modalidad: "Remoto", lugar: "Remoto", estado: "Activo" },
  { id: "ventas", nombre: "Asesor de ventas", area: "Ventas", tipo: "Operativo", experiencia: "6 meses", modalidad: "Presencial", lugar: "San Isidro", estado: "Activo", perfil: {
      codigo: "PUE-0018",
      estudios: "Secundaria completa",
      conocimientos: "Atención al cliente, técnicas de venta",
      competencias: ["Comunicación", "Orientación al cliente", "Negociación"],
      funciones: "Atender consultas, ofrecer servicios y gestionar solicitudes de clientes.",
      requisitos: "Disponibilidad para trabajar en horarios rotativos.",
      sueldo: "1200",
      moneda: "PEN",
      horario: "Lun–Sáb · 09:00 a 18:00",
      turno: "Rotativo",
      beneficios: "Comisiones según resultados y condiciones de la empresa.",
    } },
  { id: "canales-escritos", nombre: "Asesor de canales escritos", area: "Atención al cliente", tipo: "Operativo", experiencia: "3 meses", modalidad: "Remoto", lugar: "Lima", estado: "Activo" },
];

const documentosEjemplo = (marca: string, campana: string): Documento[] => {
  const base = { estado: "Vigente" as const, registradoPor: "Gloria Martinez" };
  return [
    { ...base, id: "contrato", nombre: `Contrato_${marca}.pdf`, tipo: "Contrato", fecha: "01/10/2026" },
    { ...base, id: "orden-servicio", nombre: `OS_${campana}.pdf`, tipo: "Orden de servicio", fecha: "01/10/2026" },
    { ...base, id: "orden-compra", nombre: `OC_${campana}.pdf`, tipo: "Orden de compra", fecha: "01/10/2026" },
    { ...base, id: "acuerdo", nombre: "Acuerdo_Comercial.docx", tipo: "Acuerdo", fecha: "02/10/2026" },
  ];
};

// Campañas de relleno mientras no haya datos reales
const ejemplo = (marca: string, cantidad: number, estado: Estado): Campana[] =>
  Array.from({ length: cantidad }, (_, i) => ({
    slug: `campana-${i + 1}`,
    nombre: `Campaña de ejemplo ${i + 1}`,
    area: "Atención al cliente",
    estado,
    puestos: puestosEjemplo,
    documentos: documentosEjemplo(marca, `Campana_${i + 1}`),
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
      { slug: "portabilidad", nombre: "Portabilidad", area: "Atención al cliente", estado: "Activa", puestos: puestosEjemplo, documentos: documentosEjemplo("Konecta", "Portabilidad"), detalles: {
        codigo: "CAM-0025",
        contacto: "Juan Pérez",
        descripcion: "Campaña de atención al cliente para servicios de portabilidad.",
        observaciones: "Campaña prioritaria para atención de solicitudes de portabilidad.",
        consideraciones: "Coordinación directa con el área de atención al cliente del cliente.",
      } },
      { slug: "niubiz", nombre: "Niubiz", area: "Atención al cliente", estado: "Activa", puestos: puestosEjemplo, documentos: documentosEjemplo("Konecta", "Niubiz") },
      { slug: "mi-banco", nombre: "Mi Banco", area: "Atención al cliente", estado: "En preparación", puestos: puestosEjemplo, documentos: documentosEjemplo("Konecta", "Mi_Banco") },
      { slug: "back-office", nombre: "Back Office", area: "Back office", estado: "Pausada", puestos: puestosEjemplo, documentos: documentosEjemplo("Konecta", "Back_Office") },
    ],
  },
  { slug: "covisian", marca: "Covisian", color: "#7a1f1f", razonSocial: "Covisian Perú S.A.C.", estado: "Activa", sector: "BPO", campanas: ejemplo("Covisian", 3, "Activa") },
  { slug: "claro", marca: "Claro", color: "#d71920", logo: "/empresas/claro.webp", razonSocial: "Claro Perú S.A.C.", estado: "Activa", sector: "Telecomunicaciones", campanas: ejemplo("Claro", 2, "Activa") },
  { slug: "atento", marca: "Atento", color: "#0b4f9e", razonSocial: "Atento Perú S.A.C.", estado: "Activa", sector: "BPO", campanas: ejemplo("Atento", 3, "Activa") },
  { slug: "entel", marca: "Entel", color: "#0a6fc2", logo: "/empresas/entel.webp", razonSocial: "Entel Perú S.A.", estado: "En preparación", sector: "Telecomunicaciones", campanas: ejemplo("Entel", 2, "En preparación") },
  { slug: "ransa", marca: "RANSA", color: "#0a9b6a", razonSocial: "RANSA Comercial S.A.", ruc: "20100123456", estado: "Activa", sector: "Logística", campanas: ejemplo("Ransa", 1, "Activa") },
];

// Permite buscar sin importar tildes ni mayúsculas
export const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();




