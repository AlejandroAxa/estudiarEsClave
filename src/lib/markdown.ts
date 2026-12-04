/**
 * Pasa a Markdown el HTML que ya genera una página pública, para servir
 * `/ruta.md` con el mismo texto que ve el alumno (sin dependencias).
 *
 * Solo entiende el marcado de este sitio: títulos, párrafos, listas, tablas,
 * listas de definición, ligas, negritas y fórmulas de KaTeX (se queda el TeX).
 * Lo decorativo (svg, botones, formularios, lo que tiene aria-hidden) se omite.
 */

const VACIAS = new Set(["area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const OMITIR = new Set(["script", "style", "svg", "noscript", "button", "form", "select", "textarea", "template", "iframe", "video", "audio", "canvas"]);
const BLOQUES = new Set(["p", "div", "section", "article", "header", "footer", "aside", "main", "nav", "ul", "ol", "dl", "table", "thead", "tbody", "tr", "blockquote", "details", "figure", "figcaption", "fieldset"]);

type Nodo = { tag: string; attrs: Record<string, string>; hijos: (Nodo | string)[] };

const ENTIDADES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", laquo: "«", raquo: "»", middot: "·", ndash: "–", mdash: "—", hellip: "…" };

export function decodificar(t: string): string {
  return t.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTIDADES[e.toLowerCase()] ?? m;
  });
}

function atributos(texto: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of texto.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    out[m[1].toLowerCase()] = decodificar(m[2] ?? m[3] ?? m[4] ?? "");
  }
  return out;
}

/** Árbol simple del HTML (tolera etiquetas sin cerrar). */
export function analizar(html: string): Nodo {
  const raiz: Nodo = { tag: "#raiz", attrs: {}, hijos: [] };
  const pila: Nodo[] = [raiz];
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>|([^<]+|<)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const actual = pila[pila.length - 1];
    if (m[5] !== undefined) {
      actual.hijos.push(decodificar(m[5]));
      continue;
    }
    if (!m[2]) continue; // comentario
    const tag = m[2].toLowerCase();
    if (m[1]) {
      const i = pila.map((n) => n.tag).lastIndexOf(tag);
      if (i > 0) pila.length = i;
      continue;
    }
    const nodo: Nodo = { tag, attrs: atributos(m[3]), hijos: [] };
    actual.hijos.push(nodo);
    if (tag === "script" || tag === "style") {
      // Su contenido no es HTML: se salta hasta la etiqueta de cierre.
      const fin = html.toLowerCase().indexOf(`</${tag}`, re.lastIndex);
      re.lastIndex = fin < 0 ? html.length : fin;
      pila.push(nodo);
      continue;
    }
    if (!VACIAS.has(tag) && !m[4]) pila.push(nodo);
  }
  return raiz;
}

