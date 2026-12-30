"use client";

import { useSyncExternalStore } from "react";
import type { Empresa } from "./datos";

// TODO: reemplazar por la API. Las campañas eliminadas se recuerdan
// mientras la página esté abierta y vuelven al recargar.
let eliminadas: string[] = [];
const ninguna: string[] = [];
const oyentes = new Set<() => void>();

const clave = (empresa: string, campana: string) => `${empresa}/${campana}`;

export function eliminarCampana(empresa: string, campana: string) {
  eliminadas = [...eliminadas, clave(empresa, campana)];
  oyentes.forEach((avisar) => avisar());
}

const suscribir = (avisar: () => void) => {
  oyentes.add(avisar);
  return () => {
    oyentes.delete(avisar);
  };
};

export function useCampanas(empresa: Empresa) {
  const lista = useSyncExternalStore(suscribir, () => eliminadas, () => ninguna);
  return empresa.campanas.filter((c) => !lista.includes(clave(empresa.slug, c.slug)));
}
