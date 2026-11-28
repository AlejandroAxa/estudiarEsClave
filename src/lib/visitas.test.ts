import { describe, expect, it } from "vitest";
import { dominioReferente, esBot, normalizarRuta, visitanteDelDia } from "./visitas";

describe("visitas", () => {
  it("quita ids y tokens de la ruta", () => {
    expect(normalizarRuta("/examen/3f2a9c1e-5b7d-4e8a-9c21-7d4e5f6a8b90/resultado")).toBe("/examen/:id/resultado");
    expect(normalizarRuta("/a/AbCdEfGhIjKlMnOpQrStUv")).toBe("/a/:id");
    expect(normalizarRuta("/mini?utm_source=x")).toBe("/mini");
    expect(normalizarRuta("")).toBe("/");
  });
  it("guarda solo el dominio externo de origen", () => {
    expect(dominioReferente("https://www.google.com/search?q=hola", "estudiaresclave.com")).toBe("google.com");
    expect(dominioReferente("https://estudiaresclave.com/planes", "www.estudiaresclave.com")).toBeNull();
    expect(dominioReferente("no es url", "x.com")).toBeNull();
  });
  it("detecta bots y vistas previas", () => {
    expect(esBot("facebookexternalhit/1.1")).toBe(true);
    expect(esBot("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)")).toBe(false);
    expect(esBot("")).toBe(true);
  });
  it("el visitante cambia de un día a otro", () => {
    expect(visitanteDelDia("1.1.1.1", "ua", "2026-12-01")).not.toBe(visitanteDelDia("1.1.1.1", "ua", "2026-12-02"));
    expect(visitanteDelDia("1.1.1.1", "ua", "2026-12-01")).toHaveLength(16);
  });
});
