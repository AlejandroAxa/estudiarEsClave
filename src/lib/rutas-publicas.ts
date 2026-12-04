/**
 * Páginas públicas que van en el sitemap y que tienen versión en Markdown
 * (`/ruta.md`). Las privadas (cuenta, examen, admin, pagos) nunca entran aquí.
 */
import { AREAS } from "./areas-exani";
import { AREAS_GENERALES } from "./areas-generales";
import { todasLasCarreras } from "./carreras";
import { ESTADOS } from "./estados";
import { SEDES } from "./sedes";

// /prepa no va: es «próximamente» y tiene noindex hasta que exista el simulador del EXANI-I.
export function rutasPublicas(): string[] {
  return [
    "",
    "/examen-admision-buap-2027",
    "/convocatoria-buap-2027",
    "/simulador-examen-buap",
    "/guia",
    "/guia-interactiva-exani-ii",
    "/examen-buap-2027-preparatoria",
    "/mini",
    "/carreras",
    ...AREAS_GENERALES.map((a) => `/carreras/${a.slug}`),
    "/carreras/medicina",
    ...todasLasCarreras().map((c) => `/carreras/${c.area.slug}/${c.slug}`),
    "/carreras/sedes",
    ...SEDES.map((s) => `/carreras/sedes/${s.slug}`),
    "/exani-ii-por-estado",
    ...ESTADOS.map((e) => `/exani-ii-por-estado/${e.slug}`),
    "/areas",
    ...AREAS.map((a) => `/areas/${a.slug}`),
    "/planes",
    "/preguntas-frecuentes",
    "/privacidad",
    "/terminos",
  ];
}

/**
 * Ruta de la página a partir de los segmentos de `/ruta.md` («» es la portada).
 * La reescritura puede dejar `/` codificadas en un segmento; un `%` suelto
 * (dirección mal formada) da `null` para responder 404 y no un error.
 */
export function rutaDeSegmentos(segmentos: string[] = []): string | null {
  try {
    const partes = segmentos.flatMap((p) => decodeURIComponent(p).split("/")).filter(Boolean);
    const ruta = partes.length ? `/${partes.join("/")}` : "";
    return ruta === "/index" ? "" : ruta;
  } catch {
    return null;
  }
}

/** Dirección de la versión en Markdown de una página («» es la portada). */
export const rutaMarkdown = (ruta: string) => (ruta === "" || ruta === "/" ? "/index.md" : `${ruta}.md`);

export type SeccionMapa = { titulo: string; paginas: { nombre: string; ruta: string; nota?: string }[] };

/** Las páginas públicas agrupadas por tema, con su nombre (para sitemap.md y llms.txt). */
export function mapaPublico(): SeccionMapa[] {
  return [
    {
      titulo: "Examen de admisión BUAP (EXANI-II)",
      paginas: [
        { nombre: "Simulador EXANI-II para la BUAP (portada)", ruta: "", nota: "qué es el simulador y cómo funciona" },
        { nombre: "Examen de admisión BUAP 2027", ruta: "/examen-admision-buap-2027", nota: "cuándo es, qué examen aplica, cuántas preguntas tiene y el temario" },
        { nombre: "Convocatoria BUAP 2027: pasos para registrarte", ruta: "/convocatoria-buap-2027", nota: "registro, documentos, pago, validación y resultados" },
        { nombre: "Simulador del examen BUAP", ruta: "/simulador-examen-buap", nota: "el examen de práctica oficial, requisitos del examen desde casa y dónde practicar" },
        { nombre: "Guía EXANI-II del CENEVAL para la BUAP", ruta: "/guia", nota: "cuántas preguntas trae cada área, tiempos y qué mide" },
        { nombre: "Guía interactiva EXANI-II", ruta: "/guia-interactiva-exani-ii", nota: "preguntas tipo examen con la explicación de cada opción" },
        { nombre: "Examen BUAP 2027 desde la preparatoria", ruta: "/examen-buap-2027-preparatoria", nota: "cómo prepararse desde la prepa" },
        { nombre: "Mini diagnóstico gratis", ruta: "/mini", nota: "3 preguntas por área, sin cuenta" },
        { nombre: "Preguntas frecuentes", ruta: "/preguntas-frecuentes" },
        { nombre: "Planes y precios", ruta: "/planes" },
      ],
    },
    {
      titulo: "Áreas y módulos del EXANI-II (temario y pregunta resuelta)",
      paginas: [{ nombre: "Temario del EXANI-II BUAP: todas las áreas", ruta: "/areas" }, ...AREAS.map((a) => ({ nombre: a.nombre, ruta: `/areas/${a.slug}`, nota: `${a.reactivos} reactivos` }))],
    },
    {
      titulo: "Carreras de la BUAP y su examen de admisión",
      paginas: [
        { nombre: "Carreras de la BUAP por área de conocimiento", ruta: "/carreras" },
        ...AREAS_GENERALES.map((a) => ({ nombre: a.nombre, ruta: `/carreras/${a.slug}` })),
        { nombre: "Medicina (EXANI-II y EIPM)", ruta: "/carreras/medicina" },
        ...todasLasCarreras().map((c) => ({ nombre: c.nombre, ruta: `/carreras/${c.area.slug}/${c.slug}`, nota: c.area.nombre })),
      ],
    },
    {
      titulo: "Carreras de la BUAP por sede regional",
      paginas: [
        { nombre: "Todas las sedes regionales de la BUAP", ruta: "/carreras/sedes" },
        ...SEDES.map((s) => ({ nombre: `Carreras BUAP en ${s.nombre}`, ruta: `/carreras/sedes/${s.slug}`, nota: `Complejo Regional ${s.complejo}` })),
      ],
    },
    {
      titulo: "EXANI-II en otros estados",
      paginas: [
        { nombre: "Universidades que piden el EXANI-II, por estado", ruta: "/exani-ii-por-estado" },
        ...ESTADOS.map((e) => ({ nombre: `EXANI-II en ${e.nombre}`, ruta: `/exani-ii-por-estado/${e.slug}`, nota: e.universidades.map((u) => u.siglas).join(", ") })),
      ],
    },
    {
      titulo: "Legal",
      paginas: [
        { nombre: "Aviso de privacidad", ruta: "/privacidad" },
        { nombre: "Términos de uso", ruta: "/terminos" },
      ],
    },
  ];
}