const espacios = (t: string) => t.replace(/\s+/g, " ");
const escapar = (t: string) => t.replace(/([\\`*_[\]])/g, "\\$1");

function textoDe(n: Nodo | string): string {
  return typeof n === "string" ? n : n.hijos.map(textoDe).join("");
}

function buscar(n: Nodo, pred: (n: Nodo) => boolean): Nodo | undefined {
  if (pred(n)) return n;
  for (const h of n.hijos) {
    if (typeof h === "string") continue;
    const r = buscar(h, pred);
    if (r) return r;
  }
}

const clases = (n: Nodo) => (n.attrs.class ?? "").split(/\s+/);

/** Texto en línea (ligas, negritas, fórmulas) de los hijos de un nodo. */
function enLinea(n: Nodo, base: string): string {
  let out = "";
  let previaEsEtiqueta = false;
  for (const h of n.hijos) {
    out = pegar(out, linea(h, base), previaEsEtiqueta && typeof h !== "string");
    previaEsEtiqueta = typeof h !== "string";
  }
  return out;
}

/** Dos etiquetas seguidas sin espacio (`<span>10</span><span>reactivos</span>`) se separan con uno. */
function pegar(a: string, b: string, separar: boolean) {
  return separar && a && b && !/\s$/.test(a) && !/^[\s,.;:)»]/.test(b) ? `${a} ${b}` : a + b;
}

function linea(h: Nodo | string, base: string): string {
  if (typeof h === "string") return escapar(espacios(h));
  if (OMITIR.has(h.tag) || h.attrs["aria-hidden"] === "true") return "";
  if (clases(h).includes("sr-only")) return "";
  if (clases(h).includes("katex")) {
    const tex = buscar(h, (x) => x.tag === "annotation");
    return tex ? `$${textoDe(tex).trim()}$` : "";
  }
  if (h.tag === "br") return "  \n";
  if (h.tag === "img") return h.attrs.alt ? `![${escapar(h.attrs.alt)}](${absoluta(h.attrs.src ?? "", base)})` : "";
  const dentro = enLinea(h, base);
  if (!dentro.trim()) return dentro;
  if (h.tag === "strong" || h.tag === "b") return envolver(dentro, "**");
  if (h.tag === "em" || h.tag === "i") return envolver(dentro, "*");
  if (h.tag === "code") return "`" + textoDe(h) + "`";
  if (h.tag === "a" && h.attrs.href) return `[${dentro.trim()}](${absoluta(h.attrs.href, base)})`;
  return dentro;
}

function envolver(t: string, marca: string) {
  const ini = t.match(/^\s*/)![0];
  const fin = t.match(/\s*$/)![0];
  return `${ini}${marca}${t.trim()}${marca}${fin}`;
}

function absoluta(href: string, base: string) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return href;
  if (href.startsWith("#")) return href;
  return `${base}${href.startsWith("/") ? "" : "/"}${href}`;
}

/** ¿El nodo tiene hijos de bloque? Si no, se escribe como un solo párrafo. */
function tieneBloques(n: Nodo): boolean {
  return n.hijos.some((h) => typeof h !== "string" && (BLOQUES.has(h.tag) || /^h[1-6]$/.test(h.tag) || h.tag === "li" || h.tag === "dt" || h.tag === "dd" || tieneBloques(h)));
}

function bloques(n: Nodo, base: string, sangria = ""): string[] {
  const out: string[] = [];
  let parrafo = "";
  const cerrar = () => {
    const t = parrafo.replace(/[ \t]+/g, " ").trim();
    if (t) out.push(sangria + t);
    parrafo = "";
  };
  let numero = 1;
  let previaEsEtiqueta = false;
  for (const h of n.hijos) {
    if (typeof h === "string" || !(BLOQUES.has(h.tag) || /^h[1-6]$/.test(h.tag) || ["li", "dt", "dd", "summary"].includes(h.tag) || tieneBloques(h))) {
      parrafo = pegar(parrafo, linea(h, base), previaEsEtiqueta && typeof h !== "string");
      previaEsEtiqueta = typeof h !== "string";
      continue;
    }
    previaEsEtiqueta = false;
    cerrar();
    if (OMITIR.has(h.tag) || h.attrs["aria-hidden"] === "true" || clases(h).includes("sr-only")) continue;
    const nivel = /^h([1-6])$/.exec(h.tag);
    if (nivel) {
      const t = espacios(enLinea(h, base)).trim();
      if (t) out.push(`${"#".repeat(Number(nivel[1]))} ${t}`);
    } else if (h.tag === "li") {
      const marca = n.tag === "ol" ? `${numero++}.` : "-";
      const partes = tieneBloques(h) ? bloques(h, base, "") : [espacios(enLinea(h, base)).trim()];
      const [primera, ...resto] = partes.filter(Boolean);
      if (primera) out.push(`${sangria}${marca} ${primera}`, ...resto.map((r) => `${sangria}   ${r}`));
    } else if (h.tag === "table") {
      out.push(tabla(h, base));
    } else if (h.tag === "dt" || h.tag === "summary") {
      const t = espacios(enLinea(h, base)).trim();
      if (t) out.push(`${sangria}**${t}**`);
    } else if (h.tag === "blockquote") {
      out.push(...bloques(h, base).map((l) => `> ${l}`));
    } else if (tieneBloques(h)) {
      out.push(...bloques(h, base, sangria));
    } else {
      const t = espacios(enLinea(h, base)).trim();
      if (t) out.push(sangria + t);
    }
  }
  cerrar();
  return out;
}

function tabla(t: Nodo, base: string): string {
  const filas: string[][] = [];
  const recorrer = (n: Nodo) => {
    for (const h of n.hijos) {
      if (typeof h === "string") continue;
      if (h.tag === "tr") {
        filas.push(h.hijos.filter((c): c is Nodo => typeof c !== "string" && (c.tag === "td" || c.tag === "th")).map((c) => espacios(enLinea(c, base)).trim().replace(/\|/g, "\\|")));
      } else recorrer(h);
    }
  };
  recorrer(t);
  if (!filas.length) return "";
  const ancho = Math.max(...filas.map((f) => f.length));
  const fila = (f: string[]) => `| ${Array.from({ length: ancho }, (_, i) => f[i] ?? "").join(" | ")} |`;
  return [fila(filas[0]), `|${" --- |".repeat(ancho)}`, ...filas.slice(1).map(fila)].join("\n");
}

/** Markdown del `<main>` de una página completa. */
export function htmlAMarkdown(html: string, base: string): string {
  const arbol = analizar(html);
  const main = buscar(arbol, (n) => n.tag === "main") ?? arbol;
  return bloques(main, base)
    .join("\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Título, descripción y canónica que ya trae el HTML de la página. */
export function metaDeHtml(html: string) {
  const arbol = analizar(html.slice(0, html.indexOf("<body") > 0 ? html.indexOf("<body") : undefined));
  const titulo = buscar(arbol, (n) => n.tag === "title");
  const meta = (nombre: string) => buscar(arbol, (n) => n.tag === "meta" && n.attrs.name === nombre)?.attrs.content;
  const canonica = buscar(arbol, (n) => n.tag === "link" && n.attrs.rel === "canonical")?.attrs.href;
  return { titulo: titulo ? espacios(textoDe(titulo)).trim() : "", descripcion: meta("description") ?? "", canonica };
}
