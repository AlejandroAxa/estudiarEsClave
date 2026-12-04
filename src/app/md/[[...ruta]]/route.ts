/**
 * Versión en Markdown de cada página pública: `/guia.md`, `/areas/fisica.md`,
 * `/index.md` para la portada y `/sitemap.md` con el mapa (next.config.ts
 * reescribe `*.md` hacia aquí).
 *
 * Se arma con el HTML que la misma página ya genera, para que diga
 * exactamente lo mismo. Solo responde a las rutas del sitemap: nada privado.
 */
import { mapaMarkdown } from "@/lib/mapa-markdown";
import { htmlAMarkdown, metaDeHtml } from "@/lib/markdown";
import { rutasPublicas } from "@/lib/rutas-publicas";
import { urlSitio } from "@/lib/sitio";

export const dynamic = "force-dynamic";

/** Pide la página al propio servidor; si no responde en local, usa el origen público. */
async function htmlDe(ruta: string, origen: string): Promise<string | null> {
  const locales = [`http://127.0.0.1:${process.env.PORT || 3000}`, origen];
  for (const base of locales) {
    try {
      const r = await fetch(`${base}${ruta || "/"}`, { headers: { accept: "text/html", "x-version-md": "1" }, cache: "no-store", signal: AbortSignal.timeout(15000) });
      if (r.ok) return await r.text();
      if (r.status === 404) return null;
    } catch {
      // Se prueba con la siguiente dirección.
    }
  }
  return null;
}

export async function GET(req: Request, { params }: { params: Promise<{ ruta?: string[] }> }) {
  const partes = ((await params).ruta ?? []).flatMap((p) => decodeURIComponent(p).split("/")).filter(Boolean);
  let ruta = partes.length ? `/${partes.join("/")}` : "";
  if (ruta === "/index") ruta = "";
  // /sitemap.md también pasa por la reescritura de *.md.
  if (ruta === "/sitemap") return mapaMarkdown();
  if (!rutasPublicas().includes(ruta)) return new Response("No encontrada\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });

  const base = urlSitio();
  const html = await htmlDe(ruta, new URL(req.url).origin);
  if (!html) return new Response("No disponible por ahora\n", { status: 503, headers: { "content-type": "text/plain; charset=utf-8", "retry-after": "60" } });

  const { titulo, descripcion } = metaDeHtml(html);
  const canonica = `${base}${ruta || "/"}`;
  const cuerpo = [
    "---",
    `title: ${JSON.stringify(titulo)}`,
    `description: ${JSON.stringify(descripcion)}`,
    `url: ${canonica}`,
    "lang: es-MX",
    "---",
    "",
    htmlAMarkdown(html, base),
    "",
    "---",
    "",
    `Versión en Markdown de ${canonica}. Mapa de todas las páginas: ${base}/sitemap.md`,
    "",
  ].join("\n");

  return new Response(cuerpo, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      // La página buena para Google es la de HTML; esta es su copia en texto.
      link: `<${canonica}>; rel="canonical"`,
      "x-robots-tag": "noindex, follow",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
