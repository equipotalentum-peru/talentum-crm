// TODO: reemplazar por los datos de la API

export const tiposDato = ["Lista desplegable", "Dato escrito", "Fecha"] as const;
export type TipoDato = (typeof tiposDato)[number];

export type Opcion = { nombre: string; color: string };

export type Columna = {
  id: string;
  nombre: string;
  tipo: TipoDato;
  opciones: Opcion[];
  // Solo para fechas: id de la columna a la que pertenece
  vinculadaA?: string;
};

export type ColumnasPlantilla = {
  base: string[];
  comunes: Columna[];
  especificas: Columna[];
};

export type Plantilla = ColumnasPlantilla & {
  slug: string;
  nombre: string;
  campana: string;
  estado: "Configurada" | "Pendiente";
  version?: string;
};

type PlantillasEmpresa = { campos: number; plantillas: Plantilla[] };

export const totalColumnas = ({ base, comunes, especificas }: ColumnasPlantilla) =>
  base.length + comunes.length + especificas.length;

const VERDE = "#12903f";
const ROJO = "#ee2b2b";
const AMARILLO = "#ffc83d";
const AZUL = "#4aa3ff";
const AZUL_OSCURO = "#12508f";
const MORADO = "#6b35f0";
const LILA = "#c48af0";
const MARRON = "#a5500b";
const GRIS = "#a8a8a0";

const opciones = (...pares: [nombre: string, color: string][]): Opcion[] =>
  pares.map(([nombre, color]) => ({ nombre, color }));

// Listas tomadas del Excel de RANSA (hojas Conductor y Auxiliar de distribución)
const listas = {
  contacto: opciones(
    ["Contacto Efecto", VERDE],
    ["No responde", ROJO],
    ["Número incorrecto", AZUL],
    ["Volver a llamar", MORADO],
    ["No Apto", MARRON],
    ["Envío Masivo", LILA],
    ["Sin contactar", GRIS],
    ["Sede cubierta", AZUL_OSCURO],
  ),
  oferta: opciones(
    ["Acepta", VERDE],
    ["No acepta", ROJO],
    ["Desiste", MARRON],
    ["Interesada", AZUL],
    ["Confirmará", AMARILLO],
    ["Volver a llamar", MORADO],
    ["Sede lejos de residencia", LILA],
    ["No Apto", ROJO],
    ["Reside en provincia", AZUL_OSCURO],
    ["Ya está laborando", GRIS],
    ["No Apto Reingreso", ROJO],
    ["Personal extranjero", AZUL_OSCURO],
    ["No contesta", GRIS],
    ["No Apto por Antecedente", ROJO],
  ),
  siNo: opciones(["Sí", VERDE], ["No", GRIS]),
  envio: opciones(["Enviado", VERDE], ["Pendiente", AMARILLO], ["Falta", ROJO]),
  entrevista: opciones(
    ["Asistió", VERDE],
    ["No asistió", ROJO],
    ["Se retiró", MARRON],
    ["Reprogramar", AMARILLO],
    ["Desiste", GRIS],
  ),
  resultado: opciones(
    ["Apto", VERDE],
    ["Apto con observaciones", AMARILLO],
    ["No Apto", ROJO],
  ),
  evaluacion: opciones(
    ["Apto", VERDE],
    ["No Apto", ROJO],
    ["Desiste", GRIS],
    ["Programado", AZUL],
  ),
  asistenciaEmo: opciones(["Asistió", VERDE], ["Faltó", ROJO], ["Reprogramado", AMARILLO]),
  documentos: opciones(["Completo", VERDE], ["Pendiente", AMARILLO], ["Falta", ROJO]),
  induccion: opciones(["Asistió", VERDE], ["No asistió", ROJO], ["Reprogramado", AMARILLO]),
  estado: opciones(["Contratado", VERDE], ["Desiste", GRIS], ["Baja", ROJO]),
  // En el Excel esta columna es una fecha; las opciones son las del diseño
  entrevistaCliente: opciones(["Por agendar", MORADO], ["Programada", AZUL], ["Realizada", VERDE]),
};

const lista = (nombre: string, valores: Opcion[]): Columna => ({
  id: nombre,
  nombre,
  tipo: "Lista desplegable",
  opciones: valores,
});

const escrito = (nombre: string): Columna => ({
  id: nombre,
  nombre,
  tipo: "Dato escrito",
  opciones: [],
});

