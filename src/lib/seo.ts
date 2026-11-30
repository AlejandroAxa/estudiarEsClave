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
import { urlSitio } from "./sitio";

export const NOMBRE_SITIO = "Estudiar es Clave";

/**
 * Las páginas usan la vista previa general (`/opengraph-image`), salvo las
 * secciones con su propio `opengraph-image.tsx` (`imagenPropia`): si aquí se
 * nombrara una imagen, Next usaría esta y no la del archivo.
 */
export function metaPagina({ titulo, descripcion, ruta, tituloAbsoluto = false, imagenPropia = false }: { titulo: string; descripcion: string; ruta: string; tituloAbsoluto?: boolean; imagenPropia?: boolean }): Metadata {
  const imagen = imagenPropia ? {} : { images: ["/opengraph-image"] };
  const tituloSocial = tituloAbsoluto ? titulo : `${titulo} · ${NOMBRE_SITIO}`;
  return {
    title: tituloAbsoluto ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: { type: "website", locale: "es_MX", siteName: NOMBRE_SITIO, url: ruta, title: tituloSocial, description: descripcion, ...imagen },
    twitter: { card: "summary_large_image", title: tituloSocial, description: descripcion, ...imagen },
  };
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
