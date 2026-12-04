import { describe, expect, it } from "vitest";
import { rutaDeSegmentos, rutaMarkdown } from "./rutas-publicas";

describe("rutaDeSegmentos", () => {
  it("arma la ruta, también con / codificadas, e index es la portada", () => {
    expect(rutaDeSegmentos(["areas", "fisica"])).toBe("/areas/fisica");
    expect(rutaDeSegmentos(["areas%2Ffisica"])).toBe("/areas/fisica");
    expect(rutaDeSegmentos(["index"])).toBe("");
    expect(rutaDeSegmentos([])).toBe("");
  });

  it("un % suelto da null en lugar de lanzar un error", () => {
    expect(rutaDeSegmentos(["guia%"])).toBeNull();
  });

  it("rutaMarkdown", () => {
    expect(rutaMarkdown("")).toBe("/index.md");
    expect(rutaMarkdown("/guia")).toBe("/guia.md");
  });
});
