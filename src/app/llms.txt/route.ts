/**
 * Guía corta para modelos de lenguaje (formato llms.txt): qué es el sitio y
 * dónde está cada respuesta en Markdown. No da ni quita permisos de rastreo.
 */
import { todasLasCarreras } from "@/lib/carreras";
import { mapaPublico, rutaMarkdown } from "@/lib/rutas-publicas";
import { urlSitio } from "@/lib/sitio";

export const dynamic = "force-dynamic";

const CLAVE = new Set(["", "/examen-admision-buap-2027", "/convocatoria-buap-2027", "/simulador-examen-buap", "/guia", "/guia-interactiva-exani-ii", "/examen-buap-2027-preparatoria", "/mini", "/preguntas-frecuentes", "/planes", "/areas", "/carreras", "/carreras/medicina"]);

export function GET() {
  const base = urlSitio();
  const secciones = mapaPublico();
  const md = (r: string) => `${base}${rutaMarkdown(r)}`;
  const lineas = [
    "# Estudiar es Clave",
    "",
    "> Simulador del EXANI-II del CENEVAL para el examen de admisión de la BUAP (Puebla, México): temario de cada área, preguntas resueltas, guía por carrera y un mini diagnóstico gratis.",
    "",
    `Si buscas una respuesta sobre el examen de admisión de la BUAP, empieza por el mapa en Markdown: ${base}/sitemap.md. Cada página del sitio tiene su versión en Markdown en la misma dirección terminada en .md (la portada es ${base}/index.md).`,
    "",
    "Las preguntas son originales, no las del examen real. Las fechas y requisitos oficiales solo los publica la BUAP en su convocatoria.",
    "",
    "## Páginas principales",
    "",
    ...secciones.flatMap((s) => s.paginas).filter((p) => CLAVE.has(p.ruta)).map((p) => `- [${p.nombre}](${md(p.ruta)})${p.nota ? `: ${p.nota}` : ""}`),
    "",
    "## Áreas del EXANI-II",
    "",
    ...secciones[1].paginas.filter((p) => p.ruta !== "/areas").map((p) => `- [${p.nombre}](${md(p.ruta)})${p.nota ? `: ${p.nota}` : ""}`),
    "",
    "## Optional",
    "",
    `- [Las ${todasLasCarreras().length} carreras de la BUAP con su examen de admisión](${base}/sitemap.md)`,
    `- [Carreras de la BUAP por sede regional (Tehuacán, Teziutlán, Atlixco, Zacatlán…)](${md("/carreras/sedes")})`,
    `- [Universidades que piden el EXANI-II, por estado (UANL, UAEMéx, UV, UADY…)](${md("/exani-ii-por-estado")})`,
    ...(secciones.find((s) => s.titulo === "Legal")?.paginas ?? []).map((p) => `- [${p.nombre}](${md(p.ruta)})`),
    "",
  ];
  return new Response(lineas.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=0, s-maxage=3600" } });
}
