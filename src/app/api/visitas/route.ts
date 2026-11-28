import { db } from "@/db";
import * as s from "@/db/schema";
import { ipDe, limitar } from "@/lib/limites";
import { dominioReferente, esBot, esMovil, normalizarRuta, recortar, visitanteDelDia } from "@/lib/visitas";

export const dynamic = "force-dynamic";

/** Registra una página vista. Lo llama <Medidor /> con sendBeacon; nunca falla hacia el navegador. */
export async function POST(req: Request) {
  const ua = req.headers.get("user-agent") ?? "";
  if (esBot(ua)) return new Response(null, { status: 204 });
  const ip = ipDe(req.headers);
  if (!(await limitar("general", `visita:${ip}`)).ok) return new Response(null, { status: 204 });
  let d: Record<string, unknown>;
  try {
    const crudo: unknown = JSON.parse((await req.text()).slice(0, 4000));
    if (!crudo || typeof crudo !== "object" || Array.isArray(crudo)) return new Response(null, { status: 204 });
    d = crudo as Record<string, unknown>;
  } catch {
    return new Response(null, { status: 204 });
  }
  const ruta = typeof d.ruta === "string" ? normalizarRuta(d.ruta) : null;
  if (!ruta || ruta.startsWith("/admin") || ruta.startsWith("/api")) return new Response(null, { status: 204 });
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(":")[0];
  try {
    await db.insert(s.visita).values({
      ruta,
      referente: dominioReferente(typeof d.ref === "string" ? d.ref : null, host),
      fuente: recortar(d.fuente, 60),
      medio: recortar(d.medio, 60),
      campana: recortar(d.campana, 80),
      contenido: recortar(d.contenido, 80),
      visitante: visitanteDelDia(ip, ua),
      movil: esMovil(ua),
    });
  } catch (e) {
    console.error("visita_fallo", (e as Error).message);
  }
  return new Response(null, { status: 204 });
}