const fecha = (nombre: string, vinculadaA: string): Columna => ({
  id: nombre,
  nombre,
  tipo: "Fecha",
  opciones: [],
  vinculadaA,
});

const comunesCon = (contacto: Opcion[]): Columna[] => [
  lista("Contacto", contacto),
  lista("Oferta laboral", listas.oferta),
  lista("Reingreso", listas.siNo),
  lista("CV", listas.envio),
  lista("Entrevista Talentum", listas.entrevista),
  lista("Resultado Talentum", listas.resultado),
  lista("Asistencia entrevista", listas.entrevista),
  lista("Resultado entrevista cliente", listas.resultado),
];

const conductor: ColumnasPlantilla = {
  base: [
    "Fecha",
    "Reclutador",
    "DNI",
    "Nombre y apellidos",
    "Celular",
    "Otro móvil",
    "Distrito",
    "Experiencia",
    "Licencia",
    "Sede",
    "Correo",
    "Fuente",
  ],
  comunes: comunesCon([
    ...listas.contacto,
    ...opciones(["Buzón", AMARILLO], ["Sin Servicio", ROJO]),
  ]),
  especificas: [
    lista("CUL", listas.envio),
    lista("Entrevista cliente", listas.entrevistaCliente),
    escrito("Sala"),
    lista("Verificativa - Antecedente", listas.evaluacion),
    lista("Reporte crediticio", listas.evaluacion),
    fecha("Fecha prueba de manejo", "Resultado prueba de manejo"),
    lista("Resultado prueba de manejo", listas.evaluacion),
    fecha("Fecha de examen médico", "Resultado EMO"),
    lista("Asistencia EMO", listas.asistenciaEmo),
    lista("Resultado EMO", listas.evaluacion),
    lista("People 360", listas.documentos),
    lista("Tu recibo", listas.documentos),
    lista("Inducción", listas.induccion),
    lista("Estado", listas.estado),
    escrito("Observación"),
    fecha("Fecha entrevista Talentum", "Entrevista Talentum"),
  ],
};

const auxiliar: ColumnasPlantilla = {
  base: conductor.base.filter((nombre) => nombre !== "Licencia"),
  comunes: comunesCon([
    ...listas.contacto,
    ...opciones(["Corta llamada", AMARILLO], ["Black list", ROJO]),
  ]),
  especificas: [
    lista("CUL", listas.envio),
    lista("Entrevista cliente", listas.entrevistaCliente),
    escrito("Sala"),
    fecha("Fecha de examen médico", "Resultado EMO"),
    lista("Asistencia EMO", listas.asistenciaEmo),
    lista("Resultado EMO", opciones(["Apto", VERDE], ["No Apto", ROJO], ["Pendiente", AMARILLO])),
    lista("People 360", listas.documentos),
    lista("Tu recibo", listas.documentos),
    lista("Inducción", listas.induccion),
    lista("Estado", [...listas.estado, ...opciones(["No Apto", MARRON])]),
    escrito("Observación"),
    fecha("Fecha entrevista Talentum", "Entrevista Talentum"),
  ],
};

const ejemplo = (campos: number): PlantillasEmpresa => ({
  campos,
  plantillas: [
    {
      slug: "plantilla-1",
      nombre: "Plantilla de ejemplo",
      campana: "Campaña de ejemplo 1",
      estado: "Configurada",
      base: auxiliar.base,
      comunes: auxiliar.comunes,
      especificas: [],
    },
  ],
});

// Las empresas que no están aquí tienen la plantilla pendiente de creación
const porEmpresa: Record<string, PlantillasEmpresa> = {
  konecta: ejemplo(18),
  covisian: ejemplo(22),
  claro: ejemplo(17),
  entel: ejemplo(20),
  ransa: {
    campos: 15,
    plantillas: [
      {
        slug: "conductor",
        nombre: "Conductor",
        campana: "Campaña de ejemplo 1",
        estado: "Configurada",
        version: "v2.3",
        ...conductor,
      },
      {
        slug: "auxiliar-distribucion",
        nombre: "Auxiliar de distribución",
        campana: "Campaña de ejemplo 1",
        estado: "Configurada",
        ...auxiliar,
      },
    ],
  },
};

export const plantillasDe = (empresa: string): PlantillasEmpresa | undefined =>
  porEmpresa[empresa];
