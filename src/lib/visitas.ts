import { createHash } from "node:crypto";

const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|headless|lighthouse|curl|wget|python|axios|node-fetch/i;

export const esBot = (ua: string) => !ua || BOTS.test(ua);
export const esMovil = (ua: string) => /mobi|android|iphone|ipad/i.test(ua);

/** Quita ids, tokens y números largos de la ruta: no guardamos enlaces privados y agrupamos páginas iguales. */
export function normalizarRuta(ruta: string) {
  const limpia = ruta.split(/[?#]/)[0] || "/";
  const partes = limpia
    .split("/")
    .map((p) => (/^[0-9a-f-]{16,}$/i.test(p) || /^[A-Za-z0-9_-]{20,}$/.test(p) || /^\d{3,}$/.test(p) ? ":id" : p));
  const r = partes.join("/").slice(0, 200);
  return r.startsWith("/") ? r : "/";
}

/** Solo el dominio del sitio de donde vino, sin la ruta (puede traer datos de la persona). Null si es el mismo sitio. */
export function dominioReferente(ref: string | null | undefined, propio: string) {
  if (!ref) return null;
  try {
    const h = new URL(ref).hostname.replace(/^www\./, "").toLowerCase();
    if (!h || h === propio.replace(/^www\./, "").toLowerCase()) return null;
    return h.slice(0, 120);
  } catch {
    return null;
  }
}

export const recortar = (v: unknown, n: number) => (typeof v === "string" && v.trim() ? v.trim().toLowerCase().slice(0, n) : null);

/** Hash diario: el mismo navegador cuenta una vez por día; al día siguiente ya no se puede ligar. */
export function visitanteDelDia(ip: string, ua: string, dia = new Date().toISOString().slice(0, 10)) {
  const secreto = process.env.BETTER_AUTH_SECRET ?? "eec";
  return createHash("sha256").update(`${dia}|${ip}|${ua}|${secreto}`).digest("hex").slice(0, 16);
}

/** De qué canal vino una entrada: la etiqueta utm si la trae, si no el dominio de origen. Es SQL para agrupar en la base. */
export const CANAL_SQL = `coalesce(fuente, case
  when referente is null then 'directo'
  when referente ~ '(^|\\.)(tiktok\\.com)$' then 'tiktok'
  when referente ~ '(^|\\.)(google\\.[a-z.]+)$' then 'google'
  when referente ~ '(^|\\.)(facebook\\.com|fb\\.com|fb\\.me|m\\.facebook\\.com|l\\.facebook\\.com|lm\\.facebook\\.com)$' then 'facebook'
  when referente ~ '(^|\\.)(instagram\\.com|l\\.instagram\\.com)$' then 'instagram'
  when referente ~ '(^|\\.)(youtube\\.com|youtu\\.be)$' then 'youtube'
  when referente ~ '(^|\\.)(whatsapp\\.com|wa\\.me)$' then 'whatsapp'
  when referente ~ '(^|\\.)(bing\\.com|duckduckgo\\.com|yahoo\\.com)$' then 'otros buscadores'
  else referente end)`;
