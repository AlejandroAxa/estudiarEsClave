import { mapaPublico, rutaMarkdown } from "./rutas-publicas";
import { urlSitio } from "./sitio";

/** Mapa de las páginas públicas en Markdown, con ligas a su versión `.md` (se sirve en /sitemap.md). */
export function mapaMarkdown(): Response {
  const base = urlSitio();
  const lineas = [
    "# Mapa del sitio de Estudiar es Clave",
    "",
    "Simulador y guía del EXANI-II (CENEVAL) para el examen de admisión de la BUAP. Cada página tiene su versión en Markdown: la misma dirección terminada en `.md` (la portada es `/index.md`).",
    "",
  ];
  for (const s of mapaPublico()) {
    lineas.push(`## ${s.titulo}`, "");
    for (const p of s.paginas) lineas.push(`- [${p.nombre}](${base}${rutaMarkdown(p.ruta)})${p.nota ? `: ${p.nota}` : ""} · HTML: ${base}${p.ruta || "/"}`);
    lineas.push("");
  }
  return new Response(lineas.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8", "x-robots-tag": "noindex, follow", "cache-control": "public, max-age=0, s-maxage=3600" },
  });
}
