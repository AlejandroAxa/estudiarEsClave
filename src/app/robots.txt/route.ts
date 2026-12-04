/**
 * robots.txt con las mismas reglas de siempre más dos comentarios que dicen
 * dónde está la versión en Markdown. Los comentarios no cambian el rastreo.
 */
import { urlSitio } from "@/lib/sitio";

// Se arma en cada petición para usar el dominio real del servidor.
export const dynamic = "force-dynamic";

const PRIVADAS = ["/admin", "/api", "/a/", "/pagar/", "/examen/", "/cuenta", "/inicio"];

export function GET() {
  const base = urlSitio();
  const texto = [
    "# Estudiar es Clave: simulador del EXANI-II para la BUAP.",
    `# Mapa en Markdown para lectores y modelos de lenguaje: ${base}/sitemap.md (guía corta: ${base}/llms.txt).`,
    "User-Agent: *",
    "Allow: /",
    ...PRIVADAS.map((r) => `Disallow: ${r}`),
    "",
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(texto, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
