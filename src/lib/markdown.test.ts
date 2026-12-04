import { describe, expect, it } from "vitest";
import { htmlAMarkdown, metaDeHtml } from "./markdown";

const B = "https://ejemplo.mx";
const pagina = (main: string) => `<html><head><title>Hola &amp; adiós</title><meta name="description" content="Desc"/><link rel="canonical" href="${B}/x"/></head><body><header><a href="/">Menú</a></header><main id="contenido">${main}</main><footer>Pie</footer></body></html>`;

describe("htmlAMarkdown", () => {
  it("convierte títulos, párrafos, ligas y listas, solo del main", () => {
    const md = htmlAMarkdown(pagina('<h1>Física</h1><p>Lee la <a href="/guia">guía</a> y <strong>practica</strong>.</p><ol><li>Uno</li><li>Dos</li></ol>'), B);
    expect(md).toBe("# Física\n\nLee la [guía](https://ejemplo.mx/guia) y **practica**.\n\n1. Uno\n\n2. Dos");
    expect(md).not.toContain("Menú");
    expect(md).not.toContain("Pie");
  });

  it("omite scripts, svg y lo decorativo; deja el TeX de KaTeX", () => {
    const md = htmlAMarkdown(
      pagina('<script type="application/ld+json">{"a":"<b>"}</script><p><svg><path d="M0"/></svg><span aria-hidden="true">x</span>Área <span class="katex"><math><annotation encoding="application/x-tex">a^2</annotation></math><span class="katex-html">a2</span></span></p>'),
      B,
    );
    expect(md).toBe("Área $a^2$");
  });

  it("separa etiquetas pegadas y arma tablas", () => {
    expect(htmlAMarkdown(pagina('<p><span>10</span><span>reactivos</span></p><table><tr><th>A</th><th>B</th></tr><tr><td>1</td><td>2</td></tr></table>'), B)).toBe(
      "10 reactivos\n\n| A | B |\n| --- | --- |\n| 1 | 2 |",
    );
  });

  it("lee título, descripción y canónica", () => {
    expect(metaDeHtml(pagina(""))).toEqual({ titulo: "Hola & adiós", descripcion: "Desc", canonica: `${B}/x` });
  });
});

describe("htmlAMarkdown, puntuación", () => {
  it("no pone espacio antes de una coma que sigue a una liga", () => {
    expect(htmlAMarkdown(`<main><p><span><a href="/a">A</a></span><span>, </span><span><a href="/b">B</a></span></p></main>`, B)).toBe(
      "[A](https://ejemplo.mx/a), [B](https://ejemplo.mx/b)",
    );
  });
});
