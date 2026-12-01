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
  [/^\/(guia|guia-interactiva-exani-ii|carreras|areas|mini)$/, 0.9],
  [/^\/carreras\//, 0.8],
  [/^\/areas\//, 0.7],
  [/^\/(planes|preguntas-frecuentes)$/, 0.6],
  [/^\/(privacidad|terminos)$/, 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = urlSitio();
  const rutas = [
    "",
    "/guia",
    "/guia-interactiva-exani-ii",
    "/mini",
    "/carreras",
    ...AREAS_GENERALES.map((a) => `/carreras/${a.slug}`),
    "/carreras/medicina",
    ...todasLasCarreras().map((c) => `/carreras/${c.area.slug}/${c.slug}`),
    "/areas",
    ...AREAS.map((a) => `/areas/${a.slug}`),
    "/planes",
    "/preguntas-frecuentes",
    "/prepa",
    "/privacidad",
    "/terminos",
  ];
  return rutas.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "/privacidad" || p === "/terminos" ? "yearly" : "weekly",
    priority: PRIORIDAD.find(([re]) => re.test(p))?.[1] ?? 0.5,
  }));
}
