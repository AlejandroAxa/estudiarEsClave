import { statSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/areas-exani";
import { AREAS_GENERALES } from "@/lib/areas-generales";
import { todasLasCarreras } from "@/lib/carreras";

import { urlSitio } from "@/lib/sitio";

// Se arma en cada petición para usar el dominio real del servidor.
export const dynamic = "force-dynamic";

// Lo que más se busca (carreras, áreas, guía) va con más prioridad que lo legal.
const PRIORIDAD: [RegExp, number][] = [
  [/^$/, 1],
  [/^\/(guia|guia-interactiva-exani-ii|examen-buap-2027-preparatoria|carreras|areas|mini)$/, 0.9],
  [/^\/carreras\//, 0.8],
  [/^\/areas\//, 0.7],
  [/^\/(planes|preguntas-frecuentes)$/, 0.6],
  [/^\/(privacidad|terminos)$/, 0.2],
];

/**
 * Archivos de los que sale el texto de cada página. La fecha de cambio
 * (lastmod) es la del más reciente: en el VPS el código llega con git pull,
 * que solo toca los archivos que cambiaron. Si los archivos no están (por
 * ejemplo en Vercel), la página va sin fecha.
 */
const FUENTES: [RegExp, string[]][] = [
  [/^$/, ["app/page.tsx", "textos/preguntas.tsx", "textos/es-MX.ts", "lib/areas-generales.ts"]],
  [/^\/guia$/, ["app/guia/page.tsx"]],
  [/^\/guia-interactiva-exani-ii$/, ["app/guia-interactiva-exani-ii/page.tsx"]],
  [/^\/examen-buap-2027-preparatoria$/, ["app/examen-buap-2027-preparatoria/page.tsx", "lib/areas-exani.ts"]],
  [/^\/mini$/, ["app/mini/page.tsx"]],
  [/^\/carreras$/, ["app/carreras/page.tsx", "lib/areas-generales.ts"]],
  [/^\/carreras\/medicina$/, ["app/carreras/medicina/page.tsx"]],
  [/^\/carreras\/[^/]+$/, ["app/carreras/[slug]/page.tsx", "lib/areas-generales.ts"]],
  [/^\/carreras\/[^/]+\/[^/]+$/, ["app/carreras/[slug]/[carrera]/page.tsx", "lib/areas-generales.ts", "lib/carreras.ts", "lib/areas-exani.ts"]],
  [/^\/areas$/, ["app/areas/page.tsx", "lib/areas-exani.ts"]],
  [/^\/areas\//, ["app/areas/[slug]/page.tsx", "lib/areas-exani.ts", "lib/bibliografia-exani.ts", "lib/videos.ts"]],
  [/^\/planes$/, ["app/planes/page.tsx", "lib/planes-area.ts"]],
  [/^\/preguntas-frecuentes$/, ["app/preguntas-frecuentes/page.tsx", "textos/preguntas.tsx"]],
  [/^\/privacidad$/, ["app/privacidad/page.tsx"]],
  [/^\/terminos$/, ["app/terminos/page.tsx"]],
];

function fechaDeCambio(ruta: string): Date | undefined {
  const archivos = FUENTES.find(([re]) => re.test(ruta))?.[1] ?? [];
  let ultima = 0;
  for (const a of archivos) {
    try {
      ultima = Math.max(ultima, statSync(join(process.cwd(), "src", a)).mtimeMs);
    } catch {
      // Sin el archivo no hay fecha confiable.
    }
  }
  return ultima ? new Date(ultima) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = urlSitio();
  // /prepa no va: es «próximamente» y tiene noindex hasta que exista el simulador del EXANI-I.
  const rutas = [
    "",
    "/guia",
    "/guia-interactiva-exani-ii",
    "/examen-buap-2027-preparatoria",
    "/mini",
    "/carreras",
    ...AREAS_GENERALES.map((a) => `/carreras/${a.slug}`),
    "/carreras/medicina",
    ...todasLasCarreras().map((c) => `/carreras/${c.area.slug}/${c.slug}`),
    "/areas",
    ...AREAS.map((a) => `/areas/${a.slug}`),
    "/planes",
    "/preguntas-frecuentes",
    "/privacidad",
    "/terminos",
  ];
  return rutas.map((p) => ({
    url: `${base}${p}`,
    lastModified: fechaDeCambio(p),
    changeFrequency: p === "/privacidad" || p === "/terminos" ? "yearly" : "weekly",
    priority: PRIORIDAD.find(([re]) => re.test(p))?.[1] ?? 0.5,
  }));
}
