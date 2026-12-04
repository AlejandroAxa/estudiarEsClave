/**
 * Metadatos y datos estructurados (JSON-LD) de las páginas públicas.
 *
 * `metaPagina` arma título, descripción, URL canónica y las vistas previas de
 * Open Graph y X con los mismos textos, para que Google y las ligas que se
 * comparten en WhatsApp o Facebook digan lo mismo que la página.
 */
import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";
import { FACEBOOK_URL, TIKTOK_URL, YOUTUBE_URL } from "./redes";
import { rutaMarkdown } from "./rutas-publicas";
import { urlSitio } from "./sitio";

export const NOMBRE_SITIO = "Estudiar es Clave";

/**
 * Las páginas usan la vista previa general (`/opengraph-image`), salvo las
 * secciones con su propio `opengraph-image.tsx` (`imagenPropia`): si aquí se
 * nombrara una imagen, Next usaría esta y no la del archivo.
 */
/** Google corta los títulos cerca de los 60 caracteres. */
const LARGO_TITULO = 65;
const SUFIJO = ` · ${NOMBRE_SITIO}`;

/**
 * Con `indexar: false` la página sale de Google (noindex) pero sus ligas se
 * siguen. Si el título con « · Estudiar es Clave» no cabe, va sin el sufijo
 * para que lo que se corte sea la marca y no la búsqueda.
 */
export function metaPagina({
  titulo,
  descripcion,
  ruta,
  tituloAbsoluto = false,
  imagenPropia = false,
  indexar = true,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
  tituloAbsoluto?: boolean;
  imagenPropia?: boolean;
  indexar?: boolean;
}): Metadata {
  tituloAbsoluto ||= titulo.length + SUFIJO.length > LARGO_TITULO;
  const imagen = imagenPropia ? {} : { images: ["/opengraph-image"] };
  const tituloSocial = tituloAbsoluto ? titulo : `${titulo}${SUFIJO}`;
  return {
    title: tituloAbsoluto ? { absolute: titulo } : titulo,
    description: descripcion,
    // La misma página en Markdown (`/ruta.md`), solo para las que se indexan.
    alternates: { canonical: ruta, ...(indexar ? { types: { "text/markdown": rutaMarkdown(ruta) } } : {}) },
    openGraph: { type: "website", locale: "es_MX", siteName: NOMBRE_SITIO, url: ruta, title: tituloSocial, description: descripcion, ...imagen },
    twitter: { card: "summary_large_image", title: tituloSocial, description: descripcion, ...imagen },
    ...(indexar ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Google corta las descripciones cerca de los 155 caracteres. */
export const LARGO_DESCRIPCION = 158;

/** La primera opción que cabe en `max` caracteres (o la más corta si ninguna cabe). */
export function elQueQuepa(opciones: string[], max: number): string {
  return opciones.find((o) => o.length <= max) ?? [...opciones].sort((a, b) => a.length - b.length)[0];
}

/** Texto plano de un nodo de React (para las respuestas con ligas). */
export function textoPlano(nodo: ReactNode): string {
  if (nodo === null || nodo === undefined || typeof nodo === "boolean") return "";
  if (typeof nodo === "string" || typeof nodo === "number") return String(nodo);
  if (Array.isArray(nodo)) return nodo.map(textoPlano).join("");
  if (isValidElement<{ children?: ReactNode }>(nodo)) return textoPlano(nodo.props.children);
  return "";
}

/** JSON listo para `<script type="application/ld+json">`, sin romper la etiqueta. */
export const jsonLd = (datos: object) => JSON.stringify(datos).replace(/</g, "\\u003c");

export function ldOrganizacion() {
  const base = urlSitio();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${base}/#organizacion`,
        name: NOMBRE_SITIO,
        url: base,
        logo: `${base}/icon.svg`,
        sameAs: [FACEBOOK_URL, TIKTOK_URL, YOUTUBE_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#sitio`,
        name: NOMBRE_SITIO,
        url: base,
        inLanguage: "es-MX",
        publisher: { "@id": `${base}/#organizacion` },
      },
    ],
  };
}

export function ldPreguntas(preguntas: { p: string; r: ReactNode }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map(({ p, r }) => ({ "@type": "Question", name: p, acceptedAnswer: { "@type": "Answer", text: textoPlano(r) } })),
  };
}

/** Migas de pan: [nombre, ruta] desde la portada hasta la página actual. */
export function ldMigas(pasos: [string, string][]) {
  const base = urlSitio();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Inicio", ""] as [string, string], ...pasos].map(([name, ruta], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${base}${ruta}` })),
  };
}

/** Lista de páginas (índices de áreas y carreras): [nombre, ruta]. */
export function ldLista(nombre: string, elementos: [string, string][]) {
  const base = urlSitio();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: nombre,
    numberOfItems: elementos.length,
    itemListElement: elementos.map(([name, ruta], i) => ({ "@type": "ListItem", position: i + 1, name, url: `${base}${ruta}` })),
  };
}

/** Planes con su precio en pesos, IVA incluido: [nombre, descripción, precio, ancla]. */
export function ldPlanes(planes: { nombre: string; descripcion: string; precio: number; ancla: string }[]) {
  const base = urlSitio();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Planes del simulador EXANI-II para la BUAP",
    itemListElement: planes.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.nombre,
        description: p.descripcion,
        brand: { "@type": "Brand", name: NOMBRE_SITIO },
        offers: {
          "@type": "Offer",
          price: p.precio.toFixed(2),
          priceCurrency: "MXN",
          availability: "https://schema.org/InStock",
          url: `${base}/planes#${p.ancla}`,
        },
      },
    })),
  };
}
